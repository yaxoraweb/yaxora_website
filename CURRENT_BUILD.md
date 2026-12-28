# YAXORA Website — Current Build & Architecture Reference

> **Purpose:** Complete, factual handoff document describing everything currently implemented in `yaxora-website` — routes, layouts, sections, components, every button/interactive link, content data files, and current stubs/unimplemented routes.

---

## 1. Tech Stack & Conventions

- **Framework:** Next.js `16.5.0` (App Router, Turbopack)
- **UI & Styling:** React `19.3.1`, TypeScript (`tsc --noEmit`), Tailwind CSS v4 (`@tailwindcss/postcss`), `clsx` + `tailwind-merge` (`src/lib/utils.ts`)
- **Animation & Icons:** `framer-motion` `^14.14.0`, `lucide-react` `^1.87.0`
- **Forms & Validation:** `react-hook-form` `^7.92.0`, `@hookform/resolvers` `^7.0.10`, `zod` `^4.6.7`
- **Auth Client:** `@supabase/ssr` + `@supabase/supabase-js` (`src/lib/supabase/client.ts`, `src/lib/supabase/server.ts`)
- **Scripts (`package.json`):** `dev` (`next dev --turbopack`), `build` (`next build`), `start` (`next start`), `typecheck` (`tsc --noEmit`), `lint` (`next lint`, unconfigured in Next.js 16)

---

## 2. Design System & Global Tokens

Defined in `src/app/layout.tsx` and `src/app/globals.css`:

- **Fonts (`next/font/google`):**
  - `--font-sans`: `Geist` (headings & UI body)
  - `--font-mono`: `Geist_Mono` (step numbers, tags, metadata chips, repo URLs)
  - `--font-accent`: `Instrument_Serif` italic (`400`, used for single coral accent words in hero H1s)
  - **Logo Wordmark:** `Tan Mignon` via inline SVG component `YaxoraLogo` (`src/components/yaxora-logo.tsx`) — never used for body or headings.
- **Colors:**
  - Page cream background: `#FFF9F6`
  - Card surface: `#FFFFFF`
  - Primary text / dark surface: `#222222`
  - Secondary text: `#6B655F`
  - Borders: `#E4DED7`
  - Subtle section surface: `#F6F1EC`
  - Coral (primary CTA / action): `#FF7448` (hover `#E85C30`, light `#FF9B78`, tint `#FFE4D8`)
  - Periwinkle (highlight / info): `#5468C4` (dark `#39428F`, tint `#D3E1FF`, alt tint `#E8EFFF`)
  - Semantic: Success `#5A8A6B`, Warning `#D9A441`, Error `#B23A2E`
- **Layout & Spacing Conventions:**
  - Standard section eyebrow style (match across every page): `text-sm font-bold uppercase tracking-[0.14em] text-[#5468C4] sm:text-base`
  - Standard container width across marketing navbar, sections, and footer: `mx-auto w-full max-w-[1320px] px-4 sm:px-6`
  - Architectural grid background utility: `.bg-yaxora-grid` (`64px × 64px` subtle grid in `src/app/globals.css`)
  - Thin custom scrollbar utility: `.yaxora-scroll` (`6px` rounded `#D8D1C9` thumb for independent split-pane scroll containers in `src/app/globals.css`)
  - Anchor offset for sticky navbar: `scroll-mt-[92px]` (or `scroll-mt-24`)
  - `prefers-reduced-motion` is respected across all Framer Motion animations via `useReducedMotion()`.

---

## 3. Routes Inventory

### Implemented Routes

| Route | File | Type | Purpose |
|---|---|---|---|
| `/` | `src/app/(marketing)/page.tsx` | Static | Main YAXORA homepage |
| `/internships` | `src/app/(marketing)/internships/page.tsx` | Static | Virtual internships overview, catalogue, structure, and process |
| `/internships/[domain]` | `src/app/(marketing)/internships/[domain]/page.tsx` | SSG (8 paths) | Split-pane domain program page with duration selector, project curriculum, and static confirmation sheet |
| `/register` | `src/app/(marketing)/register/page.tsx` | Static (client flow) | Split-pane registration flow with 14-day calendar picker, referral code, static summary/CTA sheet, and animated Enrollment Pass confirmation |
| `/login` | `src/app/(auth)/login/page.tsx` | Dynamic | Student sign-in, sign-up, and password reset |
| `/onboarding` | `src/app/(auth)/onboarding/page.tsx` | Dynamic | Post-signup student profile completion |
| `/auth/callback` | `src/app/auth/callback/route.ts` | Route Handler | Supabase OAuth / email verification callback |

### Linked Routes NOT Yet Built (Do Not Assume They Exist)

These destinations are intentionally linked from the UI as placeholders for upcoming phases:
- `/academy` and `/academy?interest=...`
- `/about`
- `/verify`
- `/dashboard`
- `/terms`, `/privacy`, `/refund-policy`

---

## 4. Global Navigation & Footer

### `Navbar` (`src/components/marketing/navbar.tsx`)
Sticky top pill bar (`sticky top-0 z-50`), rendered on `/` and `/internships`.

- **Brand Logo:** `<Link href="/">` (`YaxoraLogo`)
- **Desktop Dropdown Buttons (`NAV_GROUPS`):**
  1. **Internships** button (toggles dropdown):
     - `Explore internships` → `/internships#exploreinternship`
     - `Duration & tiers` → `/internships#internshipstructure`
     - `How it works` → `/internships#howitworks`
  2. **Ecosystem** button (toggles dropdown):
     - `YAXORA Academy` (badge: `Soon`) → `/academy`
     - `About YAXORA` → `/#about`
  3. **Support** button (toggles dropdown):
     - `FAQ` → `/#faq`
     - `Contact us` → `/#contact`
- **Right Action Controls:**
  - **Shield Icon Link** → `/verify` (`aria-label="Verify a certificate"`, hover/focus tooltip `"Verify a certificate"`)
  - **Auth Link** → `/login` labeled `Sign In` (automatically switches to `Dashboard` → `/dashboard` when Supabase session is active)
  - **Mobile Menu Toggle Button** (`lg:hidden`): opens/closes `#mobile-nav-menu` containing all 3 nav groups and a full-width coral `Sign In` / `Dashboard` button at the bottom.

### `Footer` (`src/components/marketing/footer.tsx` + `src/content/footer.ts`)
Rendered at the bottom of `/` and `/internships` (`bg-[#F6F1EC]`):

- **Column 1 — Navigation (`FOOTER_NAVIGATION_LINKS`):**
  - `Home` → `/`
  - `Internships` → `/internships`
  - `Academy` → `/academy`
  - `About` → `/about`
  - `FAQ` → `/#faq`
  - `Verify Certificate` → `/verify`
- **Column 2 — Policies (`FOOTER_POLICY_LINKS`):**
  - `Terms & Conditions` → `/terms`
  - `Privacy Policy` → `/privacy`
  - `Refund Policy` → `/refund-policy`
- **Column 3 — Contact (`FOOTER_CONNECT_LINKS`):**
  - `Instagram` → `https://instagram.com` (`target="_blank" rel="noopener noreferrer"`, TODO placeholder)
  - `Mail` → `mailto:support@yaxora.in` (TODO placeholder)
- **Column 4 — Tagline (`FOOTER_TAGLINE`):**
  - `"A student ecosystem for learning by doing."` + supporting copy
- **Bottom:** `© YAXORA. All rights reserved.` + giant clipped `YaxoraLogo` SVG (`aria-hidden="true"` + `sr-only` `"YAXORA"`).

---

## 5. Page 1: Homepage (`/`)

Rendered by `src/app/(marketing)/page.tsx` in the following top-to-bottom order:

### 5.1 `HeroSection` (`src/components/marketing/hero-section.tsx`)
Wrapped with `Navbar` inside `.bg-yaxora-grid` with a bottom fade to `#FFF9F6`.
- **Copy:** Badge `"Virtual internships for students in India"`, H1 `"Practical experience. Built by you."` (`you.` in italic coral `Instrument_Serif`), subtext explaining project-based internships.
- **Buttons:**
  - `Explore Internships` (coral primary pill) → `/internships`
  - `Learn About YAXORA` (white bordered pill) → `/about`
- **Right Column:** Static Requirement Assessment preview card (`github.com/student/yaxora-project`, `Req 01 MET`, `Req 02 MET`, `Req 03 VERIFIED`, `"Verifiable Certificate · Payable only after passing"`, `"No starter templates"`).

### 5.2 `WhyYaxoraSection` (`src/components/marketing/why-yaxora-section.tsx`)
- **Anchor:** `#why-yaxora`
- **Left Column:** Eyebrow `WHY YAXORA`, H2 `"Experience that comes from doing."`, student illustration (`/images/why-yaxora-students.png`).
- **Right Column:** White card with 4 numbered pillars (`01` A brief, not a tutorial; `02` Requirement-based assessment; `03` A path that grows with you; `04` Work you can demonstrate).
- **Buttons:** None (informational section).

### 5.3 `InternshipFieldsSection` (`src/components/marketing/internship-fields-section.tsx` + `src/content/internshipFields.ts`)
- **Copy:** Eyebrow `INTERNSHIP FIELDS`, H2 `"Choose a field that matches your goals and build a project that proves your skills"` (`skills` in `#D3E1FF` pill).
- **Header CTA Button:** `Browse all internships` → `/internships`
- **Desktop (`>=1024px`) Expanding Accordion:** 8 cards (`01` Full Stack Development, `02` Web Development, `03` Data Science & Analytics, `04` AI & Machine Learning, `05` Agentic AI, `06` Cybersecurity, `07` Mobile App Development, `08` DevOps).
  - Each card header is a `<button>` (`aria-expanded`, `aria-controls`) supporting click, hover (120ms intent delay), and Left/Right arrow keyboard navigation.
  - Pure `flex-grow` transition (`680ms`); active card (`#D3E1FF`) reveals icon, title, 2-sentence description, 4 focus-area chips, and an **`Explore {field.name}`** coral pill link → `/internships/{slug}`.
- **Mobile (`<1024px`) Vertical Accordion:** Single-column stacked `<button>` headers with chevrons and `Explore {field.name}` links inside the expanded panel.

### 5.4 `AcademyPreviewSection` (`src/components/marketing/academy-preview-section.tsx` + `src/content/academyPreview.ts`)
- **Status flag:** `academyStatus = "soon"` (single source controlling badge & CTA text).
- **Desktop (`>=768px`) Pinned Scroll Stage:** `useScroll` track (`CARDS = 4`, `STEPS_PER_CARD = 5`, `STEP_PX = 100`) over `.bg-yaxora-grid` with 8 decorative coral `+` marks.
  - Opening view: `"Opening soon"` pill, `YAXORA ACADEMY`, H2 `"Learn the skill first. Then prove it with a real project."`, `"Scroll to explore"`.
  - Scrolling fans 4 cards (`Structured courses`, `1:1 learning`, `Focused workshops`, `Personal mentoring`) into place; hovering/focusing a completed card lifts it to the front.
  - **CTA Button:** Only the 4th card (`Personal mentoring`) renders the CTA pill **`Join the waitlist`** → `/academy?interest=mentoring`.
- **Mobile (`<768px`):** Unpinned vertical stack of the heading + 4 cards.

### 5.5 `FaqSection` (`src/components/marketing/faq-section.tsx` + `src/content/faq.ts`)
- **Anchor:** `#faq` (`scroll-mt-[92px]`)
- **JSON-LD:** Outputs `FAQPage` schema generated dynamically from `FAQ_ITEMS`, `INTERNSHIP_PLANS`, and `academyStatus`.
- **Left Column:** Sticky visual card (`/images/faq-students.png`), caption, and **`Explore Internships`** coral pill button → `/internships`.
- **Right Column:** H2 `"Frequently Asked Questions"` + 8 accordion `<button>` rows (`grid-template-rows: 0fr -> 1fr`, one open at a time, none open by default). Inline links inside answers:
  - Q5 (`How much does the certificate cost?`): `Duration & tiers` → `/internships#internshipstructure`
  - Q7 (`What is YAXORA Academy?`): `join the waitlist` → `/academy`
  - Q8 (`How can my certificate be verified?`): `public certificate verification page` → `/verify`

### 5.6 `ContactSection` (`src/components/marketing/contact-section.tsx` + `src/content/contact.ts` + `src/lib/contact.ts`)
- **Anchor:** `#contact` (`scroll-mt-[92px]`)
- **Left Column:** Eyebrow `CONTACT`, H2 `"Have a question?"`, supporting copy. (`supportEmail` and `socialLinks` are currently empty `TODO` values, so no direct contact links render yet.)
- **Right Column Form (React Hook Form + Zod):**
  - Fields: `Name` (min 2), `Email` (valid email), `Subject` (min 3), `Message` (10–2000 chars), plus visually hidden `website` honeypot.
  - Validation mode: `onBlur` + `onSubmit`.
  - **Buttons & States:**
    - `Send message` coral pill submit button (shows spinner + `"Sending..."` while submitting via `submitContactMessage` 800ms stub in `src/lib/contact.ts`).
    - Success state replaces form with confirmation and a **`Send another message`** reset button.
    - Error state displays alert banner above button while preserving inputs.

---

## 6. Page 2: Internships Page (`/internships`)

Rendered by `src/app/(marketing)/internships/page.tsx` with `ItemList` + `BreadcrumbList` JSON-LD, `Navbar`, and `Footer`.

### 6.1 `InternshipsHero` (`src/components/internships/internships-hero.tsx`)
- **Background:** `.bg-yaxora-grid` (`min-h-[calc(100svh-84px)]`, centered vertically).
- **Left Column:** Pill `"Project-based virtual internships"`, H1 `"Pick a field. Build real projects."` (`projects.` in italic coral `Instrument_Serif`), intro paragraph. (No jump buttons in hero.)
- **Right Column Card (`Program Overview`):** `"Pay after passing"` pill, 3 computed metrics (`8 Fields`, `6 Levels`, `15–180 Days`), and 5 traits including `"Starter repository provided with setup guide"`.

### 6.2 `InternshipsCatalogue` (`src/components/internships/internships-catalogue.tsx`)
- **Anchor:** `#exploreinternship` (`scroll-mt-[92px]`)
- **URL Param Handling (`useSearchParams`):** If `?plan={days}` is a valid plan (`15|30|45|60|90|180`), displays `"Selected plan: {days} days"` pill with a **`Clear selected plan` (`X`)** button, and appends `?plan={days}` to every field card link.
- **8 Field Cards (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3`):**
  - Each entire card is a `<Link>` → `/internships/{slug}` (or `/internships/{slug}?plan={days}`).
  - Top: title, circular arrow icon, 4-line clamped description.
  - Bottom footer band: alternates across YAXORA tints (`#FFE4D8`, `#D3E1FF`, `#F6F1EC`) and inline SVG patterns (`diamonds`, `dots`, `chevrons`, `rings`, `grid`, `stripes`) so adjacent cards do not repeat the same pattern; displays category, `15–180 DAYS`, and 2 focus-area chips.

### 6.3 `InternshipStructure` (`src/components/internships/internship-structure.tsx` + `src/content/tiers.ts` + `src/content/plans.ts`)
- **Anchor:** `#internshipstructure` (`scroll-mt-[92px]`)
- **Part A — 6-Level Ascending Ladder (`01`–`06`):**
  - Desktop (`>=768px`): 6 ascending columns (`Beginner`, `Intermediate`, `Advanced`, `Advanced+`, `Expert`, `Capstone`) with `Flag` icon on `06`.
  - Hovering or focusing any column reveals a smooth (`450ms`) pop-up card above it showing **Concepts combined** and **Requirements** from `tiers.ts`.
  - Mobile (`<768px`): Indented vertical staircase of the 6 levels.
- **Part B — 6 Duration Plan Cards (`15`, `30`, `45`, `60`, `90`, `180 days`):**
  - Each card shows `Layers` + `{n} levels`, big duration number, animated 6-bar mini ladder, level range (`Beginner to ...`), project count & pace (`{projects} projects · about {paceDays} days each`), certificate fee (`₹199` to `₹1,999`), and a `"Full path"` badge on `180 days`.
  - Hovering or focusing a duration card on desktop/tablet reveals a smooth (`450ms`) pop-up card above it summarizing **Projects** and **Difficulty covered**.
  - **Button:** **`Choose a field with this plan`** — updates URL to `/internships?plan={days}` (`router.replace` without jump) and smooth-scrolls up to `#exploreinternship`.

### 6.4 `HowItWorksSection` (`src/components/internships/how-it-works-section.tsx` + `src/content/howItWorks.ts`)
- **Anchor:** `#howitworks` (`scroll-mt-[92px]`)
- **Container:** Rounded `#D3E1FF` (Periwinkle Highlight) panel with `#39428F` eyebrow `HOW IT WORKS` and full-width H2 `"From choosing a project to proving your work."`.
- **5 Steps (`Step #1` to `Step #5`):**
  1. `Step #1` **Explore & choose** (`#FFE4D8`)
  2. `Step #2` **Build independently** (`#FFFFFF`)
  3. `Step #3` **Submit on GitHub** (`#5468C4`, white text)
  4. `Step #4` **Get assessed & improve** (`#39428F`, white text)
  5. `Step #5` **Get certified** (`#FF7448`, dark text)
- Each card includes a custom inline SVG diagram (`StepDiagram`).
- **Desktop/Tablet (`>=768px`):** 5 fanned, overlapping tilted cards. Hovering or focusing a card (plus Left/Right arrow keys and `Escape`) smoothly straightens it (`0deg`), pops it upward (`-22px`, `scale: 1.06`), and expands its description.
- **Mobile (`<768px`):** Vertical stack of all 5 cards with diagrams and descriptions visible.
- **Footer Note:** `"Start building at zero upfront cost — certification fees apply only once your submission meets all requirements."`

---

## 7. Page 3: Domain Program Pages (`/internships/[domain]`)

Rendered by `src/app/(marketing)/internships/[domain]/page.tsx` (SSG via `generateStaticParams` for all 8 fields) and `ProgramPageClient` (`src/components/internships/program-page-client.tsx`). Includes `BreadcrumbList` JSON-LD and dynamic per-domain SEO metadata.

### Layout & Behavior
- **Desktop (`>=1024px`) Viewport-Locked Split Pane:** Root wrapper uses `lg:h-dvh lg:overflow-hidden`; the **left column** scrolls independently with `.yaxora-scroll` (`lg:h-full lg:overflow-y-auto`), while the **right confirmation sheet** stays completely static. `<Footer />` renders on mobile only (`lg:hidden`) so it never pushes the static CTA off-screen on desktop.
- **URL State:** Syncs selected plan with `?plan={15|30|45|60|90|180}` (`default: 30`), preserves `?ref=`, and supports `?state=blocked` preview override.
- **Clean History Navigation:** Both desktop and mobile Register `<Link>`s use `replace` so pressing **Back** from `/register` goes straight back to `/internships#exploreinternship`. `FieldPickerDialog` also uses `replaceHistory`.

### Left Column Modules (Independent Scroll)
1. **Breadcrumb:** `Internships > {field.name}` (with mobile-only `Change field` button).
2. **Editorial Hero Details Card:** Category badge, `15–180 DAYS` badge, `Track {number}` badge, domain H1, description, 4 focus-area chips, and an integrated 4-cell metadata bar (`Format: Fully online`, `Projects: {n} hands-on`, `Pace: ~{paceDays}d / project`, `Starts: Pick your date`).
3. **Choose Your Duration (`#choose-duration-heading`):**
   - Minimal 6-tile horizontal selector (`15`, `30`, `45`, `60`, `90`, `180` days; `3×2` on mobile) with Framer Motion sliding `#222222` active pill (`layoutId="program-duration-active-pill"`), `tabular-nums` fees, **`Most popular`** label on `60` days (coral accent), and **`Most value`** label on `180` days (periwinkle accent).
   - Full `radiogroup` semantics with arrow-key navigation.
   - Single hairline summary strip underneath with tier badge, 6-segment level progression bar, project count, pace, and `"Pick your start date"`.
   - Uses immediate `animate` (not `whileInView`) so it renders reliably on refresh inside the independent scroll container.
4. **What You'll Build (`#what-youll-build-heading`):** Numbered project cards (`01`, `02`, ...) from `src/content/programProjects.ts` with level chip, pace badge, title, summary, technology chips, concepts combined, and requirements count. (Shows placeholder message for plans without authored project entries yet.)
5. **Mobile-only Included Card (`lg:hidden`):** Divider-styled **Every internship includes** card with Lucide icon badges.

### Right Column — Static Confirmation Sheet (`>=1024px`)
- Divided by crisp horizontal hairlines (`border-b border-[#E4DED7]`):
  1. `Your internship` badge + `Change field` trigger (opens `FieldPickerDialog`), field title, animated certificate fee (`tabular-nums`), and `Pay after pass` badge.
  2. `2×2` snapshot grid (`Duration`, `Projects`, `Levels`, `Pace`).
  3. **Every internship includes** (5 compact icon rows + `0 upfront` tag).
  4. **Pinned Footer CTA:** Full-width coral **`Register for this internship →`** link (or disabled state + `Go to dashboard` link when `hasActiveEnrollment` is true).
- **Mobile (`<1024px`):** Fixed bottom bar displaying `{days} days · {fee}`, `"No upfront fee · Pay after pass"`, and coral `Register →` CTA.

---

## 8. Page 4: Registration Flow (`/register`)

Rendered by `src/app/(marketing)/register/page.tsx` (`robots: noindex, nofollow`) and `RegisterPageClient` (`src/components/internships/register-page-client.tsx`). Uses the same viewport-locked desktop split-pane layout (`lg:h-dvh lg:overflow-hidden`, independent left scroll with `.yaxora-scroll`, static right sheet, footer on mobile only).

### Left Column Steps (Independent Scroll)
- **Header Card:** `Registration` eyebrow, `Confirm your internship` H1, subtitle.
- **Step `01` — Your internship:** Shows selected field/plan with `Change field` (opens `FieldPickerDialog` with `replaceHistory`) and inline duration `<select>`. When `?domain`/`?plan` are missing, renders field & duration dropdowns.
- **Step `02` — Start Date (14-Day Calendar Picker):**
  - Clean **Monday–Sunday month calendar grid** highlighting only the next 14 selectable IST days (`src/lib/dates.ts`) in `#D3E1FF`; dates outside the window are muted and non-interactive.
  - Selected date uses `#222222` dark ink styling; **Today** is marked with a coral dot.
  - Automatically provides prev/next month arrows when the 14-day window crosses a month boundary, plus arrow-key navigation across selectable dates.
  - Includes a running-window summary bar using `AnimatePresence mode="wait"` with a stable key so date updates never cause vertical layout jump.
- **Step `03` — Your details / Sign in:** Displays signed-in Supabase profile details (or sample student details in preview mode when Supabase isn't configured), or a `Continue` link to `/login?next=...` when signed out. Redirects incomplete profiles to `/onboarding?next=...`.
- **Step `04` — Referral code:** Collapsible toggle **`"Have a referral code?"`**, input labeled **`"Referral code"`** with inset periwinkle focus ring (`focus:ring-inset`), uppercase normalization, validation via `src/lib/referral.ts`, applied/invalid feedback, and remove button.
- **Step `05` — Confirm:** Terms & Privacy consent checkbox. On mobile (`<1024px`), also renders the submit button and helper reason.

### Right Column — Static Confirmation Sheet (`>=1024px`)
- Hairline-divided white card: `Your internship` badge + `Pay after pass` badge, field name, animated certificate fee, `2×2` snapshot grid (`Duration`, `Projects`, `Levels`, `Pace`), schedule rows (`Starts`, `Ends`, optional `Referral code`), fee note, and **pinned full-width coral `Confirm and start internship →` CTA** (with disabled reason or spinner while submitting).

### State Persistence & States
- Persists `startDate`, applied `referralCode`, `consentAccepted`, and `idempotencyKey` in `sessionStorage` (`yaxora:register:draft`, 1-hour TTL); cleared on success.
- Recomputes the 14-day IST window on window `focus` in case the tab stays open past midnight IST.
- Supports `?state=signedout|signedin|blocked` overrides in non-production or preview mode.
- **Success State — Animated Enrollment Pass Ticket:**
  - Centered 2-column horizontal boarding-pass ticket with dashed vertical perforation and top/bottom scalloped notches on desktop (stacks on mobile).
  - **Left Panel (Light Editorial Animated Canvas):** Soft `#FFF3EA → #FFFFFF → #ECF1FF` gradient, subtle radial dot-grid pattern, softly drifting coral & periwinkle blur orbs, slow-rotating dashed geometric SVG ring, floating micro-accents, pulsing ripple ring around the `Confirmed · Enrolled` check badge, animated Start → Duration → End gradient timeline line, and fee/referral pills. *(Respects `prefers-reduced-motion`.)*
  - **Right Pass Stub:** `Enrollment Pass` badge, `Track {number}`, field name, `2×2` stat grid, 3-step **What happens next** checklist, full-width coral **`Go to dashboard →`** CTA, and fee note.

---

## 9. Shared Modal: `FieldPickerDialog`

Defined in `src/components/internships/field-picker-dialog.tsx` + `src/content/fieldPicker.ts`.
- Responsive modal dialog (centered on desktop, bottom sheet on mobile) listing all 8 internship fields with icons and one-line descriptions.
- Focus-trapped, Escape-to-close, body-scroll lock, and returns focus to the triggering button on close.
- Supports optional `buildHref` override (used by `/register`) and `replaceHistory` prop so switching fields replaces the current browser history entry instead of stacking stale URLs.

---

## 10. Auth & Onboarding (`/login`, `/onboarding`, `/auth/callback`)

- **`AuthForm` (`src/components/auth/auth-form.tsx`):**
  - Mode switch buttons (`Sign In` / `Create Account`), `Continue with Google` button (Supabase OAuth), email/password inputs with Zod validation (`src/lib/validations/auth.ts`), `Forgot password?` mode, and `next` redirect preservation.
- **`ProfileSetupForm` (`src/components/auth/profile-setup-form.tsx`):**
  - Post-signup onboarding collecting full name, country, student category (`School Student` / `College Student` / `Other`), education level, optional phone number & institution, and conditional field of study (hidden for school students).
  - *Note:* Auth UI is wired to Supabase env vars (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`); when unset, `/onboarding` renders in preview mode without redirecting.

---

## 11. Content Files Quick Map (`src/content/`)

| File | Drives |
|---|---|
| `internshipFields.ts` | 8 internship fields (`number`, `name`, `slug`, `category`, `description`, `focusAreas`, `iconKey`) |
| `plans.ts` | 6 duration plans (`15`–`180` days, `priceInr`, `projects`, `paceDays`, `levelsCovered`, `formatInr`) |
| `tiers.ts` | 6 difficulty tiers (`Beginner`–`Capstone`, `description`, `conceptsCombined`, `requirementsCount`) |
| `howItWorks.ts` | 5 process steps (`Step #1`–`Step #5`, `diagramKey`, colors, resting tilt) |
| `internshipsPage.ts` | Copy constants for `/internships` sections |
| `programPage.ts` | Copy constants for `/internships/[domain]` sections, included items, and confirmation sheet |
| `programProjects.ts` | Domain- and duration-specific project definitions (`PROGRAM_PROJECTS`, `getProgramProjects`) |
| `registerPage.ts` | Copy constants for `/register` steps, referral section (`"Have a referral code?"`), summary sheet, blocked & success states |
| `fieldPicker.ts` | Copy constants for `FieldPickerDialog` |
| `academyPreview.ts` | `academyStatus` (`"soon"`) and 4 Academy cards |
| `faq.ts` | 8 FAQ items (dynamically pulls min/max prices from `plans.ts` and status from `academyPreview.ts`) |
| `contact.ts` | Contact section copy + `supportEmail` / `socialLinks` (TODO) |
| `footer.ts` | Footer navigation, policy, contact links, tagline, copyright |

---

## 12. Lib & Helpers Quick Map (`src/lib/`)

| File | Purpose |
|---|---|
| `dates.ts` | IST (`Asia/Kolkata`) date helpers: `getTodayIst`, `addDaysToIsoDate`, `computeEndDate`, `formatDisplayDate`, `getStartDateOptions` (14-day window) |
| `enrollment.ts` | Enrollment status & submission helpers (`getEnrollmentStatus`, `confirmEnrollment` — currently client stubs ready for backend wiring) |
| `referral.ts` | Referral code normalization, pattern check, and validation (`normalizeReferralCode`, `isValidReferralCodePattern`, `validateReferralCode`) |
| `contact.ts` | Contact form submission stub (`submitContactMessage`) |
| `utils.ts` | `cn()` Tailwind class merge helper |
| `validations/auth.ts` | Zod schemas for login, signup, reset, and onboarding |
| `supabase/client.ts` & `server.ts` | Supabase browser/server client factories and `isSupabaseConfigured()` guard |
