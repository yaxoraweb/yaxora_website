# YAXORA Backend Infrastructure

Contains all standalone backend assets that sit outside the Next.js web app (`src/`):

- **`supabase/`**
  - `migrations/` — version-controlled PostgreSQL migrations matching live Supabase versions (`yaxora-development`)
  - `seed/` — deterministic catalogue & 160-project seed generators/scripts
  - `DATABASE_ARCHITECTURE.md` — ER diagram & architecture overview
- **`yaxora-eval-engine/`** — standalone zero-AI deterministic evaluation worker (not yet wired/deployed)
- **`scripts/`** — dev-only CLI helpers (`dev-mark-submission.mjs`, refuses to run outside `yaxora-development`)
- **`0010_lock_public_access.sql`** — intentionally kept **outside** `supabase/migrations/` until ready
- **`SUPABASE_DATABASE_REPORT.md`** — full live schema & RLS inspection report
- **`YAXORA_DATABASE_STRUCTURE.md`** — database structure specification

> **Note:** Next.js App Router API routes (`src/app/api/*` and `src/app/auth/callback`) remain inside `src/app/` so Next.js builds and deploys cleanly on Vercel without breaking routes or imports.
