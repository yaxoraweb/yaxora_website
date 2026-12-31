# YAXORA Website — Current Build & Architecture Reference

> **Purpose:** Complete, factual handoff document describing everything currently implemented in `yaxora-website` — routes, layouts, sections, components, business rules, content data files, database migrations, and current stubs/unimplemented routes.

---

## 1. Tech Stack & Conventions

- **Framework:** Next.js `16.5.0` (App Router, Turbopack)
- **UI & Styling:** React `19.3.1`, TypeScript (`tsc --noEmit`), Tailwind CSS v4 (`@tailwindcss/postcss`), `clsx` + `tailwind-merge` (`src/lib/utils.ts`)
- **Animation & Icons:** `framer-motion` `^14.14.0`, `lucide-react` `^1.87.0`
- **Forms & Validation:** `react-hook-form` `^7.92.0`, `@hookform/resolvers` `^7.0.10`, `zod` `^4.6.7`
- **Auth & DB Client:** `@supabase/ssr` + `@supabase/supabase-js` (`src/lib/supabase/client.ts`, `src/lib/supabase/server.ts`)
- **Repository:** `https://github.com/yaxoraweb/yaxora_website.git` (branch `main`, local author `yaxoraweb <yaxoraweb@gmail.com>`)
- **Scripts (`package.json`):** `dev` (`next dev --turbopack`), `build` (`next build`), `start` (`next start`), `typecheck` (`tsc --noEmit`), `lint` (`next lint` — unconfigured in Next.js 16; no `eslint.config.*` in repo)

---

## 2. Design System & Global Tokens

Defined in `src/app/layout.tsx` and `src/app/globals.css`:

- **Fonts (`next/font/google`):**
  - `--font-sans`: `Geist` (headings & UI body)
  - `--font-mono`: `Geist_Mono` (IDs, certificate codes, step numbers, repo URLs, metadata chips)
  - `--font-accent`: `Instrument_Serif` italic (`400`, used for one coral accent word in hero/page headings)
  - **Logo Wordmark:** `Tan Mignon` via inline SVG component `YaxoraLogo` (`src/components/yaxora-logo.tsx`) — never used for body or headings.
- **Colors:**
  - Page cream background: `#FFF9F6`
  - Dashboard canvas: `#F8F5F1`
  - Card surface: `#FFFFFF`
  - Primary text / dark ink: `#222222`
  - Secondary text: `#6B655F`
  - Borders: `#E4DED7`
  - Subtle surface: `#F6F1EC`
  - Coral (primary CTA / action): `#FF7448` (hover `#E85C30`, light `#FF9B78`, tint `#FFE4D8`) — use dark `#222222` text on coral buttons in `/dashboard` and `/verify`
  - Periwinkle (highlight / seal / emphasis): `#5468C4` (dark `#39428F`, tint `#D3E1FF`, alt tint `#E8EFFF`)
  - Semantic: Success `#5A8A6B`, Warning `#D9A441`, Error `#B23A2E`
- **Layout & Utility Conventions:**
  - Standard section eyebrow style: `text-sm font-bold uppercase tracking-[0.14em] text-[#5468C4] sm:text-base`
  - Standard marketing container: `mx-auto w-full max-w-[1320px] px-4 sm:px-6`
  - Architectural grid background: `.bg-yaxora-grid` (`64px × 64px` subtle grid)
  - Thin custom scrollbar: `.yaxora-scroll` (`6px` rounded `#D8D1C9` thumb)
  - Pure-CSS hero/login orbit animation keyframes: `yaxora-orbit-streak`, `yaxora-orbit-dot` (hidden under `prefers-reduced-motion`)
  - `prefers-reduced-motion` is respected across all Framer Motion and CSS animations.

---

## 3. Routes Inventory

### Implemented Routes (24 built paths)

| Route | File | Type | Purpose |
|---|---|---|---|
| `/` | `src/app/(marketing)/page.tsx` | Static | Main YAXORA homepage with 3D blueprint hero & orbiting ring |
| `/internships` | `src/app/(marketing)/internships/page.tsx` | Static | Virtual internships overview, catalogue, structure, and process |
| `/internships/[domain]` | `src/app/(marketing)/internships/[domain]/page.tsx` | SSG (8 paths) | Split-pane domain program page with duration selector, curriculum, and static confirmation sheet |
| `/register` | `src/app/(marketing)/register/page.tsx` | Static (client flow) | Split-pane registration flow with 14-day IST calendar picker, referral code, and Enrollment Pass confirmation |
| `/academy` | `src/app/(marketing)/academy/page.tsx` | Static | YAXORA Academy announcement & waitlist (live batch courses, 45 days, ₹4,999, opening soon) |
| `/about` | `src/app/(marketing)/about/page.tsx` | Static | About YAXORA page (mission, principles, promises, light scroll experience) |
| `/verify` | `src/app/(marketing)/verify/page.tsx` | Static | Public certificate ID entry with living guilloche `<CertificateSeal />` |
| `/verify/[certificateId]` | `src/app/(marketing)/verify/[certificateId]/page.tsx` | Dynamic (`noindex`) | Verification result states (verified, revoked, not found, error, loading) + A4 preview & QR code |
| `/login` | `src/app/(auth)/login/page.tsx` | Dynamic | 2-column split login/signup/reset page with animated 3D blueprint illustration |
| `/onboarding` | `src/app/(auth)/onboarding/page.tsx` | Dynamic | Post-signup student profile completion |
| `/auth/callback` | `src/app/auth/callback/route.ts` | Route Handler | Supabase OAuth / email verification callback |
| `/dashboard` | `src/app/dashboard/page.tsx` | Static (`noindex`) | Student dashboard Overview (welcome, hero next step with progress bars, contextual milestone strip, glance metrics, quick links) |
| `/dashboard/internship` | `src/app/dashboard/internship/page.tsx` | Static (`noindex`) | Active internship timeline & 5-step flow (Offer Letter → LinkedIn Post → Projects → Payment → Certificate) |
| `/dashboard/internship/[enrollmentId]/projects/[projectId]` | `src/app/dashboard/internship/[enrollmentId]/projects/[projectId]/page.tsx` | Dynamic (`noindex`) | Project detail page with `Brief \| Submission \| Evaluation` tabs, per-project starter repo, and cumulative stack |
| `/dashboard/certificates` | `src/app/dashboard/certificates/page.tsx` | Static (`noindex`) | Current enrollment certificate status & past issued certificates grid |
| `/dashboard/certificates/[enrollmentId]` | `src/app/dashboard/certificates/[enrollmentId]/page.tsx` | Dynamic (`noindex`) | 2-column certificate checkout & release summary (switches to A4 `<CertificatePreview />` when ready) |
| `/dashboard/profile` | `src/app/dashboard/profile/page.tsx` | Static (`noindex`) | Student details & editable certificate recipient name |
| `/dashboard/help` | `src/app/dashboard/help/page.tsx` | Static (`noindex`) | Plain-language program rules & FAQ |

### Linked Routes NOT Yet Built

- `/terms`, `/privacy`, `/refund-policy`

---

## 4. Global Navigation & Footer

### `Navbar` (`src/components/marketing/navbar.tsx`)
Sticky top pill bar (`sticky top-0 z-50`):
- **Brand Logo:** `<Link href="/">` (`YaxoraLogo`)
- **Desktop Dropdowns (`NAV_GROUPS`):**
  1. **Internships:** `Explore internships` → `/internships#exploreinternship`, `Duration & tiers` → `/internships#internshipstructure`, `How it works` → `/internships#howitworks`
  2. **Ecosystem:** `YAXORA Academy` (badge `Soon`) → `/academy`, `About YAXORA` (`"Our mission and principles."`) → `/about`
  3. **Support:** `FAQ` → `/#faq`, `Contact us` → `/#contact`
- **Right Actions:**
  - **Dashboard Icon Button:** Circular `40×40` coral-tinted `LayoutGrid` button → `/dashboard` (tooltip `"Dashboard"`)
  - **Verify Certificate Seal Button:** Circular `40×40` periwinkle-tinted button with custom `23px` rosette ribbon wax-seal SVG → `/verify` (tooltip `"Verify a certificate"`)
  - **Auth Link:** `Sign In` → `/login` (switches to `Dashboard` → `/dashboard` when Supabase session is active)
  - **Mobile Drawer:** Includes all 3 nav groups, a **Dashboard** button (when signed out), and full-width `Sign In` / `Dashboard` CTA.

### `Footer` (`src/components/marketing/footer.tsx` + `src/content/footer.ts`)
Rendered on marketing pages (`bg-[#F6F1EC]`): Navigation links, Policy links, Contact links, Tagline, copyright, and clipped bottom `YaxoraLogo`.

---

## 5. Marketing Pages Summary

### 5.1 Homepage (`/`)
- **`HeroSection` (`src/components/marketing/hero-section.tsx`):**
  - Left column: badge, H1 `"Practical experience. Built by you."`, subtext, **`Explore Internships`** (`/internships`) and **`Learn About YAXORA`** (`/about`) CTAs.
  - Right column: transparent 3D blueprint illustration (`public/images/hero-blueprint-3d.png`, `886×674`) with subtle 3D hover tilt/lift and `<HeroOrbit />` (`src/components/marketing/hero-orbit.tsx`) rendering one `#5468C4` blue and one opposite `#FF7448` coral orbiting streak masked behind the laptop, glass panel, books, and certificate scroll (pure CSS keyframes).
  - Bottom cue: clean `SCROLL TO EXPLORE ↓` text.
- **`WhyYaxoraSection` (`#why-yaxora`):** 4 numbered pillars + student illustration.
- **`InternshipFieldsSection`:** 8 expanding desktop cards / mobile accordion from `src/content/internshipFields.ts`:
  - `01` Full Stack Development, `02` Web Development, `03` Data Science & Analytics, `04` AI & Machine Learning, `05` Agentic AI, `06` Cybersecurity, `07` **Mobile App Development** (route slug remains `mobile-development`), `08` DevOps.
- **`AcademyPreviewSection` (`src/content/academyPreview.ts`):** Pinned scroll stage updated to remove `1:1` / personal mentoring wording (`Structured courses`, `Live batch sessions`, `Focused workshops`, `Batch mentoring`); CTA links to `/academy?join=1`.
- **`FaqSection` (`#faq`, `src/content/faq.ts`):** Dynamic `FAQPage` JSON-LD + 8 accordion items aligned with Academy live-batch facts.
- **`ContactSection` (`#contact`):** React Hook Form + Zod contact form backed by `src/lib/contact.ts` stub.

### 5.2 Internships (`/internships`), Domain Programs (`/internships/[domain]`), & Registration (`/register`)
- **`/internships`:** `InternshipsHero`, `InternshipsCatalogue` (8 field cards with `?plan=` persistence), `InternshipStructure` (6-level ladder + 6 plan cards `₹199`–`₹1,999`), `HowItWorksSection` (5 fanned cards).
- **`/internships/[domain]`:** Viewport-locked split pane (`lg:h-dvh lg:overflow-hidden`) with independent left scroll (`.yaxora-scroll`), minimal 6-tile duration selector (`Most popular` on `60`, `Most value` on `180`), `Starts: Pick your date`, static right confirmation sheet with **Every internship includes**, and `replace` history navigation to `/register`.
- **`/register`:** Matching split pane, Monday–Sunday 14-day IST calendar picker (`src/lib/dates.ts`), `"Have a referral code?"` collapsible section with inset focus ring, `sessionStorage` draft persistence, and light animated **Enrollment Pass** confirmation ticket.
- **`FieldPickerDialog`:** Centered desktop modal / mobile bottom sheet for switching fields with focus trap, Escape-to-close, scroll lock, and `replaceHistory`.

### 5.3 Academy (`/academy`)
- Components under `src/components/academy/` + copy in `src/content/academyPage.ts`:
  - `academy-hero.tsx`, `academy-facts-section.tsx`, `academy-path-section.tsx` (45-day live path), `academy-vote-section.tsx` (course picker including `Mobile App Development`), `academy-opinion-section.tsx`, `academy-faq-section.tsx`, `academy-closing-cta.tsx`, `waitlist-dialog.tsx` (2-step modal/sheet).
- Server/validation layer: `src/lib/waitlist.ts`, `src/lib/validations/waitlist.ts`, SQL migration `supabase/migrations/001_academy_waitlist.sql` (RLS: anonymous insert only; shows preview message if Supabase is not configured).
- Facts strictly enforced: live online batch-wise sessions (not pre-recorded, not 1:1), 45 days, ₹4,999, opening soon.

### 5.4 About (`/about`)
- Components: `src/components/about/about-showcase.tsx`, copy in `src/content/aboutPage.ts`.
- Light, flat, scroll-animated showcase covering mission, principles, what we do (Internships & Academy), who it's for, promises, and ecosystem strip (`Now: Internships · Next: Academy · Later: Community`). No dark theme, no ZINLU line, no support email on page.

### 5.5 Certificate Verification (`/verify` & `/verify/[certificateId]`)
- Frontend-only registry with `src/lib/certificates.ts` (typed union: `verified | revoked | not_found | error`) and pure-TS QR encoder `src/lib/qr.ts`.
- Components under `src/components/verify/`:
  - `certificate-seal.tsx` — Deterministic guilloche SVG rosette derived from certificate ID hash (`default`, `draw`, `loading`, `revoked`).
  - `certificate-qr.tsx` — Renders scannable QR pointing to `NEXT_PUBLIC_SITE_URL/verify/{id}` (defaults to `https://yaxora.in/verify/{id}`).
  - `certificate-preview.tsx` — A4 landscape HTML certificate preview with lightbox enlargement.
  - `verify-entry-client.tsx` — Segmented `YX-##-####-####` input (accepts pasted IDs, auto-formats) with live seal preview.
  - `verify-result-client.tsx` — Handles loading, verified, revoked, not found, and error states with `noindex`.
- Mock IDs: `YX-26-7K4M-9QXD` (verified), `YX-26-3HWT-6PNB` (revoked), `YX-26-ERRR-2222` (error), anything else (not found).

---

## 6. Auth & Onboarding (`/login`, `/onboarding`, `/auth/callback`)

- **`/login` (`src/app/(auth)/login/page.tsx`):** 2-column split layout with `<AuthForm />` on the left and `<LoginVisual />` (`src/components/auth/login-visual.tsx` + `public/images/login-blueprint-3d.png`, `859×674`, dual-color orbiting ring, hover tilt) on the right.
- **`/onboarding` (`src/app/(auth)/onboarding/page.tsx`):** Post-signup student profile completion form (works in preview mode when Supabase isn't configured).

---

## 7. Student Dashboard (`/dashboard`)

Frontend-only portal with mock data and a **development-only state/plan switcher** (`DevStateSwitcher`, visible when `NODE_ENV !== "production"`).

### 7.1 Rules Engine & Data Layer (`src/lib/dashboard/`)
- **`types.ts`** — Typed models for enrollments, projects (`starterRepoUrl` per project), submissions, evaluations, certificates, profile, and all 13 enrollment states (+ `loading` & `error`).
- **`rules.ts`** — Single pure function `deriveEnrollmentState(enrollment, todayIst)` enforcing:
  - Plan theme orders: `15d: T1, T2` · `30d: T3, T4` · `45d: T2, T3, T4` · `60d: T4, T5, T6` · `90d: T5, T6, T1, T2` · `180d: T6, T1, T2, T3, T4, T5`
  - Sequential project unlocking (previous project must pass)
  - One active internship slot (frees when all projects pass or closed incomplete)
  - 3-day grace window (`endDate + 3 days`, end of day `23:59 IST`); in-time submissions still count if evaluated later
  - Payment opens only after all projects pass (**no payment deadline**)
  - Certificate unlocks only when **paid AND end date has arrived**
- **`mock-data.ts`** — Sample enrollments grounded in `Project Details 15.md` / `Project Details 30.md` for `T1`–`T4` (cumulative stacks per tier; `T5`/`T6` marked as placeholders pending curriculum specs). Each project has its own `starterRepoUrl`.
- **`index.ts`** — Typed async API layer ready to replace with real backend endpoints.
- **Current default preview mode in `dashboard-provider.tsx`:** `"payment_due"` (all 3/3 projects passed, ₹799 checkout open).

### 7.2 Shell & Shared Components (`src/components/dashboard/`)
- **`dashboard-shell.tsx`** — Rock-solid fixed white sidebar (`lg:h-dvh lg:overflow-hidden`, independently scrolling main column `.yaxora-scroll` so sidebar never shifts) grouped into **Start** (`Overview`, `Profile 100%`) and **Program** (`Internship`, `Certificates`, `Help` — no Academy item), `/verify` shortcut, pinned profile card, and 5-item mobile bottom nav bar.
- **`timeline-dimension.tsx`** — Segmented visual timeline bar with ruler ticks, shaded `+3d grace` zone, live status pill, legend, and 4 aligned milestone tiles (`Start`, `Today (IST)`, `End date`, `Final submit`).
- **`build-sheet-journey.tsx`** — Exact 5-step Internship flow with all eyebrows aligned on `px-5 sm:px-6`:
  1. `01 · Offer Letter` (status, ref, start/end/final submission dates)
  2. `02 · LinkedIn Post` (optional copyable caption inside card; never blocks any step)
  3. `03 · Projects` (**Project modules** — standalone white cards in 2-col grid, no outer wrapper box; each shows theme badge, code, status pill, status dot, 3 inset stat tiles, per-project **starter repo** link, and always-clickable **View details** / **Open brief** button)
  4. `04 · Payment` (side-by-side card with fee, status, no-deadline rule, action)
  5. `05 · Certificate` (side-by-side card with release date, status, action)
- **`linkedin-share.tsx`**, **`status-badge.tsx`**, **`dashboard-feedback.tsx`**, **`dashboard-provider.tsx`**, **`dev-state-switcher.tsx`**.

### 7.3 Dashboard Routes (`src/app/dashboard/`)
- `/dashboard` — Calm `Welcome, [First Name]` header, coral-tinted primary action card with right-aligned CTA and dual inline progress bars, contextual milestone strip (Offer letter / Up next project / Payment / Certificate — no global starter repo button), 3-column glance metrics, and 3-column operational row (Modules quick list, Certificate status, Key dates IST).
- `/dashboard/internship` — Header + `<TimelineDimension />` + 5-step `<BuildSheetJourney />`.
- `/dashboard/internship/[enrollmentId]/projects/[projectId]` — `Brief | Submission | Evaluation` tabs with **Starter repository** section, cumulative stack, requirements + evidence hints, GitHub URL submission form, and requirement-level feedback (wrapped in `Suspense`).
- `/dashboard/certificates` — Current enrollment certificate card + past sample certificates grid.
- `/dashboard/certificates/[enrollmentId]` — Full 2-column **Checkout & release** page (Recipient Name with edit link, Projects Included recap, 3 inclusion tiles, sticky itemized Order Summary with `Pay ₹799 (mock)` / retry / processing / paid states); switches to full A4 `<CertificatePreview />` + Print/PDF + public `/verify` link when ready.
- `/dashboard/profile` — Student details and editable certificate recipient name.
- `/dashboard/help` — Plain-language program rules & FAQ.

---

## 8. Content & Lib Quick Map

### Content (`src/content/`)
`internshipFields.ts` · `plans.ts` · `tiers.ts` · `howItWorks.ts` · `internshipsPage.ts` · `programPage.ts` · `programProjects.ts` · `registerPage.ts` · `fieldPicker.ts` · `academyPreview.ts` · `academyPage.ts` · `aboutPage.ts` · `faq.ts` · `contact.ts` · `footer.ts`

### Lib (`src/lib/`)
- `dates.ts` — IST (`Asia/Kolkata`) date helpers (`getTodayIst`, `addDaysToIsoDate`, `computeEndDate`, `formatDisplayDate`, `getStartDateOptions`)
- `dashboard/` — `types.ts`, `rules.ts`, `mock-data.ts`, `index.ts`
- `certificates.ts` & `qr.ts` — Certificate verification types/mock records & pure-TS QR SVG encoder
- `enrollment.ts`, `referral.ts`, `contact.ts`, `waitlist.ts` — Service helpers & stubs
- `validations/auth.ts`, `validations/waitlist.ts` — Zod validation schemas
- `supabase/client.ts` & `server.ts` — Supabase SSR helpers
- `utils.ts` — `cn()` class merge helper

### Migrations & Reference Docs
- `supabase/migrations/001_academy_waitlist.sql` — Waitlist table + RLS + check constraints
- `Project Details/Project Details 15.md` & `Project Details 30.md` — Source project briefs for `T1`–`T4`
