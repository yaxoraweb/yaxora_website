import { randomUUID } from "node:crypto";
import {
  EvaluationResult,
  InspectionResult,
  ProjectBrief,
  ProjectStatus,
  QualityDimensionResult,
  RequirementResult,
} from "../types/evaluation.js";

const ENGINE_VERSION = "1.0.0-deterministic";

function evaluateReflectionQuality(
  brief: ProjectBrief,
  inspection: InspectionResult,
): { scoreBoost: number; note: string } {
  const reflectionPath = brief.deliverables.reflectionFile ?? "SUBMISSION.md";
  const file = inspection.files.find(
    (f) => f.path.toLowerCase() === reflectionPath.toLowerCase(),
  );
  if (!file) {
    return { scoreBoost: 0, note: `${reflectionPath} not found.` };
  }

  // Strip HTML comments and placeholder prompts to measure student-written text
  const cleaned = file.content
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/> _Write your explanation here\._/gi, " ");

  const part2Idx = cleaned.search(/##\s*Part 2:\s*Project Reflection/i);
  const reflectionSection = part2Idx >= 0 ? cleaned.slice(part2Idx) : cleaned;
  const wordCount = reflectionSection.trim().split(/\s+/).filter(Boolean).length;
  const minWords = brief.deliverables.minReflectionWords ?? 60;

  if (wordCount < minWords) {
    return {
      scoreBoost: 1,
      note: `Project reflection in ${reflectionPath} appears brief or incomplete (${wordCount} words).`,
    };
  }

  const keywords = brief.deliverables.stackKeywords ?? [];
  const lower = reflectionSection.toLowerCase();
  const matchedKeywords = keywords.filter((kw) => lower.includes(kw.toLowerCase()));

  if (keywords.length > 0 && matchedKeywords.length === 0) {
    return {
      scoreBoost: 1,
      note: `Reflection is present (${wordCount} words) but could reference your chosen stack/implementation more clearly.`,
    };
  }

  return {
    scoreBoost: 2,
    note: `Reflection is completed in your own words (${wordCount} words).`,
  };
}

function assessQuality(
  brief: ProjectBrief,
  inspection: InspectionResult,
  reqResults: RequirementResult[],
): QualityDimensionResult[] {
  const codeFiles = inspection.files.filter((f) =>
    /\.(js|jsx|ts|tsx|py|sql|html|css|vue)$/i.test(f.path),
  );
  const testFiles = inspection.files.filter((f) =>
    /\.(test|spec)\.(js|jsx|ts|tsx|py)$/i.test(f.path) || f.path.toLowerCase().includes("tests/"),
  );
  const readme = inspection.files.find((f) => f.path.toLowerCase() === "readme.md");

  // 1. Code quality
  const nonTrivialCode = codeFiles.filter((f) => f.lines.length >= 10).length;
  const codeScore = nonTrivialCode >= 5 ? 3 : nonTrivialCode >= 2 ? 2 : nonTrivialCode >= 1 ? 1 : 0;

  // 2. Structure
  const requiredFiles = brief.deliverables.requiredFiles;
  const presentRequired = requiredFiles.filter((reqPath) =>
    inspection.files.some((f) => f.path.toLowerCase() === reqPath.toLowerCase()),
  );
  const structureScore =
    presentRequired.length === requiredFiles.length && codeFiles.length >= 3
      ? 3
      : presentRequired.length >= 1
        ? 2
        : 1;

  // 3. Documentation (README + SUBMISSION.md reflection)
  const readmeScore = readme && readme.content.length > 300 ? 2 : readme ? 1 : 0;
  const reflection = evaluateReflectionQuality(brief, inspection);
  const docScore = Math.min(4, readmeScore + reflection.scoreBoost);

  // 4. Testing
  const testingScore = testFiles.length >= 2 ? 3 : testFiles.length === 1 ? 2 : 0;

  // 5. Security
  const hasEnvExample = inspection.files.some((f) => f.path.toLowerCase() === ".env.example");
  const hasSecretIssue = inspection.secretFindings.length > 0;
  const securityScore = hasSecretIssue ? 1 : hasEnvExample ? 3 : 2;

  const metCount = reqResults.filter((r) => r.verdict === "MET").length;
  const codeComment =
    nonTrivialCode >= 5
      ? `Good modular implementation across ${nonTrivialCode} source files (${metCount}/${reqResults.length} requirements met).`
      : `Found ${nonTrivialCode} substantial source file(s).`;

  return [
    { dimension: "code_quality", score: codeScore, comment: codeComment },
    {
      dimension: "structure",
      score: structureScore,
      comment: `${presentRequired.length}/${requiredFiles.length} expected deliverable files found.`,
    },
    {
      dimension: "documentation",
      score: docScore,
      comment: `${readme ? "README.md present." : "README.md missing."} ${reflection.note}`,
    },
    {
      dimension: "testing",
      score: testingScore,
      comment:
        testFiles.length > 0
          ? `Found ${testFiles.length} test file(s).`
          : "No automated test files detected (optional for this tier).",
    },
    {
      dimension: "security",
      score: securityScore,
      comment: hasSecretIssue
        ? "Potential secret or .env file detected—remove before final submission."
        : hasEnvExample
          ? "No hardcoded secrets detected and .env.example is present."
          : "No hardcoded secrets detected.",
    },
  ];
}

export function buildEvaluationResult(
  brief: ProjectBrief,
  inspection: InspectionResult,
  reqResults: RequirementResult[],
): EvaluationResult {
  const total = reqResults.length;
  const metCount = reqResults.filter((r) => r.verdict === "MET").length;
  const notMetCount = reqResults.filter((r) => r.verdict === "NOT_MET").length;
  const unverifiedCount = reqResults.filter((r) => r.verdict === "UNVERIFIED").length;

  const completionPercent = total === 0 ? 0 : Math.round((metCount / total) * 100);
  // Exact 75% integer arithmetic check from Evaluation.md Section 7.1
  const passed = total > 0 && metCount * 4 >= total * 3;
  const projectStatus: ProjectStatus = passed ? "PASSED" : "IMPROVEMENT_REQUIRED";

  const qualityDimensions = assessQuality(brief, inspection, reqResults);
  const avgQuality =
    qualityDimensions.reduce((sum, d) => sum + d.score, 0) / qualityDimensions.length;
  const qualityScore = Math.round((avgQuality / 4) * 100);

  const strengths = reqResults
    .filter((r) => r.verdict === "MET")
    .map((r) => `${r.requirement_id}: ${r.text}`);

  const topFixes = reqResults
    .filter((r) => r.verdict !== "MET")
    .map((r) => `${r.requirement_id}: ${r.reason}`)
    .slice(0, 5);

  const summary = passed
    ? `Great work! Your ${brief.title} submission met ${metCount} of ${total} requirements (${completionPercent}%) and passed the 75% completion threshold.`
    : `Your ${brief.title} submission is making progress (${metCount}/${total} requirements met, ${completionPercent}%). Address the highlighted fixes and resubmit.`;

  return {
    evaluation_id: randomUUID(),
    project_id: brief.project_id,
    brief_version: brief.brief_version,
    engine_version: ENGINE_VERSION,
    source: inspection.source,
    commit_sha: inspection.commitSha,
    evaluated_at: new Date().toISOString(),
    project_status: projectStatus,
    completion_percent: completionPercent,
    met_count: metCount,
    not_met_count: notMetCount,
    unverified_count: unverifiedCount,
    quality_score: qualityScore,
    quality_dimensions: qualityDimensions,
    requirement_results: reqResults,
    strengths,
    top_fixes: topFixes,
    summary,
    internal_flags: inspection.secretFindings,
  };
}
