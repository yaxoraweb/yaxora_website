# Project Details 45

## Full Stack

### project 1

**Project ID:** FSD-01-T2

**Difficulty Tier:** Beginner

**Title:** Invoice & Expense Management System

**Overview:** Freelancers and small business owners often lose track of unpaid invoices and scattered business expenses. Build a full-stack Invoice & Expense Management application that lets users create, view, update and delete financial entry records through a web interface connected to a REST API and database.

**Tech Stack / Tools (recommended):**

- **Core:** React, Node.js + Express, SQLite, REST API
- **Alternatives allowed:**
    - Frontend framework: Vue, Angular
    - Backend framework: Python + FastAPI, Python + Django
    - Database: PostgreSQL, MySQL

**Requirements:**

1. The application provides a financial records interface displaying all invoice and expense entries with controls to add, view, edit and delete individual entries. [Evidence: Frontend components, page implementations and UI event handlers]

2. The database stores one entity named `Entry` with the fields `id`, `title`, `entry_type`, `counterparty`, `amount`, `status`, `entry_date` and `created_at`, with `id` as its unique identifier and no relationships. [Evidence: Database schema, initialization scripts and entity definitions]

3. The REST API implements `GET /api/entries` (200), `GET /api/entries/:id` (200 or 404), `POST /api/entries` (201), `PUT /api/entries/:id` (200 or 404) and `DELETE /api/entries/:id` (200 or 404). [Evidence: API route definitions, HTTP method handlers and response declarations]

4. The API validates create and update requests: `title` and `counterparty` are non-empty strings, `entry_type` is `invoice` or `expense`, `amount` is a positive number, and `status` is `pending` or `paid`, returning 400 on invalid input. [Evidence: Validation functions, request handlers and API error responses]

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

**Project ID:** FSD-02-T3

**Difficulty Tier:** Intermediate

**Title:** Learning Management Course Portal

**Overview:** Instructors and independent learners need a private workspace to organize courses and track personal study progress without mixing records across accounts. Build a full-stack Learning Management portal with user registration, login and authenticated CRUD operations for each user's own courses and lessons.

**Tech Stack / Tools (recommended):**

- **Core:** React, Node.js + Express, SQLite, REST API, password hashing, token-based authentication
- **Alternatives allowed:**
    - Frontend framework: Vue, Angular
    - Backend framework: Python + FastAPI, Python + Django
    - Database: PostgreSQL, MySQL
    - No approved alternative currently listed: Password hashing, token-based authentication

**Requirements:**

1. The application provides registration and login views with email and password inputs, displaying error messages for invalid credentials or registration with an existing email address. [Evidence: Frontend components, form handlers and authentication UI states]

2. The backend hashes passwords before storage, issues a token or session upon login, and applies authentication middleware to protect all course and lesson routes. [Evidence: Password hashing utilities, authentication handlers and middleware]

3. The REST API implements `POST /api/auth/register` (201 or 409), `POST /api/auth/login` (200 or 401), and `POST /api/auth/logout` (200) with documented request and response fields. [Evidence: Authentication route definitions and request-response handlers]

4. The authenticated interface lets users create, view, update and delete their own courses and lessons, restricting all displayed records to the signed-in account. [Evidence: Frontend components, authenticated API calls and state handlers]

5. The database stores `Users` (`id`, `name`, `email`, `password_hash`), `Courses` (`id`, `user_id`, `title`, `category`, `status`, `created_at`) and `Lessons` (`id`, `course_id`, `user_id`, `title`, `duration_minutes`, `completed`) with ownership checks on every query. [Evidence: Database schema, migration scripts and data-access queries]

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

**Project ID:** FSD-03-T4

**Difficulty Tier:** Advanced

**Title:** Event Ticketing Management Platform

**Overview:** Event organizers and attendees need separate permissions to manage published events while enriching event pages with live external data such as weather or location details. Build a full-stack Event Ticketing platform backed by a production-grade relational database, role-based access control and an integration with one free public external API.

**Tech Stack / Tools (recommended):**

- **Core:** React, Node.js + Express, REST API, password hashing, token-based authentication, PostgreSQL, user roles, one external API
- **Alternatives allowed:**
    - Frontend framework: Vue, Angular
    - Backend framework: Python + FastAPI, Python + Django
    - Database: MySQL
    - No approved alternative currently listed: Password hashing, token-based authentication, user roles, external API integration

**Requirements:**

1. The database uses a production-grade relational schema storing `Users` (`id`, `name`, `email`, `password_hash`, `role`), `Events` (`id`, `organizer_id`, `title`, `venue`, `event_date`, `capacity`, `ticket_price`) and `Bookings` (`id`, `event_id`, `user_id`, `quantity`, `status`, `created_at`) with foreign keys. [Evidence: Relational database schema, migrations and connection configuration]

2. The authentication system assigns each user a role of `organizer` or `attendee`, and authorization middleware restricts event creation, editing and deletion routes exclusively to `organizer` accounts. [Evidence: Role checks, authorization middleware and protected route handlers]

3. The REST API implements `GET /api/events` (200), `POST /api/events` (201 or 403), `PUT /api/events/:id` (200, 403 or 404), `DELETE /api/events/:id` (200, 403 or 404), `POST /api/events/:id/bookings` (201 or 400) and `GET /api/bookings/me` (200). [Evidence: API route definitions, HTTP status handlers and validation logic]

4. The backend integrates one free public external API that requires no credit card, fetches supplemental venue or schedule information for an event, and handles upstream failure with a fallback response. [Evidence: External API client module, timeout or error handling]

5. The frontend provides separate organizer and attendee views for creating or managing events, booking tickets, viewing personal bookings and displaying the supplemental external API data. [Evidence: Frontend pages, role-aware navigation and API integration handlers]

6. The repository includes database initialization or migration files, seed scripts with synthetic events and roles, and `.env.example` documenting database and external API variables without secrets. [Evidence: Migration files, seed scripts and committed `.env.example`]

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

**Project ID:** WEB-01-T2

**Difficulty Tier:** Beginner

**Title:** Real Estate Property Listings Page

**Overview:** Home buyers and renters need a clear visual layout to compare available properties, pricing tiers and agent contact details on any screen size. Build a responsive single-page Real Estate Listings website from the specified section structure and layout breakpoints using static synthetic property data.

**Tech Stack / Tools (recommended):**

- **Core:** HTML, CSS (responsive layout), basic JavaScript
- **Alternatives allowed:**
    - Programming language: TypeScript
    - No approved alternative currently listed: HTML5, CSS3

**Requirements:**

1. The page contains a Header with agency name and navigation links, followed in order by Hero, Featured Properties, Neighborhood Highlights, Contact and Footer sections. [Evidence: HTML markup and section ordering]

2. The Hero section displays a headline, short subtitle and call-to-action link to Featured Properties; Featured Properties displays six synthetic property cards with image, title, location, bedrooms, bathrooms and price. [Evidence: HTML content, cards and navigation links]

3. The Neighborhood Highlights section presents three area cards with name, summary and average price; the Contact section displays a static inquiry layout with name, email, property reference and message fields. [Evidence: HTML cards, contact form markup and labels]

4. The stylesheet defines responsive layout rules for 360px, 768px and 1280px breakpoints, arranging property cards into 1, 2 and 3 columns respectively without horizontal overflow. [Evidence: CSS media queries, grid or flex layout rules]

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

**Project ID:** WEB-02-T3

**Difficulty Tier:** Intermediate

**Title:** Interactive Online Course Catalogue

**Overview:** Prospective learners need an interactive way to browse available online courses, search by topic and inspect course details fetched from an external source. Build an Online Course Catalogue website that retrieves course data from a free public API and provides search, filtering and detail views.

**Tech Stack / Tools (recommended):**

- **Core:** HTML, CSS (responsive layout), basic JavaScript, JavaScript calling a public API, interactive UI
- **Alternatives allowed:**
    - Programming language: TypeScript
    - No approved alternative currently listed: HTML5, CSS3

**Requirements:**

1. The catalogue page fetches data from a free public API requiring no credit card and renders course cards displaying title, category, instructor or author, level or rating, and thumbnail image. [Evidence: API fetch logic and course-card rendering code]

2. The interface opens a detail view or modal showing the selected course's title, full description, category, instructor or author, rating and image when a course card is selected. [Evidence: Detail view or modal component and click handlers]

3. The interface includes a keyword search input and category filter control that narrow displayed courses using query parameters or client-side filtering logic. [Evidence: Search input, filter controls and filtering functions]

4. The application displays distinct loading, empty-result and error messages when fetching or filtering course data fails or returns no matches. [Evidence: Conditional UI rendering and fetch error handling]

5. The responsive styles adapt navigation, filter controls and the course-card grid at 360px, 768px and 1280px widths without horizontal overflow. [Evidence: CSS media queries and responsive layout rules]

**Deliverables:**

YAXORA provides:

- Project brief
- Mandatory requirements
- Recommended technology stack
- Submission instructions

Student submits:

- Public GitHub repository containing complete implementation and required committed reports or outputs.
- README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.

### project 3

**Project ID:** WEB-03-T4

**Difficulty Tier:** Advanced

**Title:** Multi-Page Travel Guide Application

**Overview:** Travelers planning multi-day trips need a structured web application to navigate between destinations, compare attraction details and save a personal itinerary across pages. Build a component-based Travel Guide web application with client-side routing, shared state management and persistent itinerary saving.

**Tech Stack / Tools (recommended):**

- **Core:** HTML, CSS (responsive layout), basic JavaScript, JavaScript calling a public API, interactive UI, React, page routing, state management
- **Alternatives allowed:**
    - Programming language: TypeScript
    - Frontend framework: Vue, Angular
    - No approved alternative currently listed: HTML5, CSS3, page routing, state management

**Requirements:**

1. The application is built from reusable UI components for navigation bar, destination card, attraction item, itinerary summary and error banner. [Evidence: Component source files and module imports]

2. The client-side routing defines at least four views: Home (`/`), Destinations (`/destinations`), Destination Detail (`/destinations/:id`) and Saved Itinerary (`/itinerary`), plus a fallback not-found route. [Evidence: Router configuration and page component declarations]

3. The centralized state store manages destination data, active region filter, search query and saved itinerary items, allowing users to add, remove and clear itinerary stops. [Evidence: State provider, store or reducer definitions and dispatch handlers]

4. The Destinations view retrieves synthetic or free public API destination data and supports region filtering and keyword search synchronized with the shared application state. [Evidence: Data-fetching module, filter controls and state selectors]

5. The Saved Itinerary view persists selected stops in browser local storage and displays total saved stops and estimated trip duration in days. [Evidence: Storage read/write helpers and itinerary summary calculations]

6. The responsive styles define layout rules across 360px, 768px and 1280px breakpoints for navigation, destination grids and the itinerary list without horizontal overflow. [Evidence: Stylesheets and responsive layout declarations]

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

**Project ID:** DSC-01-T2

**Difficulty Tier:** Beginner

**Title:** Retail Sales & Inventory Data Preparation

**Overview:** Retail operations managers often receive messy transaction and stock exports that distort revenue and inventory totals. Prepare a retail sales and inventory dataset by auditing data quality, applying documented cleaning steps and producing a descriptive statistics report.

**Tech Stack / Tools (recommended):**

- **Core:** Python, pandas, Jupyter
- **Alternatives allowed:**
    - Programming language: R
    - Data processing (Python): Polars
    - Data processing (R): No approved alternative currently listed
    - No approved alternative currently listed: Jupyter

**Requirements:**

1. The repository contains DATA.md listing the dataset's source, licence, row count and column count, and the dataset meets this tier's spec: at least 1,000 rows and 6 columns, containing missing values or duplicate rows. [Evidence: DATA.md and committed dataset file or download script]

2. The repository contains a notebook or script that loads the retail dataset and prints or exports an initial data-quality audit listing column data types, missing-value counts and duplicate-row counts. [Evidence: Analysis notebook or script and initial audit output]

3. The data-cleaning implementation handles missing values and duplicate rows using documented rules, and commits a before-and-after cleaning summary showing exact record counts. [Evidence: Cleaning code and committed summary table or file]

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

**Project ID:** DSC-02-T3

**Difficulty Tier:** Intermediate

**Title:** Logistics & Delivery Performance EDA

**Overview:** Supply chain analysts need to diagnose late deliveries, transit bottlenecks and regional variance across shipment records. Conduct an exploratory data analysis on a logistics and delivery dataset with visual charts and written business insights.

**Tech Stack / Tools (recommended):**

- **Core:** Python, pandas, Jupyter, matplotlib charts, exploratory analysis
- **Alternatives allowed:**
    - Programming language: R
    - Data processing (Python): Polars
    - Visualization (Python): Plotly
    - Data processing (R): No approved alternative currently listed
    - Visualization (R): No approved alternative currently listed
    - No approved alternative currently listed: Jupyter

**Requirements:**

1. The repository contains DATA.md listing the dataset's source, licence, row count and column count, and the dataset meets this tier's spec: at least 1,000 rows and 8 columns with at least 4 numeric and 2 categorical columns. [Evidence: DATA.md and committed dataset file or download script]

2. The repository contains a notebook or script that loads the dataset and documents row count, column types, missing-value counts and summary statistics before exploratory grouping begins. [Evidence: Analysis notebook or script outputs]

3. The exploratory analysis investigates at least four distinct logistics performance questions covering delivery timeliness, distribution spreads and comparisons across categories or regions. [Evidence: Analysis notebook sections and grouped summary outputs]

4. The repository includes at least four committed chart images, each containing a title, labelled axes and a written interpretation below or alongside the visualization. [Evidence: Saved chart files and notebook commentary]

5. The committed written insights report summarizes at least four key findings, cites supporting numbers from the analysis and proposes three logistics actions grounded in those findings. [Evidence: Committed markdown or report file]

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

**Project ID:** DSC-03-T4

**Difficulty Tier:** Advanced

**Title:** E-Commerce Behaviour SQL Dashboard Report

**Overview:** E-commerce analytics teams need to combine separate operational tables to uncover purchasing patterns, repeat-order behaviour and category revenue. Build a multi-source SQL analysis pipeline on an e-commerce dataset and publish a dashboard-style summary report with charts and written recommendations.

**Tech Stack / Tools (recommended):**

- **Core:** Python, pandas, Jupyter, matplotlib charts, exploratory analysis, SQL on SQLite, combining multiple data sources, dashboard-style report
- **Alternatives allowed:**
    - Programming language: R
    - Data processing (Python): Polars
    - Visualization (Python): Plotly
    - SQL database: DuckDB, PostgreSQL
    - Data processing (R): No approved alternative currently listed
    - Visualization (R): No approved alternative currently listed
    - No approved alternative currently listed: Jupyter

**Requirements:**

1. The repository contains DATA.md listing the dataset's source, licence, row count and column count, and the dataset meets this tier's spec: two tables joinable on a key, or one table split into two. [Evidence: DATA.md and dataset files or download script]

2. The loading script or notebook imports both tables into the local SQL database, defines table schemas with primary and join keys, and outputs unmatched and duplicate join-key counts. [Evidence: Database loading script, schema definitions and join-validation output]

3. The repository contains at least six committed SQL queries that join both tables and apply aggregations, filtering, sorting and at least one window function or common table expression. [Evidence: Committed `.sql` files or notebook SQL cells]

4. The query results are exported or saved as committed summary tables displaying record counts, revenue or activity totals and category or segment breakdowns. [Evidence: Committed CSV, JSON or markdown result tables]

5. The dashboard-style report combines at least four visual charts derived from the SQL outputs, each with a title, labelled axes and key numeric takeaway. [Evidence: Committed report file (HTML, PDF or Markdown) and chart images]

6. The report closes with a written decision summary presenting at least three e-commerce recommendations directly linked to figures from the SQL queries and charts. [Evidence: Report recommendation section with cited numbers]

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
- DATA.md and dataset file or documented download script for Data Science and AI & ML projects.

## AI & ML (AML)

### project 1

**Project ID:** AML-01-T2

**Difficulty Tier:** Beginner

**Title:** Loan Default Prediction Baseline Model

**Overview:** Credit risk analysts need an initial statistical benchmark to identify applications at risk of default. Build a baseline supervised classification workflow using a public loan default dataset and publish a committed evaluation report with core metrics.

**Tech Stack / Tools (recommended):**

- **Core:** Python, scikit-learn, Jupyter
- **Alternatives allowed:**
    - Programming language: R
    - Machine learning (R): Tidymodels, Caret
    - No approved alternative currently listed: Machine learning (Python), Jupyter

**Requirements:**

1. The repository contains DATA.md listing the dataset's source, licence, row count and column count, and the dataset meets this tier's spec: at least 2,000 rows and 8 feature columns with a binary or categorical target. [Evidence: DATA.md and dataset file or download script]

2. The notebook or script documents the target definition, selected feature types, missing-value handling and preprocessing steps before model fitting begins. [Evidence: Preprocessing code and notebook documentation]

3. The training code splits data into train and test subsets using a fixed random seed and trains at least one baseline classification model. [Evidence: Data-splitting code and model training script or notebook]

4. The committed metrics report lists test-set accuracy, precision, recall, F1-score and confusion-matrix counts for the trained model. [Evidence: Committed metrics JSON, CSV or Markdown report]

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

**Project ID:** AML-02-T3

**Difficulty Tier:** Intermediate

**Title:** Marketing Campaign Response Model Comparison

**Overview:** Marketing teams need to target customers most likely to respond to campaigns instead of wasting outreach budget across every segment. Engineer predictive features on a marketing campaign dataset, compare multiple classification models under identical evaluation splits and justify the winning model.

**Tech Stack / Tools (recommended):**

- **Core:** Python, scikit-learn, Jupyter, pandas, feature engineering, comparing several models
- **Alternatives allowed:**
    - Programming language: R
    - Data processing (Python): Polars
    - Machine learning (R): Tidymodels, Caret
    - Data processing (R): No approved alternative currently listed
    - No approved alternative currently listed: Machine learning (Python), Jupyter

**Requirements:**

1. The repository contains DATA.md listing the dataset's source, licence, row count and column count, and the dataset meets this tier's spec: at least 2,000 rows and 8 feature columns with a binary or categorical target. [Evidence: DATA.md and dataset file or download script]

2. The feature-engineering code creates at least three derived or transformed features and documents the rationale behind each transformation alongside the baseline feature set. [Evidence: Feature-engineering functions and notebook commentary]

3. The training code uses one fixed train/test split and preprocessing pipeline without data leakage to train at least three distinct classification model families. [Evidence: Model training code, split seed and pipeline definitions]

4. The committed comparison table reports test accuracy, precision, recall, F1-score and ROC-AUC (or equivalent macro score) for all three models before and after feature engineering. [Evidence: Committed comparison CSV or Markdown report]

5. The written selection note identifies the chosen model and justifies the choice using trade-offs among the reported evaluation metrics and marketing outreach costs. [Evidence: Written model-selection section in notebook or report]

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

**Project ID:** AML-03-T4

**Difficulty Tier:** Advanced

**Title:** Purchase Conversion Tuned Pipeline & API

**Overview:** E-commerce product teams need a deployable scoring service that turns session data into real-time purchase conversion probabilities. Build a hyperparameter-tuned machine learning pipeline, serialize the trained artifact and expose it through a local inference API endpoint with schema validation.

**Tech Stack / Tools (recommended):**

- **Core:** Python, scikit-learn, Jupyter, pandas, feature engineering, comparing several models, model tuning pipeline, FastAPI endpoint
- **Alternatives allowed:**
    - Programming language: R
    - Data processing (Python): Polars
    - Machine learning (R): Tidymodels, Caret
    - API framework: Flask
    - Data processing (R): No approved alternative currently listed
    - No approved alternative currently listed: Machine learning (Python), Jupyter

**Requirements:**

1. The repository contains DATA.md listing the dataset's source, licence, row count and column count, and the dataset meets this tier's spec: at least 3,000 rows and 8 feature columns with a binary or categorical target. [Evidence: DATA.md and dataset file or download script]

2. The training script builds a single reproducible preprocessing-and-model pipeline and executes cross-validated hyperparameter tuning over a declared parameter grid with a fixed random seed. [Evidence: Training script, pipeline definition and tuning configuration]

3. The committed tuning report records tested parameter combinations, cross-validation mean and standard deviation scores, selected best parameters and final held-out test metrics (accuracy, precision, recall, F1-score, ROC-AUC). [Evidence: Committed metrics and tuning report files]

4. The training script saves the fitted pipeline artifact alongside a metadata file listing feature names, target labels, training date and library versions. [Evidence: Serialization code and committed model metadata file]

5. The inference API exposes `GET /health` (200) and `POST /predict` (200 or 422/400), validates incoming feature fields and returns predicted class plus probability score. [Evidence: API route definitions, request-response schemas and error handlers]

6. The repository includes at least three committed sample prediction payloads and recorded responses (one positive-like, one negative-like and one invalid payload showing validation failure). [Evidence: Sample payload files or documented request-response examples]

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
- DATA.md and dataset file or documented download script for Data Science and AI & ML projects.

## AI Agents (AGT)

### project 1

**Project ID:** AGT-01-T2

**Difficulty Tier:** Beginner

**Title:** Finance Operations Schema Validation Agent

**Overview:** Finance teams spend hours manually classifying incoming vendor emails and expense notices before routing them to accounting queues. Build a local Finance Operations Assistant agent that passes messages to an LLM and validates every structured JSON output against a strict schema.

**Tech Stack / Tools (recommended):**

- **Core:** Python, Ollama (local LLM runtime), Pydantic, LLM client, schema-validated JSON output
- **Alternatives allowed:**
    - Programming language: JavaScript, TypeScript
    - Schema validation (JavaScript/TypeScript): Zod
    - No approved alternative currently listed: Schema validation (Python), Local LLM runtime

**Requirements:**

1. The schema defines `document_type` (`invoice`, `receipt`, `reimbursement`, `tax_notice`, `other`), `vendor_name`, `amount`, `currency`, `urgency` (`low`, `medium`, `high`), `summary` and `routing_queue`. [Evidence: Schema model definitions and enum declarations]

2. The system prompt instructs the local LLM to extract finance fields from unstructured text and return strictly JSON matching all seven schema fields without extra prose. [Evidence: Prompt template files and agent request builder]

3. The validation function parses the raw LLM output against the schema and rejects missing fields, invalid enum values, negative amounts or wrong types with structured error details. [Evidence: Validation function and error-handling logic]

4. The repository contains at least four committed synthetic finance messages and corresponding validated JSON outputs covering at least three different `document_type` categories plus one rejected invalid example. [Evidence: Committed sample input and output fixtures]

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

**Project ID:** AGT-02-T3

**Difficulty Tier:** Intermediate

**Title:** HR Policy Assistant Tool-Calling Agent

**Overview:** Employees regularly ask repetitive questions about leave balances, remote-work rules and onboarding deadlines that overload HR teams. Build an HR Policy Assistant agent that routes natural-language questions to two local tools: a policy search lookup and a leave-entitlement calculator.

**Tech Stack / Tools (recommended):**

- **Core:** Python, Ollama (local LLM runtime), Pydantic, LLM client, tool calling (two tools)
- **Alternatives allowed:**
    - Programming language: JavaScript, TypeScript
    - Schema validation (JavaScript/TypeScript): Zod
    - No approved alternative currently listed: Schema validation (Python), Local LLM runtime

**Requirements:**

1. The tool schemas declare name, purpose, required input arguments and output structure for `lookup_hr_policy` and `calculate_leave_balance`. [Evidence: Tool specification files and schema declarations]

2. The `lookup_hr_policy` function queries a committed synthetic HR policy handbook covering leave, remote work, code of conduct and benefits, returning matched clause text and section title. [Evidence: Tool implementation and synthetic policy data file]

3. The `calculate_leave_balance` function accepts tenure months, leave type and days already used, returning annual entitlement, remaining days and carryover eligibility from deterministic rules. [Evidence: Calculation tool function and parameter validation]

4. The agent orchestration loop interprets user queries, selects the required tool, validates extracted arguments against the schema and injects tool results into the final answer. [Evidence: Agent runner and tool-dispatch handlers]

5. The repository contains at least four committed example transcripts that demonstrate two policy lookups and two leave-balance calculations, displaying user prompt, selected tool, arguments, tool output and final answer. [Evidence: Committed transcript or fixture files]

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

**Project ID:** AGT-03-T4

**Difficulty Tier:** Advanced

**Title:** Sales Operations Multi-Step Agent

**Overview:** Sales operations teams need assistants that can hold multi-turn context, look up CRM records, calculate quotes and recover gracefully from transient model failures. Build a multi-step Sales Operations Assistant agent with conversation memory, tool orchestration and bounded retry with backoff logic.

**Tech Stack / Tools (recommended):**

- **Core:** Python, Ollama (local LLM runtime), Pydantic, LLM client, tool calling (two tools), memory, multi-step flow, retry on errors and rate limits
- **Alternatives allowed:**
    - Programming language: JavaScript, TypeScript
    - Schema validation (JavaScript/TypeScript): Zod
    - No approved alternative currently listed: Schema validation (Python), Local LLM runtime

**Requirements:**

1. The agent implements two callable tools, `lookup_account_record` (reading synthetic CRM accounts by name or ID) and `calculate_quote` (applying quantity, unit price, tier discount and tax). [Evidence: Tool modules and synthetic CRM data file]

2. The conversation memory manager stores ordered user, assistant and tool messages across turns with a configurable maximum turn window or token cap before trimming older entries. [Evidence: Memory class or module and truncation logic]

3. The multi-step execution loop chains sequential tool calls within a single user request (such as account lookup followed by quote calculation) up to a defined maximum step limit. [Evidence: Agent state loop and step-counter guard]

4. The retry wrapper retries transient LLM or tool errors and rate-limit responses using exponential backoff, a maximum retry count of three, and structured failure output once exhausted. [Evidence: Retry helper function and backoff configuration]

5. The agent validates all tool arguments and final structured summaries against defined schemas before returning, rejecting malformed model responses and triggering a controlled repair or fallback error. [Evidence: Validation schemas and error-handling branches]

6. The repository contains at least three committed multi-turn transcripts that show follow-up context recall from memory, chained two-tool execution and a simulated retry-and-recovery or exhausted-retry log. [Evidence: Committed transcript and log files]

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

**Project ID:** CYB-01-T2

**Difficulty Tier:** Beginner

**Title:** Internet Banking Access Log Auditor

**Overview:** Banking security analysts need quick command-line utilities to inspect authentication logs for suspicious activity before threats escalate. Build a local log-auditing script that parses synthetic internet banking access logs, counts failed logins and unusual events, and writes a structured audit summary.

**Tech Stack / Tools (recommended):**

- **Core:** Python, Linux command line
- **Alternatives allowed:**
    - Programming / scripting language: Bash, PowerShell

**Requirements:**

1. The script parses a committed synthetic banking access log containing timestamp, `account_id`, `ip_address`, `action` and `status` (`SUCCESS` or `FAILURE`) fields per entry. [Evidence: Log parsing script and committed synthetic log file]

2. The audit logic counts total events, successful logins, failed logins, unique IP addresses and accounts with at least three failed login attempts within the log. [Evidence: Counting and aggregation functions in script]

3. The committed audit report displays overall summary counts, flagged `account_id` entries, associated failure counts and top failing source IP addresses without exposing secrets or passwords. [Evidence: Committed audit report file]

4. The README documents the log input schema, flagging threshold (three failures), local-only scope and exact command to run the audit script on the synthetic log. [Evidence: README usage and security-scope sections]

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

**Project ID:** CYB-02-T3

**Difficulty Tier:** Intermediate

**Title:** SaaS Admin Dashboard Vulnerability Remediation

**Overview:** SaaS engineering teams must detect and eliminate common injection, access-control and output-encoding flaws in internal admin dashboards before production release. Build a locally developed vulnerable SaaS Admin Dashboard alongside its remediated counterpart and document every identified flaw and fix.

**Tech Stack / Tools (recommended):**

- **Core:** Python, Linux command line, Node.js + Express (locally developed vulnerable demonstration application)
- **Alternatives allowed:**
    - Programming / scripting language: Bash, PowerShell
    - Demo application framework: Python + Flask, Python + Django

**Requirements:**

1. The `vulnerable-version/` directory contains a local admin dashboard with user search, admin role action and announcement display features exhibiting SQL injection, missing authorization check and XSS flaws. [Evidence: Source files inside `vulnerable-version/` and synthetic seed data]

2. The `fixed-version/` directory preserves the same three dashboard features while eliminating SQL injection, missing authorization check and XSS vulnerabilities. [Evidence: Source files inside `fixed-version/` and route handlers]

3. The fixed user-search handler uses parameterized database queries instead of string concatenation when filtering synthetic user records. [Evidence: Database query functions across both versions]

4. The fixed admin action enforces server-side role verification returning 403 for non-admin users, and the announcement view escapes untrusted content before rendering. [Evidence: Authorization middleware and template escaping code]

5. The repository contains `FLAWS.md` documenting all three vulnerabilities with exact file locations in `vulnerable-version/`, security impact, remediation strategy, corresponding fix locations in `fixed-version/`, and a localhost-only safety warning prohibiting public deployment. [Evidence: Committed `FLAWS.md` documentation file]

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

**Project ID:** CYB-03-T4

**Difficulty Tier:** Advanced

**Title:** Payments Merchant Portal Detection Automation

**Overview:** Payment platform security teams need automated log-detection scripts to catch credential stuffing, API abuse and high-risk refund bursts across merchant portals. Build a local detection-automation pipeline that evaluates synthetic merchant portal logs against explicit rules and thresholds and generates prioritized alert reports.

**Tech Stack / Tools (recommended):**

- **Core:** Python, Linux command line, log analysis, detection automation
- **Alternatives allowed:**
    - Programming / scripting language: Bash, PowerShell

**Requirements:**

1. The synthetic merchant portal log dataset contains at least 200 structured entries with timestamp, `merchant_id`, `user_id`, `ip_address`, `endpoint`, `http_status` and `event_type` fields. [Evidence: Committed synthetic log file and schema note]

2. The detection script implements four explicit rules: brute-force login (5+ failures from one IP in 5 minutes), impossible burst (20+ requests/minute per IP), unauthorized admin access (2+ 403 responses) and refund spike (5+ refunds/hour per merchant). [Evidence: Rule functions and threshold constants in script]

3. The triggered alert record outputs `rule_id`, `severity` (`low`, `medium`, `high`), `subject` (IP or merchant ID), `event_count`, `time_window`, `first_seen` and `last_seen`. [Evidence: Alert builder code and structured output schema]

4. The rule thresholds and log input/output paths are defined in an external configuration file rather than hardcoded inside the detection loop. [Evidence: Configuration file and config-loading logic]

5. The committed detection report lists total logs scanned, malformed lines skipped, alert counts grouped by rule and severity, and every triggered alert entry from the synthetic dataset. [Evidence: Committed JSON or Markdown alert report]

6. The README documents each detection rule, severity mapping, threshold tuning steps, local-only testing scope and exact command to execute the detection pipeline. [Evidence: README detection-rules and execution sections]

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

**Project ID:** MOB-01-T2

**Difficulty Tier:** Beginner

**Title:** Delivery Tracker Single-Screen Mobile App

**Overview:** Independent couriers need a quick mobile log to capture delivery drops and review total completed packages during a shift. Build a single-screen mobile Delivery Tracker application that records delivery entries in local state and displays live summary counts.

**Tech Stack / Tools (recommended):**

- **Core:** React Native + Expo or Flutter, local state
- **Alternatives allowed:**
    - Mobile development framework: Flutter (when React Native + Expo is selected), React Native + Expo (when Flutter is selected)
    - No approved alternative currently listed: Local state management

**Requirements:**

1. The application renders exactly one screen containing sections for adding a delivery entry, viewing the saved delivery list and displaying a shift summary count. [Evidence: Screen component source file and layout definitions]

2. The data model contains exactly one record type representing a delivery with fields for tracking code, recipient name, status (`pending` or `delivered`) and delivery notes. [Evidence: Model class or type definition file]

3. The screen provides input controls for all four fields, validation rejecting empty tracking codes or recipient names, and actions to save entries, toggle delivery status (`pending` ↔ `delivered`) or delete entries in local state. [Evidence: Input components, validation checks and state handlers]

4. The saved list renders every entered delivery and displays summary totals for total entries and completed (`delivered`) entries computed directly from local state. [Evidence: List rendering and summary calculation code]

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

**Project ID:** MOB-02-T3

**Difficulty Tier:** Intermediate

**Title:** Field Service Scheduler Mobile App

**Overview:** Field technicians need a mobile schedule viewer to browse assigned service jobs and inspect site details while moving between customer locations. Build a multi-screen Field Service Scheduler mobile application with screen navigation and job listings retrieved from a free public API.

**Tech Stack / Tools (recommended):**

- **Core:** React Native + Expo or Flutter, local state, multiple screens with navigation, API data
- **Alternatives allowed:**
    - Mobile development framework: Flutter (when React Native + Expo is selected), React Native + Expo (when Flutter is selected)
    - No approved alternative currently listed: Local state management, screen navigation, public API integration

**Requirements:**

1. The application defines separate Job List and Job Detail screens wired through framework navigation so tapping any listed job opens its matching detail view. [Evidence: Screen files and navigation route definitions]

2. The Job List screen fetches data from a free public API requiring no credit card and renders at least five entries showing job ID, title and status. [Evidence: API client code and list-item rendering]

3. The Job Detail screen displays the selected job's identifier, title, description or notes, contact or assignee field and status mapped from API response data. [Evidence: Detail screen component and field bindings]

4. The Job List screen implements distinct loading, empty-list and error states with visible messages and a retry control when the API request fails. [Evidence: Request state variables and conditional UI blocks]

5. The README documents the chosen public API, endpoint structure, mapped fields and local run instructions for mobile emulators or devices. [Evidence: README API and setup sections]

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

**Project ID:** MOB-03-T4

**Difficulty Tier:** Advanced

**Title:** Team Messaging Mobile App with Storage

**Overview:** Distributed project teams need a mobile messaging client that remembers signed-in sessions, organizes channel conversations and preserves message history across app restarts. Build a multi-screen Team Messaging mobile application featuring login flow, centralized state management and local persistence.

**Tech Stack / Tools (recommended):**

- **Core:** React Native + Expo or Flutter, local state, multiple screens with navigation, API data, local storage, state management, login flow
- **Alternatives allowed:**
    - Mobile development framework: Flutter (when React Native + Expo is selected), React Native + Expo (when Flutter is selected)
    - No approved alternative currently listed: Local storage, state management, login flow, screen navigation

**Requirements:**

1. The application implements Login, Channel List, Channel Chat and Profile screens connected via navigation, gating Channel and Profile screens behind authenticated state. [Evidence: Navigation configuration and auth-gated screen routes]

2. The Login screen validates email format and minimum password length, signs in against synthetic local credentials or a free public API, and shows inline error messages on failure. [Evidence: Login form handlers and validation logic]

3. The centralized state management layer manages authentication session, active user profile, channels list and messages per channel outside individual screen widgets. [Evidence: Store, provider or controller source files]

4. The local device storage persists the authenticated session flag, user profile metadata and newly composed messages so data restores on application restart. [Evidence: Storage read/write helper module and hydration calls]

5. The Channel Chat screen renders message sender, text and timestamp, supports sending new messages appended to local state and storage, and includes a logout action clearing session state. [Evidence: Chat screen components, send handler and logout function]

6. The app fetches initial channel or sample message seed data from a free public API with loading, empty and error fallback states documented in the README. [Evidence: API fetch module, fallback states and README notes]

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

**Project ID:** DOP-01-T2

**Difficulty Tier:** Beginner

**Title:** Invoice Service Containerized Application

**Overview:** Finance engineering teams need repeatable local environments so an invoice service runs identically on every developer laptop. Build a small synthetic Invoice Service application and package it inside a container image with documented build and run instructions.

**Tech Stack / Tools (recommended):**

- **Core:** Docker
- **Alternatives allowed:**
    - Containerization: Podman

**Requirements:**

1. The repository contains a runnable Invoice Service returning or displaying at least five synthetic invoices with `invoice_id`, `client_name`, `amount`, `due_date` and `status` fields. [Evidence: Application source files and synthetic invoice dataset]

2. The application defines an explicit start entry point, port configuration and dependency manifest listing every library needed to launch the service. [Evidence: Entry-point code and dependency manifest file]

3. The container build file specifies a base image, working directory, dependency installation, source copy, exposed port and startup command. [Evidence: Container build configuration file]

4. The README documents exact commands to build the image, run the container locally, inspect running containers and verify the Invoice Service response. [Evidence: README container build and run section]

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

**Project ID:** DOP-02-T3

**Difficulty Tier:** Intermediate

**Title:** Learning Platform Automated CI Pipeline

**Overview:** Development teams maintaining learning platforms need automated checks on every commit to prevent broken code and style regressions from merging. Build a synthetic Learning Platform service, define local container orchestration and configure a continuous integration pipeline covering linting, testing and build stages.

**Tech Stack / Tools (recommended):**

- **Core:** Docker, Docker Compose, GitHub Actions pipeline (lint, test, build)
- **Alternatives allowed:**
    - Containerization: Podman
    - Container orchestration: Podman Compose
    - No approved alternative currently listed: CI pipeline platform, linting, automated testing, application build

**Requirements:**

1. The repository contains a Learning Platform service exposing or presenting synthetic course records with `course_id`, `title`, `instructor`, `module_count` and `published` fields. [Evidence: Application source files and synthetic course data]

2. The automated test files validate course listing output, required field presence, positive module counts and invalid-record handling without needing external paid services. [Evidence: Test suite files and assertion statements]

3. The linting configuration file declares code-quality rules and target source paths, with a corresponding script command to run linting locally. [Evidence: Lint config file and package or task scripts]

4. The container build and multi-service or single-service orchestration configurations define image build context, port mapping, environment variables and restart policy. [Evidence: Containerfile and compose orchestration file]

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

**Project ID:** DOP-03-T4

**Difficulty Tier:** Advanced

**Title:** Ticketing Service Local Infrastructure Automation

**Overview:** Platform teams supporting event ticketing services need reproducible infrastructure definitions instead of manual container setup commands. Build a synthetic Ticketing Service with CI validation and define local container infrastructure using infrastructure-as-code plus an automated local deployment script.

**Tech Stack / Tools (recommended):**

- **Core:** Docker, Docker Compose, GitHub Actions pipeline (lint, test, build), Terraform (Docker provider) on local Docker, automated deploy
- **Alternatives allowed:**
    - Containerization: Podman
    - Container orchestration: Podman Compose
    - Infrastructure as Code: OpenTofu
    - No approved alternative currently listed: CI pipeline platform

**Requirements:**

1. The repository contains a Ticketing Service exposing a health endpoint (`/health`) and synthetic event ticket records with `ticket_id`, `event_name`, `venue`, `price` and `status` fields. [Evidence: Application source files, route handlers and sample data]

2. The automated tests and lint configuration verify the ticket records and health endpoint response, referenced by a CI workflow running lint, test and build stages on push and pull requests. [Evidence: Test files, lint config and CI workflow file]

3. The infrastructure-as-code configuration declares the local container provider, an isolated container network, a named persistent volume, the built application image and the service container resource. [Evidence: IaC definition files (`.tf` or equivalent)]

4. The input variables and output definitions parameterize container name, host port, image tag and environment label, outputting the deployed container ID and local access URL. [Evidence: IaC variables and outputs files]

5. The automated local deployment script executes container build, infrastructure initialization, configuration validation and apply commands with error-exit handling and rollback notes. [Evidence: Deployment shell script and command documentation]

6. The README documents prerequisites, local-only scope (no cloud account required), IaC plan/apply/destroy commands and how to verify deployed container, network and volume resources. [Evidence: README infrastructure and deployment sections]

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
