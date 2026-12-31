import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { EvaluationResult } from "../types/evaluation.js";

export interface EvaluationStore {
  save(result: EvaluationResult): Promise<void>;
  listByProject(projectId: string): Promise<EvaluationResult[]>;
}

/**
 * Lightweight local JSON store for immutable evaluation records.
 * Can be swapped for Supabase PostgreSQL without changing evaluator logic.
 */
export class JsonFileEvaluationStore implements EvaluationStore {
  private readonly filePath: string;

  constructor(filePath = resolve("data/evaluations.json")) {
    this.filePath = filePath;
  }

  private async readAll(): Promise<EvaluationResult[]> {
    try {
      const raw = await readFile(this.filePath, "utf8");
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  async save(result: EvaluationResult): Promise<void> {
    const records = await this.readAll();
    records.push(result);
    await mkdir(dirname(this.filePath), { recursive: true });
    await writeFile(this.filePath, JSON.stringify(records, null, 2), "utf8");
  }

  async listByProject(projectId: string): Promise<EvaluationResult[]> {
    const records = await this.readAll();
    return records.filter((r) => r.project_id === projectId);
  }
}
