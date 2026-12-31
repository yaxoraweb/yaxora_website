export type Verdict = "MET" | "NOT_MET" | "UNVERIFIED";

export type ProjectStatus = "PASSED" | "IMPROVEMENT_REQUIRED" | "PROCESSING_ERROR";

export interface EvidenceItem {
  filePath: string;
  line: number;
  excerpt: string;
}

export interface DeterministicRule {
  /** Minimum number of sub-checks in `checks` that must match for this requirement to be MET (low-sensitivity support). */
  minMatches: number;
  checks: RuleCheck[];
}

export type RuleCheckType =
  | "file_exists"
  | "dir_non_empty"
  | "pattern_any"
  | "pattern_all";

export interface RuleCheck {
  id: string;
  description: string;
  type: RuleCheckType;
  /** Optional glob/path prefix filter (e.g. "frontend/", "backend/", or "README.md") */
  pathPrefixes?: string[];
  /** File extensions to include (e.g. [".js", ".ts", ".jsx", ".tsx", ".py", ".sql"]) */
  extensions?: string[];
  /** Regex patterns (case-insensitive) to look for */
  patterns?: string[];
  /** Exact or partial paths for file_exists / dir_non_empty */
  paths?: string[];
}

export interface ProjectRequirement {
  id: string;
  text: string;
  rule: DeterministicRule;
}

export interface QualityDeliverablesConfig {
  requiredFiles: string[];
  reflectionFile?: string;
  minReflectionWords?: number;
  stackKeywords?: string[];
}

export interface ProjectBrief {
  project_id: string;
  brief_version: string;
  domain: string;
  tier: "Beginner" | "Intermediate" | "Advanced" | "Advanced+" | "Expert" | "Capstone";
  title: string;
  requirements: ProjectRequirement[];
  deliverables: QualityDeliverablesConfig;
}

export interface RequirementResult {
  requirement_id: string;
  text: string;
  verdict: Verdict;
  matched_checks: number;
  total_checks: number;
  evidence: EvidenceItem[];
  reason: string;
}

export interface QualityDimensionResult {
  dimension: "code_quality" | "structure" | "documentation" | "testing" | "security";
  score: number; // 0 to 4
  comment: string;
}

export interface EvaluationResult {
  evaluation_id: string;
  project_id: string;
  brief_version: string;
  engine_version: string;
  source: string;
  commit_sha: string;
  evaluated_at: string;
  project_status: ProjectStatus;
  completion_percent: number;
  met_count: number;
  not_met_count: number;
  unverified_count: number;
  quality_score: number; // 0 to 100
  quality_dimensions: QualityDimensionResult[];
  requirement_results: RequirementResult[];
  strengths: string[];
  top_fixes: string[];
  summary: string;
  internal_flags: string[];
}

export interface InspectedFile {
  path: string;
  content: string;
  lines: string[];
  sizeBytes: number;
  sha256: string;
}

export interface InspectionResult {
  source: string;
  commitSha: string;
  files: InspectedFile[];
  ignoredCount: number;
  secretFindings: string[];
}
