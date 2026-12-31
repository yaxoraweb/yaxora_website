# Project Details 30

## Full Stack

### project 1

**Project ID:** FSD-01-T3

**Difficulty Tier:** Beginner

**Title:** Learning Management Course Manager

**Overview:** Training coordinators and learning administrators need a simple way to manage course information. Students build a Learning Management application that provides a course management interface, REST API and database persistence for creating, viewing, updating and deleting course records.

**Tech Stack / Tools (recommended):**

- Core: React, Node.js + Express, SQLite, REST API
- Alternatives allowed:
    - Frontend framework: Vue, Angular
    - Backend framework: Python + FastAPI, Python + Django
    - Database: PostgreSQL, MySQL

**Requirements:**

1. The interface displays a course list showing ID, title, instructor, duration and level, with create, edit and delete form controls for title, description, instructor, duration and level. [Evidence: Frontend list, form and action components]

2. The REST API exposes GET and POST `/api/courses` and GET, PUT and DELETE `/api/courses/:id` returning HTTP 200, 201 and 404 for matching or missing records. [Evidence: API route definitions and status-code handling]

3. The database persists one Course entity containing `id`, `title`, `description`, `instructor`, `duration_hours` and `level` fields through create, read, update and delete operations. [Evidence: Database schema, initialization scripts and data-access code]

4. The API validates request payloads and returns HTTP 400 when `title`, `description` or `instructor` is empty, `duration_hours` is non-positive, or `level` is outside the allowed enum. [Evidence: Request validation logic and HTTP 400 responses]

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

### project 2

**Project ID:** FSD-02-T4

**Difficulty Tier:** Intermediate

**Title:** Event Ticketing User Portal

**Overview:** Event attendees need a secure way to manage their ticket information without accessing other users' records. Students build an Event Ticketing application with account registration, login and a personal ticket dashboard where each authenticated user can create and view their own event ticket records.

**Tech Stack / Tools (recommended):**

- Core: React, Node.js + Express, SQLite, REST API, login and signup, password hashing, token-based authentication
- Alternatives allowed:
    - Frontend framework: Vue, Angular
    - Backend framework: Python + FastAPI, Python + Django
    - Database: PostgreSQL, MySQL
    - No approved alternative currently listed: Password hashing, token-based authentication

**Requirements:**

1. The interface provides registration, login and logout controls with email and password inputs, visible authentication error messages and a personal ticket dashboard showing event details. [Evidence: Frontend auth forms, error states and dashboard components]

2. The authentication logic stores passwords using salted adaptive hashing and uses token-based or session-based verification to protect every personal ticket route. [Evidence: Password hashing, verification and auth middleware code]

3. The auth API defines `POST /api/auth/register` (201, 409), `POST /api/auth/login` (200, 401) and `POST /api/auth/logout` (200) with documented request and response fields. [Evidence: Auth route definitions and status-code handling]

4. The ticket API defines GET and POST `/api/tickets` (200, 201) and PUT and DELETE `/api/tickets/:id` (200, 403, 404), restricting every action to the authenticated owner. [Evidence: Ticket route definitions and ownership authorization checks]

5. The database defines `Users` (`id`, `name`, `email`, `password_hash`) and `Tickets` (`id`, `user_id`, `event_name`, `venue`, `event_date`, `ticket_type`, `quantity`, `created_at`) linked by `user_id` with owner-scoped queries. [Evidence: Database schema and owner-scoped query code]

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

## Web Development (WEB)

### project 1

**Project ID:** WEB-01-T3

**Difficulty Tier:** Beginner

**Title:** Online Course Catalogue Website

**Overview:** Students and professionals exploring learning opportunities need a clear way to browse available online courses. Build a responsive Online Course Catalogue website following a defined design specification, presenting course information through an organized page layout that adapts to different screen sizes.

**Tech Stack / Tools (recommended):**

- Core: HTML, CSS (responsive layout), basic JavaScript
- Alternatives allowed:
    - Programming language: TypeScript
    - No approved alternative currently listed: HTML5, CSS3

**Requirements:**

1. The catalogue page displays sections in this order: header with site name, introductory banner, course catalogue, and footer with contact information. [Evidence: HTML page structure and section elements]

2. The course catalogue displays at least six course cards, each containing a course title, category, instructor name, duration, difficulty level, and short description. [Evidence: HTML course-card markup and course content]

3. The page styles define responsive layouts for 360px, 768px and 1280px viewport widths, with course cards arranged in one, two and three columns respectively. [Evidence: CSS media queries and layout declarations]

4. The header, introductory banner, course cards and footer have defined typography, spacing, backgrounds and text colours, with readable content and no horizontal page overflow at the specified breakpoints. [Evidence: CSS selectors, responsive styling and layout declarations]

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

**Project ID:** WEB-02-T4

**Difficulty Tier:** Intermediate

**Title:** Travel Guide Explorer Website

**Overview:** Travellers planning trips need a convenient way to discover destinations and explore travel information. Build an interactive Travel Guide website that retrieves destination information from a free public API and presents it through searchable destination listings and detailed information views.

**Tech Stack / Tools (recommended):**

- Core: HTML, CSS (responsive layout), JavaScript, JavaScript calling a public API, interactive UI
- Alternatives allowed:
    - Programming language: TypeScript
    - No approved alternative currently listed: HTML5, CSS3, public API integration, interactive UI

**Requirements:**

1. The website displays a header, introductory section, destination search area, destination listing and destination details area in that order, with responsive layouts at 360px, 768px and 1280px and no horizontal overflow. [Evidence: HTML structure, CSS media queries and layout rules]

2. The destination listing retrieves information from a free public API and displays at least six destinations with their names, countries and descriptions. [Evidence: API request implementation and destination rendering logic]

3. The search interface accepts a destination name or country and filters the displayed destinations using the retrieved API data. [Evidence: Search input, event handler and filtering logic]

4. The destination details view displays the selected destination's name, country, description and available attraction information from its API response. [Evidence: Destination selection handler and details rendering logic]

5. The interface includes visible loading, empty-result and API-error states, with corresponding display logic for each state. [Evidence: API request handling and interface state conditions]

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

**Project ID:** DSC-01-T3

**Difficulty Tier:** Beginner

**Title:** Logistics Delivery Data Quality & Statistics

**Overview:** Logistics analysts need to identify data quality issues and understand basic delivery performance from operational records. Students build a data analysis project that prepares a public logistics dataset by handling missing values or duplicate rows and produces descriptive statistics summarizing delivery performance.

**Tech Stack / Tools (recommended):**

- Core: Python, pandas, Jupyter
- Alternatives allowed:
    - Programming language: R
    - Data processing (Python): Polars
    - Data processing (R): dplyr
    - No approved alternative currently listed: Jupyter

**Requirements:**

1. The repository contains DATA.md listing source, licence, row count and column count for a dataset of at least 1,000 rows and 6 columns containing missing values or duplicate rows. [Evidence: DATA.md and dataset file or download script]
2. The repository contains an analysis notebook or script that handles missing values or duplicate rows and exports the processed dataset without altering the raw input. [Evidence: Analysis notebook or script and data-processing logic]
3. The repository contains a committed processed-data summary reporting the original row count, missing-value count, duplicate-row count and remaining row count after processing. [Evidence: Analysis output and committed summary file]
4. The repository contains a committed descriptive statistics report showing count, mean, median, standard deviation, min and max for numeric columns and frequency counts for categorical columns. [Evidence: Analysis notebook or script and committed statistics report]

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

### project 2

**Project ID:** DSC-02-T4

**Difficulty Tier:** Intermediate

**Title:** E-commerce Customer Behaviour Analysis

**Overview:** E-commerce business analysts need to understand customer purchasing patterns and shopping behaviour to support business decisions. Students build an exploratory data analysis project that examines a public e-commerce dataset, creates visual summaries of customer behaviour and presents written insights based on the findings.

**Tech Stack / Tools (recommended):**

- Core: Python, pandas, Jupyter, matplotlib charts, exploratory analysis
- Alternatives allowed:
    - Programming language: R
    - Data processing (Python): Polars
    - Visualization (Python): Plotly
    - Data processing (R): dplyr
    - Visualization (R): ggplot2

**Requirements:**

1. The repository contains DATA.md listing source, licence, row count and column count for a dataset of at least 1,000 rows and 8 columns with at least 4 numeric and 2 categorical columns. [Evidence: DATA.md and dataset file or download script]

2. The repository contains an analysis notebook or script documenting exploratory analysis with summary statistics, value distributions and missing-value counts. [Evidence: Analysis notebook or script and committed analysis output]

3. The repository contains at least three distinct charts presenting e-commerce customer behaviour patterns, each with a descriptive title and labelled axes where applicable. [Evidence: Analysis notebook or script and committed chart files]

4. The repository contains a written insights report presenting at least four analytical findings, each citing a specific reported statistic or chart. [Evidence: Committed insights report and supporting analysis outputs]

5. The insights report includes at least three actionable recommendations tied directly to the reported e-commerce customer behaviour findings. [Evidence: Committed insights report recommendations section]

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

## AI & ML (AML)

### project 1

**Project ID:** AML-01-T3

**Difficulty Tier:** Beginner

**Title:** Marketing Campaign Response Prediction Model

**Overview:** Marketing analysts need to identify which customers are likely to respond to promotional campaigns. The student builds a basic classification model using a public marketing campaign dataset and reports its predictive performance through evaluation metrics.

**Tech Stack / Tools (recommended):**

- Core: Python, pandas, scikit-learn, Jupyter
- Alternatives allowed:
    - Programming language: R
    - Data processing (Python): Polars
    - Data processing (R): dplyr
    - Machine learning (R): Tidymodels, Caret
    - No approved alternative currently listed: Jupyter, Machine learning (Python)

**Requirements:**

1. The repository contains DATA.md listing source, licence, row count and column count for tabular data with a binary or categorical target, at least 2,000 rows and 8 feature columns. [Evidence: DATA.md and dataset file or download script]
2. The training script or notebook uses a fixed-seed train/test split and leakage-free preprocessing fitted only on training data to train a classification model. [Evidence: Training script or notebook and split/preprocessing code]
3. The repository contains a saved model artifact produced by the training process. [Evidence: Serialized model artifact and related training code]
4. The repository contains a committed evaluation report showing accuracy, precision, recall, F1-score and a confusion matrix computed on the held-out test set. [Evidence: Evaluation report or structured metrics output]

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

### project 2

**Project ID:** AML-02-T4

**Difficulty Tier:** Intermediate

**Title:** Purchase Conversion Prediction Model

**Overview:** Marketing analysts need to predict which potential customers are likely to complete a purchase. The student builds a classification project that engineers useful features from a public purchase-conversion dataset, trains multiple models and compares their predictive performance.

**Tech Stack / Tools (recommended):**

- Core: Python, pandas, scikit-learn, Jupyter, feature engineering, comparing several models
- Alternatives allowed:
    - Programming language: R
    - Data processing (Python): Polars
    - Data processing (R): dplyr
    - Machine learning (R): Tidymodels, Caret
    - No approved alternative currently listed: Jupyter, Machine learning (Python)

**Requirements:**

1. The repository contains DATA.md listing source, licence, row count and column count for tabular data with a binary or categorical target, at least 2,000 rows and 8 feature columns. [Evidence: DATA.md and dataset file or download script]
2. The training script or notebook applies a fixed-seed train/test split, performs leakage-free preprocessing fitted only on training data, and creates at least two derived features. [Evidence: Feature engineering and split/preprocessing implementation]
3. The training code compares at least three distinct model families on the identical fixed-seed training and held-out testing split. [Evidence: Model training and comparison implementation]
4. The repository contains a committed comparison report showing accuracy, precision, recall, F1-score and ROC-AUC for every evaluated model on the held-out test set. [Evidence: Model evaluation report or structured metrics output]
5. The comparison report identifies the selected model and provides a written model-selection explanation grounded in the reported evaluation metrics. [Evidence: Committed comparison report rationale section]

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

## AI Agents

### project 1

**Project ID:** AGT-01-T3

**Difficulty Tier:** Beginner

**Title:** HR Policy Assistant

**Overview:** HR employees often spend time searching lengthy workplace policies to answer routine staff questions. The student builds an AI-powered HR Policy Assistant that accepts a question and produces a structured answer validated against a defined response schema, using HR policy information created with synthetic content.

**Tech Stack / Tools (recommended):**

- Core: Python, Ollama (local LLM runtime), Pydantic (schema validation), schema-validated JSON output
- Alternatives allowed:
    - Programming language: JavaScript, TypeScript
    - Schema validation (JavaScript/TypeScript): Zod
    - No approved alternative currently listed: Schema validation (Python), Local LLM runtime

**Requirements:**

1. The repository contains synthetic HR policy content covering leave, attendance, working hours, workplace conduct and employee benefits. [Evidence: Policy content files]
2. The assistant implementation accepts an employee question and constructs a request using the available HR policy content as its context. [Evidence: Question-handling and prompt construction code]
3. The assistant defines a response schema containing `answer`, `policy_topic` and `source_reference` fields and rejects invalid or missing fields without returning unvalidated output. [Evidence: Response schema and validation function]
4. The repository contains committed sample outputs showing at least three synthetic questions with schema-valid JSON responses plus one rejected invalid example. [Evidence: Committed sample output files]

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

### project 2

**Project ID:** AGT-02-T4

**Difficulty Tier:** Intermediate

**Title:** Sales Operations Assistant

**Overview:** Sales operations teams spend time retrieving order information and preparing basic sales summaries. The student builds an AI-powered Sales Operations Assistant that uses tool calling to look up individual order details and calculate sales summaries from synthetic business records.

**Tech Stack / Tools (recommended):**

- Core: Python, Ollama (local LLM runtime), Pydantic (schema validation), tool calling (two tools)
- Alternatives allowed:
    - Programming language: JavaScript, TypeScript
    - Schema validation: Zod (with JavaScript/TypeScript)
    - No approved alternative currently listed: Local LLM runtime

**Requirements:**

1. The repository contains synthetic sales records with at least five orders, each including an order identifier, order date, product, quantity, unit price and order status. [Evidence: Synthetic sales data files]

2. The assistant provides an order lookup tool accepting an order identifier and a sales summary tool accepting a date range to return matching totals. [Evidence: Tool functions and calculation logic]

3. The agent identifies whether a question requires order lookup or sales summarisation and invokes the corresponding tool with its required arguments through a tool-calling flow. [Evidence: Agent routing and tool-calling implementation]

4. The assistant incorporates the selected tool's result into its response, which is validated against a schema containing `answer` and `tool_used` fields. [Evidence: Response schema, validation function and result-handling code]

5. The repository contains committed tool-calling transcripts for two order lookups and two sales summaries showing tool arguments, tool outputs and final JSON responses. [Evidence: Committed tool-calling transcript files]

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

## Cybersecurity

### project 1

**Project ID:** CYB-01-T3

**Difficulty Tier:** Beginner

**Title:** SaaS Admin Dashboard Password Auditor

**Overview:** SaaS administrators need to identify weak passwords in administrator accounts to reduce the risk of unauthorized access. The student builds a local password-audit script that checks synthetic admin account records against defined password security rules and produces an audit report.

**Tech Stack / Tools (recommended):**

- Core: Python, Linux command line
- Alternatives allowed: Programming / scripting language: Bash, PowerShell
- No approved alternative currently listed: Linux command line

**Requirements:**

1. The repository contains synthetic SaaS administrator account records with at least 10 entries, each containing an account identifier and a test password value. [Evidence: Synthetic input data files]

2. The audit script checks every password against five rules: at least 12 characters, one uppercase letter, one lowercase letter, one digit and one special character. [Evidence: Password audit script and rule definitions]

3. The audit script identifies each account as passing or failing and records every failed password rule against its account identifier. [Evidence: Audit logic and sample output]

4. The repository contains a committed audit report showing total, passing and failing account counts and failed rules per account identifier, without displaying plaintext passwords. [Evidence: Committed audit report file]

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

### project 2

**Project ID:** CYB-02-T4

**Difficulty Tier:** Intermediate

**Title:** Payments Merchant Portal Security Remediation

**Overview:** Payment operations teams need to protect merchant portals from vulnerabilities that could expose transaction information or allow unauthorized actions. The student builds a locally developed, intentionally vulnerable merchant portal and a corrected version, demonstrating how security flaws are identified and remediated.

**Tech Stack / Tools (recommended):**

- Core: Python, Linux command line, Node.js + Express (locally developed vulnerable application)
- Alternatives allowed: Programming / scripting language: Bash, PowerShell; Demo application framework: Python + Flask, Python + Django

**Requirements:**

1. The repository contains separate `vulnerable-version/` and `fixed-version/` applications with merchant login, transaction listing and transaction-detail features using synthetic merchant and payment records. [Evidence: Both application versions and synthetic data files]

2. The vulnerable application contains an authentication flaw allowing access to merchant transaction pages without valid authentication, while the fixed version enforces authenticated access. [Evidence: Authentication implementation in both versions]

3. The vulnerable application contains an authorization flaw allowing one merchant to access another merchant's transaction details, while the fixed version restricts access to records owned by the authenticated merchant. [Evidence: Transaction access-control implementation in both versions]

4. The vulnerable application contains a cross-site scripting flaw in merchant-controlled transaction display content, while the fixed version safely handles that content before rendering. [Evidence: Transaction display and output-handling code]

5. The repository contains `FLAWS.md` documenting each vulnerability's location, impact and corresponding fix, with separate entries for authentication bypass, cross-merchant access and cross-site scripting. [Evidence: FLAWS.md and corresponding application code]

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

## Mobile

### project 1

**Project ID:** MOB-01-T3

**Difficulty Tier:** Beginner

**Title:** Field Service Appointment Scheduler

**Overview:** Field service coordinators need a simple way to organize upcoming service visits. The student builds a single-screen Field Service Scheduler that manages service appointment records using local application state.

**Tech Stack / Tools (recommended):**

- Core: React Native + Expo or Flutter, local state
- Alternatives allowed: Mobile framework: Flutter (when React Native + Expo is selected). No approved alternative currently listed: local state management.

**Requirements:**

1. The application contains one screen for managing service appointments, with fields for customer name, service address, service type, scheduled date, scheduled time and notes. [Evidence: Screen implementation and appointment form definitions]
2. The screen displays service appointment records with their customer name, service type, scheduled date and scheduled time. [Evidence: Screen components and appointment display logic]
3. The application allows users to create a service appointment and stores its field values in local application state. [Evidence: State declarations and appointment creation logic]
4. The application allows users to edit and delete service appointments, with changes reflected in the displayed records through local state. [Evidence: State update and deletion logic]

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

### project 2

**Project ID:** MOB-02-T4

**Difficulty Tier:** Intermediate

**Title:** Team Messaging Application

**Overview:** Teams need a simple way to exchange updates and coordinate their daily work. The student builds a multi-screen Team Messaging application with conversation navigation and message data retrieved from a free public API.

**Tech Stack / Tools (recommended):**

- Core: React Native + Expo or Flutter, local state, multiple screens with navigation, API data
- Alternatives allowed: Mobile framework: Flutter (when React Native + Expo is selected). No approved alternative currently listed: local state management, screen navigation, API integration.

**Requirements:**

1. The application contains separate conversation-list and conversation-detail screens, with navigation from each listed conversation to its corresponding detail screen. [Evidence: Screen components and navigation configuration]
2. The conversation list displays at least five messaging conversations with a conversation title, participant name and latest message preview. [Evidence: Conversation data definitions and list-screen implementation]
3. The conversation detail screen displays messages with sender name, message text and timestamp for the selected conversation. [Evidence: Message data definitions and detail-screen implementation]
4. The application maps a documented free public API endpoint into conversation and message fields, with endpoint details and field mapping recorded in README.md. [Evidence: API mapping code and README.md]
5. The application includes visible loading, empty and error states for API data retrieval, with a retry control displayed in the error state. [Evidence: Screen state logic and retry UI components]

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

## DevOps

### project 1

**Project ID:** DOP-01-T3

**Difficulty Tier:** Beginner

**Title:** Learning Platform Containerization

**Overview:** Developers need a consistent way to package learning platform applications for local use. The student creates a learning platform application independently and containerizes it with configuration that defines its runtime environment, dependencies and startup instructions.

**Tech Stack / Tools (recommended):**

- Core: Docker
- Alternatives allowed: Containerization: Podman

**Requirements:**

1. The repository contains a learning platform service exposing `GET /health` returning HTTP 200 and serving at least five synthetic courses with `course_id`, `title`, `instructor` and `published` fields. [Evidence: Application source files and synthetic course data]
2. The repository contains container configuration using a pinned base image tag (not `latest`), dependency installation steps, a startup command and a `.dockerignore` file. [Evidence: Container configuration and `.dockerignore` files]
3. The container configuration specifies the application working directory and exposes the application port through an explicit configuration value. [Evidence: Container configuration files]
4. The README.md documents the container build command, container start command and application access instructions for local use. [Evidence: README.md and container configuration files]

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

### project 2

**Project ID:** DOP-02-T4

**Difficulty Tier:** Intermediate

**Title:** Ticketing Service CI Pipeline

**Overview:** Development teams need a repeatable process to check application changes before integrating them into a ticketing service. The student develops an independent ticketing service application and creates a continuous integration pipeline that runs linting, tests and build stages whenever code changes are pushed or a pull request is opened.

**Tech Stack / Tools (recommended):**

- Core: Docker, Docker Compose, GitHub Actions, CI pipeline (lint, test, build)
- Alternatives allowed:
    - Containerization: Podman
    - Container orchestration: Podman Compose
    - No approved alternative currently listed: CI pipeline platform

**Requirements:**

1. The repository contains a ticketing service exposing `GET /health` returning HTTP 200 and using at least five synthetic ticket records with defined fields documented in README.md. [Evidence: Application source files, synthetic data and README.md]
2. The repository contains container orchestration configuration defining the ticketing application service, its build context, port mapping and startup command. [Evidence: Container orchestration configuration]
3. The repository contains a continuous integration workflow configured to trigger on code pushes and pull requests to the main branch. [Evidence: CI workflow configuration]
4. The repository includes an explicit linting configuration file, and the workflow lint stage installs dependencies and runs the documented lint command. [Evidence: Linting configuration and CI workflow files]
5. The workflow defines a test stage running the documented test command and a build stage that executes an actual container image build. [Evidence: CI workflow, test files and container build step]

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