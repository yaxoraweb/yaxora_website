# YAXORA Automated Evaluation API

Lightweight, **zero-AI deterministic evaluation API** supporting all **32 YAXORA projects** (15-day & 30-day plans across all 8 domains).

---

## Features
- **32 Project Brief Rule Packs (`src/briefs/`):** Calibrated to `github.com/yaxoralabs` repositories, `Project Details 15.md`, and `Project Details 30.md`.
- **Works With Your Existing Supabase Table:** Table and column names are configurable via `.env` (`SUPABASE_TABLE`, `COL_ID`, `COL_PROJECT_ID`, `COL_REPO_URL`, `COL_STATUS`, etc.).
- **Dual Trigger Support:**
  - **Webhook (`POST /evaluate`):** Triggered automatically by a Supabase Database Webhook on `INSERT` / `UPDATE`.
  - **Optional Poller (`POLL_INTERVAL_MS`):** Sweeps `PENDING` rows on an interval if webhooks are not used.
- **Anti-Tampering & Safety:** Never executes student code, pins the exact commit SHA, and ignores `AGENTS.md`, `CLAUDE.md`, `setup.md`, and `SUBMISSION_CHECKLIST.md`.

---

## Quick Start (Local or Docker)

### 1. Configure Environment
```bash
cp .env.example .env
# Fill in SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, WEBHOOK_SECRET, and your table/column names
```

### 2. Run Locally
```bash
npm install
npm test
npm run serve
```

### 3. Run with Docker
```bash
docker build -t yaxora-eval-engine .
docker run --env-file .env -p 8080:8080 yaxora-eval-engine
```

---

## Connecting to Your Supabase Table

1. **In Supabase Dashboard → Database → Webhooks → Create a new hook:**
   - **Table:** Your submissions table (e.g. `submissions`)
   - **Events:** `Insert` (and optionally `Update`)
   - **Method & URL:** `POST https://<your-hosted-api>/evaluate`
   - **HTTP Headers:** `x-yaxora-webhook-secret: <your WEBHOOK_SECRET>`
2. **What happens automatically:**
   - When a student inserts a row with `status = 'PENDING'`, `project_id`, and `repository_url`, the API:
     1. Marks the row `EVALUATING`
     2. Downloads the pinned commit ZIP from GitHub and runs deterministic checks
     3. Updates the same row with `status` (`PASSED` or `IMPROVEMENT_REQUIRED`), `commit_sha`, `completion_percent`, `quality_score`, `evaluated_at`, and `feedback` JSON.
   - Your certificate service can then unlock certificates whenever `status = 'PASSED'`.

---

## API Endpoints
- `GET /health` → `{ ok: true, briefsLoaded: 32, supabaseConfigured: true }`
- `POST /evaluate` → Accepts Supabase webhook `{ type, record }` or direct `{ project_id, repository_url }`. Requires `x-yaxora-webhook-secret` header when `WEBHOOK_SECRET` is set.
