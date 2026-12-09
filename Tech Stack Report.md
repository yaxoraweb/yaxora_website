# Tech Stack Report

# YAXORA Website: Tech Stack Report

Your draft is a strong foundation. I've kept every layer in it and added what a production site still needs: email, bot protection, monitoring, analytics, queues for evaluation jobs and a testing pipeline. I also tightened the GitHub layer to match your evaluation spec.

***

## 1. Guiding principles

* **One codebase.** A single Next.js application with route groups for marketing, auth, student dashboard, admin and verification.
* **TypeScript end to end.** Strict mode, shared types and schema-validated inputs.
* **Server-side trust.** Eligibility, payment confirmation, evaluation and certificate issuance are decided only on the server.
* **Static where possible, dynamic where needed.** Marketing pages are pre-rendered for speed and SEO. The dashboard is dynamic.
* **Right tool per job.** Sanity for editable content, Supabase for real records, Razorpay for money, GitHub for submissions.

***

## 2. Complete stack at a glance

| Layer                    | Technology                                         | Role                                               |
| ------------------------ | -------------------------------------------------- | -------------------------------------------------- |
| Framework                | Next.js (App Router)                               | Pages, routing, server rendering, API routes       |
| Language                 | TypeScript (strict)                                | Type safety across the whole codebase              |
| UI runtime               | React (Server Components)                          | Components, rendering                              |
| Styling                  | Tailwind CSS                                       | Design system and layout                           |
| UI components            | shadcn/ui + Radix UI                               | Accessible dashboard and form components           |
| Animation                | Framer Motion                                      | Scroll reveals, transitions, micro-interactions    |
| Forms and validation     | React Hook Form + Zod                              | Forms, plus one schema shared by client and server |
| CMS                      | Sanity                                             | Marketing, domain and course content               |
| Database                 | Supabase (PostgreSQL)                              | All application data                               |
| Authentication           | Supabase Auth                                      | Email login and Google sign-in                     |
| Background jobs          | Supabase Edge Functions + Queues/Cron              | Evaluation pipeline, retries                       |
| File storage             | Supabase Storage                                   | Certificate PDFs                                   |
| Payments                 | Razorpay                                           | Certificate payments                               |
| GitHub integration       | GitHub REST API                                    | Repo validation, commit pinning, ZIP download      |
| Evaluation model         | AI provider behind a replaceable wrapper           | Structured requirement assessment                  |
| Email                    | Resend + React Email                               | Transactional email                                |
| Bot and abuse protection | Cloudflare Turnstile + Upstash Redis rate limiting | Forms and submission limits                        |
| Hosting                  | Vercel                                             | Deployment, preview builds, CDN                    |
| Monitoring               | Sentry                                             | Error tracking                                     |
| Analytics                | Plausible or GA4, plus Vercel Speed Insights       | Traffic and performance                            |
| Testing                  | Vitest + Playwright                                | Unit and end-to-end tests                          |
| CI/CD                    | GitHub Actions + Vercel previews                   | Checks before every deploy                         |
| Tooling                  | pnpm, ESLint, Prettier, Supabase CLI               | Packages, quality, migrations                      |

***

## 3. Frontend

**Next.js (App Router) with Server Components.** Pages render on the server and ship little JavaScript, which helps both speed and SEO. Interactive parts (dashboard tabs, forms, payment button) are client components.

**Tailwind CSS with design tokens.** Define colors, spacing and typography once as tokens, so Marketing and Dashboard layouts share one visual system.

**shadcn/ui on Radix.** Gives you accessible, unstyled-by-default components (tabs, dialogs, dropdowns, toasts) that you own and restyle. It suits the project page tabs and the state-driven certificate page.

**Forms.** React Hook Form with Zod. The same Zod schema validates in the browser and again on the server.

### Animation approach

Framer Motion is a good choice. To keep the site fast:

* Use it for scroll-reveal sections, hero entrances, card hover states, page transitions and the dashboard status changes.
* Animate only transform and opacity, which are cheap for browsers.
* Respect `prefers-reduced-motion` for accessibility.
* Keep heavy animation to marketing pages and keep the dashboard calm and functional.
* Optional later: Lenis for smooth scrolling, Lottie for illustrated moments.

***

## 4. Content layer (Sanity)

Sanity holds everything your team edits without a developer: homepage copy, FAQs, testimonials, domain pages, course pages and legal text.

* Content is fetched on the server and pages use **incremental static regeneration**. A Sanity webhook triggers on-demand revalidation, so edits go live in seconds without a redeploy.
* Domain and course pages are templates fed by Sanity documents. Adding a new domain means adding a document, not writing code.
* This also supports your decision to keep SEO copy generic: domain-specific text lives in each domain document and never touches the homepage.

***

## 5. Backend and data (Supabase)

**PostgreSQL with Row Level Security.** Every table is locked by default. A student can read and write only their own rows. Admin access is granted through a role check.

**Core data areas** (from your evaluation spec): students and profiles, enrollments with status, project briefs and plan-project mapping, submissions, evaluations, requirement results, quality scores, payments, certificates, waitlist entries, contact messages, and an events table with idempotency keys.

**Supabase Auth.** Email and password plus Google sign-in, with email verification. Admin is a role, not a separate login system.

**Realtime.** Used on the project page so the status badge updates from Processing to Passed without a refresh.

**Region.** Choose the Mumbai region for Supabase and the matching Vercel function region, since your users are in India.

***

## 6. Evaluation module

Evaluation runs outside the web request path.

1. The student submits a repository URL. A server action validates it and checks cooldown and daily limits.
2. A job enters the queue (Supabase Queues or Cron with Edge Functions).
3. The worker uses the GitHub API to confirm the repo is public, pins the commit SHA and downloads that commit as a ZIP.
4. Student code is never executed. Files are read as text only.
5. One structured AI request returns requirement verdicts (MET, NOT\_MET, UNVERIFIED) with cited evidence.
6. The backend validates every cited path and quoted line against the actual files, then applies your pass rule and stores the result.
7. The student's page updates in real time.

**Why a queue and not the web request.** Evaluation can take longer than a normal page request. The student sees "Processing" while it runs, and failures retry safely without double-charging or double-counting.

**Provider wrapper.** The AI call sits behind one interface, so you can change provider without touching the rest. Check the data-use terms of any provider before real student data goes through it.

***

## 7. Payments (Razorpay)

* The server creates the order, and only for a student whose status is eligible.
* The client opens Razorpay Checkout.
* Confirmation never relies on the browser. The server verifies the payment signature and handles Razorpay's webhook.
* Webhook handling is idempotent, so a repeated event cannot issue two certificates.
* A certificate is issued only when both conditions are true: a passing evaluation and a verified payment.

***

## 8. Certificates and verification

* A unique certificate ID is generated on issue.
* The PDF is generated server-side with the ID and a QR code that links to `/verify/[id]`, then saved in Supabase Storage.
* The public verification page reads from a restricted database view that exposes only what is needed to prove authenticity.

***

## 9. Email

Resend with React Email templates for: email verification, enrollment confirmation, evaluation result, payment receipt, certificate issued and contact-form acknowledgement. Configure Supabase Auth to send through the same domain so all mail looks consistent.

***

## 10. Security and reliability

* Row Level Security on every table.
* Zod validation on every server input.
* Webhook signature verification.
* Cloudflare Turnstile on signup, contact and waitlist forms.
* Upstash Redis rate limiting on login, submissions and public lookups, with your evaluation limits (10-minute cooldown, 5 per day) enforced on the server.
* Security headers and a content security policy.
* Secrets in environment variables only, with separate dev, staging and production environments.
* Audit trail through the events table.
* Sentry for errors, so problems are seen before students report them.

***

## 11. SEO and performance

* Next.js metadata API for titles, descriptions and Open Graph.
* Generated `sitemap` and `robots` files.
* JSON-LD: Organization and FAQPage on the homepage, Course on course pages.
* Dynamic social images generated per domain and course.
* `next/image` and `next/font` for image and font performance.
* Target good Core Web Vitals, tracked with Vercel Speed Insights.

***

## 12. Rendering strategy by area

| Area                              | Strategy                                            |
| --------------------------------- | --------------------------------------------------- |
| Home, Internships, Academy, Legal | Static with on-demand revalidation from Sanity      |
| Domain and course pages           | Static from Sanity, revalidated on edit             |
| Login                             | Dynamic                                             |
| Dashboard                         | Dynamic, protected by auth middleware and RLS       |
| Admin                             | Dynamic, role-protected, hidden from search engines |
| Verify                            | Dynamic, short cache                                |

***

## 13. Code organization

```
app/
  (marketing)/    home, internships, academy, legal
  (auth)/         login
  (dashboard)/    dashboard/*
  (admin)/        admin/*
  verify/         lookup and result
  api/            webhooks (Razorpay, Sanity revalidation)
lib/              supabase, razorpay, github, evaluation, certificates
components/       ui, marketing, dashboard
sanity/           schemas, queries
supabase/         migrations, edge functions

```

***

## 14. Quality and delivery

* **Testing:** Vitest for logic (pass rule, eligibility, payment state), Playwright for the critical journeys: apply, submit, evaluate, pay, certificate, verify.
* **CI:** GitHub Actions runs type checks, lint and tests on every pull request.
* **Deployment:** Vercel preview for each pull request, then production. Supabase CLI migrations are versioned in the repo.

***

## 15. What I changed from your draft

| Draft                              | Update                                                                                  |
| ---------------------------------- | --------------------------------------------------------------------------------------- |
| GitHub API                         | Clarified: used to validate, pin the commit and download a ZIP. Code is never executed. |
| Supabase handles database and auth | Also handles queues, storage and realtime.                                              |
| No email layer                     | Added Resend.                                                                           |
| No abuse protection                | Added Turnstile and rate limiting.                                                      |
| No monitoring                      | Added Sentry and performance tracking.                                                  |
| "Separate admin route areas"       | Kept, implemented as a role-protected route group.                                      |
| Evaluation inside the app          | Moved to an asynchronous queue.                                                         |

***

## 16. Points to settle before building

1. **GitHub sign-in.** Your spec has students submit only a repo URL. Decide whether to also offer GitHub login to confirm the username. It's optional, and I'd skip it for V1.
2. **Evaluation provider.** Pick the production provider and confirm its data terms.
3. **Vercel plan.** The free tier doesn't permit commercial use, so plan for a paid plan at launch.
4. **Admin scope for V1.** Whether it starts as a simple internal panel or as Supabase views until later.

I can turn this into a Claude Doc for sharing with your developers, or write the database schema for the portal layer as the next step.
