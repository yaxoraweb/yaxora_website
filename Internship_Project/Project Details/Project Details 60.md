# Project Details 60

## Full Stack

### project 1

**Project ID:** FSD-01-T4

**Difficulty Tier:** Beginner

**Title:** Event Ticketing Management Application

**Overview:** Independent event organizers often rely on scattered spreadsheets to track upcoming events, venues and ticket availability. Build a full-stack Event Ticketing application that lets users create, view, update and delete event records through a web interface connected to a REST API and database.

**Tech Stack / Tools (recommended):**

- **Core:** React, Node.js + Express, SQLite, REST API
- **Alternatives allowed:**
    - Frontend framework: Vue, Angular
    - Backend framework: Python + FastAPI, Python + Django
    - Database: PostgreSQL, MySQL

**Requirements:**

1. The application provides an event management interface displaying all event records with controls to add, view, edit and delete individual events. [Evidence: Frontend components, page implementations and UI event handlers]

2. The database stores one entity named `Event` with the fields `id`, `title`, `venue`, `event_date`, `capacity`, `ticket_price`, `status` and `created_at`, with `id` as its unique identifier and no relationships. [Evidence: Database schema, initialization scripts and entity definitions]

3. The REST API implements `GET /api/events` (200), `GET /api/events/:id` (200 or 404), `POST /api/events` (201), `PUT /api/events/:id` (200 or 404) and `DELETE /api/events/:id` (200 or 404). [Evidence: API route definitions, HTTP method handlers and response declarations]

4. The API validates create and update requests: `title` and `venue` are non-empty strings, `capacity` is a positive integer, `ticket_price` is non-negative, and `status` is `draft` or `published`, returning 400 on invalid input. [Evidence: Validation functions, request handlers and API error responses]

**Deliverables:**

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

### project 2

**Project ID:** FSD-02-T5

**Difficulty Tier:** Intermediate

**Title:** Online Store Account Management Portal

**Overview:** Independent merchants and customers need private accounts so product listings and personal orders remain separated across users. Build a full-stack Online Store portal with registration, login and authenticated CRUD operations for merchant products and customer orders.

**Tech Stack / Tools (recommended):**

- **Core:** React, Node.js + Express, SQLite, REST API, password hashing, token-based authentication
- **Alternatives allowed:**
    - Frontend framework: Vue, Angular
    - Backend framework: Python + FastAPI, Python + Django
    - Database: PostgreSQL, MySQL
    - No approved alternative currently listed: Password hashing, token-based authentication

**Requirements:**

1. The application provides registration and login views supporting merchant or customer accounts, displaying error messages for invalid credentials or duplicate email addresses. [Evidence: Frontend components, form handlers and authentication UI states]

2. The backend hashes passwords before storage, issues a token or session upon login, and applies authentication middleware to protect all product and order routes. [Evidence: Password hashing utilities, authentication handlers and middleware]

3. The REST API implements `POST /api/auth/register` (201/409), `POST /api/auth/login` (200/401), `POST /api/auth/logout` (200), `/api/products` CRUD (200/201/403/404), and `GET /api/orders`, `POST /api/orders`, `GET/DELETE /api/orders/:id` (200/201/400/403/404). [Evidence: API route definitions, method handlers and status-code responses]

4. The authenticated interface lets merchants manage their own product listings and lets customers create, view and delete their own orders while enforcing `quantity <= stock`. [Evidence: Frontend components, authenticated API calls and state handlers]

5. The database stores `Users` (`id`, `name`, `email`, `password_hash`, `account_type`), `Products` (`id`, `merchant_id`, `name`, `category`, `price`, `stock`) and `Orders` (`id`, `customer_id`, `product_id`, `customer_name`, `quantity`, `total_amount`, `status`, `created_at`) with ownership checks. [Evidence: Database schema, migration scripts and data-access queries]

**Deliverables:**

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

### project 3

**Project ID:** FSD-03-T6

**Difficulty Tier:** Advanced

**Title:** Appointment Booking Role-Based Platform

**Overview:** Service clinics and studios need separate permissions for providers and clients while enriching booking pages with live external data such as holidays or timezone details. Build a full-stack Appointment Booking platform backed by a production-grade relational database, role-based access control and one free public external API.

**Tech Stack / Tools (recommended):**

- **Core:** React, Node.js + Express, REST API, password hashing, token-based authentication, PostgreSQL, user roles, one external API
- **Alternatives allowed:**
    - Frontend framework: Vue, Angular
    - Backend framework: Python + FastAPI, Python + Django
    - Database: MySQL
    - No approved alternative currently listed: Password hashing, token-based authentication, user roles, external API integration

**Requirements:**

1. The database uses a production-grade relational schema storing `Users` (`id`, `name`, `email`, `password_hash`, `role`), `Services` (`id`, `provider_id`, `title`, `duration_minutes`, `price`) and `Appointments` (`id`, `service_id`, `client_id`, `scheduled_at`, `status`, `notes`) with foreign keys. [Evidence: Relational database schema, migrations and connection configuration]

2. The authentication system assigns each user a role of `provider` or `client`, and authorization middleware restricts service creation, editing and deletion routes exclusively to `provider` accounts. [Evidence: Role checks, authorization middleware and protected route handlers]

3. The REST API implements `GET /api/services` (200), `POST /api/services` (201 or 403), `PUT /api/services/:id` (200, 403 or 404), `DELETE /api/services/:id` (200, 403 or 404) and `POST /api/appointments` (201 or 400). [Evidence: API route definitions and status-code handlers]

4. The backend exposes `GET /api/appointments` returning all appointments for providers and only personal bookings for clients, plus `PATCH /api/appointments/:id/status` validating `confirmed`, `cancelled` or `completed` transitions. [Evidence: Appointment query handlers and status validation logic]

5. The backend integrates one free public external API without requiring payment or a credit card, fetching supplemental timezone, holiday or weather data for appointment pages with fallback handling. [Evidence: External API client module, route handler and error fallback]

6. The frontend provides role-aware views separating provider service-management controls from client booking screens, displaying external API data alongside loading and error states. [Evidence: Frontend pages, conditional role rendering and API handlers]

**Deliverables:**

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

## Web Development (WEB)

### project 1

**Project ID:** WEB-01-T4

**Difficulty Tier:** Beginner

**Title:** Responsive Travel Guide Landing Page

**Overview:** Independent travelers visiting a new destination often struggle to find key highlights, seasonal tips and sample itineraries on mobile screens. Build a responsive Travel Guide web page following a structured section layout across mobile, tablet and desktop breakpoints.

**Tech Stack / Tools (recommended):**

- **Core:** HTML, CSS (responsive layout), basic JavaScript
- **Alternatives allowed:**
    - Programming language: TypeScript
    - No approved alternative currently listed: HTML5, CSS3

**Requirements:**

1. The page contains six sections in order: navigation header, hero destination banner, top attractions grid, seasonal travel guide, three-day itinerary summary and contact footer. [Evidence: HTML markup and ordered section structure]

2. The responsive layout defines explicit styling rules for 360px, 768px and 1280px breakpoints, collapsing the attractions grid from multi-column desktop layout to a single column on 360px screens. [Evidence: Stylesheets and media-query declarations]

3. The interactive navigation script toggles a mobile menu open and closed on small screens and smoothly scrolls links to their matching page sections. [Evidence: Script event listeners and navigation toggle handlers]

4. The document uses semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), descriptive alternative text on all images and readable color contrast declared in the styles. [Evidence: HTML semantic elements, image attributes and style color tokens]

**Deliverables:**

YAXORA provides:

- Project brief
- Mandatory requirements
- Recommended technology stack
- Submission instructions

Student submits:

- Public GitHub repository containing complete implementation and required committed reports or outputs.
- README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.
- .env.example without secrets, where environment variables are required.

### project 2

**Project ID:** WEB-02-T5

**Difficulty Tier:** Intermediate

**Title:** Interactive Healthcare Clinic Directory Site

**Overview:** Patients searching for local clinics need quick ways to browse specialist profiles, view clinic hours and filter locations interactively without page reloads. Build an interactive Healthcare Clinic web interface powered by data from a free public API with live search and filtering controls.

**Tech Stack / Tools (recommended):**

- **Core:** HTML, CSS (responsive layout), JavaScript calling a public API, interactive UI
- **Alternatives allowed:**
    - Programming language: TypeScript
    - No approved alternative currently listed: HTML5, CSS3

**Requirements:**

1. The application fetches clinic or practitioner records asynchronously from one free public API requiring no payment, mapping retrieved fields into synthetic healthcare clinic profiles. [Evidence: API fetch module and data-transformation logic]

2. The interactive interface renders search input and specialty filter controls that dynamically update the displayed clinic cards in the browser without full page reloads. [Evidence: Filter event handlers and DOM rendering functions]

3. The clinic card detail modal or expandable panel displays address, consultation hours, specialty and synthetic contact details when a user selects a clinic card. [Evidence: Detail panel markup, click listeners and state toggle logic]

4. The UI implements distinct loading, empty-results and network-error states with visible user messaging and a retry control when the external request fails. [Evidence: Conditional rendering states and retry handler]

5. The responsive stylesheet defines layout rules at 360px, 768px and 1280px breakpoints so filter controls and clinic cards remain readable without horizontal overflow. [Evidence: Stylesheets and media-query declarations]

**Deliverables:**

YAXORA provides:

- Project brief
- Mandatory requirements
- Recommended technology stack
- Submission instructions

Student submits:

- Public GitHub repository containing complete implementation and required committed reports or outputs.
- README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.
- .env.example without secrets, where environment variables are required.

### project 3

**Project ID:** WEB-03-T6

**Difficulty Tier:** Advanced

**Title:** Finance Dashboard Single-Page Web Application

**Overview:** Small business owners need a centralized browser workspace to switch between income summaries, expense categories and saved budget targets without losing filter context. Build a component-based Finance Dashboard web application with client-side routing and centralized state management.

**Tech Stack / Tools (recommended):**

- **Core:** HTML, CSS (responsive layout), JavaScript, React, page routing, state management
- **Alternatives allowed:**
    - Programming language: TypeScript
    - Frontend framework: Vue, Angular
    - No approved alternative currently listed: HTML5, CSS3

**Requirements:**

1. The application is built from reusable UI components for navigation sidebar, KPI summary card, transaction table, category filter bar and alert banner. [Evidence: Component source files and module imports]

2. The client-side routing defines at least four views: Overview (`/`), Transactions (`/transactions`), Transaction Detail (`/transactions/:id`) and Budgets (`/budgets`), plus a fallback not-found route. [Evidence: Router configuration and page component declarations]

3. The centralized state store manages synthetic transaction records, active category filter, date-range selector and monthly budget targets, supporting add, update and delete actions. [Evidence: State provider, store or reducer definitions and dispatch handlers]

4. The Transactions view synchronizes keyword search and category filtering with the shared state store and displays matching count and net cash-flow totals. [Evidence: Filter controls, state selectors and summary calculations]

5. The Budgets view persists custom monthly budget targets in browser local storage and displays remaining allowance per category using shared transaction totals. [Evidence: Storage read/write helpers and budget calculation logic]

6. The responsive styles define layout rules across 360px, 768px and 1280px breakpoints for navigation, KPI grids and transaction tables without horizontal overflow. [Evidence: Stylesheets and responsive layout declarations]

**Deliverables:**

YAXORA provides:

- Project brief
- Mandatory requirements
- Recommended technology stack
- Submission instructions

Student submits:

- Public GitHub repository containing complete implementation and required committed reports or outputs.
- README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.
- .env.example without secrets, where environment variables are required.

## Data Science (DSC)

### project 1

**Project ID:** DSC-01-T4

**Difficulty Tier:** Beginner

**Title:** E-commerce Customer Behaviour Data Preparation

**Overview:** E-commerce analysts often receive raw browsing and purchase logs with missing entries and duplicate rows that skew customer metrics. Prepare an e-commerce customer behaviour dataset by auditing data quality, applying documented preparation steps and producing a descriptive statistics report.

**Tech Stack / Tools (recommended):**

- **Core:** Python, pandas, Jupyter
- **Alternatives allowed:**
    - Programming language: R
    - Data processing (Python): Polars
    - Data processing (R): No approved alternative currently listed
    - No approved alternative currently listed: Jupyter

**Requirements:**

1. The repository contains DATA.md listing the dataset's source, licence, row count and column count, and the dataset meets this tier's spec: at least 1,000 rows and 6 columns, containing missing values or duplicate rows. [Evidence: DATA.md and committed dataset file or download script]

2. The repository contains a notebook or script that loads the customer dataset and exports an initial data-quality audit listing column data types, missing-value counts and duplicate-row counts. [Evidence: Analysis notebook or script and initial audit output]

3. The data-preparation code resolves missing values and duplicate rows using documented rules, and commits a before-and-after summary showing exact record counts. [Evidence: Data-preparation code and committed summary table or file]

4. The committed descriptive statistics report includes count, mean, median, standard deviation, minimum and maximum for numeric fields, plus frequency counts for categorical fields. [Evidence: Notebook outputs and committed statistics report file]

**Deliverables:**

YAXORA provides:

- Project brief
- Mandatory requirements
- Recommended technology stack
- Submission instructions

Student submits:

- Public GitHub repository containing complete implementation and required committed reports or outputs.
- README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.
- DATA.md and dataset file or documented download script for Data Science and AI & ML projects.

### project 2

**Project ID:** DSC-02-T5

**Difficulty Tier:** Intermediate

**Title:** Telecom Customer Churn Exploratory Analysis

**Overview:** Telecom retention teams need visual insights into customer usage patterns and service segments associated with account cancellations. Perform an exploratory data analysis on a telecom customer churn dataset, generating committed visualizations and a structured written insights report.

**Tech Stack / Tools (recommended):**

- **Core:** Python, pandas, Jupyter, matplotlib charts, exploratory analysis
- **Alternatives allowed:**
    - Programming language: R
    - Data processing (Python): Polars
    - Data processing (R): No approved alternative currently listed
    - Visualization (Python): Plotly
    - Visualization (R): No approved alternative currently listed
    - No approved alternative currently listed: Jupyter

**Requirements:**

1. The repository contains DATA.md listing the dataset's source, licence, row count and column count, and the dataset meets this tier's spec: at least 1,000 rows and 8 columns with at least 4 numeric and 2 categorical columns. [Evidence: DATA.md and committed dataset file or download script]

2. The exploratory analysis code computes univariate summaries, missing-value percentages, outlier checks and grouped comparisons across at least two categorical dimensions. [Evidence: Notebook or analysis script and computed summary tables]

3. The repository contains at least four committed chart images with titles, labeled axes and legends covering numeric distributions, categorical counts, segment comparisons and numeric correlations. [Evidence: Committed chart image files and plotting code]

4. The correlation analysis exports a numeric correlation matrix table identifying the three strongest feature pairs with exact correlation values. [Evidence: Correlation calculation code and committed table or output]

5. The committed written insights report contains headings for Executive Summary, Key Findings, Data Limitations and Retention Recommendations, referencing exact figures from the analysis outputs. [Evidence: Committed insights markdown or report file]

**Deliverables:**

YAXORA provides:

- Project brief
- Mandatory requirements
- Recommended technology stack
- Submission instructions

Student submits:

- Public GitHub repository containing complete implementation and required committed reports or outputs.
- README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.
- DATA.md and dataset file or documented download script for Data Science and AI & ML projects.

### project 3

**Project ID:** DSC-03-T6

**Difficulty Tier:** Advanced

**Title:** HR Attrition Multi-Source SQL Analysis

**Overview:** Human resources leaders need unified workforce insights drawn from separate employee profile and performance or compensation tables to understand attrition patterns. Build a multi-source SQL analysis pipeline and dashboard-style report examining HR and employee attrition data.

**Tech Stack / Tools (recommended):**

- **Core:** Python, pandas, Jupyter, matplotlib charts, exploratory analysis, SQL on SQLite, combining multiple data sources, dashboard-style report
- **Alternatives allowed:**
    - Programming language: R
    - Data processing (Python): Polars
    - Data processing (R): No approved alternative currently listed
    - Visualization (Python): Plotly
    - Visualization (R): No approved alternative currently listed
    - SQL database: DuckDB, PostgreSQL
    - No approved alternative currently listed: Jupyter

**Requirements:**

1. The repository contains DATA.md listing the dataset's source, licence, row count and column count, and the dataset meets this tier's spec: two tables joinable on a key, or one table split into two. [Evidence: DATA.md and committed dataset file or download script]

2. The database loading script imports both tables into a relational database with documented primary and join keys, verifying row counts before and after loading. [Evidence: Ingestion script, schema definitions and row-count checks]

3. The repository contains at least five committed SQL queries using joins, grouping, filtering and aggregations to analyze attrition rates, department summaries and tenure segments. [Evidence: SQL query files or query strings in analysis code]

4. The analysis executes a multi-source join validation step checking unmatched keys, duplicate join records and missing attribute counts across the joined dataset. [Evidence: Join-validation code and committed verification output]

5. The repository contains at least four committed chart images generated from the joined SQL query outputs, each containing a title, axis labels and legend. [Evidence: Committed chart image files and plotting code]

6. The committed dashboard-style report presents headings for Workforce Overview, Key Attrition KPIs, Department Findings, Embedded Visuals and Actionable Recommendations referencing exact query results. [Evidence: Committed dashboard report markdown or document]

**Deliverables:**

YAXORA provides:

- Project brief
- Mandatory requirements
- Recommended technology stack
- Submission instructions

Student submits:

- Public GitHub repository containing complete implementation and required committed reports or outputs.
- README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.
- DATA.md and dataset file or documented download script for Data Science and AI & ML projects.

## AI & ML (AML)

### project 1

**Project ID:** AML-01-T4

**Difficulty Tier:** Beginner

**Title:** Purchase Conversion Baseline Prediction Model

**Overview:** Digital commerce teams need an initial predictive model to estimate whether browsing sessions will end in a completed purchase. Build a reproducible machine learning pipeline that prepares tabular session data, trains a baseline classifier and commits an evaluation metrics report.

**Tech Stack / Tools (recommended):**

- **Core:** Python, scikit-learn, Jupyter
- **Alternatives allowed:**
    - Programming language: R
    - Machine learning (Python): No approved alternative currently listed
    - Machine learning (R): Tidymodels, Caret
    - No approved alternative currently listed: Jupyter

**Requirements:**

1. The repository contains DATA.md listing the dataset's source, licence, row count and column count, and the dataset meets this tier's spec: tabular data with a binary or categorical target column, at least 2,000 rows and 8 feature columns. [Evidence: DATA.md and committed dataset file or download script]

2. The training code splits data into reproducible train and test sets using a fixed random seed and applies numeric scaling or categorical encoding without data leakage. [Evidence: Preprocessing and split logic in training script or notebook]

3. The training pipeline fits at least one baseline classification model on the training set and saves the trained model artifact or serialized pipeline configuration. [Evidence: Model training code and saved artifact or export logic]

4. The committed evaluation report records accuracy, precision, recall, F1 score and a confusion matrix table evaluated strictly on the held-out test set. [Evidence: Evaluation code and committed metrics report file]

**Deliverables:**

YAXORA provides:

- Project brief
- Mandatory requirements
- Recommended technology stack
- Submission instructions

Student submits:

- Public GitHub repository containing complete implementation and required committed reports or outputs.
- README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.
- DATA.md and dataset file or documented download script for Data Science and AI & ML projects.

### project 2

**Project ID:** AML-02-T5

**Difficulty Tier:** Intermediate

**Title:** Delivery Delay Model Comparison Pipeline

**Overview:** Logistics coordinators want more accurate delivery delay predictions by engineering informative features and benchmarking multiple candidate algorithms. Build a machine learning workflow that constructs engineered features, compares at least three models under cross-validation and commits a comparison report.

**Tech Stack / Tools (recommended):**

- **Core:** Python, scikit-learn, Jupyter, feature engineering, comparing several models
- **Alternatives allowed:**
    - Programming language: R
    - Machine learning (Python): No approved alternative currently listed
    - Machine learning (R): Tidymodels, Caret
    - No approved alternative currently listed: Jupyter

**Requirements:**

1. The repository contains DATA.md listing the dataset's source, licence, row count and column count, and the dataset meets this tier's spec: tabular data with a binary or categorical target column, at least 2,000 rows and 8 feature columns. [Evidence: DATA.md and committed dataset file or download script]

2. The preprocessing pipeline creates at least three engineered features using ratios, interactions, binning or aggregations, documenting each feature's rationale in code comments or markdown. [Evidence: Feature-engineering functions and explanatory documentation]

3. The training workflow evaluates at least three distinct classification model families using identical train-test splits and stratified cross-validation inside a leakage-free pipeline. [Evidence: Model-training loops, pipeline objects and validation splits]

4. The committed comparison table reports cross-validation mean and standard deviation plus held-out test accuracy, precision, recall and F1 score for every candidate model. [Evidence: Committed model-comparison report or table file]

5. The repository includes a written model-selection summary identifying the chosen model, justifying the selection from reported metrics and documenting observed trade-offs. [Evidence: Model-selection narrative in report or notebook]

**Deliverables:**

YAXORA provides:

- Project brief
- Mandatory requirements
- Recommended technology stack
- Submission instructions

Student submits:

- Public GitHub repository containing complete implementation and required committed reports or outputs.
- README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.
- DATA.md and dataset file or documented download script for Data Science and AI & ML projects.

### project 3

**Project ID:** AML-03-T6

**Difficulty Tier:** Advanced

**Title:** Predictive Maintenance Tuned Inference API

**Overview:** Operations engineers need automated failure-risk predictions served through a reliable local API built from a tuned machine learning pipeline. Build a Predictive Maintenance workflow that tunes a classification pipeline, exports the selected artifact and exposes an inference API endpoint.

**Tech Stack / Tools (recommended):**

- **Core:** Python, scikit-learn, Jupyter, feature engineering, comparing several models, model tuning pipeline, FastAPI endpoint
- **Alternatives allowed:**
    - Programming language: R
    - Machine learning (Python): No approved alternative currently listed
    - Machine learning (R): Tidymodels, Caret
    - API framework: Flask
    - No approved alternative currently listed: Jupyter

**Requirements:**

1. The repository contains DATA.md listing the dataset's source, licence, row count and column count, and the dataset meets this tier's spec: tabular data with a binary or categorical target column, at least 3,000 rows and 8 feature columns. [Evidence: DATA.md and committed dataset file or download script]

2. The training code uses a fixed random seed with preprocessing fitted only on training data, performs grid or randomized search cross-validation, and commits tested parameter ranges and best parameters. [Evidence: Hyperparameter tuning script and committed search results]

3. The pipeline compares baseline versus tuned performance on the held-out test set in a committed report containing accuracy, precision, recall, F1 score and ROC-AUC. [Evidence: Evaluation script and committed metrics report]

4. The training workflow serializes the complete tuned preprocessing-and-model pipeline artifact and loads it inside the inference service without retraining at startup. [Evidence: Artifact export code and API startup loader]

5. The inference API implements `GET /health` (200) and `POST /predict` (200 or 422), validating request feature schemas and returning predicted label and probability fields. [Evidence: API route handlers and request/response schema definitions]

6. The README documents sample JSON request and response payloads for `POST /predict`, the command to start the local inference server and offline artifact limitations. [Evidence: README API usage and execution sections]

**Deliverables:**

YAXORA provides:

- Project brief
- Mandatory requirements
- Recommended technology stack
- Submission instructions

Student submits:

- Public GitHub repository containing complete implementation and required committed reports or outputs.
- README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.
- DATA.md and dataset file or documented download script for Data Science and AI & ML projects.

## AI Agents (AGT)

### project 1

**Project ID:** AGT-01-T4

**Difficulty Tier:** Beginner

**Title:** Sales Operations Structured Output Assistant

**Overview:** Sales operations teams spend hours manually converting unstructured prospect notes into structured CRM fields. Build a local Sales Operations Assistant that sends deal notes to a local language model runtime and validates responses against a strict output schema.

**Tech Stack / Tools (recommended):**

- **Core:** Python, Ollama (local LLM runtime), Pydantic (schema-validated JSON output)
- **Alternatives allowed:**
    - Programming language: JavaScript, TypeScript
    - Schema validation (JavaScript/TypeScript): Zod
    - Local LLM runtime: No approved alternative currently listed

**Requirements:**

1. The application connects to a configurable local language model endpoint via environment variable without hardcoding hosted service keys or specific model credentials. [Evidence: Model client wrapper and `.env.example` configuration]

2. The schema definition enforces structured sales fields: `deal_name`, `account_tier` (`enterprise`, `mid_market`, `smb`), `priority` (`high`, `medium`, `low`), `next_action` and `follow_up_days` (integer). [Evidence: Output schema definition file or class]

3. The validation handler parses model responses into the defined schema, retries or catches malformed JSON outputs and logs structured validation errors on failure. [Evidence: Parsing, validation and error-handling functions]

4. The repository includes at least five committed synthetic sales-note inputs and matching committed validated output records demonstrating schema compliance. [Evidence: Sample input files and committed output JSON records]

**Deliverables:**

YAXORA provides:

- Project brief
- Mandatory requirements
- Recommended technology stack
- Submission instructions

Student submits:

- Public GitHub repository containing complete implementation and required committed reports or outputs.
- README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.
- .env.example without secrets, where environment variables are required.

### project 2

**Project ID:** AGT-02-T5

**Difficulty Tier:** Intermediate

**Title:** Product Documentation Tool-Calling Agent

**Overview:** Product engineers answering documentation questions need an assistant that can look up accurate local reference entries rather than relying solely on generated text. Build a local Product Documentation Assistant that invokes two deterministic lookup tools and returns schema-validated answers.

**Tech Stack / Tools (recommended):**

- **Core:** Python, Ollama (local LLM runtime), Pydantic (schema-validated JSON output), tool calling (1–2 tools)
- **Alternatives allowed:**
    - Programming language: JavaScript, TypeScript
    - Schema validation (JavaScript/TypeScript): Zod
    - Local LLM runtime: No approved alternative currently listed

**Requirements:**

1. The repository defines two deterministic local tools: a documentation keyword search tool and an article lookup-by-ID tool operating over committed synthetic product documentation entries. [Evidence: Tool function definitions and synthetic documentation store]

2. The agent dispatcher parses structured tool-call selections from the local model output, executes only registered tool names and rejects unknown tool identifiers. [Evidence: Tool registry and dispatch routing logic]

3. The final response schema validates `answer`, `cited_doc_ids` (list of strings), `tool_used` (string or null) and `confidence` (`high`, `medium`, `low`). [Evidence: Response schema definition and validation calls]

4. The agent gracefully handles empty search results and malformed tool arguments by returning structured error or fallback messages instead of crashing. [Evidence: Input validation and fallback error handlers]

5. The repository includes committed sample transcripts for at least four documentation queries showing user prompt, selected tool call, tool result and final validated JSON output. [Evidence: Committed sample transcript or trace files]

**Deliverables:**

YAXORA provides:

- Project brief
- Mandatory requirements
- Recommended technology stack
- Submission instructions

Student submits:

- Public GitHub repository containing complete implementation and required committed reports or outputs.
- README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.
- .env.example without secrets, where environment variables are required.

### project 3

**Project ID:** AGT-03-T6

**Difficulty Tier:** Advanced

**Title:** IT Helpdesk Multi-Step Memory Agent

**Overview:** IT support analysts handling multi-turn incident troubleshooting need an assistant that remembers prior context, recovers from transient model errors and follows step-by-step resolution workflows. Build a local IT Helpdesk Assistant supporting multi-step execution, conversation memory and retry handling.

**Tech Stack / Tools (recommended):**

- **Core:** Python, Ollama (local LLM runtime), Pydantic (schema-validated JSON output), tool calling (1–2 tools), memory, multi-step flow, retry on errors and rate limits
- **Alternatives allowed:**
    - Programming language: JavaScript, TypeScript
    - Schema validation (JavaScript/TypeScript): Zod
    - Local LLM runtime: No approved alternative currently listed

**Requirements:**

1. The agent implements a multi-step loop separating intent classification, local tool lookup and response synthesis with a configurable maximum step limit preventing infinite execution. [Evidence: Agent loop orchestrator and step-limit configuration]

2. The conversation memory module stores turn-by-turn user and assistant messages, trims older entries when exceeding a configured window limit and passes recent context to each call. [Evidence: Memory store class, trimming logic and context injection]

3. The local model client implements retry logic with exponential backoff and a maximum retry count for transient timeouts, connection errors and rate-limit responses. [Evidence: Retry wrapper, backoff calculation and exception handling]

4. The agent registers two local IT helpdesk tools querying synthetic ticket status and knowledge-base troubleshooting steps, enforcing schema validation on both tool arguments and final responses. [Evidence: Tool registry, schemas and synthetic IT dataset]

5. The final response schema validates `intent`, `ticket_id`, `resolution_steps` (list of strings), `escalate` (boolean) and `error_note` (string or null) across all execution paths. [Evidence: Response schema definitions and validator calls]

6. The repository includes committed multi-turn execution traces covering at least three helpdesk conversations plus one simulated retry-recovery scenario showing attempt counts and outcomes. [Evidence: Committed trace logs or JSON transcript files]

**Deliverables:**

YAXORA provides:

- Project brief
- Mandatory requirements
- Recommended technology stack
- Submission instructions

Student submits:

- Public GitHub repository containing complete implementation and required committed reports or outputs.
- README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.
- .env.example without secrets, where environment variables are required.

## Cybersecurity (CYB)

### project 1

**Project ID:** CYB-01-T4

**Difficulty Tier:** Beginner

**Title:** Payments Merchant Portal Log Auditor

**Overview:** Payments security analysts need lightweight command-line scripts to inspect merchant portal transaction logs for refund spikes and suspicious void activity. Build a local log-auditing script that parses synthetic merchant payment-event logs, skips malformed lines and outputs a risk-tier audit summary.

**Tech Stack / Tools (recommended):**

- **Core:** Python, Linux command line
- **Alternatives allowed:**
    - Programming / scripting language: Bash, PowerShell

**Requirements:**

1. The script parses a committed synthetic merchant payment-event log containing timestamp, `merchant_id`, `event_type` (`payment`, `refund`, `void`, `payout`), `amount` and `status` fields, skipping malformed lines while counting them. [Evidence: Log parsing script and committed synthetic log file]

2. The audit logic detects time-windowed refund or void bursts per merchant, flags merchants exceeding configured burst thresholds and computes summary counts grouped by merchant risk tier. [Evidence: Burst-detection, threshold and risk-tier aggregation functions]

3. The committed audit report displays total processed and skipped lines, flagged `merchant_id` burst windows, merchant risk-tier summary counts and top refund-volume merchants without exposing secrets. [Evidence: Committed audit report file]

4. The README documents the payment-event log schema, burst time window and threshold, malformed-line handling, local-only scope and exact command to run the audit script. [Evidence: README usage and security-scope sections]

**Deliverables:**

YAXORA provides:

- Project brief
- Mandatory requirements
- Recommended technology stack
- Submission instructions

Student submits:

- Public GitHub repository containing complete implementation and required committed reports or outputs.
- README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.

### project 2

**Project ID:** CYB-02-T5

**Difficulty Tier:** Intermediate

**Title:** Cloud File-Sharing Portal Vulnerability Remediation

**Overview:** Security engineers maintaining file-sharing portals must eliminate injection, path-traversal and access-control defects before customer data is exposed. Build a locally developed vulnerable Cloud File-Sharing Portal alongside its remediated version and document every flaw and fix.

**Tech Stack / Tools (recommended):**

- **Core:** Python, Linux command line, Node.js + Express (locally developed vulnerable demonstration application)
- **Alternatives allowed:**
    - Programming / scripting language: Bash, PowerShell
    - Demo application framework: Python + Flask, Python + Django

**Requirements:**

1. The `vulnerable-version/` directory contains a local file-sharing portal with file search, file download and owner-management features exhibiting SQL injection, path traversal and missing authorization flaws. [Evidence: Source files inside `vulnerable-version/` and synthetic seed data]

2. The `fixed-version/` directory preserves the same three file-sharing features while eliminating SQL injection, path traversal and missing authorization vulnerabilities. [Evidence: Source files inside `fixed-version/` and route handlers]

3. The fixed file-search handler uses parameterized database queries instead of string concatenation when filtering synthetic file metadata records. [Evidence: Database query functions across both versions]

4. The fixed file-download and owner-management handlers validate resolved file paths against an allowed base directory and enforce authenticated ownership checks before access. [Evidence: Path-validation helpers and authorization middleware in fixed version]

5. The committed `FLAWS.md` documents each flaw's location, impact, fix summary and verification steps, and the README displays a localhost-only warning prohibiting public deployment or external testing of `vulnerable-version/`. [Evidence: `FLAWS.md` document headings and README safety warning]

**Deliverables:**

YAXORA provides:

- Project brief
- Mandatory requirements
- Recommended technology stack
- Submission instructions

Student submits:

- Public GitHub repository containing complete implementation and required committed reports or outputs.
- README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.
- .env.example without secrets, where environment variables are required.

### project 3

**Project ID:** CYB-03-T6

**Difficulty Tier:** Advanced

**Title:** HR Portal Log Detection Automation

**Overview:** Security operations teams protecting HR employee portals need automated scripts that turn raw local access logs into actionable alert summaries using clear detection rules. Build a local detection automation script that evaluates synthetic HR portal logs against defined thresholds and outputs structured alerts.

**Tech Stack / Tools (recommended):**

- **Core:** Python, Linux command line, log analysis, detection automation
- **Alternatives allowed:**
    - Programming / scripting language: Bash, PowerShell

**Requirements:**

1. The repository contains a synthetic HR portal log file with timestamp, `employee_id`, `ip_address`, `endpoint`, `http_status` and `action` fields covering normal and anomalous events. [Evidence: Committed synthetic log file and format documentation]

2. The script skips malformed lines with three rules: brute force (5+ HTTP 401 per IP, 5 min), privilege probe (2+ HTTP 403 admin, 10 min) and bulk export (3+ exports/user, 1 hour). [Evidence: Rule functions, time-window logic and threshold constants]

3. The generated alert record format contains `rule_id`, `severity` (`high`, `medium`, `low`), `source_ip`, `employee_id`, `event_count`, `matched_timestamps` and `recommended_action`. [Evidence: Alert schema builder and serialization logic]

4. The script exports alerts in both structured machine-readable format and a human-readable summary report committed to the repository. [Evidence: Export functions and committed alert output files]

5. The committed detection report contains headings for Log Scope, Detection Rules, Alert Summary, High-Severity Findings and Limitations using exact counts from the processed log. [Evidence: Committed detection report markdown file]

6. The README documents rule thresholds, local-only execution scope, exit behavior and the command to regenerate alert outputs from the synthetic log file. [Evidence: README configuration and usage sections]

**Deliverables:**

YAXORA provides:

- Project brief
- Mandatory requirements
- Recommended technology stack
- Submission instructions

Student submits:

- Public GitHub repository containing complete implementation and required committed reports or outputs.
- README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.

## Mobile (MOB)

### project 1

**Project ID:** MOB-01-T4

**Difficulty Tier:** Beginner

**Title:** Team Messaging Single-Screen Mobile App

**Overview:** Small project teams need a quick mobile scratchpad to post, categorize and clear short status messages without setting up external accounts. Build a single-screen Team Messaging mobile app that manages message records entirely in local component state.

**Tech Stack / Tools (recommended):**

- **Core:** React Native + Expo, local state
- **Alternatives allowed:**
    - Mobile development framework: Flutter

**Requirements:**

1. The application renders a single main screen containing a message composer form, category filter chips and a scrollable list of message cards. [Evidence: Main screen component and UI layout definitions]

2. The local state stores one entity named `Message` with fields `id`, `sender_name`, `body`, `category` (`update`, `blocker`, `question`) and `sent_at`, with no relationships. [Evidence: Entity type definition and local state initialization]

3. The screen supports adding new messages with non-empty validation on `sender_name` and `body`, filtering displayed messages by category and deleting individual messages. [Evidence: Form validation logic, filter state and delete handlers]

4. The app displays a total visible message count and an empty-state notice whenever no messages match the selected category filter. [Evidence: Conditional empty-state view and count rendering]

**Deliverables:**

YAXORA provides:

- Project brief
- Mandatory requirements
- Recommended technology stack
- Submission instructions

Student submits:

- Public GitHub repository containing complete implementation and required committed reports or outputs.
- README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.

### project 2

**Project ID:** MOB-02-T5

**Difficulty Tier:** Intermediate

**Title:** Healthcare Appointments Multi-Screen Mobile App

**Overview:** Patients scheduling routine checkups need a mobile experience to browse available clinics, inspect practitioner schedules and review appointment details across multiple screens. Build a multi-screen Healthcare Appointments mobile app connected to a free public API with full navigation.

**Tech Stack / Tools (recommended):**

- **Core:** React Native + Expo, local state, multiple screens with navigation, API data
- **Alternatives allowed:**
    - Mobile development framework: Flutter

**Requirements:**

1. The application implements navigation across at least three screens: Clinic List, Clinic Detail and Appointment Summary, passing selected clinic identifiers between routes. [Evidence: Navigation configuration and screen route declarations]

2. The data layer fetches clinic or practitioner records asynchronously from one free public API without requiring payment, mapping retrieved fields into synthetic healthcare appointment items. [Evidence: API service module and response mapping functions]

3. The Clinic List screen provides keyword search and specialty filter controls that dynamically update visible clinic entries without re-fetching remote data on every keystroke. [Evidence: Search input handler and client-side filter logic]

4. The Clinic Detail screen displays practitioner specialty, available time slots and a booking confirmation action that adds the selected appointment into shared screen state. [Evidence: Detail screen UI and selection state handler]

5. The application handles API loading, empty-results and network-error states with visible user messages and a retry button on failed requests. [Evidence: Conditional state views and retry trigger]

**Deliverables:**

YAXORA provides:

- Project brief
- Mandatory requirements
- Recommended technology stack
- Submission instructions

Student submits:

- Public GitHub repository containing complete implementation and required committed reports or outputs.
- README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.
- .env.example without secrets, where environment variables are required.

### project 3

**Project ID:** MOB-03-T6

**Difficulty Tier:** Advanced

**Title:** Expense Reporting Authenticated Mobile App

**Overview:** Field employees submitting travel receipts need a mobile app that keeps their session active, manages expense records consistently and retains entries across restarts. Build an Expense Reporting mobile app with a login flow, centralized state management and local device storage.

**Tech Stack / Tools (recommended):**

- **Core:** React Native + Expo, local state, multiple screens with navigation, API data, local storage, state management, login flow
- **Alternatives allowed:**
    - Mobile development framework: Flutter

**Requirements:**

1. The application implements a login screen validating non-empty credentials against a synthetic local account or free auth endpoint, guarding expense screens behind authenticated session state. [Evidence: Auth screen, validation logic and navigation guard]

2. The logout action clears the active session token or flag from both in-memory state and local device storage, returning the user to the login screen. [Evidence: Logout handler and storage removal calls]

3. The centralized state management layer manages authentication status, expense records, active category filter and running total reimbursement amount across all screens. [Evidence: State store, provider or controller definitions]

4. The expense form creates and edits entries with `title`, `category` (`travel`, `meals`, `supplies`, `other`), `amount` (positive number), `expense_date` and `status` (`draft`, `submitted`). [Evidence: Form component, field validation and state actions]

5. The local storage layer persists expense records and active session preferences to device storage, reloading saved data automatically when the app initializes. [Evidence: Storage read/write helper module and startup hydration]

6. The app fetches initial currency or sample expense category data from a free public API with loading, empty and error fallback states documented in the README. [Evidence: API fetch module, fallback states and README notes]

**Deliverables:**

YAXORA provides:

- Project brief
- Mandatory requirements
- Recommended technology stack
- Submission instructions

Student submits:

- Public GitHub repository containing complete implementation and required committed reports or outputs.
- README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.
- .env.example without secrets, where environment variables are required.

## DevOps (DOP)

### project 1

**Project ID:** DOP-01-T4

**Difficulty Tier:** Beginner

**Title:** Ticketing Service Containerized Local Application

**Overview:** Event engineering teams need repeatable local runtime environments so a ticketing service behaves identically across every developer laptop. Build a small synthetic Ticketing Service application and package it inside a container image with documented build and run instructions.

**Tech Stack / Tools (recommended):**

- **Core:** Docker
- **Alternatives allowed:**
    - Containerization: Podman

**Requirements:**

1. The repository contains a runnable Ticketing Service returning or displaying at least five synthetic events with `event_id`, `title`, `venue`, `available_seats` and `ticket_price` fields. [Evidence: Application source files and synthetic event dataset]

2. The application defines an explicit start entry point, port configuration and dependency manifest listing every library needed to launch the service. [Evidence: Entry-point code and dependency manifest file]

3. The container build file specifies a base image, working directory, dependency installation, source copy, exposed port and startup command. [Evidence: Container build configuration file]

4. The README documents exact commands to build the image, run the container locally, inspect running containers and verify the Ticketing Service response. [Evidence: README container build and run section]

**Deliverables:**

YAXORA provides:

- Project brief
- Mandatory requirements
- Recommended technology stack
- Submission instructions

Student submits:

- Public GitHub repository containing complete implementation and required committed reports or outputs.
- README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.
- .env.example without secrets, where environment variables are required.

### project 2

**Project ID:** DOP-02-T5

**Difficulty Tier:** Intermediate

**Title:** Store Service Automated CI Pipeline

**Overview:** E-commerce development teams need automated checks on every commit to prevent broken code and container configuration regressions from merging. Build a synthetic Store Service, define local container orchestration and configure a continuous integration pipeline covering linting, testing and build stages.

**Tech Stack / Tools (recommended):**

- **Core:** Docker, Docker Compose, GitHub Actions pipeline (lint, test, build)
- **Alternatives allowed:**
    - Containerization: Podman
    - Container orchestration: Podman Compose
    - No approved alternative currently listed: CI pipeline platform, linting, automated testing, application build

**Requirements:**

1. The repository contains a Store Service exposing or presenting synthetic product records with `product_id`, `name`, `category`, `price` and `stock_count` fields. [Evidence: Application source files and synthetic product data]

2. The automated test files validate product listing output, required field presence, non-negative prices and invalid-record handling without needing external paid services. [Evidence: Test suite files and assertion statements]

3. The linting configuration file declares code-quality rules and target source paths, with a corresponding script command to run linting locally. [Evidence: Lint config file and package or task scripts]

4. The container build and orchestration configurations define image build context, port mapping, environment variables and restart policy for local execution. [Evidence: Containerfile and compose orchestration file]

5. The CI workflow triggers on push and pull-request events and defines three distinct stages for linting, automated test execution and application or container image build. [Evidence: CI workflow YAML configuration]

**Deliverables:**

YAXORA provides:

- Project brief
- Mandatory requirements
- Recommended technology stack
- Submission instructions

Student submits:

- Public GitHub repository containing complete implementation and required committed reports or outputs.
- README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.
- .env.example without secrets, where environment variables are required.

### project 3

**Project ID:** DOP-03-T6

**Difficulty Tier:** Advanced

**Title:** Booking Service Local IaC Deployment

**Overview:** Platform engineering teams managing booking services need declarative local infrastructure definitions so containers, networks and volumes can be provisioned repeatably without manual steps. Build a synthetic Booking Service deployed through local infrastructure-as-code definitions and an automated deployment script.

**Tech Stack / Tools (recommended):**

- **Core:** Docker, Docker Compose, GitHub Actions pipeline (lint, test, build), Terraform (Docker provider) on local Docker, automated deploy
- **Alternatives allowed:**
    - Containerization: Podman
    - Container orchestration: Podman Compose
    - Infrastructure as Code: OpenTofu
    - No approved alternative currently listed: CI pipeline platform, linting, automated testing, application build, automated deploy

**Requirements:**

1. The repository contains a Booking Service exposing synthetic reservation records with `booking_id`, `customer_name`, `service_name`, `scheduled_date` and `status` fields plus a health endpoint. [Evidence: Application source files, synthetic data and health route]

2. The infrastructure-as-code files declare local container image, container resource, isolated network and persistent volume resources using configurable input variables and defined output values. [Evidence: IaC configuration files, variables and outputs]

3. The CI pipeline runs linting, automated tests, container build and infrastructure configuration validation checks on every push and pull request. [Evidence: CI workflow YAML configuration]

4. The automated deployment script validates prerequisites, initializes infrastructure state, applies the local deployment plan and confirms container readiness using a health-check probe. [Evidence: Deployment script and health-check logic]

5. The repository includes an `.env.example` documenting environment variables such as service port, image tag and network name without any hardcoded secrets or cloud credentials. [Evidence: `.env.example` file and variable references in configs]

6. The README documents exact local-only commands to run the CI checks locally, initialize and apply infrastructure-as-code definitions, execute deployment and destroy local resources. [Evidence: README deployment and teardown sections]

**Deliverables:**

YAXORA provides:

- Project brief
- Mandatory requirements
- Recommended technology stack
- Submission instructions

Student submits:

- Public GitHub repository containing complete implementation and required committed reports or outputs.
- README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.
- .env.example without secrets, where environment variables are required.
