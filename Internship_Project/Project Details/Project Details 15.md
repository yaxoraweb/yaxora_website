# Project Details 15

## Full Stack

### project 1

**Project ID:** FSD-01-T1

**Difficulty Tier:** Beginner

**Title:** Inventory Management System

**Overview:** Small businesses often struggle to track their product stock and maintain accurate inventory records. Build a full-stack Inventory Management System that allows users to add, view, update and delete product records through a web interface connected to a REST API and database.

**Tech Stack / Tools (recommended):**

- **Core:** React, Node.js + Express, SQLite, REST API
- **Alternatives allowed:**
    - Frontend framework: Vue, Angular
    - Backend framework: Python + FastAPI, Python + Django
    - Database: PostgreSQL, MySQL

**Requirements:**

1. The application provides a product management interface displaying product records with options to add, view, edit and delete individual products. [Evidence: Frontend components, page implementations and UI event handlers]

2. The application stores one entity named Product with the fields `id`, `name`, `sku`, `category`, `quantity`, `unit_price` and `created_at`, with `id` as its unique identifier. [Evidence: Database schema, initialization scripts and entity definitions]

3. The REST API implements `GET /api/products` (200), `GET /api/products/:id` (200 or 404), `POST /api/products` (201), `PUT /api/products/:id` (200 or 404) and `DELETE /api/products/:id` (200 or 404). [Evidence: API route definitions, HTTP method handlers and response declarations]

4. The API validates product creation and updates: `name`, `sku` and `category` must be non-empty strings, `quantity` must be a non-negative integer, and `unit_price` must be a non-negative number. Invalid input returns 400 with an error message. [Evidence: Validation functions, request handlers and API response definitions]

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

**Project ID:** FSD-02-T2

**Difficulty Tier:** Intermediate

**Title:** Invoice and Expense Management System

**Overview:** Small businesses and independent professionals often struggle to manage invoices, track expenses and keep financial records organised across different transactions. Build a full-stack Invoice and Expense Management System that allows registered users to create accounts, securely log in, manage their own invoices and record expenses, with all records stored separately for each user.

**Tech Stack / Tools (recommended):**

- **Core:** React, Node.js + Express, SQLite, REST API, password hashing, token-based authentication
- **Alternatives allowed:**
    - Frontend framework: Vue, Angular
    - Backend framework: Python + FastAPI, Python + Django
    - Database: PostgreSQL, MySQL
    - No approved alternative currently listed: Password hashing, token-based authentication

**Requirements:**

1. The application provides registration and login interfaces with email and password fields, displaying authentication errors for invalid credentials and registration attempts using an existing email. [Evidence: Frontend components, form handlers and authentication-related UI states]

2. The authentication implementation stores passwords as secure hashes and issues a token or session after successful login, with authentication middleware protecting user-specific API routes. [Evidence: Password hashing functions, authentication handlers, middleware and session or token logic]

3. The REST API implements `POST /api/auth/register` (201), `POST /api/auth/login` (200), and `POST /api/auth/logout` (200), with defined request fields, response fields and error responses for invalid input or credentials. [Evidence: API route definitions, request validation and response declarations]

4. The application provides authenticated interfaces to create, view, update and delete invoices and expenses, displaying only records belonging to the logged-in user. [Evidence: Frontend components, authenticated event handlers and API integration]

5. The database stores Users, Invoices and Expenses with user ownership: Users have `id`, `name`, `email`, `password_hash`; Invoices have `id`, `user_id`, `invoice_number`, `client_name`, `amount`, `status`, `created_at`; Expenses have `id`, `user_id`, `description`, `category`, `amount`, `expense_date`. [Evidence: Database schemas, entity definitions and persistence operations]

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

**Project ID:** WEB-01-T1

**Difficulty Tier:** Beginner

**Title:** SaaS Product Marketing Website

**Overview:** Small businesses and independent professionals need a clear way to understand SaaS products before choosing a subscription. Build a responsive SaaS product website that presents the product, its features, pricing plans and support information through a single marketing page.

**Tech Stack / Tools (recommended):**

- Core: HTML, CSS (responsive layout), basic JavaScript
- Alternatives allowed:
    - Programming language: TypeScript
    - No approved alternative currently listed: HTML5, CSS3

**Requirements:**

1. The page contains a header with product name and navigation, followed in order by Hero, Features, Pricing, FAQ and Footer sections. [Evidence: HTML structure and page content]

2. The Hero section contains a product headline, a short description and a call-to-action link that navigates to the Pricing section; the Features section contains three feature descriptions. [Evidence: HTML content and navigation links]

3. The Pricing section presents three plans named Starter, Professional and Business, each displaying a price, billing period and at least three included features; the FAQ section contains three questions with answers. [Evidence: HTML pricing and FAQ content]

4. The layout adapts at 360px, 768px and 1280px widths, with navigation, feature cards and pricing plans arranged without horizontal page overflow at each breakpoint. [Evidence: CSS responsive rules and layout declarations]

Deliverables:

YAXORA provides:

- Project brief
- Mandatory requirements
- Recommended technology stack
- Submission instructions

Student submits:

- Public GitHub repository containing complete implementation and required committed reports or outputs.
- README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.

### project 2

**Project ID:** WEB-02-T2

**Difficulty Tier:** Intermediate

**Title:** Real Estate Property Listings Website

**Overview:** Property seekers and real estate agents need an interactive way to explore available properties and compare their details. Build a real estate listings website that retrieves property data from a free public API and lets visitors browse property cards, view property details and filter listings by location and property type.

**Tech Stack / Tools (recommended):**

- Core: HTML, CSS (responsive layout), basic JavaScript, JavaScript calling a public API, interactive UI
- Alternatives allowed:
    - Programming language: TypeScript
    - No approved alternative currently listed: HTML5, CSS3

**Requirements:**

1. The listing page displays property cards containing a title, location, property type, price, image and a link to view further details, using data retrieved from a free public API. [Evidence: API request logic and property card rendering]

2. The property detail view displays the selected property's title, location, property type, price, description and image using the corresponding API data. [Evidence: Detail view implementation and API data handling]

3. The interface provides location and property-type filters whose selected values are applied to the displayed listings using API query parameters or client-side filtering. [Evidence: Filter controls and filtering logic]

4. The interface includes loading, empty-result and API-error states, with visible messages for each state when retrieving or displaying property listings. [Evidence: API request handling and UI state rendering]

5. The page adapts its navigation, property-card layout and filter controls for 360px, 768px and 1280px viewport widths without horizontal page overflow. [Evidence: Responsive styles and breakpoint rules]

Deliverables:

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

**Project ID:** DSC-01-T1

**Difficulty Tier:** Beginner

**Title:** Banking Loan Portfolio Data Analysis

**Overview:** Banking analysts need to understand the quality and composition of loan portfolios to support informed lending decisions. Students build a data analysis project that prepares a banking loan portfolio dataset and produces descriptive statistics summarising its records and financial characteristics.

**Tech Stack / Tools (recommended):**

- Core: Python, pandas, Jupyter
- Alternatives allowed:
    - Programming language: R
    - Data processing (Python): Polars
    - Data processing (R): No approved alternative currently listed
    - No approved alternative currently listed: Jupyter

**Requirements:**

1. The repository contains DATA.md listing the dataset's source, licence, row count and column count, and the dataset meets this tier's spec: at least 1,000 rows, 6 columns, and missing values or duplicate rows. [Evidence: DATA.md and committed dataset file]

2. The repository contains a notebook or script that loads the banking loan portfolio dataset and identifies missing values and duplicate rows before data preparation. [Evidence: Analysis notebooks or source scripts]

3. The repository contains a data preparation implementation that handles missing values and duplicate rows, with a committed summary reporting their counts before and after preparation. [Evidence: Preparation code and committed summary output]

4. The repository contains a descriptive statistics report with count, mean, median, standard deviation, minimum and maximum for numeric data, plus frequency counts for categorical data. [Evidence: Analysis notebook and committed statistics output]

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

**Project ID:** DSC-02-T2

**Difficulty Tier:** Intermediate

**Title:** Retail Sales and Inventory Analysis

**Overview:** Retail business analysts need to understand sales patterns and inventory performance to support stock planning and business decisions. Students build an exploratory data analysis project that examines a retail sales and inventory dataset, presents visual insights, and documents findings about sales activity and stock levels.

**Tech Stack / Tools (recommended):**

- Core: Python, pandas, Jupyter, matplotlib charts, exploratory analysis
- Alternatives allowed:
    - Programming language: R
    - Data processing (Python): Polars
    - Visualization (Python): Plotly
    - Data processing (R): No approved alternative currently listed
    - Visualization (R): No approved alternative currently listed
    - No approved alternative currently listed: Jupyter

**Requirements:**

1. The repository contains DATA.md listing the dataset's source, licence, row count and column count, and the dataset meets this tier's spec: at least 1,000 rows, 8 columns, 4 numeric columns and 2 categorical columns. [Evidence: DATA.md and committed dataset file]

2. The repository contains an analysis notebook or script that loads the retail dataset and documents its structure, data types, missing-value counts and descriptive summaries. [Evidence: Analysis notebooks or source scripts]

3. The repository contains exploratory analysis that examines retail sales and inventory patterns through at least four distinct analytical questions documented in the notebook or script. [Evidence: Analysis notebooks or source scripts]

4. The repository contains at least three charts derived from the dataset, each with a title, labelled axes and a short interpretation explaining the displayed retail pattern. [Evidence: Chart outputs and accompanying analysis]

5. The repository contains a written insights report describing at least three findings from the exploratory analysis and explaining their relevance to retail sales or inventory decisions. [Evidence: Committed report and supporting analysis outputs]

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

**Project ID:** AML-01-T1

**Difficulty Tier:** Beginner

**Title:** Customer Churn Prediction Model

**Overview:** Customer retention analysts need to identify customers who may discontinue a service. The student builds a basic machine learning model using customer churn data and produces a report showing the model's evaluation metrics.

**Tech Stack / Tools (recommended):**

- Core: Python, scikit-learn, Jupyter
- Alternatives allowed:
    - Programming language: R
    - Machine learning (R): Tidymodels, Caret
    - No approved alternative currently listed: Machine learning (Python), Jupyter

**Requirements:**

1. The repository contains DATA.md listing the dataset's source, licence, row count and column count, and the dataset meets this tier's spec: at least 2,000 rows and 8 feature columns with a binary or categorical target. [Evidence: Dataset documentation and dataset metadata]

2. The dataset contains customer churn records with a binary or categorical target, and the repository documents the selected target and the features used for prediction. [Evidence: Dataset description and training notebook or script]

3. The repository contains a training notebook or script using a fixed random seed, leak-free missing-value handling fitted on training data, a train-test split and at least one basic classification model for churn prediction. [Evidence: Model training implementation and data-splitting logic]

4. The repository contains a committed metrics report showing the trained model's accuracy, precision, recall, F1-score and confusion matrix for the test data. [Evidence: Generated model evaluation report]

Deliverables:

YAXORA provides:

- Project brief
- Mandatory requirements
- Recommended technology stack
- Submission instructions

Student submits:

- Public GitHub repository containing complete project implementation and required committed reports or outputs.
- README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.
- Database setup artifacts and instructions, where applicable.
- .env.example without secrets, where environment variables are required.
- DATA.md and dataset file or documented download script for Data Science and AI & ML projects.

### project 2

**Project ID:** AML-02-T2

**Difficulty Tier:** Intermediate

**Title:** Loan Default Prediction Model

**Overview:** Lending risk analysts need to identify borrowers who may fail to repay their loans. The student builds a machine learning project that applies feature engineering and compares multiple classification models to predict loan default.

**Tech Stack / Tools (recommended):**

- Core: Python, scikit-learn, Jupyter, feature engineering, comparing several models
- Alternatives allowed:
    - Programming language: R
    - Data processing (Python): Polars
    - Data processing (R): No approved alternative currently listed
    - Machine learning (R): Tidymodels, Caret
    - No approved alternative currently listed: Machine learning (Python)

**Requirements:**

1. The repository contains DATA.md listing the dataset's source, licence, row count and column count, and the dataset meets this tier's spec: at least 2,000 rows, 8 feature columns and a binary or categorical target, without personal data. [Evidence: Dataset documentation and dataset metadata]

2. The repository contains a documented feature engineering process that transforms the original input features into additional or modified predictive features, with the transformations visible in the implementation. [Evidence: Feature engineering implementation and notebook documentation]

3. The repository contains training code using a fixed random seed and leak-free preprocessing pipeline fitted on training data to train at least three distinct classification models for loan default prediction. [Evidence: Model training implementation and model definitions]

4. The repository contains a committed model comparison report showing accuracy, precision, recall, F1-score and ROC-AUC for each trained model using the same test data. [Evidence: Model evaluation outputs and comparison report]

5. The repository contains documented findings identifying the selected model and explaining its selection using the reported comparison metrics. [Evidence: Written analysis and model comparison report]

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

## AI Agents (AGT)

### project 1

**Project ID:** AGT-01-T1

**Difficulty Tier:** Beginner

**Title:** Customer Support Triage Agent

**Overview:** Customer support teams need to classify incoming customer messages and direct them to the correct support category. The student builds a customer support triage agent that uses an LLM to generate structured JSON responses and validates every response against a predefined schema.

**Tech Stack / Tools (recommended):**

- Core: Python, Ollama (local LLM runtime), Pydantic, LLM client, schema-validated JSON output.
- Alternatives allowed:
    - Programming language: JavaScript, TypeScript
    - Schema validation (JavaScript/TypeScript): Zod
    - No approved alternative currently listed: Schema validation (Python), Local LLM runtime

**Requirements:**

1. The repository defines a triage schema containing `customer_message`, `intent`, `priority`, `summary` and `assigned_queue`, with intent values `billing`, `order_status`, `return_refund`, `product_support` and `other`, and priority values `low`, `medium` and `high`. [Evidence: Schema definitions and validation models]

2. The repository contains an agent prompt instructing the LLM to classify customer messages and return JSON containing all five required fields with values matching the defined schema. [Evidence: Agent prompt and configuration files]

3. The repository contains a validation function that parses generated JSON against the triage schema and rejects responses with missing fields, invalid values or incorrect data types. [Evidence: Validation functions and error-handling code]

4. The repository contains at least three committed sample customer messages with corresponding schema-valid triage JSON outputs covering at least three different intent categories. [Evidence: Sample input and output files]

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

**Project ID:** AGT-02-T2

**Difficulty Tier:** Intermediate

**Title:** Finance Operations Assistant Agent

**Overview:** Finance operations teams need support with routine invoice calculations and employee expense-policy queries. The student builds a finance operations assistant agent that uses an LLM to select and call two defined tools: an invoice total calculator and an expense policy lookup, then presents the returned information in its response.

**Tech Stack / Tools (recommended):**

- Core: Python, Ollama (local LLM runtime), Ollama Python client, Pydantic, tool calling (two tools).
- Alternatives allowed:
    - Programming language: JavaScript, TypeScript
    - Schema validation (JavaScript/TypeScript): Zod
    - No approved alternative currently listed: Schema validation (Python), Local LLM runtime, LLM client

**Requirements:**

1. The repository defines two tool specifications with names, descriptions, input parameters and output formats: `calculate_invoice_total` and `lookup_expense_policy`. [Evidence: Tool definitions and function documentation]

2. The repository contains an invoice calculation function that accepts item amounts and a tax percentage, calculates subtotal, tax amount and grand total, and returns all three values. [Evidence: Tool implementation and calculation logic]

3. The repository contains an expense policy lookup function that accepts an expense category and returns its matching policy description and reimbursement eligibility from student-created synthetic policy data. [Evidence: Tool implementation and synthetic policy data]

4. The agent's tool-routing logic identifies invoice calculation requests and expense-policy queries, selects the corresponding tool, and passes the required input parameters. [Evidence: Agent orchestration and tool-calling logic]

5. The repository contains at least four committed example interactions, including two invoice calculations and two expense-policy queries, showing tool selection, tool results and the assistant's final responses. [Evidence: Example interaction records]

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

## Cybersecurity (CYB)

### project 1

**Project ID:** CYB-01-T1

**Difficulty Tier:** Beginner

**Title:** Online Retail Password Security Auditor

**Overview:** Online retail security teams need to identify weak account passwords before they create security risks. Students build a local password auditing script that checks synthetic retail account records against defined password-strength rules and produces an audit report without exposing the passwords.

**Tech Stack / Tools (recommended):**

- Core: Python, Linux command line
- Alternatives allowed:
    - Programming / scripting language: Bash, PowerShell

**Requirements:**

1. The password auditing script checks each supplied password against five rules: minimum 12 characters, at least one uppercase letter, one lowercase letter, one digit and one special character. [Evidence: Script implementation containing password validation logic]

2. The repository contains synthetic online retail account records with `account_id` and `password` fields, including examples that pass and fail each password-strength rule. [Evidence: Committed synthetic input data]

3. The repository contains a committed audit report showing total accounts audited, accounts passing, accounts failing and failed rule names for each account ID, without displaying passwords. [Evidence: Committed audit report]

4. The README documents the audit rules, input format, report fields, local-only testing scope and command required to run the script. [Evidence: README documentation and execution instructions]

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

**Project ID:** CYB-02-T2

**Difficulty Tier:** Intermediate

**Title:** Internet Banking Portal Security Remediation

**Overview:** Internet banking development teams need to identify and fix application vulnerabilities before deploying services that handle sensitive account information. Students build a locally developed vulnerable banking portal, identify three specified security flaws, and create a corrected version that preserves the same account features while implementing visible security fixes.

**Tech Stack / Tools (recommended):**

- Core: Python, Linux command line, Node.js + Express (locally developed vulnerable demonstration application)
- Alternatives allowed:
    - Programming / scripting language: Bash, PowerShell
    - Demo application framework: Python + Flask, Python + Django

**Requirements:**

1. The `vulnerable-version/` application contains account login, account balance and transaction history features, with command injection, cross-site scripting (XSS) and plaintext password storage vulnerabilities represented in its implementation. [Evidence: Vulnerable application source code and synthetic account data]

2. The `fixed-version/` application preserves the same three account features and removes the command injection, XSS and plaintext password storage vulnerabilities. [Evidence: Fixed application source code and corresponding feature implementations]

3. The fixed application processes account-related user input without executing user-controlled operating-system commands, using fixed operations and input validation instead. [Evidence: Input-handling and command-execution code in both versions]

4. The fixed application encodes untrusted account and transaction content before displaying it and stores passwords using a salted adaptive password-hashing method instead of plaintext. [Evidence: Output-rendering and password-storage implementations]

5. The repository contains `FLAWS.md` documenting all three vulnerabilities, their locations, impacts, corresponding fixes and an explicit localhost-only safety warning against external deployment or testing. [Evidence: Committed FLAWS.md vulnerability documentation]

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

## Mobile (MOB)

### project 1

**Project ID:** MOB-01-T1

**Difficulty Tier:** Beginner

**Title:** Fitness & Wellness Daily Tracker

**Overview:** Individuals who want to monitor their daily fitness and wellness activities need a simple way to record and review their progress. Students build a single-screen mobile tracker that lets users record daily activity details, view their saved entries and track basic wellness progress using local application state.

**Tech Stack / Tools (recommended):**

- Core: React Native + Expo or Flutter, local state
- Alternatives allowed:
    - Mobile development framework: Flutter (when React Native + Expo is selected), React Native + Expo (when Flutter is selected).
    - No approved alternative currently listed: Local state management.

**Requirements:**

1. The application contains one screen with sections for entering daily activity details, displaying saved activity entries and showing a daily activity summary. [Evidence: Screen components and UI layout definitions]

2. The activity entry contains exactly one record type with fields for activity name, duration in minutes, activity date and notes. [Evidence: Data model and activity entry definitions]

3. The screen provides input controls for all four activity fields and a save action that adds the entered record to the local application state. [Evidence: Input components, event handlers and state update logic]

4. The screen displays saved activity entries and calculates the total recorded activity duration in minutes from the current local application state. [Evidence: Entry-list rendering and summary calculation logic]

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

**Project ID:** MOB-02-T2

**Difficulty Tier:** Intermediate

**Title:** Delivery Tracker Mobile Application

**Overview:** Delivery customers and delivery coordinators need a convenient way to check shipment progress and estimated arrival information. Students build a multi-screen delivery tracking application with navigation between delivery listings and details, retrieving delivery information from a free public API.

**Tech Stack / Tools (recommended):**

- Core: React Native + Expo or Flutter, local state, multiple screens with navigation, API data
- Alternatives allowed:
    - Mobile development framework: Flutter (when React Native + Expo is selected), React Native + Expo (when Flutter is selected).
    - No approved alternative currently listed: Local state management, screen navigation, public API integration.

**Requirements:**

1. The application contains separate delivery-list and delivery-detail screens, with navigation from each listed delivery to its corresponding detail screen. [Evidence: Screen components and navigation definitions]

2. The delivery-list screen displays at least five delivery records retrieved from a free public API, including tracking identifier, delivery status and estimated arrival date. [Evidence: API request logic and delivery-list rendering]

3. The delivery-detail screen displays the selected delivery's tracking identifier, current status, estimated arrival date, origin and destination using API response data. [Evidence: Detail screen components and API response mapping]

4. The application includes visible loading, empty-result and API-error states for delivery data retrieval. [Evidence: API request state handling and screen rendering logic]

5. The README documents the selected public API's source, required request details, expected response fields and local setup and execution instructions. [Evidence: README API documentation and setup instructions]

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

## DevOps (DOP)

### project 1

**Project ID:** DOP-01-T1

**Difficulty Tier:** Beginner

**Title:** Inventory Service Containerization

**Overview:** Small business inventory teams need a consistent way to package and run a basic inventory application across development environments. Students build a simple Inventory Service application that displays a predefined set of synthetic inventory items and package it as a containerized application.

**Tech Stack / Tools (recommended):**

- Core: Docker
- Alternatives allowed:
    - Containerization: Podman

**Requirements:**

1. The repository contains an Inventory Service application with at least five predefined synthetic inventory items, each displaying an item name, item code and available quantity. [Evidence: Application source files and inventory item definitions]
2. The application source includes an identifiable entry point and the instructions or configuration needed to launch the application. [Evidence: Application source files and startup instructions]
3. The repository contains container configuration identifying a base image, application dependency installation, source-file copying and an application start command. [Evidence: Container build configuration]
4. The README documents the container build command, container run command, application access instructions and the purpose of the container configuration. [Evidence: README.md containerization section]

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

**Project ID:** DOP-02-T2

**Difficulty Tier:** Intermediate

**Title:** Invoice Service CI Pipeline

**Overview:** Development teams maintaining invoice services need an automated process to check application changes before integrating them into the project. Students build an Invoice Service application and configure a continuous integration pipeline that performs linting, automated tests and application build checks whenever code changes are submitted.

**Tech Stack / Tools (recommended):**

- Core: Docker, Docker Compose, GitHub Actions, linting, automated testing, application build
- Alternatives allowed:
    - Containerization: Podman
    - Container orchestration: Podman Compose
    - No approved alternative currently listed: CI pipeline platform, linting, automated testing, application build

**Requirements:**

1. The repository contains an Invoice Service application that represents synthetic invoices with invoice identifier, customer name, issue date, due date, total amount and payment status. [Evidence: Application source files and invoice data definitions]
2. The repository contains automated tests covering invoice creation, required invoice fields, valid amount values and payment-status values. [Evidence: Test source files and test cases]
3. The repository contains linting configuration identifying the application source files and the rules or checks applied to them. [Evidence: Lint configuration and application source files]
4. The repository contains container configuration identifying the application image, dependency installation and application startup command, alongside orchestration configuration defining the application service. [Evidence: Container and orchestration configuration files]
5. The repository contains a CI workflow configured to trigger on pushes and pull requests, with separate linting, automated testing and application build stages. [Evidence: CI workflow configuration and stage definitions]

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