import { createHash } from "node:crypto";
import { execFile } from "node:child_process";
import { mkdtemp, readdir, readFile, rm, stat, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, relative, resolve } from "node:path";
import { promisify } from "node:util";
import { InspectedFile, InspectionResult } from "../types/evaluation.js";
import { scanForSecrets } from "../security/secret_scanner.js";

const execFileAsync = promisify(execFile);

const MAX_FILES = 300;
const MAX_FILE_BYTES = 500 * 1024; // 500 KB
const MAX_ZIP_BYTES = 50 * 1024 * 1024; // 50 MB

const IGNORED_DIRS = new Set([
  "node_modules",
  ".git",
  "venv",
  ".venv",
  "dist",
  "build",
  "__pycache__",
  ".next",
]);

/** Client-side helper files ignored to prevent checklist/agent-rule tampering. */
const IGNORED_CLIENT_HELPER_FILES = new Set([
  "AGENTS.md",
  "CLAUDE.md",
  "setup.md",
  "SUBMISSION_CHECKLIST.md",
]);

const BINARY_EXTENSIONS = new Set([
  ".png", ".jpg", ".jpeg", ".gif", ".webp", ".ico", ".svg",
  ".woff", ".woff2", ".ttf", ".eot",
  ".zip", ".tar", ".gz", ".pdf",
  ".db", ".sqlite", ".sqlite3", ".exe", ".dll", ".so",
]);

function isBinaryPath(filePath: string): boolean {
  const lower = filePath.toLowerCase();
  for (const ext of BINARY_EXTENSIONS) {
    if (lower.endsWith(ext)) return true;
  }
  return false;
}

function parseGitHubUrl(url: string): { owner: string; repo: string } | null {
  const match = url.trim().match(/^https:\/\/github\.com\/([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+?)(?:\.git|\/)?$/);
  if (!match) return null;
  return { owner: match[1], repo: match[2] };
}

async function resolveGitHubCommitSha(owner: string, repo: string): Promise<string> {
  const repoRes = await fetch(`https://api.github.com/repos/${owner}/${repo}`, {
    headers: { "User-Agent": "YAXORA-Eval-Engine/1.0", Accept: "application/vnd.github+json" },
  });
  if (!repoRes.ok) {
    throw new Error(`Unable to access public GitHub repository ${owner}/${repo} (status ${repoRes.status}).`);
  }
  const repoJson = (await repoRes.json()) as { default_branch?: string; private?: boolean };
  if (repoJson.private) {
    throw new Error("Private repositories are not supported. Please make the repository public.");
  }
  const branch = repoJson.default_branch ?? "main";
  const commitRes = await fetch(`https://api.github.com/repos/${owner}/${repo}/commits/${branch}`, {
    headers: { "User-Agent": "YAXORA-Eval-Engine/1.0", Accept: "application/vnd.github+json" },
  });
  if (!commitRes.ok) {
    throw new Error(`Unable to resolve commit SHA for branch '${branch}' (status ${commitRes.status}).`);
  }
  const commitJson = (await commitRes.json()) as { sha: string };
  return commitJson.sha;
}

async function downloadAndExtractGitHubZip(owner: string, repo: string, sha: string, targetDir: string): Promise<string> {
  const zipUrl = `https://codeload.github.com/${owner}/${repo}/zip/${sha}`;
  const res = await fetch(zipUrl, {
    headers: { "User-Agent": "YAXORA-Eval-Engine/1.0" },
  });
  if (!res.ok) {
    throw new Error(`Failed to download repository archive (status ${res.status}).`);
  }
  const buffer = Buffer.from(await res.arrayBuffer());
  if (buffer.byteLength > MAX_ZIP_BYTES) {
    throw new Error(`Repository archive exceeds maximum allowed size of ${MAX_ZIP_BYTES / (1024 * 1024)} MB.`);
  }
  const zipPath = join(targetDir, "repo.zip");
  const extractDir = join(targetDir, "extracted");
  await writeFile(zipPath, buffer);
  await execFileAsync("unzip", ["-q", zipPath, "-d", extractDir]);

  const entries = await readdir(extractDir);
  if (entries.length === 1) {
    return join(extractDir, entries[0]);
  }
  return extractDir;
}

async function collectDirectoryFiles(
  rootDir: string,
  currentDir: string,
  files: InspectedFile[],
  rawPaths: string[],
  counters: { ignored: number },
): Promise<void> {
  const entries = await readdir(currentDir, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.isSymbolicLink()) {
      counters.ignored++;
      continue;
    }
    const fullPath = join(currentDir, entry.name);
    const relPath = relative(rootDir, fullPath).replace(/\\/g, "/");

    if (entry.isDirectory()) {
      if (IGNORED_DIRS.has(entry.name)) {
        counters.ignored++;
        continue;
      }
      await collectDirectoryFiles(rootDir, fullPath, files, rawPaths, counters);
      continue;
    }

    rawPaths.push(relPath);

    if (IGNORED_CLIENT_HELPER_FILES.has(entry.name) || entry.name === "package-lock.json") {
      counters.ignored++;
      continue;
    }
    if (isBinaryPath(relPath)) {
      counters.ignored++;
      continue;
    }
    if (files.length >= MAX_FILES) {
      counters.ignored++;
      continue;
    }

    const fileStat = await stat(fullPath);
    if (fileStat.size > MAX_FILE_BYTES) {
      counters.ignored++;
      continue;
    }

    const content = await readFile(fullPath, "utf8");
    const sha256 = createHash("sha256").update(content).digest("hex");
    files.push({
      path: relPath,
      content,
      lines: content.split(/\r?\n/),
      sizeBytes: fileStat.size,
      sha256,
    });
  }
}

/**
 * Inspects either a public GitHub repository URL or a local directory path without executing any code.
 */
export async function inspectRepository(source: string): Promise<InspectionResult> {
  const gh = parseGitHubUrl(source);
  let tempRoot: string | null = null;
  let rootDir: string;
  let commitSha = "local-working-tree";

  try {
    if (gh) {
      commitSha = await resolveGitHubCommitSha(gh.owner, gh.repo);
      tempRoot = await mkdtemp(join(tmpdir(), "yaxora-eval-"));
      rootDir = await downloadAndExtractGitHubZip(gh.owner, gh.repo, commitSha, tempRoot);
    } else {
      rootDir = resolve(source);
    }

    const files: InspectedFile[] = [];
    const rawPaths: string[] = [];
    const counters = { ignored: 0 };

    await collectDirectoryFiles(rootDir, rootDir, files, rawPaths, counters);

    const contentMap = new Map(files.map((f) => [f.path, f.content]));
    const secretFindings = scanForSecrets(rawPaths, (p) => contentMap.get(p) ?? "");

    return {
      source,
      commitSha,
      files,
      ignoredCount: counters.ignored,
      secretFindings,
    };
  } finally {
    if (tempRoot) {
      await rm(tempRoot, { recursive: true, force: true });
    }
  }
}
