## **Table 1 — Concept Ladder V2.1**

The project teaches only the concept assigned to its tier. Earlier-tier concepts may be used as foundations, but must not become the focus.

|                   |                                       |                                                 |                                                               |                                                                        |                                                                  |                                                                                   |
| ----------------- | ------------------------------------- | ----------------------------------------------- | ------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| **Full Stack**    | CRUD app with REST API + database     | Authentication + user-owned data                | Roles + external API + production-grade relational database   | Search, filtering and pagination over larger data + file upload        | Real-time updates + caching + scheduled background job           | Full product, containerized, payments in test mode                                |
| **Web Dev**       | Responsive page from a design spec    | Interactive UI using a public API               | Component-based app with routing and state                    | Validated forms + cached data fetching + component tests               | Installable, offline-capable app + end-to-end tests              | Multi-page accessible site, Lighthouse thresholds, deployed on a free static host |
| **Data Science**  | Clean data + descriptive stats        | EDA + visuals + written insights                | Multi-source SQL analysis + dashboard report                  | Statistical testing + trend analysis over time                         | Segmentation (clustering) + cohort analysis with recommendations | Raw data to decision report, reproducible                                         |
| **AI & ML**       | Train a basic model, report metrics   | Feature engineering + model comparison          | Tuned pipeline + inference API endpoint                       | Imbalanced data handling + threshold tuning + feature importance       | Neural model vs classical baseline with an experiment log        | Containerized inference API with a model card                                     |
| **AI Agents**     | LLM output validated against a schema | Agent with 1–2 tools                            | Multi-step agent with memory + retry                          | Guardrails + evaluation suite over a fixed test set                    | Planner-executor agent orchestrating 3+ tools with tracing       | RAG or multi-agent workflow with tests                                            |
| **Cybersecurity** | Password or log audit script          | Fix flaws in a locally developed vulnerable app | Detection automation from logs                                | Static analysis + dependency audit with a triage report                | Threat model + secure-design fixes for a developed service       | Full assessment with regression tests                                             |
| **Mobile**        | Single screen, local state            | Multi-screen + API data                         | Local storage + state management + login flow                 | Offline queue with retry + a device feature (camera or location)       | Notifications + real-time updates + secure token storage         | Complete app with backend, tests, release config                                  |
| **DevOps**        | Containerize an app                   | CI pipeline (lint, test, build)                 | Infrastructure as code on local containers + automated deploy | Secrets handling + environment-specific configs + image scanning in CI | Zero-downtime deploy with automatic rollback                     | Full CI/CD + IaC + monitoring, all local                                          |

## **Table 2 — Recommended Technology Stack V 2.1**

Each column lists only what is new at that tier. The project brief must include the cumulative stack from Beginner through the selected tier.

| **Domain**        | **Beginner**                                     | **Intermediate**                                            | **Advanced**                                                           | **Advanced+**                                                                  | **Expert**                                                                   | **Capstone**                                                        |
| ----------------- | ------------------------------------------------ | ----------------------------------------------------------- | ---------------------------------------------------------------------- | ------------------------------------------------------------------------------ | ---------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| **Full Stack**    | React, Node.js + Express, SQLite, REST API       | Login and signup (password hashing, tokens)                 | PostgreSQL (replaces SQLite), user roles, one external API             | Database indexes, pagination and search, file upload with type and size checks | WebSockets or server-sent events, in-memory cache, scheduled job             | Docker, payment gateway in test mode                                |
| **Web Dev**       | HTML, CSS (responsive layout), basic JavaScript  | JavaScript calling a public API, interactive UI             | React, page routing, state management                                  | Form validation, cached data fetching, component tests                         | Service worker, web app manifest, end-to-end tests                           | Accessibility checks, Lighthouse score targets, GitHub Pages deploy |
| **Data Science**  | Python, pandas, Jupyter                          | matplotlib charts, exploratory analysis                     | SQL on SQLite, combining multiple data sources, dashboard-style report | scipy or statsmodels: hypothesis tests, confidence intervals, trend charts     | scikit-learn clustering, cohort tables                                       | One-command reproducible run                                        |
| **AI & ML**       | Python, scikit-learn, Jupyter                    | Feature engineering, comparing several models               | Model tuning pipeline, FastAPI endpoint                                | Class-weighting or resampling, threshold tuning, permutation importance        | PyTorch or TensorFlow small model, experiment log                            | Docker, model card                                                  |
| **AI Agents**     | Python, LLM client, schema-validated JSON output | Tool calling (1–2 tools)                                    | Memory, multi-step flow, retry on errors and rate limits               | Input and output guardrails, prompt-injection test cases, evaluation script    | Planner-executor loop, 3+ tools, structured trace logs                       | RAG or multi-agent workflow, test suite                             |
| **Cybersecurity** | Python, Linux command line                       | The student's locally developed vulnerable app              | Log analysis, detection automation                                     | Static analysis, dependency audit, triage report                               | Threat model with data-flow diagram and STRIDE table, mitigation fixes       | Written assessment report, regression tests                         |
| **Mobile**        | React Native + Expo or Flutter, local state      | Multiple screens with navigation, API data                  | Local storage, state management, login flow                            | Offline queue with retry, network-status detection, camera or location access  | Local notifications, real-time updates, secure token storage                 | Backend connection, tests, release configuration                    |
| **DevOps**        | Docker                                           | Docker Compose, GitHub Actions pipeline (lint, test, build) | OpenTofu/Terraform on local Docker, automated deploy                   | Secrets handling, environment-specific configs, image vulnerability scan in CI | Rolling or blue-green deploy script with health check and automatic rollback | Monitoring, full CI/CD pipeline                                     |



***

# YAXORA — Final Project Themes (v1.0)

| Domain                    | T1                         | T2                           | T3                               | T4                             | T5                              | T6                      |
| ------------------------- | -------------------------- | ---------------------------- | -------------------------------- | ------------------------------ | ------------------------------- | ----------------------- |
| **Full Stack (FSD)**      | Inventory Management       | Invoice & Expense Management | Learning Management              | Event Ticketing                | Online Store                    | Appointment Booking     |
| **Web Development (WEB)** | SaaS Product Site          | Real Estate Listings         | Online Course Catalogue          | Travel Guide                   | Healthcare Clinic Site          | Finance Dashboard       |
| **Data Science (DSC)**    | Banking Loan Portfolio     | Retail Sales & Inventory     | Logistics & Delivery Performance | E-commerce Customer Behaviour  | Telecom Customer Churn          | HR & Employee Attrition |
| **AI & ML (AML)**         | Customer Churn Prediction  | Loan Default Prediction      | Marketing Campaign Response      | Purchase Conversion Prediction | Delivery Delay Prediction       | Predictive Maintenance  |
| **AI Agents (AGT)**       | Customer Support Triage    | Finance Operations Assistant | HR Policy Assistant              | Sales Operations Assistant     | Product Documentation Assistant | IT Helpdesk Assistant   |
| **Cybersecurity (CYB)**   | Online Retail Platform     | Internet Banking Portal      | SaaS Admin Dashboard             | Payments Merchant Portal       | Cloud File-Sharing Portal       | HR Employee Portal      |
| **Mobile (MOB)**          | Fitness & Wellness Tracker | Delivery Tracker             | Field Service Scheduler          | Team Messaging                 | Healthcare Appointments         | Expense Reporting       |
| **DevOps (DOP)**          | Inventory Service          | Invoice Service              | Learning Platform                | Ticketing Service              | Store Service                   | Booking Service         |

## 1. Internship Plan Allocation

This is the agreed theme allocation across the six internship durations.

| Plan         | Beginner | Intermediate | Advanced | Advanced+ | Expert | Capstone |
| ------------ | -------- | ------------ | -------- | --------- | ------ | -------- |
| **15 Days**  | T1       | T2           | —        | —         | —      | —        |
| **30 Days**  | T3       | T4           | —        | —         | —      | —        |
| **45 Days**  | T2       | T3           | T4       | —         | —      | —        |
| **60 Days**  | T4       | T5           | T6       | —         | —      | —        |
| **90 Days**  | T5       | T6           | T1       | T2        | —      | —        |
| **180 Days** | T6       | T1           | T2       | T3        | T4     | T5       |

## 2. Important Allocation Rules

1. Every domain has six themes.
2. Each theme has a unique label from T1 to T6 within its domain.
3. The 15-day and 30-day plans never share a theme at the same tier.
4. No individual plan repeats a theme.
5. DevOps mirrors Full Stack theme-for-theme.
6. Data Science and AI & ML have independent datasets.
7. Themes remain consistent across domains' respective project libraries.

## 3. Project ID Examples

| Domain          | Example Project ID |
| --------------- | ------------------ |
| Full Stack      | FSD-01-T1          |
| Web Development | WEB-02-T3          |
| Data Science    | DSC-03-T4          |
| AI & ML         | AML-04-T2          |
| AI Agents       | AGT-05-T6          |
| Cybersecurity   | CYB-06-T5          |
| Mobile          | MOB-01-T1          |
| DevOps          | DOP-02-T2          |

**Final count:**

* 8 domains
* 6 themes per domain
* 48 unique domain-theme combinations
* 6 difficulty tiers
* 288 possible domain-tier-theme combinations
* 160 internship-plan assignments across all domains? No — the allocation table has 20 assignments per domain, giving **160 total assignments**.

**Recommendation:** Keep this theme sheet alongside Project Brief Generator v2.3 as a separate reference document. The theme sheet controls project allocation; v2.3 controls project brief generation.

