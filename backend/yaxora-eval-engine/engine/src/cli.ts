import { evaluateSubmission } from "./evaluate.js";

function parseArgs(argv: string[]): { projectId: string; source: string; json: boolean } {
  let projectId = "";
  let source = "";
  let json = false;

  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--project" && argv[i + 1]) {
      projectId = argv[++i];
    } else if (argv[i] === "--source" && argv[i + 1]) {
      source = argv[++i];
    } else if (argv[i] === "--json") {
      json = true;
    }
  }

  if (!projectId || !source) {
    console.error("Usage: npm run eval -- --project <PROJECT_ID> --source <GITHUB_URL_OR_LOCAL_PATH> [--json]");
    process.exit(1);
  }
  return { projectId, source, json };
}

async function main(): Promise<void> {
  const { projectId, source, json } = parseArgs(process.argv.slice(2));
  const result = await evaluateSubmission({ projectId, source });

  if (json) {
    console.log(JSON.stringify(result, null, 2));
    return;
  }

  console.log(`\n=== YAXORA Evaluation Result (${result.project_id}) ===`);
  console.log(`Status:     ${result.project_status}`);
  console.log(`Completion: ${result.completion_percent}% (${result.met_count} MET, ${result.not_met_count} NOT_MET, ${result.unverified_count} UNVERIFIED)`);
  console.log(`Quality:    ${result.quality_score}/100 (advisory)`);
  console.log(`Commit:     ${result.commit_sha}`);
  console.log(`\nSummary:\n${result.summary}\n`);

  console.log("Requirements:");
  for (const r of result.requirement_results) {
    console.log(`  [${r.verdict}] ${r.requirement_id}: ${r.text}`);
    for (const ev of r.evidence.slice(0, 2)) {
      console.log(`      -> ${ev.filePath}:${ev.line} | ${ev.excerpt}`);
    }
  }

  console.log("\nQuality Dimensions:");
  for (const q of result.quality_dimensions) {
    console.log(`  - ${q.dimension}: ${q.score}/4 — ${q.comment}`);
  }

  if (result.top_fixes.length > 0) {
    console.log("\nTop Fixes:");
    result.top_fixes.forEach((f, idx) => console.log(`  ${idx + 1}. ${f}`));
  }
  console.log("");
}

main().catch((err) => {
  console.error("Evaluation failed:", err instanceof Error ? err.message : err);
  process.exit(1);
});
