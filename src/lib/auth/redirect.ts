/**
 * Safe relative redirect helper preventing open redirects (e.g. "//evil.com")
 * while preserving selected internship domain and plan query params.
 */
export function sanitizeNextPath(
  rawNext: string | null | undefined,
  fallback = "/onboarding"
): string {
  if (!rawNext || typeof rawNext !== "string") return fallback;
  const trimmed = rawNext.trim();
  if (!trimmed.startsWith("/") || trimmed.startsWith("//") || trimmed.startsWith("/\\")) {
    return fallback;
  }
  return trimmed;
}

export interface ProgramSelectionParams {
  domain?: string | null;
  plan?: string | null;
}

/**
 * Builds a relative URL carrying next, domain, and plan params safely.
 */
export function buildAuthRedirectPath(
  basePath: string,
  nextPath: string,
  selection?: ProgramSelectionParams
): string {
  const safeNext = sanitizeNextPath(nextPath, "/");
  const params = new URLSearchParams();
  params.set("next", safeNext);
  if (selection?.domain) params.set("domain", selection.domain);
  if (selection?.plan) params.set("plan", selection.plan);
  return `${basePath}?${params.toString()}`;
}

/**
 * Applies preserved domain/plan query params onto the final target path
 * (e.g. /register?domain=full-stack-development&plan=60) without overwriting existing params.
 */
export function applySelectionToTarget(
  targetPath: string,
  selection?: ProgramSelectionParams
): string {
  const safe = sanitizeNextPath(targetPath, "/");
  if (!selection?.domain && !selection?.plan) return safe;

  const [pathname, existingQuery = ""] = safe.split("?");
  const params = new URLSearchParams(existingQuery);
  if (selection.domain && !params.has("domain")) {
    params.set("domain", selection.domain);
  }
  if (selection.plan && !params.has("plan")) {
    params.set("plan", selection.plan);
  }
  const qs = params.toString();
  return qs ? `${pathname}?${qs}` : pathname;
}
