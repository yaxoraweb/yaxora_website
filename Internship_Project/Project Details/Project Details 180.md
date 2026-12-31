# Project Details 180

## Full Stack

### project 1

**Project ID:** FSD-01-T6

**Difficulty Tier:** Beginner

**Title:** Appointment Booking System

**Overview:** Small clinics, studios and service providers often rely on manual messages to track client bookings, causing double bookings and missed appointments. Build a full-stack Appointment Booking System that lets staff add, view, update and delete appointment records through a web interface connected to a REST API and database.

**Tech Stack / Tools (recommended):**

- **Core:** React, Node.js + Express, SQLite, REST API
- **Alternatives allowed:**
    - Frontend framework: Vue, Angular
    - Backend framework: Python + FastAPI, Python + Django
    - Database: PostgreSQL, MySQL

**Requirements:**

1. The application provides an appointment management interface displaying appointment records with controls to add, view, edit and delete individual appointments. [Evidence: Frontend components, page views and UI event handlers]

2. The database stores one entity named Appointment with fields `id`, `client_name`, `service_type`, `appointment_date`, `time_slot`, `status` and `notes`, with `id` as its unique identifier and no related entities. [Evidence: Database schema, initialization scripts and entity definitions]

3. The REST API implements `GET /api/appointments` (200), `GET /api/appointments/:id` (200 or 404), `POST /api/appointments` (201), `PUT /api/appointments/:id` (200 or 404) and `DELETE /api/appointments/:id` (200 or 404). [Evidence: API route definitions, HTTP handlers and response status codes]

4. The API validates appointment creation and updates: `client_name`, `service_type`, `appointment_date` and `time_slot` are non-empty strings, `status` is `scheduled`, `completed` or `cancelled`, and invalid input returns 400 with an error message. [Evidence: Validation logic, request handlers and error response definitions]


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

**Project ID:** FSD-02-T1

**Difficulty Tier:** Intermediate

**Title:** Inventory Management System

**Overview:** Small retail teams and warehouse operators struggle to keep stock records separated by account and protected from unauthorized edits. Build a full-stack Inventory Management System with registration, login and user-owned inventory management so each authenticated user can track only their own products and stock adjustments.

**Tech Stack / Tools (recommended):**

- **Core:** React, Node.js + Express, SQLite, REST API, password hashing, token-based authentication
- **Alternatives allowed:**
    - Frontend framework: Vue, Angular
    - Backend framework: Python + FastAPI, Python + Django
    - Database: PostgreSQL, MySQL
    - No approved alternative currently listed: Password hashing, token-based authentication

**Requirements:**

1. The application provides registration and login screens with email and password inputs, displaying error messages for invalid credentials and duplicate email registration attempts. [Evidence: Frontend auth components, form handlers and error states]

2. The backend hashes stored passwords, issues a token or session on login, and applies authentication middleware rejecting unauthenticated requests to protected routes with status 401. [Evidence: Password hashing code, login handlers and auth middleware]

3. The REST API implements `POST /api/auth/register` (201), `POST /api/auth/login` (200) and `POST /api/auth/logout` (200), returning defined request errors with status 400 or 401 on invalid input. [Evidence: Auth route definitions, validation handlers and response declarations]

4. The authenticated interface provides controls to create, view, update and delete product items, displaying only inventory records owned by the signed-in user. [Evidence: Protected frontend views, event handlers and API integration]

5. The database defines Users (`id`, `name`, `email`, `password_hash`) and Products (`id`, `user_id`, `name`, `sku`, `category`, `quantity`, `unit_price`, `updated_at`), scoping product queries by `user_id`. [Evidence: Database schema, entity definitions and scoped query code]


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

**Project ID:** FSD-03-T2

**Difficulty Tier:** Advanced

**Title:** Invoice and Expense Management System

**Overview:** Growing agencies need role-based controls to separate financial approvals from everyday expense entry while referencing current currency rates. Build a full-stack Invoice and Expense Management System backed by a production-grade relational database, distinct user roles and one free public external API for currency conversion reference.

**Tech Stack / Tools (recommended):**

- **Core:** React, Node.js + Express, PostgreSQL, REST API, password hashing, token-based authentication, role-based access control, external public API
- **Alternatives allowed:**
    - Frontend framework: Vue, Angular
    - Backend framework: Python + FastAPI, Python + Django
    - Database: MySQL
    - No approved alternative currently listed: Password hashing, token-based authentication, role-based access control, external public API

**Requirements:**

1. The relational database schema defines Users, Invoices and Expenses with foreign keys, role field (`admin`, `manager`, `member`), and invoice fields including `id`, `user_id`, `client_name`, `amount`, `currency`, `status` and `due_date`. [Evidence: Relational schema, migrations and constraint definitions]

2. The authentication layer hashes passwords, issues tokens or sessions, and enforces role-based middleware restricting approval and admin routes to authorized roles while returning 403 otherwise. [Evidence: Auth middleware, role-check helpers and protected route definitions]

3. The REST API implements CRUD routes for `/api/invoices` and `/api/expenses` plus `PATCH /api/invoices/:id/status` (200 or 403) allowing only `admin` or `manager` roles to mark invoices approved or paid. [Evidence: Invoice and expense route handlers and role checks]

4. The backend integrates one free public external API for currency exchange rates, handling network errors or timeouts and exposing `GET /api/rates` (200 or 502) without storing API secrets in code. [Evidence: External API client, timeout handling and environment configuration]

5. The frontend displays role-specific controls for creating invoices, submitting expenses, viewing converted totals from the external rate endpoint, and hiding approval actions from `member` users. [Evidence: Frontend pages, role-conditional UI and API calls]

6. The repository includes `.env.example` listing database connection, auth secret and external API base URL keys without real credentials, plus README setup commands for migrations and local execution. [Evidence: `.env.example` and README setup documentation]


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

**Project ID:** FSD-04-T3

**Difficulty Tier:** Advanced+

**Title:** Learning Management Platform

**Overview:** Training organizations managing dozens of courses and hundreds of lessons struggle with slow browsing and unvalidated resource uploads. Build a full-stack Learning Management Platform using a production-grade relational database with indexed search, filtering, pagination, role-based access and validated course-material file uploads.

**Tech Stack / Tools (recommended):**

- **Core:** React, Node.js + Express, PostgreSQL, REST API, password hashing, token-based authentication, role-based access control, database indexes, pagination and search, file upload with type and size checks
- **Alternatives allowed:**
    - Frontend framework: Vue, Angular
    - Backend framework: Python + FastAPI, Python + Django
    - Database: MySQL
    - No approved alternative currently listed: Password hashing, token-based authentication, role-based access control, database indexes, pagination and search, file upload checks

**Requirements:**

1. The relational database schema defines Users, Courses, Lessons and Resources with foreign keys and at least two explicit indexes covering searchable or frequently filtered course columns such as `title`, `category` or `status`. [Evidence: Database migrations, schema files and index definitions]

2. The authentication and authorization layer hashes passwords, enforces session or token checks, and restricts course creation and deletion to `instructor` or `admin` roles returning 403 for unauthorized learners. [Evidence: Auth middleware, role checks and route guards]

3. The API implements `GET /api/courses` (200) supporting query parameters `q`, `category`, `level`, `page` and `limit` with response fields `items`, `total`, `page` and `totalPages`. [Evidence: Course listing handler, query builder and pagination logic]

4. The API implements `POST /api/courses/:id/resources` (201) validating file uploads to allow only PDF, PNG or JPEG formats and rejecting files over 5 MB with status 400 or 413. [Evidence: Upload middleware, MIME/extension checks and size limit config]

5. The API implements `GET /api/resources/:id/download` (200 or 404) reading stored metadata, sanitizing file paths to prevent directory traversal, and serving the uploaded resource file. [Evidence: Download route handler and path validation logic]

6. The frontend provides a course catalog with search input, category and level filters, pagination controls, lesson viewer and an instructor file-upload form displaying validation errors. [Evidence: Frontend catalog, pagination, lesson and upload components]

7. The repository includes a seed script creating at least 40 synthetic courses across multiple categories and README instructions covering database migrations, seeding and local startup. [Evidence: Seed script and README documentation]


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

### project 5

**Project ID:** FSD-05-T4

**Difficulty Tier:** Expert

**Title:** Event Ticketing Platform

**Overview:** Event organizers lose sales when seat availability lags behind real-time bookings, hot event pages overload the database, and expired holds stay locked forever. Build a full-stack Event Ticketing Platform featuring real-time seat updates, in-memory response caching with invalidation, and a scheduled background job releasing expired ticket holds.

**Tech Stack / Tools (recommended):**

- **Core:** React, Node.js + Express, PostgreSQL, REST API, password hashing, token-based authentication, role-based access control, database indexes, pagination and search, file upload checks, WebSockets or server-sent events, in-memory cache, scheduled background job
- **Alternatives allowed:**
    - Frontend framework: Vue, Angular
    - Backend framework: Python + FastAPI, Python + Django
    - Database: MySQL
    - No approved alternative currently listed: Password hashing, token-based authentication, role-based access control, database indexes, pagination and search, file upload checks, real-time updates, in-memory cache, scheduled background job

**Requirements:**

1. The relational database schema defines Users, Events, TicketTiers and Reservations with foreign keys, status fields (`held`, `confirmed`, `expired`, `cancelled`), `expires_at` timestamps and indexes on event and reservation lookup columns. [Evidence: Schema migrations, table definitions and index declarations]

2. The API enforces authentication and role-based access, permitting `organizer` or `admin` roles to create events and upload PNG/JPEG banners (max 5 MB) with MIME/type validation while restricting holds and confirmations to signed-in users. [Evidence: Auth middleware, role guards and route definitions]

3. The API implements `GET /api/events` (200) with search, category filter, pagination and an in-memory cache storing responses with explicit TTL expiration and invalidation on event mutations. [Evidence: Cache module, TTL configuration and invalidation calls]

4. The API implements `POST /api/events/:id/reservations` (201 or 409) atomically decrementing available quantity inside a database transaction and setting a 15-minute `expires_at` timestamp on each held reservation. [Evidence: Reservation handler and database transaction logic]

5. The backend exposes a real-time channel broadcasting seat-availability updates to connected clients whenever a reservation is created, confirmed, cancelled or expired. [Evidence: Real-time server module and broadcast trigger calls]

6. The scheduled background job runs on a documented interval to locate reservations where `status` is `held` and `expires_at` is in the past, marking them `expired` and restoring seat inventory. [Evidence: Scheduler module, expiry query and inventory restoration logic]

7. The frontend displays searchable paginated events, live-updating seat counts synced over the real-time channel, reservation countdown timers and organizer event creation forms. [Evidence: Frontend components, real-time client hook and event views]

8. The repository includes README documentation describing the caching strategy, TTL values, real-time event payload format, background job schedule and local execution commands. [Evidence: README architecture and run instructions]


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

### project 6

**Project ID:** FSD-06-T5

**Difficulty Tier:** Capstone

**Title:** Online Store Platform

**Overview:** Independent merchants need a complete, reproducible storefront supporting catalog browsing, cart management, real-time stock updates and safe checkout simulation before accepting real money. Build a containerized full-stack Online Store Platform combining authentication, roles, indexed search, caching, background jobs and a payment gateway integrated strictly in test mode.

**Tech Stack / Tools (recommended):**

- **Core:** React, Node.js + Express, PostgreSQL, REST API, password hashing, token-based authentication, role-based access control, database indexes, pagination and search, file upload checks, WebSockets or server-sent events, in-memory cache, scheduled background job, Docker, payment gateway in test mode
- **Alternatives allowed:**
    - Frontend framework: Vue, Angular
    - Backend framework: Python + FastAPI, Python + Django
    - Database: MySQL
    - Containerization: Podman
    - No approved alternative currently listed: Password hashing, token-based authentication, role-based access control, database indexes, pagination and search, file upload checks, real-time updates, in-memory cache, scheduled background job, payment gateway in test mode

**Requirements:**

1. The relational database schema defines Users, Products, CartItems, Orders, OrderItems and Payments with foreign keys, role fields (`customer`, `admin`), order status transitions and explicit indexes on searchable product columns. [Evidence: Migrations, schema definitions and index declarations]

2. The authentication layer hashes passwords, enforces token or session authentication, protects admin product management and order fulfillment routes with role checks returning 403 for customers. [Evidence: Auth middleware, role guards and route definitions]

3. The API implements `GET /api/products` (200) supporting search, category filter, price range, pagination and in-memory caching invalidated whenever products are created, updated or deleted. [Evidence: Product list route, filter query and cache invalidation]

4. The API implements cart endpoints and `POST /api/orders` (201) validating stock availability inside a transaction, creating order items and initiating a payment session through a test-mode payment gateway. [Evidence: Cart routes, order transaction and test-mode payment handler]

5. The payment webhook handler `POST /api/payments/webhook` (200 or 400) verifies the gateway signature using an environment variable secret, updates payment and order statuses idempotently, and prevents duplicate fulfillment. [Evidence: Webhook handler, signature verification and idempotency logic]

6. The backend exposes real-time stock updates for connected storefront clients and runs a scheduled job releasing unpaid orders older than a configured expiration threshold. [Evidence: Real-time module, scheduler and expiry logic]

7. The frontend provides catalog browsing with filters, product detail, cart, test-mode checkout, order history and an admin dashboard supporting PNG/JPEG image uploads (max 5 MB) with MIME/type validation. [Evidence: Frontend pages, checkout flow and upload validation]

8. The repository contains containerization files defining base images, dependency installs, start commands and a multi-service compose configuration connecting frontend, backend and database using `.env.example` variables. [Evidence: Containerfile definitions and multi-service compose configuration]

9. The README documents local containerized startup, database migration and seed commands, test-mode payment configuration, webhook verification setup and the role credentials for synthetic demo accounts. [Evidence: README setup, payment and demo account sections]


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

**Project ID:** WEB-01-T6

**Difficulty Tier:** Beginner

**Title:** Finance Dashboard Landing Page

**Overview:** Personal finance advisors and small teams need a clear overview page communicating account summaries, spending categories and savings plans before clients sign up. Build a responsive Finance Dashboard marketing and summary page from a defined section order with layout rules covering mobile, tablet and desktop screens.

**Tech Stack / Tools (recommended):**

- **Core:** HTML5, CSS3 (responsive layout), JavaScript
- **Alternatives allowed:**
    - Programming language: TypeScript
    - No approved alternative currently listed: HTML5, CSS3

**Requirements:**

1. The page contains a header with brand title and navigation links, followed in order by Summary Hero, Account Metrics, Spending Breakdown, Savings Plans and Footer sections. [Evidence: HTML structure and section order]

2. The Summary Hero displays a headline, short description and call-to-action link to Savings Plans; Account Metrics displays four metric cards with synthetic currency values and labels. [Evidence: HTML content, card markup and navigation links]

3. The stylesheet defines responsive layout rules using media queries or fluid grids adapting layouts at 360px, 768px and 1280px viewports without fixed widths exceeding 360px on mobile. [Evidence: CSS media queries, grid and flex layout rules]

4. The Spending Breakdown section displays at least five spending category rows with percentage values, and the Savings Plans section displays three comparison cards with plan name, target and monthly rate. [Evidence: HTML content, list markup and comparison cards]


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

**Project ID:** WEB-02-T1

**Difficulty Tier:** Intermediate

**Title:** SaaS Product Interactive Site

**Overview:** Prospective software buyers want to explore live pricing tiers, compare features and preview plan estimates before contacting sales. Build an interactive SaaS Product Site that calls one free public external API for currency or exchange data and updates displayed pricing and interactive UI sections dynamically.

**Tech Stack / Tools (recommended):**

- **Core:** HTML5, CSS3 (responsive layout), JavaScript, public API integration
- **Alternatives allowed:**
    - Programming language: TypeScript
    - No approved alternative currently listed: HTML5, CSS3, public API integration

**Requirements:**

1. The page contains a header with navigation, followed in order by Hero, Feature Highlights, Interactive Pricing, FAQ Accordion and Footer sections, styled responsively at 360px, 768px and 1280px. [Evidence: HTML structure and responsive CSS rules]

2. The script fetches live reference data from one free public external API without hardcoded API keys and renders loading, success and error fallback states in the interface. [Evidence: Fetch client logic and UI state rendering]

3. The Interactive Pricing section provides a billing cycle toggle and currency selector that recalculate and update displayed prices for all three subscription tiers immediately on change. [Evidence: Event listeners, calculation functions and DOM updates]

4. The Feature Highlights section filters displayed feature cards by category selection, and the FAQ Accordion expands and collapses answers using keyboard-accessible button controls with `aria-expanded`. [Evidence: Filter handlers, accordion script and ARIA attributes]

5. The repository README documents the public API category used, fallback behavior when offline, setup instructions and steps to open the site locally without paid tools. [Evidence: README API and local usage sections]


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

**Project ID:** WEB-03-T2

**Difficulty Tier:** Advanced

**Title:** Real Estate Listings Web App

**Overview:** Homebuyers searching across neighborhoods struggle to compare listings, track favorites and inspect property details across separate web pages. Build a component-based Real Estate Listings application with client-side routing, centralized state management, filterable search views and persistent favorites.

**Tech Stack / Tools (recommended):**

- **Core:** HTML5, CSS3, JavaScript, React, client-side routing, state management
- **Alternatives allowed:**
    - Programming language: TypeScript
    - Frontend framework: Vue, Angular
    - No approved alternative currently listed: HTML5, CSS3, client-side routing, state management

**Requirements:**

1. The application defines client-side routes for Home (`/`), Listings (`/listings`), Property Detail (`/listings/:id`) and Saved Favorites (`/favorites`), plus a fallback not-found route. [Evidence: Router configuration and page component declarations]

2. The application organizes UI into reusable components including header navigation, property card, filter bar, detail gallery and footer with responsive layouts at 360px, 768px and 1280px. [Evidence: Component files and responsive stylesheets]

3. The centralized state management stores the listing dataset, active search filters (location, property type, min and max price) and the user's saved favorite listing IDs. [Evidence: State store, context or provider definitions]

4. The Listings view filters at least 12 synthetic property records by location, type and price range, displaying an empty-state message when no listings match the active filters. [Evidence: Synthetic data file, filter logic and empty-state markup]

5. The Property Detail view reads the route ID parameter, displays full property specs (price, bedrooms, bathrooms, area, description) and toggles saved favorite state synchronously. [Evidence: Detail component, route parameter handling and toggle handler]

6. The Saved Favorites view persists favorite IDs across reloads using browser local storage, displays all saved properties and allows removing individual items. [Evidence: Local storage sync logic and favorites view component]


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

**Project ID:** WEB-04-T3

**Difficulty Tier:** Advanced+

**Title:** Online Course Catalogue App

**Overview:** Lifelong learners browsing online catalogs frequently lose time submitting invalid inquiry forms and re-fetching identical course lists on every visit. Build a component-based Online Course Catalogue with client-side routing, state management, validated inquiry forms, cached data fetching and automated component tests.

**Tech Stack / Tools (recommended):**

- **Core:** HTML5, CSS3, JavaScript, React, client-side routing, state management, form validation, cached data fetching, component tests
- **Alternatives allowed:**
    - Programming language: TypeScript
    - Frontend framework: Vue, Angular
    - No approved alternative currently listed: HTML5, CSS3, client-side routing, state management, form validation, cached data fetching, component tests

**Requirements:**

1. The application configures routes for Catalog (`/`), Course Detail (`/courses/:id`), Enrollment Inquiry (`/inquire`), Saved Courses (`/saved`) and a fallback not-found route, with shared layout adapting at 360px, 768px and 1280px. [Evidence: Router definitions, shared layout and CSS breakpoints]

2. The centralized state manages active filters, sort order and saved courses while loading at least 15 synthetic course records through a data-fetching layer with in-memory or storage caching and expiration. [Evidence: State module, data fetcher and cache expiration logic]

3. The Catalog view supports keyword search, category and difficulty filters, sort by rating or duration, and renders loading, error and empty-result states. [Evidence: Catalog view, filter handlers and state UI blocks]

4. The Enrollment Inquiry form validates required name, email format, selected course and minimum 20-character message before submission, displaying inline error messages next to invalid fields. [Evidence: Form component, validation schema and inline error markup]

5. The Course Detail view displays syllabus modules, instructor info, duration and a button saving or removing the course from the Saved Courses list. [Evidence: Detail view, syllabus rendering and save handler]

6. The automated component tests cover course card rendering, filter interaction, inquiry form validation error display and saved-course toggle behavior with at least four test cases. [Evidence: Component test files and assertions]

7. The repository contains a committed test run summary output and README instructions explaining the caching duration, form validation rules and command to run tests. [Evidence: Committed test output file and README test section]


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

### project 5

**Project ID:** WEB-05-T4

**Difficulty Tier:** Expert

**Title:** Installable Travel Guide Web App

**Overview:** Travelers exploring unfamiliar cities frequently lose mobile connectivity while trying to read saved itineraries, neighborhood notes and attraction guides. Build an installable, offline-capable Travel Guide web application with a web app manifest, service worker caching strategies, validated itinerary forms and end-to-end tests.

**Tech Stack / Tools (recommended):**

- **Core:** HTML5, CSS3, JavaScript, React, client-side routing, state management, form validation, cached data fetching, component tests, service worker, web app manifest, end-to-end tests
- **Alternatives allowed:**
    - Programming language: TypeScript
    - Frontend framework: Vue, Angular
    - No approved alternative currently listed: HTML5, CSS3, client-side routing, state management, form validation, cached data fetching, component tests, service worker, web app manifest, end-to-end tests

**Requirements:**

1. The application configures routes for Destinations (`/`), City Guide (`/cities/:id`), Itinerary Builder (`/itinerary`) and Offline Status (`/offline`), with responsive layouts at 360px, 768px and 1280px. [Evidence: Router configuration, page components and responsive styles]

2. The valid web app manifest defines `name`, `short_name`, `start_url`, `display` (`standalone`), `theme_color`, `background_color` and icon entries for 192px and 512px sizes. [Evidence: Web app manifest file and linked HTML tag]

3. The service worker registers in the application entry code, pre-caches core app shell assets during install, removes outdated caches on activate and serves cached responses when offline. [Evidence: Service worker file and registration code]

4. The City Guide view caches viewed destination data locally so previously visited guides remain readable offline, displaying a clear offline banner when network connectivity is unavailable. [Evidence: Caching layer, connectivity listeners and offline banner markup]

5. The Itinerary Builder form validates trip title, destination, start and end dates (end date not before start date) and notes, persisting created itineraries in local storage. [Evidence: Form validation logic, date check and storage persistence]

6. The component tests cover destination filtering, itinerary validation and offline banner rendering across at least four test cases. [Evidence: Component test suite files and assertions]

7. The end-to-end test scripts automate navigation from Destinations to City Guide, creating an itinerary entry and verifying the saved entry appears in the Itinerary Builder list. [Evidence: End-to-end test specs and navigation assertions]

8. The repository contains a committed end-to-end test report file and README instructions explaining service worker caching strategies, manifest verification and test execution commands. [Evidence: Committed test report and README PWA instructions]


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

### project 6

**Project ID:** WEB-06-T5

**Difficulty Tier:** Capstone

**Title:** Accessible Healthcare Clinic Website

**Overview:** Patients seeking clinic appointments need fast, accessible websites that work reliably on mobile devices, screen readers and spotty connections. Build a multi-page accessible Healthcare Clinic Site featuring routing, validated booking forms, offline support, automated tests, committed Lighthouse audit reports and free static-host deployment configuration.

**Tech Stack / Tools (recommended):**

- **Core:** HTML5, CSS3, JavaScript, React, client-side routing, state management, form validation, cached data fetching, component tests, service worker, web app manifest, end-to-end tests, accessibility checks, Lighthouse score reporting, GitHub Pages deploy
- **Alternatives allowed:**
    - Programming language: TypeScript
    - Frontend framework: Vue, Angular
    - No approved alternative currently listed: HTML5, CSS3, client-side routing, state management, form validation, cached data fetching, component tests, service worker, web app manifest, end-to-end tests, accessibility checks, Lighthouse score reporting, free static-host deployment

**Requirements:**

1. The multi-page application provides routes for Home (`/`), Services (`/services`), Doctors (`/doctors`), Appointments (`/appointments`) and Contact (`/contact`), using semantic landmarks and a skip-to-content link. [Evidence: Router config, semantic HTML landmarks and skip link]

2. The responsive stylesheets adapt layouts at 360px, 768px and 1280px viewports with visible focus indicators on interactive elements and form labels associated with every input control. [Evidence: CSS breakpoints, focus styles and form label markup]

3. The Doctors view displays at least 8 synthetic clinician profiles with specialty filter, cached data loading and keyboard-accessible modal or detail view handling focus escape. [Evidence: Doctor data, filter logic and modal accessibility code]

4. The Appointment Request form validates patient name, email, phone format, preferred doctor, date and reason, announcing validation errors with `aria-live` regions and saving requests locally. [Evidence: Form validation schema, ARIA live markup and storage code]

5. The web app manifest and service worker enable offline access to clinic hours, services and cached doctor profiles while displaying an offline status notice. [Evidence: Manifest file, service worker and offline banner]

6. The automated component tests and end-to-end test scripts verify navigation, specialty filtering, appointment form validation and accessibility checks such as landmark and label assertions. [Evidence: Component, E2E and accessibility test files]

7. The repository contains a committed Lighthouse audit report recording the page tested and all four category scores (Performance, Accessibility, Best Practices, SEO) plus an automated accessibility audit report. [Evidence: Committed Lighthouse and accessibility report files]

8. The repository contains free static-host deployment configuration specifying the build step, output directory and SPA route fallback handling without requiring paid hosting or credit cards. [Evidence: Deployment workflow or static-host config files]

9. The README documents accessibility features implemented, test execution commands, Lighthouse audit command, static deployment steps and a notice confirming all clinic data is synthetic. [Evidence: README accessibility, testing and deployment sections]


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

**Project ID:** DSC-01-T6

**Difficulty Tier:** Beginner

**Title:** HR and Employee Attrition Data Analysis

**Overview:** People operations teams struggle to turn raw workforce records into accurate summary figures when files contain missing entries and duplicate rows. Build a reproducible data analysis workflow on HR and Employee Attrition data that prepares the raw dataset, computes descriptive statistics and saves summary outputs.

**Tech Stack / Tools (recommended):**

- **Core:** Python, pandas, Jupyter
- **Alternatives allowed:**
    - Programming language: R (using dplyr)
    - Data processing (Python): Polars
    - No approved alternative currently listed: Jupyter (notebook environment)

**Requirements:**

1. The repository contains `DATA.md` listing the dataset's source, licence, row count and column count, and confirms at least 1,000 rows, 6 columns and missing values or duplicate rows. [Evidence: `DATA.md` and dataset file or download script]

2. The analysis script or notebook loads the raw dataset, removes duplicate records, handles missing values using a documented rule, and records before-and-after row counts and missing-value counts. [Evidence: Analysis notebook or script and preprocessing code]

3. The repository contains a committed summary output file reporting mean, median, standard deviation, minimum and maximum for each numeric field and value counts for categorical fields. [Evidence: Committed summary report or CSV output]

4. The README documents the data preparation rules, the exact command to reproduce the analysis, and a note confirming no real personal data is published. [Evidence: README reproduction and privacy sections]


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

**Project ID:** DSC-02-T1

**Difficulty Tier:** Intermediate

**Title:** Banking Loan Portfolio Exploratory Analysis

**Overview:** Credit risk analysts need visual summaries of loan portfolios to spot skewed balances, category imbalances and relationships between numeric attributes before modeling. Build an exploratory data analysis project on Banking Loan Portfolio data that prepares the dataset, generates labeled charts and commits written insights.

**Tech Stack / Tools (recommended):**

- **Core:** Python, pandas, Jupyter, Matplotlib
- **Alternatives allowed:**
    - Programming language: R (using dplyr and ggplot2)
    - Data processing (Python): Polars
    - Visualization (Python): Plotly
    - No approved alternative currently listed: Jupyter (notebook environment)

**Requirements:**

1. The repository contains `DATA.md` listing the dataset's source, licence, row count and column count, and confirms at least 1,000 rows, 8 columns, 4 numeric columns and 2 categorical columns. [Evidence: `DATA.md` and dataset file or download script]

2. The preprocessing script or notebook removes duplicates, imputes or filters missing values, validates numeric data types and outputs summary counts before and after preparation. [Evidence: Notebook or script preprocessing cells]

3. The analysis computes descriptive statistics and a correlation table across numeric variables, saving the resulting numeric summary tables as committed output files. [Evidence: Analysis code and committed summary table files]

4. The repository contains at least four committed chart images (distribution plot, categorical bar chart, relationship scatter or box plot, and correlation heatmap) with titles and axis labels. [Evidence: Committed image files and plotting code]

5. The repository includes a written insights report organized into Data Overview, Key Patterns, Outliers or Anomalies and Business Recommendations referencing the generated charts and metrics. [Evidence: Committed markdown insights report]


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

**Project ID:** DSC-03-T2

**Difficulty Tier:** Advanced

**Title:** Retail Sales and Inventory SQL Analysis

**Overview:** Retail managers often store sales transactions and product inventory separately, preventing unified visibility into stock turnover and revenue concentration. Build a multi-source Retail Sales and Inventory analysis that joins two tables inside a relational SQL database, answers business questions with queries and commits a dashboard-style report.

**Tech Stack / Tools (recommended):**

- **Core:** Python, pandas, Jupyter, Matplotlib, SQLite (SQL analysis), multi-source data joining, dashboard-style report
- **Alternatives allowed:**
    - Programming language: R (using dplyr and ggplot2)
    - Data processing (Python): Polars
    - Visualization (Python): Plotly
    - SQL database: DuckDB, PostgreSQL
    - No approved alternative currently listed: Jupyter (notebook environment)

**Requirements:**

1. The repository contains `DATA.md` listing the dataset's source, licence, row count and column count, and confirms two tables joinable on a shared key or one table split into two. [Evidence: `DATA.md` and dataset files or download script]

2. The data ingestion script loads both source tables into a local relational database with defined schemas, primary or join keys and documented handling of unmatched records. [Evidence: Database loading script and schema definitions]

3. The repository contains at least six SQL query scripts or notebook cells using joins, aggregations, grouping, sorting and window or subquery logic to answer stated retail questions. [Evidence: SQL files or embedded SQL query cells]

4. The analysis exports joined KPI summary tables covering overall totals, category-level breakdowns and top or bottom performers as committed output files. [Evidence: Committed KPI CSV or markdown tables]

5. The repository contains at least five committed visual charts with clear titles, axis labels and legends illustrating revenue, volume and inventory comparison metrics. [Evidence: Committed chart image files and visualization code]

6. The repository includes a dashboard-style summary report uniting headline KPIs, embedded charts, SQL query summaries and at least three concrete inventory or merchandising recommendations. [Evidence: Committed dashboard report file]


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

**Project ID:** DSC-04-T3

**Difficulty Tier:** Advanced+

**Title:** Logistics and Delivery Performance Analysis

**Overview:** Operations leaders managing shipment networks need statistical evidence—not guesswork—to tell whether transit delays differ across carriers or shift over time. Build a Logistics and Delivery Performance analysis combining data preparation, multi-table SQL checks, formal hypothesis tests, confidence intervals and time-series trend visuals.

**Tech Stack / Tools (recommended):**

- **Core:** Python, pandas, Jupyter, Matplotlib, SQLite (SQL analysis), scipy or statsmodels (hypothesis tests, confidence intervals, trend charts)
- **Alternatives allowed:**
    - Programming language: R (using dplyr and ggplot2)
    - Data processing (Python): Polars
    - Visualization (Python): Plotly
    - SQL database: DuckDB, PostgreSQL
    - No approved alternative currently listed: Jupyter (notebook environment), statistical testing library

**Requirements:**

1. The repository contains `DATA.md` listing the dataset's source, licence, row count and column count, and confirms at least 2,000 rows containing a date column. [Evidence: `DATA.md` and dataset file or download script]

2. The preparation script standardizes dates, duplicates, missing values and outliers with before-and-after counts, loads records into a local SQL database, and runs SQL aggregation and data-quality check queries. [Evidence: Prep script, SQL queries and check outputs]

3. The analysis checks statistical assumptions and performs at least two formal hypothesis tests comparing groups or periods, recording null hypotheses, test statistics, p-values and significance thresholds in committed output. [Evidence: Statistical test code, assumption checks and results table]

4. The analysis computes 95% confidence intervals for at least two key numeric performance metrics across relevant segments and saves the interval table in the repository. [Evidence: Confidence interval code and committed output file]

5. The trend analysis aggregates metrics over time (daily, weekly or monthly), applies rolling averages or seasonality checks, and saves at least two time-series trend charts. [Evidence: Trend analysis code and committed chart files]

6. The repository contains at least four total committed charts covering group comparisons, metric distributions and temporal trends with titles, axis labels and annotated summaries. [Evidence: Committed chart image files]

7. The repository includes a committed executive report detailing Methodology, Hypothesis Test Outcomes, Confidence Intervals, Trend Findings and at least three actionable operations recommendations. [Evidence: Committed markdown or HTML report]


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

### project 5

**Project ID:** DSC-05-T4

**Difficulty Tier:** Expert

**Title:** E-Commerce Customer Behaviour Segmentation

**Overview:** E-commerce teams sending identical promotions to every shopper waste budget and miss churn signals across buyer lifecycles. Build an E-Commerce Customer Behaviour analysis applying unsupervised clustering and cohort retention analysis to group buyers, quantify segment differences and deliver prioritized marketing recommendations.

**Tech Stack / Tools (recommended):**

- **Core:** Python, pandas, Jupyter, Matplotlib, SQLite (SQL analysis), scipy or statsmodels, scikit-learn (clustering), cohort tables
- **Alternatives allowed:**
    - Programming language: R (using dplyr and ggplot2)
    - Data processing (Python): Polars
    - Visualization (Python): Plotly
    - SQL database: DuckDB, PostgreSQL
    - No approved alternative currently listed: Jupyter (notebook environment), statistical testing library, clustering library

**Requirements:**

1. The repository contains `DATA.md` listing the dataset's source, licence, row count and column count, and confirms at least 5,000 rows and at least 6 numeric columns. [Evidence: `DATA.md` and dataset file or download script]

2. The preprocessing pipeline handles missing values, duplicates, outlier treatment and feature scaling prior to clustering, logging all transformation choices in committed code or summary output. [Evidence: Preprocessing script or notebook and summary log]

3. The clustering workflow tests at least three candidate cluster counts, computes an internal validation score (such as silhouette or inertia) for each, and saves the selection chart. [Evidence: Clustering script, metrics table and elbow or silhouette plot]

4. The final segmentation assigns every record to a cluster, profiles cluster sizes and summary averages across numeric attributes, and saves the segment profile table. [Evidence: Committed segment profile CSV or markdown file]

5. The analysis builds a cohort retention or behavioral matrix across time windows or grouped tiers, committing the cohort table values and a visual heatmap chart. [Evidence: Cohort code, committed matrix file and heatmap image]

6. The repository runs at least one statistical test validating differences across segments and commits test statistics, p-values and confidence intervals in a results file. [Evidence: Statistical validation code and committed test results]

7. The repository contains at least five committed visual charts including cluster selection, segment comparison, cohort heatmap and key distribution visuals with clear labels. [Evidence: Committed chart image files]

8. The repository includes a strategic recommendations report naming each segment, describing behavioral profiles, highlighting cohort drop-offs and proposing prioritized actions tied directly to observed metrics. [Evidence: Committed segmentation strategy report]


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

### project 6

**Project ID:** DSC-06-T5

**Difficulty Tier:** Capstone

**Title:** Telecom Customer Churn Decision Pipeline

**Overview:** Subscription telecom teams lose recurring revenue when churn insights stay trapped in scattered notebooks that cannot be rerun reliably after new data arrives. Build an end-to-end, one-command reproducible Telecom Customer Churn analysis pipeline transforming raw data into exploratory visuals, statistical tests, segments and an executive decision report.

**Tech Stack / Tools (recommended):**

- **Core:** Python, pandas, Jupyter, Matplotlib, SQLite (SQL analysis), scipy or statsmodels, scikit-learn (clustering), cohort tables, one-command reproducible pipeline
- **Alternatives allowed:**
    - Programming language: R (using dplyr and ggplot2)
    - Data processing (Python): Polars
    - Visualization (Python): Plotly
    - SQL database: DuckDB, PostgreSQL
    - No approved alternative currently listed: Jupyter (notebook environment), statistical testing library, clustering library, reproducible run script

**Requirements:**

1. The repository contains `DATA.md` listing the dataset's source, licence, row count and column count, and confirms at least 5,000 rows fitting telecom customer churn analysis. [Evidence: `DATA.md` and dataset file or download script]

2. The modular preprocessing script loads raw data, enforces schema checks, handles missing values and duplicates, and writes a prepared dataset summary with before-and-after counts. [Evidence: Preprocessing module and committed summary output]

3. The pipeline runs exploratory analysis and SQL aggregations over a local relational database, exporting summary KPI tables covering churn rates and service-group breakdowns. [Evidence: SQL query modules and committed KPI files]

4. The statistical analysis executes at least two hypothesis tests and computes 95% confidence intervals comparing churned and retained groups, committing all test statistics and p-values. [Evidence: Statistical module and committed test output]

5. The segmentation analysis assigns customers into clusters using validated cluster counts, profiles each segment's metrics and churn share, and saves segment profile and cohort tables. [Evidence: Segmentation module, cluster table and cohort file]

6. The repository commits at least six labeled chart images covering distributions, group churn comparisons, temporal or tenure trends, cluster profiles and cohort heatmap views. [Evidence: Committed chart image files and plotting code]

7. The single entry-point script executes ingestion, preparation, SQL aggregation, statistics, segmentation and chart generation end to end without manual notebook cell reordering. [Evidence: Entry-point pipeline script and stage imports]

8. The repository includes a committed decision report summarizing Problem Scope, Data Quality, Key Findings, High-Risk Segments, Limitations and prioritized retention recommendations with supporting numbers. [Evidence: Committed final decision report]

9. The README documents the exact one-command reproduction step, dependency installation, expected generated output files and a clear statement confirming all data complies with public licensing. [Evidence: README reproduction and licensing sections]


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

**Project ID:** AML-01-T6

**Difficulty Tier:** Beginner

**Title:** Predictive Maintenance Baseline Classifier

**Overview:** Factory operators face costly unplanned downtime when equipment failures are noticed only after machines stop running. Build a baseline Predictive Maintenance machine learning workflow that prepares tabular sensor or operations data, trains a supervised classification model and commits evaluation metrics.

**Tech Stack / Tools (recommended):**

- **Core:** Python, scikit-learn, pandas, Jupyter
- **Alternatives allowed:**
    - Programming language: R
    - Data processing (Python): Polars
    - Data processing (R): dplyr
    - Machine learning (R): Tidymodels, Caret
    - No approved alternative currently listed: Machine learning (Python), Jupyter (notebook environment)

**Requirements:**

1. The repository contains `DATA.md` listing the dataset's source, licence, row count and column count, and confirms tabular data with a binary or categorical target, at least 2,000 rows and 8 feature columns. [Evidence: `DATA.md` and dataset file or download script]

2. The training script or notebook performs a stratified train/test split with a fixed random seed, handles missing values and encodes categorical features without using test data during fitting. [Evidence: Training script, split logic and preprocessing code]

3. The workflow trains at least one supervised classification model predicting the target variable and saves both the evaluation code and a serialized model artifact or documented output path. [Evidence: Model training code and saved artifact reference]

4. The repository contains a committed metrics report listing accuracy, precision, recall, F1 score and a confusion matrix on the held-out test set. [Evidence: Committed metrics report file]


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

**Project ID:** AML-02-T1

**Difficulty Tier:** Intermediate

**Title:** Customer Churn Prediction Model Comparison

**Overview:** Subscription businesses often deploy the first classification model they try without checking whether engineered features or alternative algorithms improve detection. Build a Customer Churn Prediction workflow featuring engineered attributes, a leak-free preprocessing pipeline, systematic model comparison and committed evaluation outputs.

**Tech Stack / Tools (recommended):**

- **Core:** Python, scikit-learn, pandas, Jupyter, feature engineering, model comparison
- **Alternatives allowed:**
    - Programming language: R
    - Data processing (Python): Polars
    - Data processing (R): dplyr
    - Machine learning (R): Tidymodels, Caret
    - No approved alternative currently listed: Machine learning (Python), Jupyter (notebook environment)

**Requirements:**

1. The repository contains `DATA.md` listing the dataset's source, licence, row count and column count, and confirms tabular data with a binary or categorical target, at least 2,000 rows and 8 feature columns. [Evidence: `DATA.md` and dataset file or download script]

2. The preprocessing pipeline splits data before fitting scalers, encoders or imputers, uses a fixed random seed and creates at least three documented engineered features. [Evidence: Pipeline code, feature engineering logic and comments]

3. The workflow trains and evaluates at least three distinct classification algorithms using cross-validation or a shared held-out test split with identical evaluation metrics. [Evidence: Training scripts comparing multiple estimators]

4. The repository contains a committed comparison table reporting accuracy, precision, recall, F1 score and ROC-AUC for every trained model plus a confusion matrix for the top model. [Evidence: Committed comparison table and metrics file]

5. The repository includes a written model selection note justifying the chosen model based on evaluation trade-offs, engineered feature impact and observed failure cases. [Evidence: Committed model selection summary]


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

**Project ID:** AML-03-T2

**Difficulty Tier:** Advanced

**Title:** Loan Default Prediction Inference Service

**Overview:** Lending teams need more than static notebooks; they require tuned, reproducible pipelines accessible through a validated prediction endpoint. Build a Loan Default Prediction system combining feature engineering, hyperparameter tuning over multiple models and a local inference API serving structured predictions.

**Tech Stack / Tools (recommended):**

- **Core:** Python, scikit-learn, pandas, Jupyter, hyperparameter tuning pipeline, FastAPI
- **Alternatives allowed:**
    - Programming language: R
    - Data processing (Python): Polars
    - Data processing (R): dplyr
    - Machine learning (R): Tidymodels, Caret
    - API framework: Flask
    - No approved alternative currently listed: Machine learning (Python), Jupyter (notebook environment)

**Requirements:**

1. The repository contains `DATA.md` listing the dataset's source, licence, row count and column count, and confirms tabular data with a binary or categorical target, at least 3,000 rows and 8 feature columns. [Evidence: `DATA.md` and dataset file or download script]

2. The training pipeline performs stratified splitting, leak-free preprocessing, feature engineering and compares at least three classifiers before running hyperparameter tuning on the leading candidate. [Evidence: Training pipeline and hyperparameter search code]

3. The workflow saves the tuned preprocessing-and-model pipeline artifact alongside a committed evaluation report containing cross-validation scores, held-out accuracy, precision, recall, F1, ROC-AUC and confusion matrix. [Evidence: Saved pipeline reference and committed metrics report]

4. The inference API implements `GET /health` (200) and `POST /predict` (200 or 422/400) loading the saved pipeline, validating input types and returning predicted class and probability. [Evidence: API route handlers, schema definitions and response logic]

5. The API rejects missing or invalid feature values with descriptive 400 or 422 error responses and handles missing model artifact errors without exposing stack traces. [Evidence: Validation schemas and exception handlers]

6. The repository includes automated test scripts checking health and prediction endpoint schemas plus README instructions documenting training, serving and sample request payloads. [Evidence: API test files and README usage section]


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

**Project ID:** AML-04-T3

**Difficulty Tier:** Advanced+

**Title:** Marketing Campaign Response Imbalanced Pipeline

**Overview:** Marketing teams targeting rare responders get misleading accuracy scores from standard classifiers and waste spend on unlikely prospects. Build a Marketing Campaign Response pipeline addressing severe class imbalance via weighting or resampling, decision threshold tuning, permutation feature importance and a validated inference API.

**Tech Stack / Tools (recommended):**

- **Core:** Python, scikit-learn, pandas, Jupyter, hyperparameter tuning pipeline, FastAPI, class-weighting or resampling, threshold tuning, permutation importance
- **Alternatives allowed:**
    - Programming language: R
    - Data processing (Python): Polars
    - Data processing (R): dplyr
    - Machine learning (R): Tidymodels, Caret
    - API framework: Flask
    - No approved alternative currently listed: Machine learning (Python), Jupyter (notebook environment)

**Requirements:**

1. The repository contains `DATA.md` listing the dataset's source, licence, row count and column count, and confirms tabular data with binary or categorical target, at least 2,000 rows, 8 feature columns and minority class at most 20% of rows. [Evidence: `DATA.md` and dataset file or download script]

2. The training pipeline implements leak-free preprocessing inside cross-validation and compares a baseline model against at least one class-weighting or resampling strategy for imbalance handling. [Evidence: Training code, resampling or class-weight configuration]

3. The evaluation script compares precision, recall, F1, PR-AUC and ROC-AUC across at least five candidate probability thresholds and saves the selected threshold rationale. [Evidence: Threshold tuning code and committed threshold table]

4. The analysis computes permutation feature importance on the held-out test set and commits both the ranked importance table and a plotted importance chart image. [Evidence: Importance script, CSV table and chart image]

5. The repository commits evaluation metrics comparing baseline versus imbalance-adjusted models alongside precision-recall curve and confusion matrix plots at the selected threshold. [Evidence: Committed metrics JSON/markdown and chart images]

6. The inference API exposes `GET /health` (200) and `POST /predict` (200 or 400/422) applying the tuned decision threshold and returning predicted label, probability and active threshold. [Evidence: API handlers, threshold loading and response schema]

7. The README documents the imbalance ratio, chosen mitigation strategy, threshold selection trade-offs, training command and sample inference request payload. [Evidence: README modeling and API sections]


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

### project 5

**Project ID:** AML-05-T4

**Difficulty Tier:** Expert

**Title:** Purchase Conversion Neural vs Baseline Study

**Overview:** E-commerce data teams often adopt complex neural networks without proving they outperform tuned classical baselines on tabular conversion records. Build a Purchase Conversion Prediction study comparing a tuned classical baseline against a small neural network model with structured experiment logging and reproducible evaluation reports.

**Tech Stack / Tools (recommended):**

- **Core:** Python, scikit-learn, pandas, Jupyter, hyperparameter tuning pipeline, class-weighting or resampling, threshold tuning, permutation importance, PyTorch, experiment log
- **Alternatives allowed:**
    - Programming language: R
    - Data processing (Python): Polars
    - Data processing (R): dplyr
    - Machine learning (R): Tidymodels, Caret
    - Neural network framework: TensorFlow
    - No approved alternative currently listed: Machine learning (Python), Jupyter (notebook environment)

**Requirements:**

1. The repository contains `DATA.md` listing the dataset's source, licence, row count and column count, and confirms tabular data with a binary or categorical target, at least 5,000 rows and 8 feature columns. [Evidence: `DATA.md` and dataset file or download script]

2. The classical and neural workflows both share identical stratified train, validation and test splits created with a fixed random seed and leak-free preprocessing fit only on training data. [Evidence: Shared split and preprocessing pipeline code]

3. The classical baseline workflow trains and tunes at least two tabular estimators using class imbalance handling and logs validation metrics to a structured experiment log file. [Evidence: Classical training scripts and experiment log entries]

4. The neural network workflow defines a feedforward architecture with explicit layer dimensions, regularization, early stopping or validation tracking, and records training and validation loss curves. [Evidence: Neural model definition, training loop and curve image]

5. The repository contains a committed experiment log file with at least six runs recording run ID, model type, hyperparameters, seed, validation metrics and training duration. [Evidence: Committed JSON, CSV or markdown experiment log]

6. The evaluation script compares the best classical baseline against the neural model on the held-out test set using precision, recall, F1, PR-AUC, ROC-AUC and threshold analysis. [Evidence: Comparison script and committed test metrics report]

7. The repository commits visual comparisons including training loss curves, precision-recall curves, a permutation feature importance chart and an error analysis plot highlighting failure slices. [Evidence: Committed evaluation chart files]

8. The repository includes a written trade-off analysis recommending the final model by weighing test performance, complexity, calibration and inference speed, plus README reproduction steps. [Evidence: Trade-off report and README instructions]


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

### project 6

**Project ID:** AML-06-T5

**Difficulty Tier:** Capstone

**Title:** Containerized Delivery Delay Prediction Service

**Overview:** Supply-chain platforms need dependable, well-documented prediction services rather than isolated notebooks before trusting delay forecasts in operations. Build a containerized Delivery Delay Prediction system combining tuned baseline and neural comparisons, experiment logging, a validated inference API, automated tests and a complete model card.

**Tech Stack / Tools (recommended):**

- **Core:** Python, scikit-learn, pandas, Jupyter, hyperparameter tuning pipeline, FastAPI, class-weighting or resampling, threshold tuning, permutation importance, PyTorch, experiment log, Docker, model card
- **Alternatives allowed:**
    - Programming language: R
    - Data processing (Python): Polars
    - Data processing (R): dplyr
    - Machine learning (R): Tidymodels, Caret
    - Neural network framework: TensorFlow
    - API framework: Flask
    - No approved alternative currently listed: Machine learning (Python), Jupyter (notebook environment), containerization, model card

**Requirements:**

1. The repository contains `DATA.md` listing the dataset's source, licence, row count and column count, and confirms tabular data with a binary or categorical target, at least 5,000 rows and 8 feature columns. [Evidence: `DATA.md` and dataset file or download script]

2. The reproducible training pipeline splits data with a fixed seed, handles missing values and imbalance, tunes classical and neural candidates and exports the selected model artifact. [Evidence: Training pipeline modules and exported artifact reference]

3. The repository commits a structured experiment log comparing at least six training runs with model family, key hyperparameters, validation metrics and selection rationale. [Evidence: Committed experiment log file]

4. The evaluation report commits held-out test metrics (accuracy, precision, recall, F1, PR-AUC, ROC-AUC), confusion matrix, threshold tuning table and permutation importance plot. [Evidence: Committed evaluation report and chart images]

5. The inference API exposes `GET /health` (200) and `POST /predict` (200 or 400/422) validating input feature schemas, loading the model once at startup and returning prediction, probability and model version. [Evidence: API routes, input schema and startup loader]

6. The automated test scripts verify preprocessing transforms, model prediction shapes, health responses and invalid-input API rejection using committed test fixtures. [Evidence: Automated test files and fixture data]

7. The repository contains containerization configuration defining base image, dependency installation, exposed port, non-root runtime user, environment variables and the API start command. [Evidence: Containerfile and ignore configuration]

8. The repository contains `MODEL_CARD.md` with sections for Intended Use, Out-of-Scope Uses, Training Data Summary, Evaluation Metrics, Threshold Policy, Limitations, Bias Checks and Maintenance Plan. [Evidence: `MODEL_CARD.md` headings and metric summaries]

9. The README documents training commands, local containerized API build and run commands, sample HTTP prediction request payload, model card link and synthetic or licensed data compliance notes. [Evidence: README run, API and compliance sections]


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

**Project ID:** AGT-01-T6

**Difficulty Tier:** Beginner

**Title:** IT Helpdesk Structured Triage Assistant

**Overview:** Internal IT teams waste time reading unstructured ticket messages that omit urgency, category and troubleshooting hints. Build a local IT Helpdesk Assistant that sends ticket text to a local language model runtime, validates the JSON response against a strict schema and outputs structured triage records.

**Tech Stack / Tools (recommended):**

- **Core:** Python, Ollama (local LLM runtime), Pydantic (schema validation), schema-validated JSON output
- **Alternatives allowed:**
    - Programming language: JavaScript, TypeScript
    - Schema validation (JavaScript/TypeScript): Zod
    - No approved alternative currently listed: Local LLM runtime (Ollama), schema validation (Python: Pydantic)

**Requirements:**

1. The application connects to a local model runtime configured via environment variables without hardcoding any hosted service URL, API key or mandatory model name. [Evidence: Model client module and `.env.example`]

2. The strict output schema defines fields `ticket_id`, `category` (`hardware`, `software`, `network`, `access`, `email`, `other`), `priority` (`low`, `medium`, `high`, `critical`), `summary`, `suggested_steps` (list of strings) and `needs_escalation` (boolean). [Evidence: Schema definition file and field constraints]

3. The response parser validates raw model output against the schema, catches malformed JSON or missing fields, and returns a structured validation error instead of silently accepting invalid output. [Evidence: Validation handler and error branch code]

4. The repository contains a committed synthetic ticket input file (at least five tickets), sample validated JSON output and README instructions for local execution. [Evidence: Input file, sample output and README]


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

**Project ID:** AGT-02-T1

**Difficulty Tier:** Intermediate

**Title:** Customer Support Tool-Calling Triage Agent

**Overview:** Support representatives repeatedly switch between ticket text, order lookup records and FAQ documents before replying to customers. Build a local Customer Support Triage Agent powered by a local model runtime that validates structured output and invokes two local lookup tools to gather ticket context before drafting responses.

**Tech Stack / Tools (recommended):**

- **Core:** Python, Ollama (local LLM runtime), Pydantic (schema validation), schema-validated JSON output, tool calling (1–2 tools)
- **Alternatives allowed:**
    - Programming language: JavaScript, TypeScript
    - Schema validation (JavaScript/TypeScript): Zod
    - No approved alternative currently listed: Local LLM runtime (Ollama), schema validation (Python: Pydantic)

**Requirements:**

1. The agent configures its local model runtime endpoint and model identifier through environment variables, without referencing hosted services or embedding credentials in source code. [Evidence: Client configuration code and `.env.example`]

2. The agent defines two local tools with typed input schemas: one querying synthetic order status records and another searching a local support policy FAQ document. [Evidence: Tool modules, input schemas and synthetic data files]

3. The orchestration loop parses requested tool calls, rejects unknown tool names or invalid arguments, executes matching tools and returns tool results to the model for final synthesis. [Evidence: Agent dispatch loop and error handling]

4. The final responses validate against a structured schema containing `intent`, `priority`, `tools_used`, `draft_reply` and `escalation_required`, reporting errors on validation failure. [Evidence: Output schema and parser code]

5. The repository includes committed sample transcripts showing at least three synthetic support requests, the tool calls invoked and README instructions for local setup. [Evidence: Committed transcript file and README]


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

**Project ID:** AGT-03-T2

**Difficulty Tier:** Advanced

**Title:** Finance Operations Multi-Step Memory Agent

**Overview:** Finance analysts handling multi-turn reconciliation questions lose context when assistants forget prior turns or crash on transient runtime errors. Build a local Finance Operations Assistant that maintains conversation memory, runs multi-step tool workflows over synthetic ledger data and applies retry with backoff on failures.

**Tech Stack / Tools (recommended):**

- **Core:** Python, Ollama (local LLM runtime), Pydantic (schema validation), schema-validated JSON output, tool calling (1–2 tools), conversation memory, multi-step flow, retry on errors and rate limits
- **Alternatives allowed:**
    - Programming language: JavaScript, TypeScript
    - Schema validation (JavaScript/TypeScript): Zod
    - No approved alternative currently listed: Local LLM runtime (Ollama), schema validation (Python: Pydantic)

**Requirements:**

1. The agent reads local model runtime settings from environment variables and defines typed schemas for both tool inputs and final structured finance summaries. [Evidence: Config module, `.env.example` and schema definitions]

2. The agent provides at least two local tools operating on synthetic invoice and ledger records, supporting filtering, aggregation and discrepancy lookup without external network calls. [Evidence: Tool functions and synthetic finance dataset]

3. The conversation memory module stores turn history across interactions with a configurable turn or message limit, trimming older entries predictably while retaining active session context. [Evidence: Memory module and context-window logic]

4. The multi-step execution loop enforces a maximum step cap per request, feeds intermediate tool outputs into subsequent turns and terminates gracefully when the cap is reached. [Evidence: Agent loop, step counter and exit branch]

5. The retry wrapper handles transient model or tool errors using bounded exponential backoff, a maximum retry count and fallback error reporting when retries exhaust. [Evidence: Retry helper function and exception handling]

6. The repository commits at least three multi-turn session traces showing memory continuity and retry-recovery or exhausted-retry logs, plus README documentation covering retry settings, memory limits and run commands. [Evidence: Committed session traces and README]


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

**Project ID:** AGT-04-T3

**Difficulty Tier:** Advanced+

**Title:** HR Policy Assistant With Guardrails

**Overview:** Employees asking policy questions need accurate answers grounded in company handbooks without exposing sensitive fields or falling for prompt-injection attacks. Build a local HR Policy Assistant featuring multi-step tool lookup, memory, input and output guardrails, prompt-injection test cases and a committed evaluation report.

**Tech Stack / Tools (recommended):**

- **Core:** Python, Ollama (local LLM runtime), Pydantic (schema validation), schema-validated JSON output, tool calling, conversation memory, multi-step flow, retry logic, input and output guardrails, prompt-injection test cases, evaluation script
- **Alternatives allowed:**
    - Programming language: JavaScript, TypeScript
    - Schema validation (JavaScript/TypeScript): Zod
    - No approved alternative currently listed: Local LLM runtime (Ollama), schema validation (Python: Pydantic)

**Requirements:**

1. The agent connects to a local model runtime via environment variables and exposes local tools searching a synthetic HR policy handbook and leave-balance lookup records. [Evidence: Runtime client, tool definitions and synthetic HR files]

2. The input guardrails inspect user prompts before model execution, blocking or flagging empty inputs, oversized prompts and known prompt-injection patterns with logged refusal reasons. [Evidence: Input guardrail module and refusal logic]

3. The output guardrails validate final responses against a strict schema, redact synthetic sensitive patterns (such as identification or bank numbers) and block disallowed instruction leaks. [Evidence: Output guardrail, redaction rules and schema validator]

4. The conversation memory and retry logic maintain bounded session history across turns while retrying transient runtime errors with exponential backoff and a step limit. [Evidence: Memory module, retry wrapper and loop guard]

5. The repository contains a fixed evaluation dataset of at least 15 labeled prompts including standard policy queries, out-of-scope requests and at least 5 prompt-injection attempts. [Evidence: Evaluation dataset file and labels]

6. The automated evaluation script runs the agent pipeline against all test cases, capturing actual execution outputs for schema validity, citation presence and guardrail refusal rate rather than manually written JSON. [Evidence: Evaluation script, execution outputs and scoring logic]

7. The repository commits an evaluation report summarizing pass rates, guardrail detections and failure notes, plus README instructions for running the agent and evaluation suite. [Evidence: Committed evaluation report and README]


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

### project 5

**Project ID:** AGT-05-T4

**Difficulty Tier:** Expert

**Title:** Sales Operations Planner-Executor Agent

**Overview:** Revenue operations teams need assistants that can decompose complex pipeline questions into ordered subtasks, call multiple internal tools and leave auditable execution traces. Build a local Sales Operations Assistant implementing a planner-executor architecture orchestrating three or more tools with guardrails, retry logic and structured trace logging.

**Tech Stack / Tools (recommended):**

- **Core:** Python, Ollama (local LLM runtime), Pydantic (schema validation), schema-validated JSON output, conversation memory, retry logic, input and output guardrails, planner-executor loop, 3+ tools, structured trace logs
- **Alternatives allowed:**
    - Programming language: JavaScript, TypeScript
    - Schema validation (JavaScript/TypeScript): Zod
    - No approved alternative currently listed: Local LLM runtime (Ollama), schema validation (Python: Pydantic)

**Requirements:**

1. The system separates planning and execution modules: a planner generates a schema-validated list of ordered subtasks, and an executor runs each step sequentially under a maximum step cap. [Evidence: Planner module, executor module and plan schema]

2. The agent integrates at least three local tools operating on synthetic sales data (pipeline deals, account notes and quota targets) with validated input and output schemas. [Evidence: Tool registry, schemas and synthetic sales records]

3. The input and output guardrails block prompt-injection patterns, enforce schema validation on final answers and redact sensitive contact fields before returning responses. [Evidence: Guardrail modules and redaction checks]

4. The conversation memory maintains bounded multi-turn context while retry logic with exponential backoff handles transient local model runtime or tool execution failures. [Evidence: Memory module and retry wrapper]

5. The runtime emits structured trace logs (JSON lines or equivalent) capturing run ID, timestamp, planned steps, tool names, arguments, duration, retry count and final status. [Evidence: Trace logger module and schema]

6. The repository includes a fixed evaluation suite of at least 15 scenarios covering multi-tool queries, tool-failure recovery and prompt-injection tests with an automated scoring script. [Evidence: Evaluation dataset and runner script]

7. The repository commits at least three sample structured trace logs demonstrating multi-tool planner-executor runs and an evaluation summary report with pass rates. [Evidence: Committed trace logs and evaluation report]

8. The README documents the planner-executor architecture, tool registry contracts, trace log fields, local runtime configuration and commands for executing runs and evaluations. [Evidence: README architecture and usage sections]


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

### project 6

**Project ID:** AGT-06-T5

**Difficulty Tier:** Capstone

**Title:** Product Documentation RAG Agent System

**Overview:** Engineering and support teams need trustworthy answers from large product manuals without hallucinations, missing citations or unverified workflow changes. Build a local Product Documentation Assistant implementing retrieval-augmented generation (RAG) over synthetic technical docs with citations, guardrails, structured traces, evaluation scripts and automated tests.

**Tech Stack / Tools (recommended):**

- **Core:** Python, Ollama (local LLM runtime), Pydantic (schema validation), schema-validated JSON output, tool calling, conversation memory, retry logic, input and output guardrails, planner-executor loop, structured trace logs, RAG workflow, automated test suite
- **Alternatives allowed:**
    - Programming language: JavaScript, TypeScript
    - Schema validation (JavaScript/TypeScript): Zod
    - No approved alternative currently listed: Local LLM runtime (Ollama), schema validation (Python: Pydantic)

**Requirements:**

1. The ingestion pipeline splits a committed corpus of synthetic product documentation into overlapping chunks with metadata (`doc_id`, `section`, `chunk_id`) and persists a local searchable index. [Evidence: Ingestion script, synthetic docs and local index]

2. The retrieval module queries the local index, ranks top-k relevant chunks with similarity scores and applies a relevance threshold returning an explicit insufficient-context signal when none qualify. [Evidence: Retrieval module, ranking and threshold logic]

3. The response generator grounds answers exclusively in retrieved chunks using a local model runtime configured via environment variables, returning schema-validated JSON with `answer`, `citations` and `confidence`. [Evidence: Generator module, `.env.example` and output schema]

4. The tool orchestration integrates document search, version lookup and section lookup tools inside a bounded step loop with retry backoff and conversation memory across follow-up turns. [Evidence: Tool registry, loop guard, memory and retry code]

5. The input and output guardrails block prompt-injection attempts, enforce citation verification against retrieved chunk IDs and refuse unsupported claims outside the documentation corpus. [Evidence: Guardrail module and citation check logic]

6. The structured trace logs record query ID, retrieved chunk IDs, scores, tool calls, latency, guardrail decisions and final status for every executed query. [Evidence: Trace logger and committed sample trace file]

7. The automated tests verify chunking overlap, retrieval ranking, insufficient-context refusal, citation schema validity, guardrail injection blocking and retry behavior using deterministic test fixtures. [Evidence: Automated test suite files and fixtures]

8. The evaluation script tests at least 20 labeled documentation questions (including unanswerable and adversarial prompts) and commits an evaluation summary with retrieval and citation accuracy metrics. [Evidence: Evaluation dataset, script and committed report]

9. The README documents RAG architecture, index build command, query execution command, test and evaluation commands and a confirmation that no hosted model service is required. [Evidence: README architecture, run and testing sections]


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

**Project ID:** CYB-01-T6

**Difficulty Tier:** Beginner

**Title:** HR Employee Portal Log Audit Script

**Overview:** HR operations teams reviewing portal access logs manually miss repeated failed logins, off-hours access and weak password patterns. Build a local command-line audit script for synthetic HR Employee Portal logs that parses entries, applies detection rules and writes a structured findings summary.

**Tech Stack / Tools (recommended):**

- **Core:** Python, Linux command line
- **Alternatives allowed:**
    - Programming / scripting language: Bash, PowerShell

**Requirements:**

1. The script accepts a log file path argument via the command line, handles missing or unreadable files with a non-zero exit message and parses structured log lines without crashing on malformed entries. [Evidence: CLI argument parsing and file error handling]

2. The script implements at least three audit checks with explicit thresholds: repeated failed logins (5 or more per account), off-hours access attempts (outside 08:00–18:00 UTC) and admin-role access events. [Evidence: Detection rule functions and threshold constants]

3. The repository includes a committed synthetic HR portal log file containing normal traffic, malformed lines and records triggering each implemented audit rule. [Evidence: Synthetic log file and sample entries]

4. The script writes a committed audit summary report listing Total Lines Processed, Malformed Lines Skipped, Findings by Rule, Flagged Accounts and Recommended Actions. [Evidence: Committed report file and report-generation code]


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

**Project ID:** CYB-02-T1

**Difficulty Tier:** Intermediate

**Title:** Online Retail Platform Vulnerability Remediation

**Overview:** Small e-commerce teams often ship web portals containing injection, broken authentication and unsafe output vulnerabilities without documenting fixes. Build a locally developed Online Retail Platform demonstration in both vulnerable and remediated versions, accompanied by a structured report cataloging every flaw and fix.

**Tech Stack / Tools (recommended):**

- **Core:** Python, Node.js + Express (locally developed vulnerable app), security remediation
- **Alternatives allowed:**
    - Programming / scripting language: Bash, PowerShell
    - Demo application framework: Python + Flask, Python + Django

**Requirements:**

1. The repository contains two separate directories, `vulnerable-version/` and `fixed-version/`, each holding a complete locally runnable Online Retail Platform demonstration app using synthetic data. [Evidence: Top-level `vulnerable-version/` and `fixed-version/` directories]

2. The `vulnerable-version/` directory demonstrates four distinct flaws: SQL injection in product search, unescaped output allowing cross-site scripting, plaintext password storage, and missing ownership checks. [Evidence: Vulnerable route handlers, templates and auth code]

3. The `fixed-version/` directory remediates each flaw using parameterized queries, output escaping or encoding, salted password hashing and server-side ownership or authorization verification. [Evidence: Fixed route handlers, templates and auth middleware]

4. The repository includes `FLAWS.md` documenting each vulnerability's identifier, severity, location in `vulnerable-version/`, security impact, proof-of-concept description and corresponding fix in `fixed-version/`. [Evidence: `FLAWS.md` sections and file references]

5. The README documents local startup commands for both versions, confirms all testing uses local synthetic data only and warns never to expose the vulnerable version publicly. [Evidence: README run instructions and safety notice]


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

**Project ID:** CYB-03-T2

**Difficulty Tier:** Advanced

**Title:** Internet Banking Log Detection Automation

**Overview:** Security analysts monitoring banking portals need automated alert scripts rather than manual spreadsheet reviews to spot brute-force attempts and anomalous transfers. Build a local log analysis and detection automation tool for synthetic Internet Banking Portal logs implementing configurable rules, thresholds and alert summaries.

**Tech Stack / Tools (recommended):**

- **Core:** Python, Linux command line, log analysis, detection automation
- **Alternatives allowed:**
    - Programming / scripting language: Bash, PowerShell

**Requirements:**

1. The tool reads log file paths and rule thresholds from a configuration file or CLI flags, validating missing files and malformed entries with summary error counts. [Evidence: Config loader, CLI parser and error handlers]

2. The detection logic implements four rules: brute-force (5+ failures in 5 minutes), impossible travel (2 countries within 60 minutes), high-value transfer spike (3+ transfers >=10,000 in 1 hour) and privilege escalation (any role-change or admin 403 event). [Evidence: Detection rule modules and threshold settings]

3. The alert record schema includes structured fields: `alert_id`, `timestamp`, `rule_name`, `severity`, `account_id`, `source_ip`, `evidence_count` and `recommended_action`. [Evidence: Alert schema and formatting code]

4. The repository includes a committed synthetic banking log generator and sample log dataset containing benign events alongside scripted attack scenarios triggering all four rules. [Evidence: Generator script and committed synthetic log file]

5. The tool exports committed alert output files in structured machine-readable format and a human-readable summary organized by Executive Summary, Alerts by Severity, Rule Breakdown and Tuning Notes. [Evidence: Committed alert output and summary report]

6. The README documents each detection rule, default threshold, false-positive considerations, CLI execution command and a statement confirming all logs are synthetic. [Evidence: README rules and usage sections]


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

**Project ID:** CYB-04-T3

**Difficulty Tier:** Advanced+

**Title:** SaaS Admin Dashboard Security Audit Pipeline

**Overview:** Product teams adding features to admin dashboards routinely overlook insecure code patterns and vulnerable third-party dependencies before release. Build a local SaaS Admin Dashboard demonstration paired with automated static analysis, dependency auditing, committed scan outputs and a prioritized triage report.

**Tech Stack / Tools (recommended):**

- **Core:** Python, Node.js + Express (locally developed demo app), static analysis, dependency audit, triage report
- **Alternatives allowed:**
    - Programming / scripting language: Bash, PowerShell
    - Demo application framework: Python + Flask, Python + Django

**Requirements:**

1. The repository contains a locally developed SaaS Admin Dashboard demonstration with synthetic tenant data, authentication routes and admin management endpoints serving as the scan target. [Evidence: Demo application source code and synthetic data]

2. The automated script or workflow executes static code analysis across the demo application directory and writes the full findings output to a committed report file. [Evidence: Audit script and committed static analysis output]

3. The same automation runs a dependency vulnerability audit against the project manifest and lockfile, saving the structured scan output inside the repository. [Evidence: Dependency audit command and committed output file]

4. The triage script or documented process normalizes findings from both scans into a unified table containing `finding_id`, `source`, `severity`, `location`, `issue_summary` and `disposition`. [Evidence: Triage script or committed unified findings table]

5. The repository includes a committed triage report separating Findings Summary, True Positives to Fix, Accepted Risks or False Positives and Remediation Priorities with severity ratings. [Evidence: Committed triage report headings and entries]

6. The repository documents code or dependency fixes for at least two identified high- or medium-severity issues alongside before-and-after verification references. [Evidence: Fixed source or manifest changes and notes]

7. The README documents local commands to run static analysis, dependency auditing and report generation without paid accounts or external infrastructure. [Evidence: README audit execution section]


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

### project 5

**Project ID:** CYB-05-T4

**Difficulty Tier:** Expert

**Title:** Payments Merchant Portal Threat Model & Hardening

**Overview:** Payment teams releasing merchant dashboards without structured threat modeling leave payout changes, webhook handlers and API keys exposed to architectural attacks. Build a local Payments Merchant Portal service accompanied by a data-flow diagram, STRIDE threat model table and implemented secure-design mitigations.

**Tech Stack / Tools (recommended):**

- **Core:** Python, Node.js + Express (locally developed service), log analysis, static analysis, dependency audit, threat model (DFD + STRIDE), mitigation fixes
- **Alternatives allowed:**
    - Programming / scripting language: Bash, PowerShell
    - Demo application framework: Python + Flask, Python + Django

**Requirements:**

1. The repository contains a locally developed Payments Merchant Portal service managing synthetic merchant profiles, payout destinations, API key metadata and webhook settings with role-based endpoints. [Evidence: Service source code, routes and synthetic data]

2. The repository contains a committed threat model document featuring a Data-Flow Diagram (DFD) marking external entities, processes, data stores, data flows and trust boundaries. [Evidence: Threat model doc and diagram file or markup]

3. The threat model includes a STRIDE table covering all six threat categories (Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service, Elevation of Privilege) with at least 12 specific threats. [Evidence: STRIDE table rows and category coverage]

4. The STRIDE table records `threat_id`, `component`, `category`, `likelihood`, `impact`, `risk_rating`, `mitigation_control` and exact repository location of the implemented control or backlog note. [Evidence: Threat table columns and file references]

5. The service implements at least four secure-design mitigations covering hashed secrets or API keys, signed webhook verification, server-side role/tenant authorization checks and security audit logging. [Evidence: Security middleware, hashing, webhook and logging code]

6. The rate limiting or request-size constraints and parameterized database queries protect exposed endpoints against abuse and injection flaws. [Evidence: Limiter config, body-size limits and query code]

7. The automated static analysis and dependency audit outputs are committed alongside a remediation summary mapping findings to risk ratings and applied fixes. [Evidence: Committed scan reports and summary doc]

8. The README documents the service setup, threat model location, mitigation map, security scan commands and a statement confirming all merchant records are synthetic. [Evidence: README security and setup sections]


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

### project 6

**Project ID:** CYB-06-T5

**Difficulty Tier:** Capstone

**Title:** Cloud File-Sharing Portal Security Assessment

**Overview:** Organizations deploying internal file-sharing portals risk path traversal, broken share permissions and leaked tokens unless every security layer is verified systematically. Build a local Cloud File-Sharing Portal alongside a complete security assessment combining threat modeling, static and dependency audits, remediation fixes, automated regression tests and a final report.

**Tech Stack / Tools (recommended):**

- **Core:** Python, Node.js + Express (locally developed service), log analysis, static analysis, dependency audit, threat model (DFD + STRIDE), mitigation fixes, written assessment report, regression tests
- **Alternatives allowed:**
    - Programming / scripting language: Bash, PowerShell
    - Demo application framework: Python + Flask, Python + Django

**Requirements:**

1. The repository contains a locally developed Cloud File-Sharing Portal using synthetic data with user login, file upload, metadata listing, share-link management and role-restricted admin endpoints. [Evidence: Service source code, routes and synthetic fixtures]

2. The security controls enforce path normalization against traversal, file-type and size allowlists, hashed passwords, scoped ownership checks and expiring signed or random share tokens. [Evidence: Upload, download, auth and token handlers]

3. The repository contains a threat model documenting a Data-Flow Diagram with trust boundaries and a STRIDE table mapping at least 12 threats to specific portal components. [Evidence: Threat model document and DFD diagram]

4. The committed static analysis and dependency audit reports document automated security scans executed locally against the portal source code and manifest files. [Evidence: Committed scan output files]

5. The security audit logging records authentication failures, share-link creations, permission denials and admin actions with timestamps, actor IDs and target resource identifiers. [Evidence: Audit logger code and sample log output]

6. The automated security regression tests cover path traversal rejection, disallowed file upload rejection, unauthorized cross-user file access (403) and expired share-token denial. [Evidence: Regression test suite files and assertions]

7. The repository commits a test execution report summarizing regression test counts, passed cases and any residual skips or known limitations. [Evidence: Committed test output file]

8. The repository contains a formal written assessment report with Executive Summary, Scope and Methodology, Threat Model Summary, Findings Table, Remediations Applied, Residual Risks and Regression Evidence. [Evidence: Assessment report headings and content]

9. The README provides local startup instructions, scan and regression-test commands, report links and an explicit notice restricting all testing to this local synthetic environment. [Evidence: README setup, testing and safety notice]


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

**Project ID:** MOB-01-T6

**Difficulty Tier:** Beginner

**Title:** Expense Reporting Single-Screen App

**Overview:** Employees tracking small out-of-pocket expenses on the go often forget receipts and totals before submitting reimbursement claims. Build a single-screen mobile Expense Reporting app using local component state that lets users add, view, edit and delete individual expense records without any backend or external storage.

**Tech Stack / Tools (recommended):**

- **Core:** React Native + Expo, local state
- **Alternatives allowed:**
    - Mobile development framework: Flutter

**Requirements:**

1. The application renders one main screen displaying a scrollable list of expense entries, a running total amount and controls to add, edit and delete entries. [Evidence: Main screen file, list component and action handlers]

2. The local state manages one entity named Expense with fields `id`, `title`, `category`, `amount` and `date`, using no related entities or external database. [Evidence: Entity type definition and local state initialization]

3. The form validation ensures `title` and `category` are non-empty, `amount` is a positive number and `date` is provided, showing inline error text for invalid submissions. [Evidence: Input validation logic and error message display]

4. The app updates the displayed list and computed expense total immediately after every add, edit or delete action without requiring manual screen refreshes. [Evidence: State update handlers and total calculation code]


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

**Project ID:** MOB-02-T1

**Difficulty Tier:** Intermediate

**Title:** Fitness and Wellness Multi-Screen Tracker

**Overview:** Everyday fitness enthusiasts lose track of workouts and hydration goals when exercises and reference tips live in separate places. Build a multi-screen mobile Fitness & Wellness Tracker with screen navigation, workout logging and live wellness reference data fetched from one free public API.

**Tech Stack / Tools (recommended):**

- **Core:** React Native + Expo, local state, multiple screens with navigation, API data
- **Alternatives allowed:**
    - Mobile development framework: Flutter

**Requirements:**

1. The application configures navigation across at least three screens: Home Summary, Workout Catalog and Workout Detail, with accessible back navigation and clear screen titles. [Evidence: Navigator config and screen components]

2. The app fetches wellness or exercise reference items from one free public external API without hardcoded API keys and displays loading, success and error states. [Evidence: Network client module and UI state branches]

3. The Workout Catalog screen supports searching or filtering fetched items by category or keyword and displays an empty-state message when no entries match. [Evidence: Search input handler, filter logic and empty view]

4. The Workout Detail screen displays item metadata and allows logging a completed session in local state, updating the Home Summary counts synchronously. [Evidence: Detail screen, log handler and summary view]

5. The README documents the free public API category used, offline error behavior, selected mobile framework and steps to launch locally on an emulator or device. [Evidence: README API and local launch sections]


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

**Project ID:** MOB-03-T2

**Difficulty Tier:** Advanced

**Title:** Delivery Tracker Mobile App

**Overview:** Couriers and recipients need mobile apps that remember login state, fetch delivery data, persist stop updates locally and stay organized across multiple views. Build a mobile Delivery Tracker featuring login, public API fetching, centralized state, local storage and multi-screen stop tracking.

**Tech Stack / Tools (recommended):**

- **Core:** React Native + Expo, multiple screens with navigation, API data, local storage, local state, state management, login flow
- **Alternatives allowed:**
    - Mobile development framework: Flutter

**Requirements:**

1. The application defines a login screen with email and password validation that blocks unauthenticated entry to protected screens and provides a sign-out action clearing session state. [Evidence: Login screen, validation code and auth navigation guard]

2. The centralized state management tracks authenticated user info, delivery assignments, active status filters and loading or error indicators across all screens. [Evidence: Store, provider or state-management modules]

3. The persistent local storage saves the delivery list and user session preferences on the device so status edits remain visible after restarting the application. [Evidence: Local storage read/write helper modules]

4. The Deliveries screen fetches at least 10 delivery records from a free public API with loading, empty and error fallbacks, plus status filters (`pending`, `in_transit`, `delivered`) and recipient or tracking-code search. [Evidence: API fetch helper, fallback UI and list screen]

5. The Delivery Detail screen displays address, package notes, scheduled window and controls updating stop status with immediate state and local storage persistence. [Evidence: Detail screen and status update handler]

6. The README documents demo login credentials for synthetic testing, local storage keys used, architecture overview and commands to run the app locally. [Evidence: README auth, storage and run sections]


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

**Project ID:** MOB-04-T3

**Difficulty Tier:** Advanced+

**Title:** Field Service Offline-First Scheduler

**Overview:** Field technicians repairing equipment inside basements and remote sites lose job updates whenever mobile connectivity drops mid-visit. Build a mobile Field Service Scheduler with login, persistent local storage, network-status detection, an offline action queue with retry logic and a camera or location capture feature.

**Tech Stack / Tools (recommended):**

- **Core:** React Native + Expo, multiple screens with navigation, API data, local storage, state management, login flow, offline queue with retry, network-status detection, camera or location access
- **Alternatives allowed:**
    - Mobile development framework: Flutter

**Requirements:**

1. The app provides authenticated multi-screen navigation covering Job List, Job Detail, Sync Queue and Login, protecting job views behind session state. [Evidence: Navigator config, auth guard and screen modules]

2. The network-status detection monitors connectivity changes and displays a visible offline banner whenever the device loses connection while keeping cached job records accessible. [Evidence: Connectivity listener module and banner UI]

3. The offline action queue persists pending job status edits and inspection notes locally whenever offline, storing unique action IDs, timestamps, payload data and retry counts. [Evidence: Queue manager module and local storage calls]

4. The queue synchronization replays queued actions sequentially upon reconnection using bounded exponential backoff retry logic and marks permanently failed items for manual retry. [Evidence: Sync worker, backoff logic and retry state]

5. The Job Detail screen integrates a device capability—either camera photo capture or GPS location tagging—requesting runtime permissions and handling denied permissions gracefully. [Evidence: Permission request code and camera or location handler]

6. The Sync Queue screen lists queued, synced and failed actions with manual retry and clear controls so technicians can inspect pending field updates. [Evidence: Sync Queue screen and action handlers]

7. The README documents permission usage, offline queue schema, retry cap configuration, local backend or mock setup and emulator testing steps. [Evidence: README offline, permissions and testing sections]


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

### project 5

**Project ID:** MOB-05-T4

**Difficulty Tier:** Expert

**Title:** Real-Time Team Messaging Mobile App

**Overview:** Distributed project teams rely on responsive messaging apps that protect auth tokens, deliver live messages and notify members immediately when channels update. Build a mobile Team Messaging app featuring secure token storage, offline queueing, real-time channel updates and local notification alerts.

**Tech Stack / Tools (recommended):**

- **Core:** React Native + Expo, multiple screens with navigation, API data, local storage, state management, login flow, offline queue with retry, network-status detection, local notifications, real-time updates, secure token storage
- **Alternatives allowed:**
    - Mobile development framework: Flutter

**Requirements:**

1. The authentication stores session or access tokens using encrypted device secure storage rather than plain local storage, deleting stored tokens completely on logout. [Evidence: Secure storage wrapper and logout handler]

2. The multi-screen navigation connects Login, Channel List, Conversation Thread and Notification Settings screens with centralized state managing channels, messages and unread counts. [Evidence: Router setup, state store and screen modules]

3. The real-time client connects to a configurable messaging endpoint, subscribes to active channels, appends incoming messages live and handles reconnection with backoff on drops. [Evidence: Real-time client module and reconnect logic]

4. The outbound messages created while offline enter a persisted retry queue displaying pending status indicators until transmitted successfully after connectivity returns. [Evidence: Outbound queue module and status indicator UI]

5. The local notifications trigger for incoming messages when enabled in Notification Settings, handling runtime notification permissions and gracefully degrading when denied. [Evidence: Notification service, permission check and settings screen]

6. The conversation threads support sending text messages, displaying sender timestamps and grouping messages by date with empty and loading state indicators. [Evidence: Thread screen, composer input and date grouping logic]

7. The automated unit tests verify token storage lifecycle calls, offline queue retry state transitions and message grouping logic with committed test output. [Evidence: Test suite files and committed test summary]

8. The README documents secure token storage usage, real-time endpoint configuration via environment variables, notification permission testing and local run commands. [Evidence: README configuration, security and run sections]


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

### project 6

**Project ID:** MOB-06-T5

**Difficulty Tier:** Capstone

**Title:** Healthcare Appointments Full Mobile Platform

**Overview:** Patients scheduling clinic visits expect reliable mobile apps with secure sign-in, offline access to booked visits, timely reminders and verified backend integration. Build a complete Healthcare Appointments mobile platform connected to a local companion backend with tests, notifications, real-time status updates and release build configuration.

**Tech Stack / Tools (recommended):**

- **Core:** React Native + Expo, multiple screens with navigation, API data, local storage, state management, login flow, offline queue with retry, network-status detection, camera or location access, local notifications, real-time updates, secure token storage, backend connection, tests, release configuration
- **Alternatives allowed:**
    - Mobile development framework: Flutter

**Requirements:**

1. The repository includes both the mobile application and a local companion backend API serving synthetic doctor profiles, appointment slots and booking endpoints with authentication. [Evidence: Mobile app directory, backend routes and synthetic data]

2. The authentication stores tokens in encrypted device secure storage, attaches credentials to backend requests and handles expired or unauthorized (401) responses by redirecting to login. [Evidence: Secure token helper and API interceptor]

3. The multi-screen navigation connects Login, Doctor Directory, Booking Form, My Appointments, Clinic Map/Info and Settings screens backed by centralized state. [Evidence: Navigator configuration, state store and screen files]

4. The offline support caches viewed doctors and booked appointments locally, detects connectivity loss and queues booking or cancellation actions with bounded retry on reconnection. [Evidence: Cache helper, connectivity listener and retry queue]

5. The app schedules local appointment reminder notifications and listens for real-time appointment status updates from the companion backend when online. [Evidence: Notification helper and real-time subscription client]

6. The Booking Form validates doctor selection, future date/time slot, visit reason and contact phone number before submission, displaying clear inline validation errors. [Evidence: Form validation schema and inline error markup]

7. The automated tests cover mobile validation, offline queue behavior, auth state transitions and companion backend API route responses with a committed test summary report. [Evidence: Test files and committed test report]

8. The release configuration files specify app name, bundle/package identifier, version number, build profiles, permissions list and environment variable separation without embedded secrets. [Evidence: Release config files and `.env.example`]

9. The README documents backend startup, mobile local launch, test execution, release build preparation steps and a notice confirming all clinic and patient data is synthetic. [Evidence: README setup, testing, release and privacy sections]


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

**Project ID:** DOP-01-T6

**Difficulty Tier:** Beginner

**Title:** Containerized Appointment Booking Service

**Overview:** Developers handing off a booking service often hit mismatched runtime versions and missing dependency errors on teammate laptops. Build a minimal synthetic Appointment Booking web service and containerize it locally so anyone can build, configure and run the service reproducibly without cloud accounts.

**Tech Stack / Tools (recommended):**

- **Core:** Docker
- **Alternatives allowed:**
    - Containerization: Podman

**Requirements:**

1. The repository contains a minimal runnable Appointment Booking API service exposing `GET /health` (200) and `GET /api/appointments` (200) returning synthetic booking records. [Evidence: Service source code and route handlers]

2. The container build file defines an explicit base image tag (not `latest`), dependency installation, application copy, non-root user, exposed port and startup command. [Evidence: Containerfile instructions and user directive]

3. The container ignore file excludes unnecessary local files such as dependency folders, version control metadata, logs and environment secret files from the build context. [Evidence: Container ignore configuration file]

4. The README documents exact local build, run, port-mapping and health-check commands plus `.env.example` listing configurable runtime variables without secrets. [Evidence: README container commands and `.env.example`]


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

**Project ID:** DOP-02-T1

**Difficulty Tier:** Intermediate

**Title:** Inventory Service Compose and CI Pipeline

**Overview:** Teams maintaining containerized inventory services risk shipping broken builds when linting, testing and image compilation happen only on individual laptops. Build a local multi-container Inventory Service setup paired with an automated continuous integration workflow validating lint, tests and container builds.

**Tech Stack / Tools (recommended):**

- **Core:** Docker, Docker Compose, GitHub Actions pipeline (lint, test, build)
- **Alternatives allowed:**
    - Containerization: Podman
    - Container orchestration: Podman Compose
    - No approved alternative currently listed: CI pipeline

**Requirements:**

1. The repository contains a runnable Inventory Service API with automated unit tests, a lint script and container build configuration using a pinned base image and non-root user. [Evidence: Service code, test files, lint config and Containerfile]

2. The multi-container compose file defines the API service and a database service connected on a dedicated internal network with persistent volume storage and health checks. [Evidence: Compose YAML services, networks, volumes and healthcheck]

3. The continuous integration workflow triggers on pushes and pull requests and runs distinct stages for dependency installation, linting, automated tests and container image build. [Evidence: CI workflow YAML file and job steps]

4. The environment variables for service port and database connection are referenced from `.env.example` without hardcoded passwords or credentials committed to the repository. [Evidence: `.env.example` and compose variable references]

5. The README documents local multi-container startup, shutdown, test and lint commands, CI workflow stages and confirmation that no cloud account is required. [Evidence: README local orchestration and CI sections]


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

**Project ID:** DOP-03-T2

**Difficulty Tier:** Advanced

**Title:** Invoice Service Local Infrastructure as Code

**Overview:** Manual container setup commands drift across developer machines and make recreating local invoice service environments error-prone. Build a local Invoice Service deployment combining container orchestration, CI verification and declarative Infrastructure as Code provisioning local container networks, volumes and services without cloud credentials.

**Tech Stack / Tools (recommended):**

- **Core:** Docker, Docker Compose, GitHub Actions pipeline (lint, test, build), Terraform (Docker provider on local Docker), automated deploy
- **Alternatives allowed:**
    - Containerization: Podman
    - Container orchestration: Podman Compose
    - Infrastructure as Code: OpenTofu
    - No approved alternative currently listed: CI pipeline

**Requirements:**

1. The repository contains an Invoice Service API with health endpoint, automated tests, linting configuration and hardened container build file using a pinned tag and non-root user. [Evidence: Service code, tests, lint config and Containerfile]

2. The declarative Infrastructure as Code files configure a local container provider, pull or build required images and declare an isolated network, persistent volume, database and API containers. [Evidence: IaC main, resource and provider config files]

3. The infrastructure definitions separate input variables, sensible defaults and outputs (service endpoint, container name, network name) with no hardcoded secrets in version control. [Evidence: IaC variables, outputs and example variable files]

4. The automated local deploy script runs formatting/validation checks and applies the infrastructure definition idempotently, plus a corresponding teardown command documented safely. [Evidence: Deploy script and validation commands]

5. The CI workflow executes linting, unit tests, container build and IaC syntax/validation checks on pushes and pull requests without requiring paid cloud credentials. [Evidence: CI workflow YAML and validation steps]

6. The README documents prerequisites, local deploy and teardown commands, state file ignore rules and architecture diagram or list of provisioned local resources. [Evidence: README IaC, deploy and architecture sections]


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

**Project ID:** DOP-04-T3

**Difficulty Tier:** Advanced+

**Title:** Learning Platform Secure Local Delivery Pipeline

**Overview:** Platforms moving from local dev to staging risk leaking credentials, mixing environment settings and deploying images with known high-severity vulnerabilities. Build a local Learning Platform delivery pipeline combining IaC, environment-specific configurations, secrets handling patterns and automated container image vulnerability scanning in CI.

**Tech Stack / Tools (recommended):**

- **Core:** Docker, Docker Compose, GitHub Actions pipeline (lint, test, build), Terraform (Docker provider on local Docker), automated deploy, secrets handling, environment-specific configs, image vulnerability scan in CI
- **Alternatives allowed:**
    - Containerization: Podman
    - Container orchestration: Podman Compose
    - Infrastructure as Code: OpenTofu
    - No approved alternative currently listed: CI pipeline, image vulnerability scanner

**Requirements:**

1. The repository contains a runnable Learning Platform API with health endpoint, unit tests, lint config and multi-stage or minimal non-root container build configuration. [Evidence: Service code, tests and Containerfile]

2. The environment-specific configuration files separate `dev` and `staging` settings (ports, replica counts, log levels, resource names) consumed dynamically by orchestration or IaC definitions. [Evidence: Environment variable files and config templates]

3. The secrets handling keeps all passwords, tokens and keys out of git via `.env.example`, ignore rules and runtime secret injection or file-based secret mounts. [Evidence: Ignore rules, `.env.example` and secret mount config]

4. The declarative local IaC definitions provision isolated networks, persistent volumes and environment-tagged containers parameterized by the active environment name. [Evidence: IaC resource, variable and output definitions]

5. The CI workflow adds an automated container image vulnerability scanning stage failing or flagging configured high/critical severity findings alongside lint, test and build stages. [Evidence: CI workflow YAML and scanner step]

6. The repository commits a sample image vulnerability scan output report documenting scanned image reference, severity counts and at least one remediation or suppression note. [Evidence: Committed scan report file]

7. The README documents switching between `dev` and `staging`, injecting local secrets safely, running image scans locally and executing IaC deploy and teardown. [Evidence: README environments, secrets and scan sections]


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

### project 5

**Project ID:** DOP-05-T4

**Difficulty Tier:** Expert

**Title:** Ticketing Service Zero-Downtime Local Deploy

**Overview:** High-traffic ticketing services drop active requests when deployments stop old containers before new versions pass health checks. Build a local Ticketing Service delivery setup combining IaC, secrets handling, CI vulnerability scanning and a blue-green or rolling deployment script featuring health verification and automatic rollback.

**Tech Stack / Tools (recommended):**

- **Core:** Docker, Docker Compose, GitHub Actions pipeline (lint, test, build), Terraform (Docker provider on local Docker), automated deploy, secrets handling, environment-specific configs, image vulnerability scan in CI, rolling or blue-green deploy script with health check and automatic rollback
- **Alternatives allowed:**
    - Containerization: Podman
    - Container orchestration: Podman Compose
    - Infrastructure as Code: OpenTofu
    - No approved alternative currently listed: CI pipeline, image vulnerability scanner, reverse proxy

**Requirements:**

1. The repository contains a Ticketing Service API exposing versioned `/health` and `/api/tickets` endpoints, unit tests, lint config and a hardened non-root container build file. [Evidence: Service code, versioned health endpoint and Containerfile]

2. The local reverse-proxy routing configuration directs traffic to the active service slot (`blue` or `green`) or upstream pool so cutover happens without restarting the entrypoint. [Evidence: Reverse-proxy config template and upstream definitions]

3. The deployment script launches the candidate version alongside the live version, polls the candidate health endpoint with retry limit and timeout, and switches traffic only after passing. [Evidence: Deploy script, health-check loop and switch command]

4. The automatic rollback logic catches failed health checks or smoke-test errors, restores routing to the previous healthy slot, stops the failed candidate and exits non-zero. [Evidence: Rollback branch in deploy script and error traps]

5. The environment-specific configs and local IaC definitions manage `dev` and `staging` networks, volumes, reverse-proxy service and secret-injection settings with no credentials committed. [Evidence: IaC files, env configs and `.env.example`]

6. The CI workflow runs linting, unit tests, container build, image vulnerability scanning and IaC/script syntax validation on every push and pull request. [Evidence: CI workflow YAML and validation jobs]

7. The repository commits a sample deployment and rollback log transcript demonstrating both a successful blue-green/rolling cutover and a simulated failed-health-check rollback. [Evidence: Committed deployment transcript file]

8. The README documents zero-downtime architecture, slot-switch mechanism, rollback trigger conditions, simulated failure command and local execution instructions without cloud dependencies. [Evidence: README deployment and rollback sections]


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

### project 6

**Project ID:** DOP-06-T5

**Difficulty Tier:** Capstone

**Title:** Online Store Full Local DevOps Platform

**Overview:** Production-ready storefronts depend on cohesive pipelines uniting reproducible builds, security scanning, declarative infrastructure, safe rollbacks and live observability. Build a complete local DevOps platform for a synthetic Online Store Service integrating full CI/CD, local IaC, secrets handling, zero-downtime deploy with rollback and a local monitoring stack.

**Tech Stack / Tools (recommended):**

- **Core:** Docker, Docker Compose, GitHub Actions pipeline (lint, test, build), Terraform (Docker provider on local Docker), automated deploy, secrets handling, environment-specific configs, image vulnerability scan in CI, rolling or blue-green deploy script with health check and automatic rollback, local monitoring stack
- **Alternatives allowed:**
    - Containerization: Podman
    - Container orchestration: Podman Compose
    - Infrastructure as Code: OpenTofu
    - No approved alternative currently listed: CI pipeline, image vulnerability scanner, reverse proxy, monitoring stack

**Requirements:**

1. The repository contains a synthetic Online Store Service API exposing `/health`, `/ready`, `/metrics` and `/api/products` endpoints, automated tests and a hardened non-root multi-stage container build. [Evidence: Service code, metrics endpoint, tests and Containerfile]

2. The declarative local IaC definitions and environment-specific configs (`dev`, `staging`) provision isolated networks, persistent volumes, database, reverse proxy and application services without cloud accounts. [Evidence: IaC modules, env files and outputs]

3. The secrets management excludes credentials from version control via `.env.example`, ignore rules and runtime secret injection across application, database and monitoring services. [Evidence: Ignore rules, `.env.example` and secret references]

4. The local monitoring stack configuration collects service metrics from `/metrics`, defines retention and scrape intervals, and provisions at least one dashboard JSON covering requests, errors and latency. [Evidence: Metrics scraper config and dashboard JSON file]

5. The alerting rule definitions specify explicit thresholds for service downtime, elevated error rate and high latency with documented routing to a local receiver or log sink. [Evidence: Alert rules config file and threshold values]

6. The blue-green or rolling deployment script performs health and smoke checks against the candidate slot, switches reverse-proxy traffic on success and rolls back automatically on failure. [Evidence: Deploy script, smoke checks and rollback logic]

7. The full CI/CD workflow executes linting, unit tests, container build, image vulnerability scanning, IaC validation and deployment script checks on pushes and pull requests. [Evidence: CI/CD workflow YAML and job graph]

8. The committed operational artifacts include a sample image vulnerability scan output, a simulated rollback deployment log and an architecture diagram showing traffic and telemetry flows. [Evidence: Committed scan report, deploy log and diagram]

9. The README provides an architecture summary, local bring-up and teardown commands, monitoring dashboard access details, rollback test command and runbook steps for common incidents. [Evidence: README runbook, monitoring and setup sections]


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
