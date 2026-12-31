# YAXORA Evaluation Engine — Developer Setup & Deployment Guide

This package contains the **YAXORA Automated Evaluation API** (`engine/`): a lightweight, **zero-AI deterministic evaluation service** supporting all **32 YAXORA projects** (15-day and 30-day plans across all 8 domains).

---

## 1. How It Works

1. A student submits their public GitHub repository URL into your Supabase table (with `status = 'PENDING'`, `project_id`, and `repository_url`).
2. Supabase triggers **`POST /evaluate`** via a Database Webhook (or the built-in background poller picks up the `PENDING` row).
3. The engine:
   - Updates the row status to `EVALUATING`.
   - Resolves the repository's current commit SHA via GitHub's public API and downloads that exact commit as a ZIP archive (never executing any student code).
   - Ignores `node_modules/`, `.git/`, binaries, and client-side helper files (`AGENTS.md`, `CLAUDE.md`, `setup.md`, `SUBMISSION_CHECKLIST.md`) so local checklist tampering has zero effect.
   - Evaluates the repository against `src/briefs/<project-id>.json` using low-sensitivity deterministic rules and scores 5 advisory Quality dimensions (`0–100`).
   - Updates the **same Supabase row** with `status` (`PASSED` at ≥ 75% `MET`, or `IMPROVEMENT_REQUIRED`), `commit_sha`, `completion_percent`, `quality_score`, `evaluated_at`, and `feedback` JSON.
4. Your certificate service can unlock the student's certificate whenever `status = 'PASSED'`.

---

## 2. Prerequisites

- **Node.js 20+** and **npm** (or **Docker**)
- **`unzip`** CLI installed on the host OS (already included in the provided `Dockerfile`)
- A **Supabase** project with your existing submissions table and **Service Role Key**

---

## 3. Environment Configuration (`.env`)

Copy `.env.example` to `.env` inside `engine/`:

```bash
cp .env.example .env
```

Configure the variables to match your environment and existing Supabase table:

| Variable | Description | Example / Default |
| :--- | :--- | :--- |
| `PORT` | HTTP port for the API server | `8080` |
| `WEBHOOK_SECRET` | Shared secret checked against `x-yaxora-webhook-secret` header | `your-random-secret` |
| `SUPABASE_URL` | Your Supabase project URL | `https://xyz.supabase.co` |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-side Service Role key (**never expose to frontend**) | `eyJ...` |
| `SUPABASE_TABLE` | Name of your existing Supabase submissions table | `submissions` |
| `PENDING_STATUS_VALUE` | Status value indicating a row needs evaluation | `PENDING` |
| `COL_ID` | Primary key column name in your table | `id` |
| `COL_PROJECT_ID` | Project ID column (e.g. `FSD-01-T1`) | `project_id` |
| `COL_REPO_URL` | GitHub repository URL column | `repository_url` |
| `COL_STATUS` | Status column updated by the engine | `status` |
| `COL_COMMIT_SHA` | Column to store the pinned commit SHA | `commit_sha` |
| `COL_COMPLETION` | Column to store completion percentage (`0–100`) | `completion_percent` |
| `COL_QUALITY` | Column to store advisory quality score (`0–100`) | `quality_score` |
| `COL_FEEDBACK` | `jsonb` column to store structured feedback & evidence | `feedback` |
| `COL_EVALUATED_AT` | Timestamp column (`timestamptz`) | `evaluated_at` |
| `POLL_INTERVAL_MS` | Optional fallback poller interval in ms (`0` = disabled) | `0` (or `15000`) |

---

## 4. Local Setup & Verification

```bash
cd engine
npm install
npm test        # Runs TypeScript build + 7 unit & HTTP integration tests
npm run serve   # Starts the API on http://localhost:8080
```

### Test Endpoints Locally
```bash
# 1. Health check
curl http://localhost:8080/health

# 2. Direct evaluation test (no Supabase update unless submission_id + SUPABASE_* are set)
curl -X POST http://localhost:8080/evaluate \
  -H "Content-Type: application/json" \
  -H "x-yaxora-webhook-secret: <your WEBHOOK_SECRET>" \
  -d '{"project_id":"WEB-01-T1","repository_url":"https://github.com/yaxoralabs/WEB-01-T1"}'
```

### CLI Mode (Evaluate a single repo from terminal)
```bash
npm run eval -- --project FSD-01-T1 --source https://github.com/<user>/<repo>
```

---

## 5. Docker Deployment (Render / Railway / Fly.io / VPS)

The included `Dockerfile` installs `unzip`, builds TypeScript, and starts the server on port `8080`:

```bash
cd engine
docker build -t yaxora-eval-engine .
docker run -d --name yaxora-eval --env-file .env -p 8080:8080 yaxora-eval-engine
```

---

## 6. Connecting Supabase

### Option A: Supabase Database Webhook (Recommended)
1. Open **Supabase Dashboard → Database → Webhooks → Create a new hook**.
2. **Table:** Select your submissions table (matching `SUPABASE_TABLE`).
3. **Events:** Check **Insert** (and **Update** if students resubmit by updating the same row to `PENDING`).
4. **Type:** HTTP Request → **Method:** `POST`
5. **URL:** `https://<your-deployed-api>/evaluate`
6. **HTTP Headers:**
   - `Content-Type`: `application/json`
   - `x-yaxora-webhook-secret`: `<same value as WEBHOOK_SECRET in .env>`

*(Note: The API automatically ignores webhook `UPDATE` events where `status` is not `PENDING_STATUS_VALUE`, preventing infinite loops when it writes `PASSED` or `IMPROVEMENT_REQUIRED` back to the row.)*

### Option B: Background Polling Fallback
If you prefer not to configure webhooks, set `POLL_INTERVAL_MS=15000` in `.env`. The server will sweep up to 5 `PENDING` rows every 15 seconds.

---

## 7. Project Structure & Adding Future Briefs

```text
engine/
├── src/
│   ├── briefs/               # 32 JSON project rule packs (e.g. fsd-01-t1.json)
│   ├── evaluator/
│   │   ├── deterministic_rules.ts
│   │   └── scoring.ts
│   ├── github/
│   │   └── repository_inspector.ts
│   ├── security/
│   │   └── secret_scanner.ts
│   ├── storage/
│   │   └── evaluation_store.ts
│   ├── supabase/
│   │   └── supabase_client.ts
│   ├── types/
│   │   └── evaluation.ts
│   ├── cli.ts
│   ├── evaluate.ts
│   └── server.ts
├── tests/
│   └── engine.test.ts
├── Dockerfile
├── .env.example
├── package.json
├── tsconfig.json
├── README.md
└── SETUP_GUIDE.md
```

To add a new project later, drop `<project-id>.json` into `src/briefs/` following the schema in `src/types/evaluation.ts`—no code changes required.
