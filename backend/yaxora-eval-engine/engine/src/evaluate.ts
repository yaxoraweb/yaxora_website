import { readFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { evaluateRequirementsDeterministically } from "./evaluator/deterministic_rules.js";
import { buildEvaluationResult } from "./evaluator/scoring.js";
import { inspectRepository } from "./github/repository_inspector.js";
import { EvaluationStore, JsonFileEvaluationStore } from "./storage/evaluation_store.js";
import { EvaluationResult, ProjectBrief } from "./types/evaluation.js";

const __dirname = dirname(fileURLToPath(import.meta.url));

export async function loadProjectBrief(projectId: string, briefsDir?: string): Promise<ProjectBrief> {
  const dir = briefsDir ?? resolve(__dirname, "../../src/briefs");
  const filePath = join(dir, `${projectId.toLowerCase()}.json`);
  const raw = await readFile(filePath, "utf8");
  return JSON.parse(raw) as ProjectBrief;
}

export interface EvaluateOptions {
  projectId: string;
  source: string;
  briefsDir?: string;
  store?: EvaluationStore;
}

export async function evaluateSubmission(options: EvaluateOptions): Promise<EvaluationResult> {
  const brief = await loadProjectBrief(options.projectId, options.briefsDir);
  const inspection = await inspectRepository(options.source);
  const requirementResults = evaluateRequirementsDeterministically(brief, inspection.files);
  const result = buildEvaluationResult(brief, inspection, requirementResults);

  const store = options.store ?? new JsonFileEvaluationStore();
  await store.save(result);

  return result;
}
