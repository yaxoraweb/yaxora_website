import {
  EvidenceItem,
  InspectedFile,
  ProjectBrief,
  RequirementResult,
  RuleCheck,
} from "../types/evaluation.js";

function filterFiles(files: InspectedFile[], check: RuleCheck): InspectedFile[] {
  return files.filter((file) => {
    if (check.pathPrefixes && check.pathPrefixes.length > 0) {
      const matchesPrefix = check.pathPrefixes.some((prefix) =>
        file.path.toLowerCase().startsWith(prefix.toLowerCase()),
      );
      if (!matchesPrefix) return false;
    }
    if (check.extensions && check.extensions.length > 0) {
      const lower = file.path.toLowerCase();
      const matchesExt = check.extensions.some((ext) => lower.endsWith(ext.toLowerCase()));
      if (!matchesExt) return false;
    }
    return true;
  });
}

function findPatternMatch(
  files: InspectedFile[],
  patternStr: string,
): EvidenceItem | null {
  const regex = new RegExp(patternStr, "i");
  for (const file of files) {
    for (let idx = 0; idx < file.lines.length; idx++) {
      if (regex.test(file.lines[idx])) {
        return {
          filePath: file.path,
          line: idx + 1,
          excerpt: file.lines[idx].trim().slice(0, 140),
        };
      }
    }
  }
  return null;
}

function evaluateCheck(
  files: InspectedFile[],
  check: RuleCheck,
): { passed: boolean; evidence: EvidenceItem[] } {
  const candidates = filterFiles(files, check);

  if (check.type === "file_exists") {
    const targets = check.paths ?? [];
    for (const target of targets) {
      const found = files.find(
        (f) => f.path.toLowerCase() === target.toLowerCase() || f.path.toLowerCase().endsWith(`/${target.toLowerCase()}`),
      );
      if (found) {
        return {
          passed: true,
          evidence: [{ filePath: found.path, line: 1, excerpt: found.lines[0]?.trim().slice(0, 140) ?? "(file present)" }],
        };
      }
    }
    return { passed: false, evidence: [] };
  }

  if (check.type === "dir_non_empty") {
    const targets = check.paths ?? [];
    for (const dir of targets) {
      const found = files.find((f) => {
        const lower = f.path.toLowerCase();
        if (!lower.startsWith(dir.toLowerCase())) return false;
        const base = lower.split("/").pop() ?? "";
        return base !== "readme.md" && base !== ".gitkeep";
      });
      if (found) {
        return {
          passed: true,
          evidence: [{ filePath: found.path, line: 1, excerpt: `File present in ${dir}` }],
        };
      }
    }
    return { passed: false, evidence: [] };
  }

  if (check.type === "pattern_any") {
    const patterns = check.patterns ?? [];
    for (const p of patterns) {
      const match = findPatternMatch(candidates, p);
      if (match) {
        return { passed: true, evidence: [match] };
      }
    }
    return { passed: false, evidence: [] };
  }

  if (check.type === "pattern_all") {
    const patterns = check.patterns ?? [];
    const collected: EvidenceItem[] = [];
    for (const p of patterns) {
      const match = findPatternMatch(candidates, p);
      if (!match) {
        return { passed: false, evidence: [] };
      }
      collected.push(match);
    }
    return { passed: collected.length > 0, evidence: collected };
  }

  return { passed: false, evidence: [] };
}

/**
 * Evaluates all requirements in any structured ProjectBrief deterministically (zero AI).
 */
export function evaluateRequirementsDeterministically(
  brief: ProjectBrief,
  files: InspectedFile[],
): RequirementResult[] {
  return brief.requirements.map((req) => {
    let matchedChecks = 0;
    const evidence: EvidenceItem[] = [];
    const missingDescriptions: string[] = [];

    for (const check of req.rule.checks) {
      const res = evaluateCheck(files, check);
      if (res.passed) {
        matchedChecks++;
        evidence.push(...res.evidence.slice(0, 2));
      } else {
        missingDescriptions.push(check.description);
      }
    }

    const met = matchedChecks >= req.rule.minMatches;
    const verdict = met ? "MET" : "NOT_MET";
    const reason = met
      ? `Matched ${matchedChecks}/${req.rule.checks.length} deterministic checks (threshold: ${req.rule.minMatches}).`
      : `Matched ${matchedChecks}/${req.rule.checks.length} checks (needed ${req.rule.minMatches}). Missing: ${missingDescriptions.join("; ")}.`;

    return {
      requirement_id: req.id,
      text: req.text,
      verdict,
      matched_checks: matchedChecks,
      total_checks: req.rule.checks.length,
      evidence: evidence.slice(0, 5),
      reason,
    };
  });
}
