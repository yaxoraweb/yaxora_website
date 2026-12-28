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

1. The application interface displays a course list containing each course's ID, title, instructor, duration in hours and difficulty level. [Evidence: Frontend implementation files and course-list rendering components]

2. The application interface provides course creation, editing and deletion controls with input fields for title, description, instructor, duration in hours and difficulty level. [Evidence: Frontend forms, input handlers and course action components]

3. The REST API defines `GET /api/courses`, `GET /api/courses/:id`, `POST /api/courses`, `PUT /api/courses/:id` and `DELETE /api/courses/:id`, with documented success and error status codes. [Evidence: API route definitions and response handling]

4. The database stores one Course entity with `id`, `title`, `description`, `instructor`, `duration_hours` and `level` fields, and the API implementation includes persistent create, read, update and delete operations. [Evidence: Database schema, initialization scripts and API data-access implementation]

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

1. The application provides registration and login interfaces with email and password fields, account creation and authentication actions, and visible authentication error messages. [Evidence: Frontend components, form handlers and authentication-related UI]

2. The authentication implementation stores passwords using salted adaptive hashing and provides token-based or session-based authentication with protected access to personal ticket records. [Evidence: Account creation, password verification and authentication middleware or session logic]

3. The application provides a personal ticket dashboard displaying each authenticated user's ticket ID, event name, venue, event date, ticket type and quantity. [Evidence: Dashboard components and authenticated ticket-list handlers]

4. The REST API defines `POST /api/auth/register`, `POST /api/auth/login` and `GET /api/tickets`, with documented request fields, response fields and success and error status codes. [Evidence: API route definitions, request validation and response handling]

5. The database implementation associates every ticket record with its owning user, and the ticket API restricts record creation and retrieval to the authenticated owner. [Evidence: Database schema, ownership fields and ticket API authorization logic]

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
- Database setup artifacts and instructions, where applicable.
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

1. The website displays a header, introductory section, destination search area, destination listing and destination details area in that order. [Evidence: HTML page structure and section elements]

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
- Database setup artifacts and instructions, where applicable.
- .env.example without secrets, where environment variables are required.

## Data Science (DSC)

### project 1

**Project ID:** DSC-01-T3

- *Difficulty Tier:**Beginner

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

1. The repository contains a dataset with at least 1,000 rows and 6 columns, including missing values or duplicate rows before processing. [Evidence: Dataset file and data inspection notebook]
2. The repository contains DATA.md listing the dataset's source, licence, row count and column count, and the dataset meets this tier's spec. [Evidence: DATA.md and dataset file]
3. The repository contains a committed cleaned-data summary reporting the original row count, missing-value count, duplicate-row count and remaining row count after processing. [Evidence: Analysis notebook or script and committed summary output]
4. The repository contains a committed descriptive statistics report with at least five numerical summary measures for the processed dataset. [Evidence: Analysis notebook or script and committed statistics output]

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

- *Difficulty Tier:**Intermediate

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

1. The repository contains a public e-commerce dataset with at least 1,000 rows and 8 columns, including at least 4 numeric and 2 categorical columns. [Evidence: Dataset file and data inspection notebook]

2. The repository contains DATA.md listing the dataset's source, licence, row count and column count, and the dataset meets this tier's spec. [Evidence: DATA.md and dataset file]

3. The repository contains an analysis notebook or script documenting exploratory analysis with summary statistics, value distributions and missing-value counts. [Evidence: Analysis notebook or script and committed analysis output]

4. The repository contains at least three distinct charts presenting e-commerce customer behaviour patterns, each with a descriptive title and labelled axes where applicable. [Evidence: Analysis notebook or script and committed chart files]

5. The repository contains a written insights report with at least four findings, each linked to a reported statistic or chart and explaining its relevance to e-commerce customer behaviour. [Evidence: Committed insights report and supporting analysis outputs]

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

- *Difficulty Tier:**Beginner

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

1. The repository contains DATA.md listing the dataset's source, licence, row count and column count, and the dataset meets this tier's spec. [Evidence: Dataset documentation and dataset file or download script]
2. The repository contains a training script or notebook that loads the dataset, identifies a binary or categorical campaign-response target, separates features from the target, and trains a classification model. [Evidence: Training script or notebook]
3. The repository contains a saved model artifact produced by the training process. [Evidence: Serialized model artifact and related training code]
4. The repository contains a committed metrics report showing accuracy, precision, recall and a confusion matrix for the trained model. [Evidence: Evaluation report or structured metrics output]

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

- *Difficulty Tier:**Intermediate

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

1. The repository contains a tabular dataset with at least 2,000 rows, 8 feature columns and a binary or categorical target representing purchase conversion. [Evidence: Dataset file or documented download script]
2. The repository contains DATA.md listing the dataset's source, licence, row count and column count, and the dataset meets this tier's spec. [Evidence: Dataset documentation]
3. The repository contains a training script or notebook that performs feature engineering by creating at least two derived or transformed features from the original dataset. [Evidence: Feature engineering implementation]
4. The repository contains training code that compares at least three classification models using the same training and testing data split. [Evidence: Model training and comparison implementation]
5. The repository contains a committed comparison report showing accuracy, precision, recall and F1-score for each model, with the selected model identified. [Evidence: Model evaluation report or structured metrics output]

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
3. The assistant produces a structured response containing `answer`, `policy_topic` and `source_reference` fields, with all three fields represented in its response schema. [Evidence: Response schema and output-generation code]
4. The response validation function checks the required fields and their data types, and handles invalid or missing fields without returning an unvalidated response. [Evidence: Schema definition and validation function]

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

- *Difficulty Tier:**Intermediate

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

2. The assistant provides an order lookup tool that accepts an order identifier and returns the matching order details or a not-found result. [Evidence: Tool function and input/output definitions]

3. The assistant provides a sales summary tool that accepts a date range and returns the matching order count and total revenue. [Evidence: Tool function and calculation logic]

4. The agent identifies whether a question requires order lookup or sales summarisation and invokes the corresponding tool with its required arguments through a tool-calling flow. [Evidence: Agent routing and tool-calling implementation]

5. The assistant incorporates the selected tool's result into its response, which is validated against a schema containing `answer` and `tool_used` fields. [Evidence: Response schema, validation function and result-handling code]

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

- *Difficulty Tier:**Beginner

**Title:** SaaS Admin Dashboard Password Auditor

**Overview:** SaaS administrators need to identify weak passwords in administrator accounts to reduce the risk of unauthorized access. The student builds a local password-audit script that checks synthetic admin account records against defined password security rules and produces an audit report.

**Tech Stack / Tools (recommended):**

- Core: Python, Linux command line
- Alternatives allowed: Programming / scripting language: Bash, PowerShell
- No approved alternative currently listed: Linux command line

**Requirements:**

1. The repository contains synthetic SaaS administrator account records with at least 10 entries, each containing an account identifier and a test password value. [Evidence: Synthetic input data files]

2. The audit script checks every password against four rules: at least 12 characters, one uppercase letter, one lowercase letter, one digit and one special character. [Evidence: Password audit script and rule definitions]

3. The audit script identifies each account as passing or failing and records every failed password rule against its account identifier. [Evidence: Audit logic and sample output]

4. The repository contains a committed audit report showing total accounts audited, passing accounts, failing accounts and the failed rules for each account. [Evidence: Committed report file]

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

- *Difficulty Tier:**Intermediate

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
- DATA.md and dataset file or documented download script for Data Science and AI & ML projects.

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
4. The application retrieves message or conversation data from a free public API and includes identifiable request and response-handling logic. [Evidence: API request functions and response parsing]
5. The application includes visible loading, empty and error states for API data retrieval. [Evidence: Screen state logic and loading, empty and error UI components]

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

1. The repository contains a student-developed learning platform application with a documented application purpose and identifiable source files. [Evidence: Application source files and README.md]
2. The repository contains container configuration identifying a base image, application dependency installation steps and a startup command for the learning platform application. [Evidence: Container configuration files]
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
- DATA.md and dataset file or documented download script for Data Science and AI & ML projects.

### project 2

**Project ID:** DOP-02-T4

- *Difficulty Tier:**Intermediate

**Title:** Ticketing Service CI Pipeline

**Overview:** Development teams need a repeatable process to check application changes before integrating them into a ticketing service. The student develops an independent ticketing service application and creates a continuous integration pipeline that runs linting, tests and build stages whenever code changes are pushed or a pull request is opened.

**Tech Stack / Tools (recommended):**

- Core: Docker, Docker Compose, GitHub Actions, CI pipeline (lint, test, build)
- Alternatives allowed:
    - Containerization: Podman
    - Container orchestration: Podman Compose
    - No approved alternative currently listed: CI pipeline platform

**Requirements:**

1. The repository contains a student-developed ticketing service application with identifiable source code and documented application purpose. [Evidence: Application source files and README.md]
2. The repository contains container orchestration configuration defining the ticketing application service, its build context, port mapping and startup command. [Evidence: Container orchestration configuration]
3. The repository contains a continuous integration workflow configured to trigger on code pushes and pull requests to the main branch. [Evidence: CI workflow configuration]
4. The workflow defines a lint stage that installs project dependencies and runs the application's documented lint command. [Evidence: CI workflow and project configuration files]
5. The workflow defines test and build stages that run the application's documented test command and produce a container image build configuration. [Evidence: CI workflow, test files and container build configuration]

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