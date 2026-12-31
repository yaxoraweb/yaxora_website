/**
 * Server-only GitHub repository verification & commit SHA pinning.
 * Called BEFORE opening the database transaction.
 * Uses optional server-only GITHUB_TOKEN to raise API rate limits.
 */

const GITHUB_URL_RE =
  /^https:\/\/github\.com\/([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+?)(?:\.git)?\/?$/i;

export type PinCommitResult =
  | {
      ok: true;
      canonicalRepoUrl: string;
      owner: string;
      repo: string;
      branchName: string;
      commitSha: string;
    }
  | {
      ok: false;
      status: number;
      error: string;
    };

function buildHeaders(): HeadersInit {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "yaxora-platform",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  const token = process.env.GITHUB_TOKEN?.trim();
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
}

export function parseGitHubRepoUrl(rawUrl: string): {
  owner: string;
  repo: string;
  canonicalRepoUrl: string;
} | null {
  const trimmed = rawUrl.trim();
  const match = GITHUB_URL_RE.exec(trimmed);
  if (!match) return null;
  const owner = match[1];
  const repo = match[2];
  return {
    owner,
    repo,
    canonicalRepoUrl: `https://github.com/${owner}/${repo}`,
  };
}

export async function verifyAndPinGitHubCommit(
  rawUrl: string
): Promise<PinCommitResult> {
  const parsed = parseGitHubRepoUrl(rawUrl);
  if (!parsed) {
    return {
      ok: false,
      status: 400,
      error:
        "Only public github.com repository URLs are accepted (e.g. https://github.com/username/repo).",
    };
  }

  const headers = buildHeaders();

  try {
    // 1. Check repository existence & visibility
    const repoRes = await fetch(
      `https://api.github.com/repos/${encodeURIComponent(parsed.owner)}/${encodeURIComponent(parsed.repo)}`,
      { headers, cache: "no-store" }
    );

    if (
      (repoRes.status === 403 || repoRes.status === 429) &&
      repoRes.headers.get("x-ratelimit-remaining") === "0"
    ) {
      return {
        ok: false,
        status: 429,
        error:
          "GitHub API rate limit reached. Please try again in a few minutes.",
      };
    }

    if (repoRes.status === 404) {
      return {
        ok: false,
        status: 400,
        error:
          "Repository not found or is private. Make sure the URL is correct and the repository is public.",
      };
    }

    if (!repoRes.ok) {
      return {
        ok: false,
        status: 502,
        error: "Unable to reach GitHub right now. Please try again shortly.",
      };
    }

    const repoData = (await repoRes.json()) as {
      private?: boolean;
      default_branch?: string;
      size?: number;
    };

    if (repoData.private) {
      return {
        ok: false,
        status: 400,
        error:
          "This repository is private. Please switch it to public before submitting.",
      };
    }

    const branchName = repoData.default_branch || "main";

    // 2. Pin the exact latest commit SHA on the default branch
    const commitRes = await fetch(
      `https://api.github.com/repos/${encodeURIComponent(parsed.owner)}/${encodeURIComponent(parsed.repo)}/commits/${encodeURIComponent(branchName)}`,
      { headers, cache: "no-store" }
    );

    if (
      (commitRes.status === 403 || commitRes.status === 429) &&
      commitRes.headers.get("x-ratelimit-remaining") === "0"
    ) {
      return {
        ok: false,
        status: 429,
        error:
          "GitHub API rate limit reached. Please try again in a few minutes.",
      };
    }

    if (commitRes.status === 409 || commitRes.status === 404) {
      return {
        ok: false,
        status: 400,
        error:
          "This repository is empty. Push at least one commit before submitting.",
      };
    }

    if (!commitRes.ok) {
      return {
        ok: false,
        status: 502,
        error: "Could not read the latest commit from GitHub. Please retry.",
      };
    }

    const commitData = (await commitRes.json()) as { sha?: string };
    const commitSha = commitData.sha?.trim().toLowerCase();

    if (!commitSha || !/^[0-9a-f]{40}$/.test(commitSha)) {
      return {
        ok: false,
        status: 400,
        error:
          "This repository has no valid commits yet. Push your code and try again.",
      };
    }

    return {
      ok: true,
      canonicalRepoUrl: parsed.canonicalRepoUrl,
      owner: parsed.owner,
      repo: parsed.repo,
      branchName,
      commitSha,
    };
  } catch {
    return {
      ok: false,
      status: 502,
      error: "Network error while verifying your GitHub repository. Please retry.",
    };
  }
}
