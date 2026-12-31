
# Project Details 90

## Full Stack

### project 1

**Project ID:** FSD-01-T5

**Difficulty Tier:** Beginner

**Title:** Online Store Product Catalog

**Overview:** Independent retailers struggle to keep product listings and stock quantities accurate across spreadsheets and manual notes. Build a full-stack Online Store product catalog that enables staff to create, view, update and delete store products through a web interface connected to an API and database.

**Tech Stack / Tools (recommended):**

- **Core:** React, Node.js + Express, SQLite, REST API
- **Alternatives allowed:**
    - Frontend framework: Vue, Angular
    - Backend framework: Python + FastAPI, Python + Django
    - Database: PostgreSQL, MySQL

**Requirements:**

1. The application provides a product catalog interface displaying stored products with controls to add, view, edit and delete individual items. [Evidence: Frontend components, page implementations and UI event handlers]

2. The database stores one entity named `Product` with fields `id`, `title`, `brand`, `category`, `sku`, `price`, `stock_count`, `availability_status` (`in_stock`, `out_of_stock` or `discontinued`) and `created_at`, enforcing unique `sku` with no relationships. [Evidence: Database schema, initialization scripts and entity definitions]

3. The API implements `GET /api/products` (200), `GET /api/products/:id` (200 or 404), `POST /api/products` (201 or 409), `PUT /api/products/:id` (200, 404 or 409) and `DELETE /api/products/:id` (200 or 404). [Evidence: API route definitions, HTTP method handlers and response declarations]

4. The API validates `title`, `brand`, `category` and `sku` as non-empty strings, `price` as non-negative, `stock_count` as a non-negative integer, `availability_status` against the allowed enum (400), and duplicate `sku` values (409). [Evidence: Validation functions, request handlers and error responses]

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

**Project ID:** FSD-02-T6

**Difficulty Tier:** Intermediate

**Title:** Appointment Booking Web Application

**Overview:** Service providers and clients need separate private accounts so appointment schedules do not mix across users. Build a full-stack Appointment Booking application supporting user registration, login and authenticated management of each user's own services and bookings.

**Tech Stack / Tools (recommended):**

- **Core:** React, Node.js + Express, SQLite, REST API, password hashing, token-based authentication
- **Alternatives allowed:**
    - Frontend framework: Vue, Angular
    - Backend framework: Python + FastAPI, Python + Django
    - Database: PostgreSQL, MySQL
    - No approved alternative currently listed: Password hashing, token-based authentication

**Requirements:**

1. The application provides registration and login views with email and password fields, displaying errors for invalid credentials and duplicate email registration attempts. [Evidence: Frontend components, form handlers and authentication UI states]

2. The backend stores passwords as cryptographic hashes, issues a token or session on login, and enforces authentication middleware on all protected booking routes. [Evidence: Password hashing utilities, authentication handlers and middleware]

3. The API implements `POST /api/auth/register` (201 or 409), `POST /api/auth/login` (200 or 401) and `POST /api/auth/logout` (200) with defined request fields and error responses. [Evidence: Authentication route definitions and request-response handlers]

4. The authenticated interface lets users create, view, update and delete their own services and appointments, showing only records owned by the signed-in account. [Evidence: Frontend components, authenticated API calls and UI handlers]

5. The database stores `Users` (`id`, `name`, `email`, `password_hash`), `Services` (`id`, `user_id`, `title`, `duration_minutes`, `price`) and `Appointments` (`id`, `user_id`, `service_id`, `client_name`, `scheduled_at`, `status`) with ownership filtering. [Evidence: Database schema, migration scripts and data-access queries]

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

**Project ID:** FSD-03-T1

**Difficulty Tier:** Advanced

**Title:** Role-Based Inventory Management Platform

**Overview:** Growing retail teams need role-restricted stock controls and live reference data to prevent unauthorized inventory edits. Build a full-stack Inventory Management platform featuring role-based access control, relational persistence and one free public external API integration.

**Tech Stack / Tools (recommended):**

- **Core:** React, Node.js + Express, PostgreSQL, REST API, password hashing, token-based authentication, user roles, external API integration
- **Alternatives allowed:**
    - Frontend framework: Vue, Angular
    - Backend framework: Python + FastAPI, Python + Django
    - Database: MySQL
    - No approved alternative currently listed: Password hashing, token-based authentication, user roles, external API integration

**Requirements:**

1. The application supports registration, login and logout using hashed passwords and token- or session-based authentication, assigning each user a role of `admin` or `staff`. [Evidence: Authentication routes, hashing utilities, role assignments and middleware]

2. The database defines relational tables for `Users`, `Categories`, `Products` and `StockMovements` with foreign-key constraints and an `updated_at` timestamp on inventory records. [Evidence: Database schema files, migration scripts and table constraints]

3. The API enforces role-based access on `GET /api/products` (200), `POST /api/products` (201, admin only), `PUT /api/products/:id` (200, admin only), `DELETE /api/products/:id` (200, admin only) and `POST /api/movements` (201, staff or admin), returning 403 for unauthorized roles. [Evidence: Route definitions, authorization middleware and status code handlers]

4. The backend integrates one free public external API to enrich inventory records with supplementary reference data and returns a 502 error payload if the upstream request fails. [Evidence: External API client module, error handling and route integration]

5. The frontend renders role-aware navigation and actions, displaying create, edit and delete product controls only for admins while letting staff record stock movements. [Evidence: Frontend components, role checks and API integration handlers]

6. The repository includes a `.env.example` documenting the database connection string, authentication secret and external API base URL without real credentials. [Evidence: Environment example file and configuration loader]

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

### project 4

**Project ID:** FSD-04-T2

**Difficulty Tier:** Advanced+

**Title:** Invoice & Expense Management Platform

**Overview:** Finance teams handling hundreds of monthly invoices and receipts need fast search, structured pagination and secure receipt uploads alongside role-based access. Build a full-stack Invoice & Expense Management platform with indexed relational queries, filtering, pagination and validated file attachments.

**Tech Stack / Tools (recommended):**

- **Core:** React, Node.js + Express, PostgreSQL, REST API, password hashing, token-based authentication, user roles, external API integration, database indexes, pagination and search, file upload validation
- **Alternatives allowed:**
    - Frontend framework: Vue, Angular
    - Backend framework: Python + FastAPI, Python + Django
    - Database: MySQL
    - No approved alternative currently listed: Password hashing, token-based authentication, user roles, external API integration, database indexes, pagination and search, file upload validation

**Requirements:**

1. The application implements hashed-password authentication and role-based access for `admin` and `member` accounts, restricting deletion and approval routes to admins while scoping member reads to owned records. [Evidence: Auth handlers, role middleware and ownership query filters]

2. The database defines relational tables for `Users`, `Invoices`, `Expenses` and `Attachments` with foreign keys and explicit indexes on `user_id`, `status` and date columns. [Evidence: Database schema, migration files and index definitions]

3. The API implements `GET /api/invoices` and `GET /api/expenses` supporting `search`, `status`, `from_date`, `to_date`, `page` and `limit` query parameters, returning paginated `items`, `total`, `page` and `total_pages`. [Evidence: Route handlers, query builders and pagination response objects]

4. The API implements `POST /api/expenses/:id/receipt` (201) accepting file uploads validated for allowed MIME types (`application/pdf`, `image/png`, `image/jpeg`) and maximum size 5 MB, returning 400 or 413 otherwise. [Evidence: Upload route, MIME validation logic and size limit checks]

5. The backend enriches invoice views with one free public external API and stores the external base URL, database URL and upload directory configuration in `.env.example` without secrets. [Evidence: External client module, configuration loader and environment example file]

6. The frontend provides search inputs, status filters, date-range selectors, pagination controls and receipt upload forms displaying validation errors and uploaded attachment links. [Evidence: Frontend components, filter state handlers and upload UI]

7. The repository includes a seed script creating at least 120 synthetic invoice and expense records so pagination and search behavior are verifiable from the code. [Evidence: Seed script files and README setup instructions]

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

**Project ID:** WEB-01-T5

**Difficulty Tier:** Beginner

**Title:** Healthcare Clinic Responsive Website

**Overview:** Local clinics need a clear online presence so patients can quickly review medical services, clinic hours and booking contact details on any device. Build a responsive Healthcare Clinic website following a defined section layout across mobile, tablet and desktop screens.

**Tech Stack / Tools (recommended):**

- **Core:** HTML, CSS (responsive layout), basic JavaScript
- **Alternatives allowed:**
    - Programming language: TypeScript
    - No approved alternative currently listed: HTML5, CSS3

**Requirements:**

1. The page contains a header with clinic name and navigation links, followed in order by Hero, Services, Doctors, Clinic Hours, Contact and Footer sections. [Evidence: Markup structure, semantic landmarks and section order]

2. The Hero section displays a headline, short summary and call-to-action link to the Contact section, while the Services section lists at least four medical services and Doctors lists three practitioner profiles. [Evidence: Page markup content and internal anchor links]

3. The stylesheets define responsive layouts using breakpoints at `360px`, `768px` and `1280px`, stacking multi-column grids vertically on narrow screens and expanding them on wider viewports. [Evidence: Stylesheet media queries, grid and flexbox layout rules]

4. The script implements an accessible mobile navigation menu toggle that updates the expanded state attribute and reveals or hides the header links. [Evidence: Script event listeners, attribute toggles and stylesheet visibility rules]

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

**Project ID:** WEB-02-T6

**Difficulty Tier:** Intermediate

**Title:** Interactive Finance Dashboard

**Overview:** Independent professionals monitoring currencies and market trends need an interactive browser dashboard instead of manually checking separate websites. Build a Finance Dashboard web application that fetches live financial reference data from a free public API and lets users filter and inspect results.

**Tech Stack / Tools (recommended):**

- **Core:** HTML, CSS (responsive layout), JavaScript, public API integration
- **Alternatives allowed:**
    - Programming language: TypeScript
    - No approved alternative currently listed: HTML5, CSS3

**Requirements:**

1. The page contains a header followed by Summary Cards, Search and Filter Controls, Live Data Table and Error or Status Banner sections with responsive rules at `360px`, `768px` and `1280px`. [Evidence: Markup structure and responsive stylesheet media queries]

2. The application fetches financial reference data from one free public API that requires no payment or credit card, parsing the response into normalized display objects. [Evidence: Data-fetching functions, endpoint configuration and parsing logic]

3. The UI displays explicit loading, empty-result and network-error states, including a retry control that re-invokes the data-fetching function after a failed request. [Evidence: UI state rendering functions and retry event handler]

4. The dashboard provides search input, category or currency filter controls and column sorting that update the rendered summary cards and table rows interactively. [Evidence: Form inputs, filter and sort functions and DOM update logic]

5. The README documents the chosen public API, rate-limit notes and how to run the dashboard locally without requiring a paid key or backend server. [Evidence: README documentation sections and setup instructions]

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

**Project ID:** WEB-03-T1

**Difficulty Tier:** Advanced

**Title:** SaaS Product Multi-Page Web App

**Overview:** Software teams evaluating a SaaS platform want structured navigation across product overview, pricing comparison and feature detail views without full page reloads. Build a component-based SaaS Product web application with client-side routing, centralized state management and interactive plan comparison.

**Tech Stack / Tools (recommended):**

- **Core:** HTML, CSS (responsive layout), JavaScript, React, client-side routing, state management
- **Alternatives allowed:**
    - Programming language: TypeScript
    - Frontend framework: Vue, Angular
    - No approved alternative currently listed: HTML5, CSS3, client-side routing, state management

**Requirements:**

1. The application configures client-side routes for `/`, `/features`, `/pricing`, `/features/:slug` and a fallback not-found route with persistent header and footer navigation. [Evidence: Router configuration files, route definitions and navigation components]

2. The UI is organized into reusable components including navigation bar, feature card, pricing tier card, billing-cycle toggle and modal or drawer view. [Evidence: Component files, props definitions and shared imports]

3. The application manages billing cycle (monthly or annual), selected plan and feature comparison list in centralized state shared across at least three components. [Evidence: State provider, store definitions or context hooks]

4. The pricing view switches displayed prices between monthly and annual billing, updates the selected plan summary and lets users add or remove up to three features for comparison. [Evidence: Pricing view components, calculation helpers and event handlers]

5. The stylesheets or utility rules define responsive layouts at `360px`, `768px` and `1280px` across all primary routes. [Evidence: Stylesheet breakpoints, responsive layout definitions and component classes]

6. The repository stores structured product feature and pricing records in a local data module consumed by all routed views rather than duplicating static markup. [Evidence: Local data modules and component import references]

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

### project 4

**Project ID:** WEB-04-T2

**Difficulty Tier:** Advanced+

**Title:** Real Estate Listings Web Application

**Overview:** Property seekers comparing homes need reliable filtering, validated inquiry forms and responsive interfaces that do not re-fetch identical listing data unnecessarily. Build a component-based Real Estate Listings application with routing, cached data fetching, validated inquiry forms and automated component tests.

**Tech Stack / Tools (recommended):**

- **Core:** HTML, CSS (responsive layout), JavaScript, React, client-side routing, state management, form validation, cached data fetching, component tests
- **Alternatives allowed:**
    - Programming language: TypeScript
    - Frontend framework: Vue, Angular
    - No approved alternative currently listed: HTML5, CSS3, client-side routing, state management, form validation, cached data fetching, component tests

**Requirements:**

1. The application defines client-side routes for `/`, `/listings`, `/listings/:id` and `/saved`, plus a fallback route, sharing saved-property state across views. [Evidence: Router configuration, state store and navigation link components]

2. The data-fetching layer retrieves property listings from a free public API or local mock endpoint with an explicit cache lifetime and error-retry handling. [Evidence: Data-fetching module, cache configuration and retry logic]

3. The listings view provides filters for property type, minimum price, maximum price and bedroom count, displaying loading, empty and error states explicitly without blank screens. [Evidence: Filter components, state logic and conditional rendering branches]

4. The property detail view includes an inquiry form validating required name, email format, phone pattern and minimum 20-character message before enabling submission confirmation. [Evidence: Inquiry form component, validation schema and error feedback]

5. The application implements responsive layouts at `360px`, `768px` and `1280px` across listing grids, filter panels and detail views. [Evidence: Responsive stylesheets, media queries or layout classes]

6. The repository contains at least six automated component tests covering filter updates, saved-property toggling and inquiry form validation success and failure paths. [Evidence: Component test files and assertions]

7. The repository commits a test run summary file listing executed test names, pass count and fail count, and documents the test command in `README.md`. [Evidence: Committed test report file and README command section]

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

**Project ID:** DSC-01-T5

**Difficulty Tier:** Beginner

**Title:** Telecom Customer Churn Data Audit

**Overview:** Telecom operations teams face unreliable retention reporting when raw customer records contain duplicates and missing entries. Perform a data-cleaning and descriptive-statistics study on a public telecom churn dataset to produce a documented summary of data quality and core distributions.

**Tech Stack / Tools (recommended):**

- **Core:** Python, pandas, Jupyter
- **Alternatives allowed:**
    - Programming language: R
    - Data processing (Python): Polars
    - Data processing (R): dplyr
    - No approved alternative currently listed: Jupyter

**Requirements:**

1. The repository contains DATA.md listing the dataset's source, licence, row count and column count, and the dataset has at least 1,000 rows and 6 columns, containing missing values or duplicate rows. [Evidence: DATA.md documentation and dataset file or download script]

2. The analysis script or notebook profiles initial missing-value counts per column, duplicate row count and data types before applying transformations, saving the report to a file. [Evidence: Script or notebook cells and committed initial audit output]

3. The cleaning step handles missing values with documented rules and removes duplicate rows, recording before-and-after row counts and remaining missing values in a committed summary file. [Evidence: Cleaning code and committed before-after summary file]

4. The analysis computes descriptive statistics—count, mean, median, standard deviation, minimum and maximum—for numeric columns and category frequencies for categorical columns, saving results to a committed file. [Evidence: Statistics computation code and committed descriptive summary file]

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
- DATA.md and dataset file or documented download script for Data Science and AI & ML projects.

### project 2

**Project ID:** DSC-02-T6

**Difficulty Tier:** Intermediate

**Title:** HR Attrition Exploratory Data Analysis

**Overview:** Human resources teams struggle to identify which workforce factors correlate with employee departures when viewing raw spreadsheet tables alone. Conduct an exploratory data analysis with summary statistics, visualizations and written insights on a public HR attrition dataset.

**Tech Stack / Tools (recommended):**

- **Core:** Python, pandas, Jupyter, Matplotlib
- **Alternatives allowed:**
    - Programming language: R
    - Data processing (Python): Polars
    - Data processing (R): dplyr
    - Visualization (Python): Plotly
    - Visualization (R): ggplot2
    - No approved alternative currently listed: Jupyter

**Requirements:**

1. The repository contains DATA.md listing the dataset's source, licence, row count and column count, and the dataset has at least 1,000 rows and 8 columns with at least 4 numeric and 2 categorical columns. [Evidence: DATA.md documentation and dataset file or download script]

2. The cleaning workflow reports missing values, duplicate rows and detected outliers before writing a summary table of final dimensions and cleaned column data types. [Evidence: Notebook or script cells and committed cleaning summary]

3. The repository commits at least five visualizations—including distribution histograms, a correlation heatmap and grouped category comparisons—with axis labels, titles and readable legends. [Evidence: Committed image files and plotting code]

4. The analysis evaluates relationships between numeric and categorical variables through grouped aggregations and cross-tabulations saved as committed output files. [Evidence: Aggregation code and committed table outputs]

5. The repository includes an insights report with headings for Key Findings, Patterns Observed, Data Limitations and Recommended Follow-Up Questions grounded in the committed charts and tables. [Evidence: Written insights markdown file and section headings]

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
- DATA.md and dataset file or documented download script for Data Science and AI & ML projects.

### project 3

**Project ID:** DSC-03-T1

**Difficulty Tier:** Advanced

**Title:** Banking Loan Portfolio SQL Analysis

**Overview:** Credit risk analysts working across fragmented loan and borrower tables need unified relational queries to monitor portfolio health. Load two related banking loan tables into a local SQL database and produce a multi-source analysis with a dashboard-style report.

**Tech Stack / Tools (recommended):**

- **Core:** Python, pandas, Jupyter, Matplotlib, SQLite
- **Alternatives allowed:**
    - Programming language: R
    - Data processing (Python): Polars
    - Data processing (R): dplyr
    - Visualization (Python): Plotly
    - Visualization (R): ggplot2
    - SQL database (when required): DuckDB, PostgreSQL
    - No approved alternative currently listed: Jupyter

**Requirements:**

1. The repository contains DATA.md listing the dataset's source, licence, row count and column count, and the dataset includes two tables joinable on a key, or one table split into two. [Evidence: DATA.md documentation and dataset file or download script]

2. The data-loading script creates two normalized relational tables linked by a shared key and verifies join coverage and unmatched row counts in a committed output file. [Evidence: Database loading script, schema definitions and join-audit output]

3. The repository contains at least eight documented SQL queries using joins, aggregations, grouped filters, window functions or common table expressions answering portfolio risk questions. [Evidence: SQL script files or notebook query blocks]

4. The analysis exports query outputs as structured result files covering summary totals, risk-tier distributions and concentration metrics across segments. [Evidence: Export scripts and committed query result files]

5. The repository commits at least four dashboard visualizations combining metrics across the joined tables with clear titles, units and source notes. [Evidence: Chart image files and visualization code]

6. The repository includes a dashboard-style report with headings for Portfolio Overview, SQL Methodology, Key Metrics, Visual Summary and Risk Recommendations referencing the committed charts. [Evidence: Report markdown or HTML file with headings]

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
- DATA.md and dataset file or documented download script for Data Science and AI & ML projects.

### project 4

**Project ID:** DSC-04-T2

**Difficulty Tier:** Advanced+

**Title:** Retail Sales Statistical & Trend Analysis

**Overview:** Retail planning teams often misread seasonal fluctuations as permanent sales shifts when relying only on simple averages. Perform statistical hypothesis testing, confidence-interval estimation and time-series trend analysis on a public retail sales dataset with committed visual and written reports.

**Tech Stack / Tools (recommended):**

- **Core:** Python, pandas, Jupyter, Matplotlib, SQLite, scipy or statsmodels
- **Alternatives allowed:**
    - Programming language: R
    - Data processing (Python): Polars
    - Data processing (R): dplyr
    - Visualization (Python): Plotly
    - Visualization (R): ggplot2
    - SQL database (when required): DuckDB, PostgreSQL
    - No approved alternative currently listed: Jupyter, scipy or statsmodels

**Requirements:**

1. The repository contains DATA.md listing the dataset's source, licence, row count and column count, and the dataset has at least 2,000 rows with a date column. [Evidence: DATA.md documentation and dataset file or download script]

2. The preprocessing script parses date records, validates chronological ordering, aggregates metrics across at least two time granularities and saves the cleaned time-series summary to a file. [Evidence: Preprocessing code and committed time-series summary]

3. The statistical module conducts at least three formal hypothesis tests comparing segments or periods, documenting null hypotheses, test statistics, p-values and alpha thresholds in a committed report. [Evidence: Statistical test code and committed results table]

4. The analysis computes 95% confidence intervals for key segment or period metrics and verifies test assumptions such as sample size or distribution checks in committed output. [Evidence: Confidence-interval code, assumption checks and output files]

5. The repository commits at least four trend visualizations showing time-series movements, rolling averages or seasonal patterns and comparative interval plots with titles and units. [Evidence: Committed chart images and plotting code]

6. The analysis script separates exploratory calculations from reusable statistical helper functions accompanied by brief inline documentation. [Evidence: Modular script files and helper function definitions]

7. The repository contains a written decision report with headings for Data Scope, Hypothesis Results, Confidence Intervals, Trend Insights, Caveats and Business Recommendations citing committed numbers. [Evidence: Written report markdown file and section headings]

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
- DATA.md and dataset file or documented download script for Data Science and AI & ML projects.

## AI & ML (AML)

### project 1

**Project ID:** AML-01-T5

**Difficulty Tier:** Beginner

**Title:** Delivery Delay Baseline Prediction Model

**Overview:** Logistics coordinators want to estimate which shipments risk late arrival using historical delivery records before dispatching orders. Train a baseline supervised classification model on a public delivery delay dataset and commit reproducible evaluation metrics.

**Tech Stack / Tools (recommended):**

- **Core:** Python, Scikit-learn, Jupyter
- **Alternatives allowed:**
    - Programming language: R
    - Data processing (Python): pandas, Polars
    - Data processing (R): dplyr
    - Machine learning (R): Tidymodels, Caret
    - No approved alternative currently listed: Jupyter

**Requirements:**

1. The repository contains DATA.md listing the dataset's source, licence, row count and column count, and the dataset is tabular data with a binary or categorical target, at least 2,000 rows and 8 feature columns. [Evidence: DATA.md documentation and dataset file or download script]

2. The training script separates features from the target column and creates a reproducible train-test split using a fixed random seed, documenting split proportions. [Evidence: Training script or notebook split logic]

3. The preprocessing step handles missing values and encodes categorical features strictly after fitting on the training split to prevent data leakage. [Evidence: Preprocessing pipeline or transformation code]

4. The workflow trains a baseline classification model and commits a metrics report recording accuracy, precision, recall, F1 score and a confusion matrix on the test set. [Evidence: Model training code and committed metrics report]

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
- DATA.md and dataset file or documented download script for Data Science and AI & ML projects.

### project 2

**Project ID:** AML-02-T6

**Difficulty Tier:** Intermediate

**Title:** Predictive Maintenance Model Comparison

**Overview:** Industrial maintenance teams need to anticipate equipment failures early by evaluating engineered sensor features across multiple algorithms rather than guessing with one model. Engineer domain features and compare several classification models on a public predictive maintenance dataset.

**Tech Stack / Tools (recommended):**

- **Core:** Python, Scikit-learn, Jupyter, feature engineering, model comparison
- **Alternatives allowed:**
    - Programming language: R
    - Data processing (Python): pandas, Polars
    - Data processing (R): dplyr
    - Machine learning (R): Tidymodels, Caret
    - No approved alternative currently listed: Jupyter

**Requirements:**

1. The repository contains DATA.md listing the dataset's source, licence, row count and column count, and the dataset is tabular data with a binary or categorical target, at least 2,000 rows and 8 feature columns. [Evidence: DATA.md documentation and dataset file or download script]

2. The feature-engineering module creates at least three derived features from existing columns using documented domain rationale and saves feature descriptions in a committed file. [Evidence: Feature-engineering code and committed feature dictionary]

3. The training pipeline applies imputation, scaling and categorical encoding within a leak-free workflow fitted only on the training partition with a fixed random seed. [Evidence: Pipeline code and split configuration]

4. The workflow trains and evaluates at least three distinct model families using cross-validation and commits a comparison table listing accuracy, precision, recall, F1 and ROC-AUC. [Evidence: Model comparison script and committed metrics table]

5. The repository includes a written selection note explaining which model was chosen, its trade-offs between false positives and false negatives, and saved baseline versus engineered results. [Evidence: Model selection markdown report and committed comparison output]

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
- DATA.md and dataset file or documented download script for Data Science and AI & ML projects.

### project 3

**Project ID:** AML-03-T1

**Difficulty Tier:** Advanced

**Title:** Customer Churn Tuning & Inference API

**Overview:** Subscription businesses need both well-tuned retention predictions and a reliable local prediction endpoint that downstream software can query consistently. Build a hyperparameter-tuned customer churn pipeline paired with a documented inference API service.

**Tech Stack / Tools (recommended):**

- **Core:** Python, Scikit-learn, Jupyter, model tuning pipeline, FastAPI
- **Alternatives allowed:**
    - Programming language: R
    - Data processing (Python): pandas, Polars
    - Data processing (R): dplyr
    - Machine learning (R): Tidymodels, Caret
    - API framework (when required): Flask
    - No approved alternative currently listed: Jupyter

**Requirements:**

1. The repository contains DATA.md listing the dataset's source, licence, row count and column count, and the dataset is tabular data with a binary or categorical target, at least 3,000 rows and 8 feature columns. [Evidence: DATA.md documentation and dataset file or download script]

2. The training script uses a fixed random seed, fits preprocessing only on training data, runs cross-validated hyperparameter tuning over at least two parameter combinations per model family, and saves winning parameter values. [Evidence: Tuning script and committed best-parameters file]

3. The pipeline persists the fitted preprocessing and model artifact to disk and commits a test-set metrics report listing precision, recall, F1 score, ROC-AUC and confusion matrix. [Evidence: Serialization code, saved artifact metadata and metrics report]

4. The inference service exposes `GET /health` (200) and `POST /predict` (200) returning a predicted label and probability score, validating request field types and returning 400 or 422 on invalid input. [Evidence: API route handlers, validation schemas and error responses]

5. The repository includes example request and response payloads in documentation and at least two automated tests covering valid prediction requests and invalid payload rejection. [Evidence: Documentation examples and API test files]

6. The README lists the exact commands to retrain the model, export the serialized artifact and start the local inference service with sample query commands. [Evidence: README command sections and execution notes]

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
- DATA.md and dataset file or documented download script for Data Science and AI & ML projects.

### project 4

**Project ID:** AML-04-T2

**Difficulty Tier:** Advanced+

**Title:** Imbalanced Loan Default Prediction System

**Overview:** Lending risk teams lose significant capital when models ignore rare loan defaults behind high overall accuracy. Build an imbalanced loan-default modeling workflow with class weighting or resampling, decision-threshold tuning, permutation feature importance and a local inference API.

**Tech Stack / Tools (recommended):**

- **Core:** Python, Scikit-learn, Jupyter, FastAPI, class-weighting or resampling, threshold tuning, permutation importance
- **Alternatives allowed:**
    - Programming language: R
    - Data processing (Python): pandas, Polars
    - Data processing (R): dplyr
    - Machine learning (R): Tidymodels, Caret
    - API framework (when required): Flask
    - No approved alternative currently listed: Jupyter, class-weighting or resampling, threshold tuning, permutation importance

**Requirements:**

1. The repository contains DATA.md listing source, licence, row and column counts; the dataset is tabular data with a binary or categorical target, at least 2,000 rows, 8 feature columns and minority class at most 20% of rows. [Evidence: DATA.md documentation and dataset file or download script]

2. The training pipeline documents the class-distribution ratio and compares a baseline model against at least one imbalance-handling strategy applied solely to the training split. [Evidence: Training code and committed class-balance comparison output]

3. The evaluation script reports precision, recall, F1 score, PR-AUC and ROC-AUC, saving committed before-and-after metrics tables demonstrating how imbalance handling alters minority-class detection. [Evidence: Evaluation code and committed metrics comparison files]

4. The threshold-tuning module sweeps probability cutoffs from 0.1 to 0.9, records precision-recall trade-offs in a committed file and selects a documented operating threshold. [Evidence: Threshold sweep script and committed results file]

5. The repository computes permutation feature importance on the held-out test set and commits both a ranked importance table and a plotted visualization. [Evidence: Importance script, table output and chart image]

6. The inference API exposes `GET /health` (200) and `POST /predict` (200), applying the chosen decision threshold and returning predicted label, probability and active threshold. [Evidence: API route definitions, threshold loading and response schemas]

7. The repository includes a written risk report explaining the chosen imbalance method, threshold cost trade-offs, top influential features and known model limitations. [Evidence: Written markdown report with section headings]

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
- DATA.md and dataset file or documented download script for Data Science and AI & ML projects.

## AI Agents (AGT)

### project 1

**Project ID:** AGT-01-T5

**Difficulty Tier:** Beginner

**Title:** Product Documentation Schema-Validated Assistant

**Overview:** Support engineers reading long product manuals waste time manually extracting structured answers for recurring questions. Build a local Product Documentation Assistant that queries a local language model and validates every response against a strict output schema.

**Tech Stack / Tools (recommended):**

- **Core:** Python, Ollama, Pydantic, schema-validated structured output
- **Alternatives allowed:**
    - Programming language: JavaScript, TypeScript
    - Schema validation (JavaScript/TypeScript): Zod
    - No approved alternative currently listed: Ollama

**Requirements:**

1. The application connects to a local language model runtime using a configurable endpoint and model name read from environment variables without requiring any hosted service or paid key. [Evidence: Model client module, configuration loader and environment example file]

2. The assistant defines an output schema containing `question`, `answer`, `source_section`, `confidence` (`low`, `medium`, or `high`) and `needs_escalation` (boolean). [Evidence: Schema definitions and field constraint declarations]

3. The validation function parses raw model responses into the defined schema and returns a structured error object whenever required fields are missing or fail type checks. [Evidence: Parsing and validation functions with error-handling branches]

4. The repository includes a committed sample output file containing at least five validated responses and at least one handled invalid-response test case. [Evidence: Sample output files and validation test cases]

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

**Project ID:** AGT-02-T6

**Difficulty Tier:** Intermediate

**Title:** IT Helpdesk Tool-Calling Assistant

**Overview:** Internal IT teams repeatedly look up device status and ticket histories before replying to common employee issues. Build a local IT Helpdesk Assistant that selects and invokes one or two local diagnostic tools and returns schema-validated troubleshooting guidance.

**Tech Stack / Tools (recommended):**

- **Core:** Python, Ollama, Pydantic, tool calling (1–2 tools)
- **Alternatives allowed:**
    - Programming language: JavaScript, TypeScript
    - Schema validation (JavaScript/TypeScript): Zod
    - No approved alternative currently listed: Ollama

**Requirements:**

1. The agent connects to a local language model runtime configured through environment variables and requires no external hosted model service or API key. [Evidence: Client wrapper, configuration loader and environment example file]

2. The application defines two local tool functions—a ticket lookup tool and a device status tool—reading from committed synthetic data files with typed parameter schemas. [Evidence: Tool function modules, parameter schemas and synthetic data files]

3. The routing logic lets the model choose whether to answer directly or invoke one of the declared tools, validating tool arguments before execution. [Evidence: Intent routing code, tool dispatch logic and argument validation]

4. The agent validates every final response against a schema containing `summary`, `recommended_steps`, `tool_used` and `ticket_status`, handling unknown tool names and malformed output safely. [Evidence: Output schema definitions and fallback error handlers]

5. The repository includes at least three test scripts or committed transcripts demonstrating direct responses, valid tool invocation and fallback handling on invalid inputs. [Evidence: Test files and committed sample transcripts]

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

**Project ID:** AGT-03-T1

**Difficulty Tier:** Advanced

**Title:** Multi-Step Customer Support Triage Agent

**Overview:** Customer support queues stall when multi-turn requests lose earlier context or fail permanently on transient model errors. Build a local Customer Support Triage agent featuring conversation memory, multi-step workflow execution, tool calling and bounded retry logic.

**Tech Stack / Tools (recommended):**

- **Core:** Python, Ollama, Pydantic, tool calling, conversation memory, multi-step flow, retry with backoff
- **Alternatives allowed:**
    - Programming language: JavaScript, TypeScript
    - Schema validation (JavaScript/TypeScript): Zod
    - No approved alternative currently listed: Ollama

**Requirements:**

1. The agent executes against a local language model runtime configured via environment variables and uses synthetic support tickets stored in the repository. [Evidence: Model client, environment configuration and synthetic ticket data]

2. The workflow implements at least three sequential stages—intent classification, priority scoring and draft response generation—passing validated structured data between each stage. [Evidence: Multi-step orchestration code and intermediate schema definitions]

3. The agent maintains bounded conversation memory across turns for each session identifier, including a configured maximum turn or message limit and reset function. [Evidence: Memory store module, session keying and truncation logic]

4. The model client implements retry logic with exponential backoff and a maximum retry count for timeouts, connection errors or invalid structured outputs. [Evidence: Retry wrapper, backoff calculation and error-type checks]

5. The agent exposes two local tools—account tier lookup and known-issue search—validating arguments and logging tool name, latency and success status per call. [Evidence: Tool modules, validation handlers and call logging code]

6. The repository commits at least three multi-turn sample traces demonstrating memory retention across turns, chained tool calls with logged results, and a simulated retry-recovery or exhausted-retry log. [Evidence: Committed trace logs and retry test files]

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

### project 4

**Project ID:** AGT-04-T2

**Difficulty Tier:** Advanced+

**Title:** Finance Operations Guardrailed AI Agent

**Overview:** Finance operations teams cannot deploy automated assistants if prompt injections, fabricated figures or unverified actions slip through undetected. Build a local Finance Operations Assistant with input and output guardrails, multi-step tool workflows, memory, retry handling and an automated evaluation suite over a fixed test set.

**Tech Stack / Tools (recommended):**

- **Core:** Python, Ollama, Pydantic, tool calling, conversation memory, retry with backoff, input and output guardrails, evaluation script
- **Alternatives allowed:**
    - Programming language: JavaScript, TypeScript
    - Schema validation (JavaScript/TypeScript): Zod
    - No approved alternative currently listed: Ollama

**Requirements:**

1. The agent runs against a local language model runtime with environment-driven configuration, synthetic finance records, session memory and bounded retry with backoff. [Evidence: Client wrapper, memory store, retry logic and synthetic data]

2. The input guardrail module inspects user queries before model invocation and blocks requests containing prompt-injection patterns, credential requests or prohibited account actions. [Evidence: Input guardrail rules, blocklist patterns and rejection responses]

3. The output guardrail module validates structured responses against a schema and rejects replies containing ungrounded currency totals, banned phrases or unauthorized data disclosures. [Evidence: Output validation module, grounding checks and fallback responses]

4. The agent exposes two local read-only tools—expense policy lookup and invoice status query—with typed arguments and explicit allowlist enforcement preventing arbitrary actions. [Evidence: Tool definitions, allowlist checks and parameter schemas]

5. The repository includes a fixed evaluation dataset containing at least 15 labeled test cases covering normal queries, edge cases and at least five prompt-injection attempts. [Evidence: Committed evaluation test set file with labeled cases]

6. The evaluation script executes the agent pipeline against the fixed test set and computes schema pass rate, guardrail block rate and expected-action accuracy. [Evidence: Evaluation runner script and metric calculation functions]

7. The repository commits an evaluation report file listing per-case pass or fail outcomes, aggregate scores and a short summary of remaining failure modes. [Evidence: Committed evaluation report and failure summary notes]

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

## Cybersecurity (CYB)

### project 1

**Project ID:** CYB-01-T5

**Difficulty Tier:** Beginner

**Title:** Cloud File-Sharing Portal Audit Script

**Overview:** Administrators of small file-sharing portals often miss weak credentials and suspicious sign-in failures buried inside raw access logs. Build a local command-line audit script that analyzes synthetic passwords and portal authentication logs to generate a structured security report.

**Tech Stack / Tools (recommended):**

- **Core:** Python, Linux command line
- **Alternatives allowed:**
    - Programming / scripting language: Bash, PowerShell

**Requirements:**

1. The script accepts a local file path for synthetic credential samples or access logs via command-line arguments and prints usage guidance on missing inputs. [Evidence: Script argument parsing and usage help output]

2. The audit logic checks each password entry against minimum length 12, uppercase, lowercase, digit, symbol and common-word rules, flagging weak entries with specific failure reasons. [Evidence: Password policy checks and rule evaluation functions]

3. The log parser extracts timestamps, usernames, source addresses and event outcomes from synthetic portal logs, flagging any user or source address with five or more failures. [Evidence: Log parsing logic and threshold detection code]

4. The repository includes committed synthetic sample inputs and a generated audit report containing headings for Summary Counts, Weak Passwords, Suspicious Access Events and Remediation Notes. [Evidence: Synthetic sample files and committed markdown report]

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

**Project ID:** CYB-02-T6

**Difficulty Tier:** Intermediate

**Title:** Vulnerable HR Portal Remediation Project

**Overview:** Internal HR portals holding employee records expose severe risk when built with insecure queries, weak passwords or missing access checks. Create a locally developed vulnerable HR Employee Portal alongside a remediated version and a complete vulnerability report documenting every flaw and fix.

**Tech Stack / Tools (recommended):**

- **Core:** Python, Linux command line, Node.js + Express (local demonstration app)
- **Alternatives allowed:**
    - Programming / scripting language: Bash, PowerShell
    - Demo application framework (when required): Python + Flask, Python + Django

**Requirements:**

1. The repository contains two separate folders named `vulnerable-version/` and `fixed-version/`, each holding a complete local HR Employee Portal using synthetic employee data. [Evidence: Separate directory trees for vulnerable and fixed applications]

2. The `vulnerable-version/` application demonstrates at least four distinct flaws: SQL injection, stored or reflected cross-site scripting, plaintext password storage and missing authorization checks. [Evidence: Vulnerable route handlers, database queries and template rendering]

3. The `fixed-version/` application resolves each flaw using parameterized queries, output escaping, salted password hashing and explicit session plus ownership or role checks. [Evidence: Fixed query calls, escaping helpers, hashing and middleware]

4. The repository includes `FLAWS.md` documenting each vulnerability's identifier, severity, exact file location in `vulnerable-version/`, security impact and corresponding fix in `fixed-version/`. [Evidence: Committed FLAWS.md with structured vulnerability entries]

5. The `README.md` documents local setup instructions for running both versions safely on localhost with a warning prohibiting public deployment or testing against external systems. [Evidence: README setup commands and safety warning section]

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

**Project ID:** CYB-03-T1

**Difficulty Tier:** Advanced

**Title:** Online Retail Security Log Detector

**Overview:** Online retail platforms generate continuous authentication, checkout and administrative logs that hide automated attacks when reviewed manually. Build a local log-analysis and detection automation pipeline that identifies attack patterns against explicit rules and emits structured alerts.

**Tech Stack / Tools (recommended):**

- **Core:** Python, Linux command line, automated log detection
- **Alternatives allowed:**
    - Programming / scripting language: Bash, PowerShell

**Requirements:**

1. The repository includes a synthetic retail log generator or committed dataset with timestamps, source addresses, routes, status codes, user identifiers and user-agent strings. [Evidence: Synthetic log files or generator script]

2. The detection script parses normalized log events and skips malformed lines without crashing, recording skipped-line counts in the execution summary. [Evidence: Parser module, validation checks and malformed-line counters]

3. The engine implements four thresholded rules: brute-force login (`>=5` failures in 5 minutes), credential stuffing (`>=3` usernames per IP in 10 minutes), path enumeration (`>=10` 404s in 5 minutes) and admin probing (`>=2` requests to `/admin` endpoints in 5 minutes). [Evidence: Rule definitions, sliding-window logic and threshold constants]

4. The script writes structured alert records containing rule ID, severity, timestamp window, source address, event count and sample evidence lines to a committed output file. [Evidence: Alert serialization logic and committed alert output]

5. The repository includes a committed detection report summarizing analyzed volume, alert counts by severity and rule, false-positive considerations and recommended response actions. [Evidence: Committed markdown report with defined headings]

6. The repository includes at least four automated unit tests verifying each detection rule triggers on matching log sequences and stays silent on benign traffic. [Evidence: Unit test files and test fixture logs]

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

### project 4

**Project ID:** CYB-04-T2

**Difficulty Tier:** Advanced+

**Title:** Internet Banking Static Security Triage

**Overview:** Security teams supporting banking portals must catch insecure code patterns and vulnerable third-party packages before software reaches production. Build a local Internet Banking demo application, run static analysis and dependency auditing tools, remediate priority findings and publish a structured triage report.

**Tech Stack / Tools (recommended):**

- **Core:** Python, Linux command line, Node.js + Express (local demonstration app), static analysis, dependency audit, triage report
- **Alternatives allowed:**
    - Programming / scripting language: Bash, PowerShell
    - Demo application framework (when required): Python + Flask, Python + Django

**Requirements:**

1. The repository contains a local Internet Banking demonstration service built with synthetic accounts, transfer endpoints and a committed dependency manifest file. [Evidence: Application source files, synthetic data and package manifest]

2. The repository includes scripts or command documentation running at least one static code analysis tool and one dependency vulnerability audit against the application locally. [Evidence: Audit script files and README command sections]

3. The repository commits raw or summarized output files from both the static analysis scan and the dependency audit capturing finding IDs, severities and affected locations. [Evidence: Committed scan output files and finding records]

4. The repository includes `TRIAGE.md` categorizing every finding as `fix`, `mitigate`, or `accept risk` with severity, exploitability note, rationale and target owner. [Evidence: Committed TRIAGE.md with structured finding table]

5. The codebase applies fixes for at least three priority findings—such as hardcoded secrets removal, insecure configuration hardening or dependency upgrades—visible in source and manifest files. [Evidence: Remediated source code, configuration and updated manifest]

6. The repository commits follow-up rescan outputs showing the resolved findings no longer appear or have documented mitigation status compared with the baseline scan. [Evidence: Before-and-after scan reports and comparison notes]

7. The `README.md` documents local scan execution, triage criteria, baseline versus post-fix counts and a notice restricting all testing to the local demonstration project. [Evidence: README documentation sections and safety notice]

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

## Mobile (MOB)

### project 1

**Project ID:** MOB-01-T5

**Difficulty Tier:** Beginner

**Title:** Healthcare Appointments Single-Screen App

**Overview:** Patients visiting small clinics often forget upcoming appointment times when tracking bookings across text messages and paper cards. Build a single-screen Healthcare Appointments mobile app managing appointment items in local component state with no backend or multi-screen routing.

**Tech Stack / Tools (recommended):**

- **Core:** React Native + Expo, local state
- **Alternatives allowed:**
    - Mobile development framework: Flutter

**Requirements:**

1. The app renders a single appointment screen displaying a list of appointments, an input form for new bookings and a count summary of total bookings. [Evidence: Main screen component and UI layout files]

2. The app manages one entity named `Appointment` containing `id`, `patient_name`, `doctor_name`, `appointment_time`, `reason` and `status` (`scheduled` or `completed`) in local component state only. [Evidence: Data type definitions and local state declarations]

3. The interface supports adding a new appointment, toggling status between `scheduled` and `completed`, and deleting an appointment entry with immediate UI state updates. [Evidence: Form submission handler and state update functions]

4. The form validates that `patient_name`, `doctor_name` and `appointment_time` are non-empty before adding a record and displays an inline validation message on invalid submission. [Evidence: Validation logic and inline error text rendering]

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

**Project ID:** MOB-02-T6

**Difficulty Tier:** Intermediate

**Title:** Expense Reporting Multi-Screen Mobile App

**Overview:** Travelling employees need a quick mobile workflow to browse submitted expenses, inspect category summaries and review details on the move. Build a multi-screen Expense Reporting mobile app with navigation and data fetched from a free public API or documented local mock endpoint.

**Tech Stack / Tools (recommended):**

- **Core:** React Native + Expo, multi-screen navigation, API data fetching
- **Alternatives allowed:**
    - Mobile development framework: Flutter

**Requirements:**

1. The app configures navigation across at least three screens: Expense List, Expense Detail and Category Summary with typed route parameters passed to the detail view. [Evidence: Navigation setup files and screen components]

2. The data layer fetches expense or currency reference data from one free public API requiring no payment or credit card, normalizing records into app models. [Evidence: API client module, model types and parsing helpers]

3. The Expense List screen renders explicit loading, empty-result and error states alongside a retry control that repeats the failed data request. [Evidence: Conditional state rendering and retry event handler]

4. The Expense Detail screen displays category, amount, date, merchant and status fields, while Category Summary computes aggregated totals per category from fetched records. [Evidence: Detail view markup and aggregation helper functions]

5. The `README.md` lists the chosen framework, selected public API or mock server setup, navigation map and local simulator or device launch commands. [Evidence: README documentation sections and launch commands]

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

**Project ID:** MOB-03-T1

**Difficulty Tier:** Advanced

**Title:** Fitness & Wellness Tracker Mobile App

**Overview:** Health-conscious users lose workout history when mobile apps drop sessions on restart or fail to separate logged-in profiles. Build a Fitness & Wellness Tracker mobile app with a login flow, centralized state management, multi-screen navigation and persistent local storage.

**Tech Stack / Tools (recommended):**

- **Core:** React Native + Expo, local state, multi-screen navigation, API data fetching, local storage, state management, login flow
- **Alternatives allowed:**
    - Mobile development framework: Flutter

**Requirements:**

1. The app implements a login flow screen gating authenticated screens behind session state, storing login status and user profile metadata with explicit logout reset. [Evidence: Auth screen, session guards and logout handlers]

2. The navigation structure defines screens for Login, Dashboard, Workout List, Log Workout and Profile using guarded navigation switching between unauthenticated and authenticated stacks. [Evidence: Navigation router configuration and screen files]

3. The app centralizes workout entries, active filter selection and user profile state inside a single state management store or provider shared across screens. [Evidence: State provider or store definitions and screen imports]

4. The persistence layer saves workout logs and user preferences to device local storage and restores them on app initialization without losing recorded entries. [Evidence: Local storage adapter, save calls and hydration logic]

5. The Log Workout form fetches exercise catalog options from a free public API (with loading, empty and error fallbacks) and validates activity name, positive duration and calorie count before saving to state and storage. [Evidence: API client module, form validation rules and submit handler]

6. The Dashboard computes daily workout count, total active minutes and calories burned from stored records, displaying empty-state guidance when no workouts exist. [Evidence: Dashboard screen calculations and empty-state component]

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

### project 4

**Project ID:** MOB-04-T2

**Difficulty Tier:** Advanced+

**Title:** Offline-Ready Delivery Tracker Mobile App

**Overview:** Couriers operating in low-signal neighborhoods cannot afford lost proof-of-delivery updates when mobile connections drop mid-route. Build a Delivery Tracker mobile app featuring local storage, login flow, an offline action queue with retry logic, network-status detection and camera or location capture.

**Tech Stack / Tools (recommended):**

- **Core:** React Native + Expo, multi-screen navigation, API data fetching, local storage, state management, login flow, offline queue with retry, network-status detection, camera or location access
- **Alternatives allowed:**
    - Mobile development framework: Flutter

**Requirements:**

1. The app includes a login flow, multi-screen navigation (Deliveries, Delivery Detail, Queue Status, Profile) and centralized state synced with persistent local storage. [Evidence: Router configuration, auth flow, state store and storage calls]

2. The network monitor detects online and offline connectivity transitions, exposes connection state globally and displays an offline banner when connectivity drops. [Evidence: Connectivity listener module, global state and banner component]

3. The offline queue persists pending delivery status updates locally with unique action IDs, timestamps, payload data, retry counts and sync statuses (`pending`, `synced`, `failed`). [Evidence: Queue model definitions, persistence adapter and status fields]

4. The sync engine replays queued actions automatically when connectivity returns, applying exponential backoff or a maximum retry cap and handling permanent errors without infinite loops. [Evidence: Sync runner module, backoff logic and max-retry guard]

5. The app integrates camera proof-of-delivery photo capture or device GPS location capture, declaring required platform permissions and handling permission-denied states explicitly. [Evidence: Device capture module, permission checks and platform manifest entries]

6. The Queue Status screen displays pending, synced and failed update counts plus a manual retry trigger for failed items and payload preview. [Evidence: Queue screen components, count selectors and retry handler]

7. The `README.md` documents declared permissions, offline queue data structure, retry policy thresholds and instructions to simulate offline and online transitions locally. [Evidence: README documentation sections and simulation instructions]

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

**Project ID:** DOP-01-T5

**Difficulty Tier:** Beginner

**Title:** Containerized Online Store Service

**Overview:** Developers shipping an online store service frequently encounter inconsistent runtime versions across laptops and testing environments. Containerize a student-built Store Service locally with a reproducible container image configuration, health endpoint and documented run commands without any cloud account.

**Tech Stack / Tools (recommended):**

- **Core:** Docker
- **Alternatives allowed:**
    - Containerization: Podman

**Requirements:**

1. The repository contains a small Store Service exposing `GET /health` (200) and `GET /api/products` (200) returning synthetic product records with no external cloud dependencies. [Evidence: Service source code and route definitions]

2. The container build file defines a pinned base image version, installs dependencies, copies application code, runs as a non-root user and declares a start command. [Evidence: Container build configuration instructions]

3. The repository includes a container ignore file excluding local dependencies, version-control metadata, environment files containing secrets and temporary build artifacts. [Evidence: Container ignore file patterns]

4. The `README.md` documents exact local build, run, port-mapping and health-check commands along with a `.env.example` file listing configuration variables without secrets. [Evidence: README command sections and environment example file]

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

**Project ID:** DOP-02-T6

**Difficulty Tier:** Intermediate

**Title:** Automated CI Pipeline for Booking Service

**Overview:** Teams maintaining a booking API risk broken releases when code formatting, unit tests and container builds are checked only on individual laptops. Create a containerized Booking Service orchestrated locally with an automated continuous integration pipeline covering lint, test and build stages.

**Tech Stack / Tools (recommended):**

- **Core:** Docker, Docker Compose, GitHub Actions, linting, automated testing, application build
- **Alternatives allowed:**
    - Containerization: Podman
    - Container orchestration: Podman Compose
    - No approved alternative currently listed: GitHub Actions

**Requirements:**

1. The repository contains a student-built Booking Service exposing `GET /health` (200) and basic booking endpoints backed by synthetic data or a local database container. [Evidence: Service source files, route handlers and sample data]

2. The container build file uses a pinned base image and non-root user, paired with a local multi-service orchestration file configuring ports, networks, volumes and health checks. [Evidence: Container build file and compose orchestration configuration]

3. The automated CI workflow triggers on push and pull request events and defines separate steps or jobs for dependency installation, linting, automated tests and container image build. [Evidence: CI workflow configuration YAML and job definitions]

4. The repository includes at least three automated tests covering the health endpoint and booking routes, plus a linter configuration file referenced by the CI workflow. [Evidence: Test suite files and linter configuration]

5. The `README.md` documents local orchestration commands, CI workflow stage descriptions, required environment variables via `.env.example` and confirmation that zero cloud accounts are needed. [Evidence: README sections and environment example file]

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

**Project ID:** DOP-03-T1

**Difficulty Tier:** Advanced

**Title:** Local IaC Inventory Service Deployment

**Overview:** Manual container commands lead to configuration drift across networks, storage volumes and environment variables for an inventory service. Build a containerized Inventory Service managed with local infrastructure-as-code definitions, a CI pipeline and an automated local deploy script requiring no cloud account.

**Tech Stack / Tools (recommended):**

- **Core:** Docker, Docker Compose, GitHub Actions, Terraform (local container provider), automated deploy
- **Alternatives allowed:**
    - Containerization: Podman
    - Container orchestration: Podman Compose
    - Infrastructure as Code (when required): OpenTofu
    - No approved alternative currently listed: GitHub Actions

**Requirements:**

1. The repository contains an Inventory Service with `GET /health` (200), synthetic inventory routes, automated tests, a pinned container build file and local compose orchestration. [Evidence: Service source, tests, container build and compose files]

2. The infrastructure-as-code configuration provisions local container resources—image build or pull, private network, persistent volume and service container—using parameterized input variables. [Evidence: IaC resource definitions and variable files]

3. The IaC configuration defines output values for container name, network name and mapped local port, and commits a `.tfvars.example` file without secrets. [Evidence: IaC output declarations and example variables file]

4. The repository includes an automated deploy script executing validation, planning and local apply steps with error checks and clear exit handling on failure. [Evidence: Deploy script files and error-handling branches]

5. The CI workflow executes linting, automated tests, container image build and IaC syntax or format validation on every push and pull request. [Evidence: CI workflow YAML stages and validation commands]

6. The `README.md` documents local IaC setup, initialization, apply and destroy commands, state-file ignore rules and confirmation that all infrastructure runs locally. [Evidence: README sections and ignore file entries]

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

### project 4

**Project ID:** DOP-04-T2

**Difficulty Tier:** Advanced+

**Title:** Secure CI/CD & IaC Invoice Service

**Overview:** Invoice services handling sensitive financial records cannot risk leaked secrets, misconfigured environments or unpatched container vulnerabilities reaching deployment. Build a locally deployed Invoice Service with infrastructure-as-code, environment-specific configurations, secrets handling and automated container image vulnerability scanning in CI.

**Tech Stack / Tools (recommended):**

- **Core:** Docker, Docker Compose, GitHub Actions, Terraform (local container provider), secrets handling, environment-specific configs, image vulnerability scan in CI
- **Alternatives allowed:**
    - Containerization: Podman
    - Container orchestration: Podman Compose
    - Infrastructure as Code (when required): OpenTofu
    - No approved alternative currently listed: GitHub Actions, secrets handling, environment-specific configs, image vulnerability scan in CI

**Requirements:**

1. The repository contains a containerized Invoice Service with `GET /health` (200), synthetic invoice endpoints, unit tests, non-root container build file and local compose setup. [Evidence: Service source, tests, container build and compose files]

2. The repository separates configuration into explicit `dev` and `staging` environment files controlling ports, log levels and resource settings without hardcoding values in source code. [Evidence: Environment-specific config files and loader code]

3. The secrets-handling setup loads sensitive keys exclusively from runtime environment variables or mounted secret files, with `.gitignore` excluding real env files and `.env.example` committed. [Evidence: Secret loader code, ignore rules and environment example file]

4. The local IaC definitions provision network, volume and Invoice Service container resources parameterized by environment selection and documented variable files. [Evidence: IaC resource definitions, variables and example tfvars]

5. The CI workflow runs linting, tests, container build, IaC validation and an automated container image vulnerability scan failing on critical or high severities or saving a report artifact. [Evidence: CI workflow YAML and image-scanning step configuration]

6. The repository commits a sample image scan report and a brief triage note documenting finding counts, severity breakdown and mitigation decisions for any reported vulnerabilities. [Evidence: Committed scan report and triage markdown notes]

7. The `README.md` documents switching between `dev` and `staging`, injecting local secrets safely, running the image scanner locally and executing full local teardown without cloud accounts. [Evidence: README documentation sections and command guides]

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
