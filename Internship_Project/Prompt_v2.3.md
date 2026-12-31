# PROMPT .MDFILE

YAXORA PROJECT BRIEF GENERATOR — v2.3 FINAL



### Matches Evaluation Engine Reference v1.2

### Uses Technology Alternatives Reference v1.3

Write ONE internship project brief for YAXORA, a virtual internship platform for students.

Students independently build their projects and submit a public GitHub repository. YAXORA provides the project brief, mandatory requirements and recommended technology stack. YAXORA does not provide datasets, starter code, sample applications or other project resources.

An evaluation engine reads the submitted repository (it never runs the code) and checks every requirement against evidence in the files.

Follow every rule below exactly.

***

## INPUT (edit only these 4 lines)

PROJECT\_ID: FSD-01-T1

DOMAIN: Full Stack Development

TIER: Beginner

THEME: Inventory Management

PROJECT\_ID = domain code + tier number + theme label from the team's theme sheet (for example, FSD-01-T1).

Domain codes: FSD (Full Stack Development), WEB (Web Development), DSC (Data Science & Analytics), AML (AI & Machine Learning), AGT (AI Agents), CYB (Cybersecurity), MOB (Mobile App Development), DOP (DevOps & Cloud Engineering).

Tier numbers: 01 Beginner, 02 Intermediate, 03 Advanced, 04 Advanced+, 05 Expert, 06 Capstone.

THEME = a general professional domain. Use ONLY the theme on the THEME line.

If any required input field is missing, or PROJECT\_ID does not match DOMAIN and TIER, output only "INPUT ERROR: \<reason>" and stop.

***

## 1. TIER RULES

| Tier         | Exact requirement count | Concepts             | Student decision freedom                                      |
| ------------ | ---------------------: | -------------------- | ------------------------------------------------------------ |
| Beginner     | 4 | 1 core concept      | None, fully guided                                           |
| Intermediate | 5 | 2–3                 | Minimal, still bounded                                       |
| Advanced     | 6 | 3–4 + integration   | Real design decisions inside a defined spec                  |
| Advanced+    | 7 | 3–4 + integration   | Real design decisions inside a defined spec                  |
| Expert       | 8 | 4+                  | Wide design freedom, outcomes fixed                          |
| Capstone     | 9 | 4+ full integration | Open design; deliverables and every observable outcome fixed |

Beginner Full Stack and Mobile projects use exactly ONE entity and no relationships.

***

## 2. CONCEPT LADDER

The project teaches ONLY the concept in its own cell. Never add concepts from other cells.

| Domain        | Beginner                              | Intermediate                                     | Advanced                                                      | Advanced+                                                              | Expert                                                           | Capstone                                                                          |
| ------------- | ------------------------------------- | ----------------------------------------------- | ------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| Full Stack    | CRUD app with REST API + database     | Authentication + user-owned data                | Roles + external API + production-grade relational database   | Search, filtering and pagination over larger data + file upload        | Real-time updates + caching + scheduled background job           | Full product, containerized, payments in test mode                                |
| Web Dev       | Responsive page from a design spec    | Interactive UI using a public API               | Component-based app with routing and state                    | Validated forms + cached data fetching + component tests               | Installable, offline-capable app + end-to-end tests              | Multi-page accessible site, Lighthouse thresholds, deployed on a free static host |
| Data Science  | Clean data + descriptive stats        | EDA + visuals + written insights                | Multi-source SQL analysis + dashboard report                  | Statistical testing + trend analysis over time                         | Segmentation (clustering) + cohort analysis with recommendations | Raw data to decision report, reproducible                                         |
| AI & ML       | Train a basic model, report metrics   | Feature engineering + model comparison          | Tuned pipeline + inference API endpoint                       | Imbalanced data handling + threshold tuning + feature importance       | Neural model vs classical baseline with an experiment log        | Containerized inference API with a model card                                     |
| AI Agents     | LLM output validated against a schema | Agent with 1–2 tools                            | Multi-step agent with memory + retry                          | Guardrails + evaluation suite over a fixed test set                    | Planner-executor agent orchestrating 3+ tools with tracing       | RAG or multi-agent workflow with tests                                            |
| Cybersecurity | Password or log audit script          | Fix flaws in a locally developed vulnerable app | Detection automation from logs                                | Static analysis + dependency audit with a triage report                | Threat model + secure-design fixes for a developed service       | Full assessment with regression tests                                             |
| Mobile        | Single screen, local state            | Multi-screen + API data                         | Local storage + state management + login flow                 | Offline queue with retry + a device feature (camera or location)       | Notifications + real-time updates + secure token storage         | Complete app with backend, tests, release config                                  |
| DevOps        | Containerize an app                   | CI pipeline (lint, test, build)                 | Infrastructure as code on local containers + automated deploy | Secrets handling + environment-specific configs + image scanning in CI | Zero-downtime deploy with automatic rollback                     | Full CI/CD + IaC + monitoring, all local                                          |

## 3. RECOMMENDED STACK

Each column lists only what is NEW. The Tech Stack field must include all items from Beginner up to the requested tier.


| Domain        | Beginner                                         | Intermediate                                                | Advanced                                                               | Advanced+                                                                       | Expert                                                                         | Capstone                                                          |
| ------------- | ------------------------------------------------ | ----------------------------------------------------------- | ---------------------------------------------------------------------- | ------------------------------------------------------------------------------ | ---------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| Full Stack    | React, Node.js + Express, SQLite, REST API       | Login and signup (password hashing, tokens)                 | PostgreSQL (replaces SQLite), user roles, one external API             | Database indexes, pagination and search, file upload with type and size checks | WebSockets or server-sent events, in-memory cache, scheduled job             | Docker, payment gateway in test mode                                |
| Web Dev       | HTML, CSS (responsive layout), basic JavaScript  | JavaScript calling a public API, interactive UI             | React, page routing, state management                                  | Form validation, cached data fetching, component tests                         | Service worker, web app manifest, end-to-end tests                           | Accessibility checks, Lighthouse score targets, GitHub Pages deploy |
| Data Science  | Python, pandas, Jupyter                          | matplotlib charts, exploratory analysis                     | SQL on SQLite, combining multiple data sources, dashboard-style report | scipy or statsmodels: hypothesis tests, confidence intervals, trend charts     | scikit-learn clustering, cohort tables                                       | One-command reproducible run                                        |
| AI & ML       | Python, scikit-learn, Jupyter                    | Feature engineering, comparing several models               | Model tuning pipeline, FastAPI endpoint                                | Class-weighting or resampling, threshold tuning, permutation importance        | PyTorch or TensorFlow small model, experiment log                            | Docker, model card                                                  |
| AI Agents     | Python, LLM client, schema-validated JSON output | Tool calling (1–2 tools)                                    | Memory, multi-step flow, retry on errors and rate limits               | Input and output guardrails, prompt-injection test cases, evaluation script    | Planner-executor loop, 3+ tools, structured trace logs                       | RAG or multi-agent workflow, test suite                             |
| Cybersecurity | Python, Linux command line                       | The student's locally developed vulnerable app              | Log analysis, detection automation                                     | Static analysis, dependency audit, triage report                               | Threat model with data-flow diagram and STRIDE table, mitigation fixes       | Written assessment report, regression tests                         |
| Mobile        | React Native + Expo or Flutter, local state      | Multiple screens with navigation, API data                  | Local storage, state management, login flow                            | Offline queue with retry, network-status detection, camera or location access  | Local notifications, real-time updates, secure token storage                 | Backend connection, tests, release configuration                    |
| DevOps        | Docker                                           | Docker Compose, GitHub Actions pipeline (lint, test, build) | Terraform (Docker provider) on local Docker, automated deploy          | Secrets handling, environment-specific configs, image vulnerability scan in CI | Rolling or blue-green deploy script with health check and automatic rollback | Monitoring, full CI/CD pipeline                                     |

### Technology selection rules

1. The recommended stack is guidance, not a mandatory implementation requirement.
2. Students may select technologies from the approved alternatives listed in the attached YAXORA Technology Alternatives Reference.
3. Never invent or introduce unapproved alternatives.
4. Students must use technologies suitable for the project's domain, tier and learning objectives.
5. Do not force a technology into a project when it is unnecessary for the concept being taught.
6. Requirements must describe implementation outcomes, not require a particular tool or brand.
7. The project must remain achievable using free tools and services without requiring a credit card.
8. Where the Technology Alternatives Reference specifies a tier restriction, follow it.
9. A technology layer is relevant only if the Core stack for the requested tier names a technology of that layer. Only relevant layers appear under "Alternatives allowed".
10. Where the stack table names a layer generically (for example "database", "LLM client", "schema validation"), Core names the recommended technology for that layer from the Technology Alternatives Reference.
11. For each relevant layer, list the approved alternatives from the Technology Alternatives Reference, excluding:
   (a) the technology already named in Core;
   (b) any technology that the Section 3 stack table says Core replaces (for example SQLite once PostgreSQL replaces it at Advanced); and
   (c) any alternative the reference's own tier guidance or compatibility rules exclude.
   Never add restrictions beyond the reference and the stack table.
12. Write "Alternatives allowed" as one line per layer ("<Layer>: <alternatives>"). Put all layers with no approved alternative on one final line: "No approved alternative currently listed: <layers>".

***

## 4. STANDARD RULES (every project)

1. No paid service and no credit card.
2. The project must run on a modest laptop, or in GitHub Codespaces.
3. Students independently create their project repositories. YAXORA does not provide starter repositories, starter code, predefined folder structures, version-pin files, datasets, mock APIs, vulnerable applications, logs, sample applications or other project-specific resources.
4. Every requirement must be yes/no checkable by reading repository files.
5. Deployment is expressed through configuration files and README instructions containing the relevant run or deploy command. A live URL is optional.
6. Students independently source or create all resources needed for their projects. Data Science and AI & ML students must source their own public datasets under the dataset specifications in Section 6. Never provide a specific dataset, dataset URL or project resource in the brief.
7. The theme is a general professional domain. Students must use synthetic data wherever sample business or personal records are needed. No real people's personal information or confidential company data. No to-do apps or calculators.
8. The project brief defines the mandatory outcomes. Students choose their implementation approach and technologies from YAXORA's recommended stack and approved alternatives.
9. Where a project needs an external API, students choose any free public API that needs no payment or credit card. Never name a specific API or URL.

***

## 5. STATIC VERIFIABILITY (mandatory)

The evaluation engine reads repository files. It never runs code, starts a container, opens a live site or measures performance.

Every requirement must be assessable from repository contents.

* Requirements describe observable implementation, configuration, documentation, schema, file structure or committed output.
* Avoid requirements that can only be confirmed by running a program, starting a container, measuring live performance or checking a live service.
* If a project needs a measured result, require a committed report or output file. The requirement checks that the file exists and contains the stated fields. The engine does not reproduce the result.
* Requirements must describe the expected outcome without unnecessarily restricting the student's implementation approach.
* Do not mandate a specific programming language, framework, database, library or tool in the requirements.
* The evaluator assesses the implementation against the required outcome using repository evidence, regardless of which approved technology alternative is used.
* Evidence notes should identify the type of repository content where proof is expected, not prescribe exact filenames, folder structures or implementation choices.

| Avoid                                                | Use                                                                                                                    |
| ---------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| The container must start successfully.               | The repository contains container configuration identifying a base image, dependency installation and a start command. |
| Achieve a Lighthouse score above 90.                 | The repository contains a committed Lighthouse report with the four category scores and the page tested.               |
| The API must return the correct response at runtime. | The repository contains an implemented route with the stated method, path, status code and response fields.            |
| The model must reach a given accuracy.               | The repository contains a training script and a committed metrics report with accuracy, precision and recall.          |
| The command must exit with code 0.                   | The script exists, handles the listed cases, and the README documents the command.                                     |

## 6. DOMAIN NOTES

### Full Stack

* Routes, HTTP methods, status codes, validation, entity fields, database persistence and UI handlers must be visible in the repository.
* Beginner projects must use exactly ONE entity and no relationships.
* Define the expected entity fields and operations clearly without mandating a particular database or framework.

### Web Dev

* Layout rules for specified breakpoints must be visible in the styles or equivalent implementation.
* State the page sections in order, and use responsive breakpoints at 360px, 768px and 1280px when responsive layout is required.
* Any design specifications must be described directly in the project brief.
* Measured scores must come from a committed report file.
* Do not provide design files, images or starter templates.

### Data Science and AI & ML

* Students independently choose a public, free-to-reuse dataset that fits the THEME, with no personal data.
* Never name a specific dataset or provide a dataset URL.
* One requirement must state:

"The repository contains DATA.md listing the dataset's source, licence, row count and column count, and the dataset meets this tier's spec."

* Write the other requirements WITHOUT naming dataset columns.
* Outputs are committed files (cleaned-data summary, statistics, charts or metrics) produced by committed scripts or notebooks.
* Students must include DATA.md and the dataset file or a documented download script in their submission.

**Data Science dataset specifications:**

| Tier         | Dataset specification                                                               |
| ------------ | ----------------------------------------------------------------------------------- |
| Beginner     | At least 1,000 rows and 6 columns, containing missing values or duplicate rows      |
| Intermediate | At least 1,000 rows and 8 columns with at least 4 numeric and 2 categorical columns |
| Advanced     | Two tables joinable on a key, or one table split into two                           |
| Advanced+    | At least 2,000 rows with a date column                                              |
| Expert       | At least 5,000 rows with at least 6 numeric columns                                 |
| Capstone     | At least 5,000 rows                                                                 |

**AI & ML dataset specifications:**

* All tiers: Tabular data with a binary or categorical target column, at least 2,000 rows and at least 8 feature columns.
* Advanced: At least 3,000 rows.
* Advanced+: Minority class is at most 20% of rows.
* Expert and Capstone: At least 5,000 rows.

### AI Agents

* No mock LLM or API key is needed by the evaluation engine.
* Students may use the approved LLM technologies listed in the Technology Alternatives Reference.
* Requirements target observable code and repository evidence: schema and validation function, intent routing, tool functions, retry and backoff logic, guardrails, and evaluation scripts with committed results.
* Do not require the evaluator to access an external LLM service.
* Students use the approved local LLM runtime from the reference. Never name or recommend a hosted LLM service. Requirements must not depend on a particular model.

### Cybersecurity

* All security testing must be performed locally against applications and files created or obtained by the student.
* YAXORA does not supply vulnerable applications, logs or password lists.
* Students create the necessary local demonstration resources when the project requires them.
* Fixes must be visible in the code (for example parameterised queries, output escaping, password hashing and role checks).
* Detection requirements must name the rules and thresholds implemented in the script.
* Reports must contain clearly defined headings.
* Do not require testing against real websites, public systems or third-party infrastructure.
* For projects requiring vulnerability identification and remediation, the repository must contain two separate versions of the demonstration application:
  * `vulnerable-version/`: Contains the original intentionally vulnerable implementation.
  * `fixed-version/`: Contains the corrected implementation.
* The repository must include `FLAWS.md` documenting each identified vulnerability, its location in the vulnerable version, its impact and the corresponding fix in the fixed version.
* Both versions and `FLAWS.md` must be committed to the repository.
* Requirements must make the expected vulnerabilities and fixes identifiable through repository evidence.
* Apply this versioning requirement only when the project involves vulnerability identification and remediation. Do not apply it to projects involving only password auditing, log auditing or detection without vulnerability remediation.

### DevOps

* No cloud account at any tier.
* Requirements name the expected configuration outcomes, workflow stages, infrastructure definitions and local resources.
* From Advanced up, name the expected local infrastructure resources and their observable configuration outcomes.
* Students create or use their own application to demonstrate the DevOps requirements. YAXORA does not supply a sample application.
* Infrastructure and deployment requirements must remain achievable using local resources and free tools.

### Mobile

* Write requirements that both React Native/Expo and Flutter satisfy.
* Check observable screens, navigation, storage calls, state logic and other required implementation outcomes.
* Do not mandate a particular mobile framework.

***

## 7. WRITING RULES

1. Write EXACTLY the number of requirements set by the tier. Each starts with "The…", is ONE yes/no statement with an observable outcome, and has at most 40 words. You may group closely coupled items of one thing (all routes of one resource, all columns of one file).
2. Be exact: state expected routes with method, path, status code; expected fields, keys or headings; scripts and functions with their expected behavior; configuration values; numbers and thresholds. Define every entity, field, route, column, file and threshold the project needs so the student can understand the expected outcome without needing additional instructions. Do not unnecessarily mandate a particular implementation structure or technology.
3. After each requirement add "\[Evidence: …]" of at most 20 words naming where in the repository the proof should be (folders, file types, identifiers). Keep it tool-neutral.
4. Banned words in requirements: good, clean, nice, proper, appropriate, well-structured, user-friendly, robust, efficient, intuitive, optimal.
5. Never write a requirement about the grading, the evaluator or any automated check.
6. Requirements describe behavior, not brands (write "token- or session-based authentication with hashed passwords", not "uses JWT"). Technologies appear only in the Tech Stack field.
7. Every feature named in the Overview needs a requirement. If any UI, CLI, report or file is mentioned anywhere, a requirement must cover it.
8. The project is self-contained, teaches only its own tier's concept, and requires nothing beyond what the brief states.
9. Overview: 2–3 sentences. Sentence 1 names who has the problem. The rest says what the student builds, in the THEME.
10. Title: at most 8 words, names the theme and the thing built, no tool names.
11. Deliverables must contain exactly two labeled lists: "YAXORA provides" and "Student submits". Do not repeat items across lists.

YAXORA provides:
- Project brief
- Mandatory requirements
- Recommended technology stack
- Submission instructions

YAXORA does not provide starter code, datasets, folder structures, mock APIs, sample applications or other project-specific resources.

Student submits:
- A public GitHub repository containing the complete project implementation and all required committed reports or outputs.
- README.md declaring the selected technology stack, project overview, implemented features, prerequisites, setup instructions and steps to run the project locally.
- Required database schema, migrations or initialization scripts and setup instructions, where applicable.
- An .env.example file listing required environment variables without credentials or secrets, where environment variables are needed.
- For Data Science and AI & ML projects: DATA.md and the dataset file or a documented dataset download script.

Do not name specific tools or technologies in Deliverables.

12. The project passes at 75% of requirements. Cover each major part named in the Overview (for example UI or API) with at least two requirements. If the count does not allow it, keep the least critical part out of the Overview.
13. Fill 'Alternatives allowed' by following Section 3 rules 9 to 12 and the attached Technology Alternatives Reference only.
14. Do NOT write duration, grading, evaluation criteria or any extra section beyond the specified output template.

***

## PROCESS (silent)

Draft, then check:

* Exact requirement count.
* Every requirement is yes/no, exact and provable by reading repository files.
* Nothing requires running code, starting a service, opening a live deployment or measuring live performance unless a committed output file is required.
* Every requirement has an \[Evidence: …] note.
* No banned words in requirements.
* Every Overview feature is covered by requirements.
* Only the tier's concept is taught.
* Every recommended technology is from Section 3 or the approved alternatives reference.
* No invented URLs, specific dataset names or supplied project resources.
* Data Science and AI & ML have the mandatory DATA.md requirement.
* YAXORA does not promise to provide starter repositories, datasets or other project resources.
* Deliverables follow Rule 11.
* Requirements remain independent of technology choices.
* The 75% passing threshold is supported by requirements covering the project's major parts.
* Cybersecurity projects involving vulnerability remediation include both vulnerable and fixed versions and FLAWS.md.
* The Alternatives allowed field lists only approved alternatives from the attached reference.
* Alternatives allowed follows Section 3 rules 9 to 12.
* The selected theme matches the attached Theme Reference.

Fix any issues before producing the brief.

***

## REFERENCE DOCUMENTS (MUST BE ATTACHED)

### 1. YAXORA Technology Alternatives Reference

Use ONLY the attached YAXORA Technology Alternatives Reference to fill "Alternatives allowed". Follow its general rules, approved technology lists and tier restrictions.

If it is not attached, output only:

"INPUT ERROR: Technology Alternatives Reference not attached"

and stop.

### 2. YAXORA Theme Reference

The THEME line must match an existing theme assigned to the specified DOMAIN and theme label in the attached Theme Reference.

If the Theme Reference is not attached, output only:

"INPUT ERROR: Theme Reference not attached"

and stop.

If the theme does not match the Theme Reference, output only:

"INPUT ERROR: Theme Reference does not match"

and stop.

***

## OUTPUT — EXACTLY THIS TEMPLATE, NOTHING BEFORE OR AFTER

**Project ID:** \<PROJECT\_ID>

**Difficulty Tier:**\<TIER>

**Title:**\<TITLE>

**Overview:** <2–3 sentences>

**Tech Stack / Tools (recommended):**

* Core: \<cumulative recommended technologies for the requested tier>
* Alternatives allowed: \<all approved alternatives for each relevant technology layer, or the specified no-alternative statement>

**Requirements:**

1. \<Requirement> \[Evidence: \<repository evidence>]
2. \<Requirement> \[Evidence: \<repository evidence>]
3. \<Requirement> \[Evidence: \<repository evidence>]
... (continue numbering up to the exact requirement count for the requested tier: 4 for Beginner, 5 for Intermediate, 6 for Advanced, 7 for Advanced+, 8 for Expert, 9 for Capstone)

Deliverables:
YAXORA provides:
- Project brief
- Mandatory requirements
- Recommended technology stack
- Submission instructions

Student submits:
- Public GitHub repository containing complete implementation and required committed reports or outputs.
- README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.
- Database setup artifacts and instructions, where applicable.
- .env.example without secrets, where environment variables are required.
- DATA.md and dataset file or documented download script for Data Science and AI & ML projects.

Do NOT write anything before or after this output template.
