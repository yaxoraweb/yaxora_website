const SECRET_PATTERNS: Array<{ name: string; regex: RegExp }> = [
  { name: "OpenAI-style API key", regex: /\bsk-[A-Za-z0-9]{20,}\b/ },
  { name: "GitHub personal access token", regex: /\bghp_[A-Za-z0-9]{20,}\b/ },
  { name: "AWS access key ID", regex: /\bAKIA[0-9A-Z]{16}\b/ },
  { name: "Private key block", regex: /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/ },
];

/**
 * Scans repository files for committed .env files or hardcoded secret patterns.
 * Returns internal flag descriptions without exposing the secret values.
 */
export function scanForSecrets(filePaths: string[], getContent: (path: string) => string): string[] {
  const findings: string[] = [];

  for (const filePath of filePaths) {
    const baseName = filePath.split("/").pop() ?? "";
    if (baseName === ".env" || (baseName.startsWith(".env.") && baseName !== ".env.example")) {
      findings.push(`Committed environment file detected: ${filePath}`);
      continue;
    }

    if (filePath.endsWith(".md") || filePath.endsWith("package-lock.json")) {
      continue;
    }

    const content = getContent(filePath);
    for (const pattern of SECRET_PATTERNS) {
      if (pattern.regex.test(content)) {
        findings.push(`Potential ${pattern.name} detected in ${filePath}`);
      }
    }
  }

  return findings;
}
