// Auto-generated from verified Internship_Project/Project Details/*.md (160 projects).
// Single source of truth for student dashboard project briefs across all 8 domains & 6 plans.

import type { FieldSlug, PlanDays } from "@/content/programProjects";
import type { ThemeCode } from "@/lib/dashboard/types";

export interface CatalogProjectEntry {
  code: string;
  themeCode: ThemeCode;
  tierOrder: number;
  title: string;
  overview: string;
  coreStack: string[];
  alternatives: string[];
  requirements: { id: string; text: string; evidence: string }[];
  deliverables: string[];
}

export const PROJECT_CATALOG: Record<
  FieldSlug,
  Record<PlanDays, CatalogProjectEntry[]>
> = {
  "full-stack-development": {
    "15": [
      {
        "code": "FSD-01-T1",
        "themeCode": "T1",
        "tierOrder": 1,
        "title": "Inventory Management System",
        "overview": "Small businesses often struggle to track their product stock and maintain accurate inventory records. Build a full-stack Inventory Management System that allows users to add, view, update and delete product records through a web interface connected to a REST API and database.",
        "coreStack": [
          "React",
          "Node.js + Express",
          "SQLite",
          "REST API"
        ],
        "alternatives": [
          "Frontend framework: Vue, Angular",
          "Backend framework: Python + FastAPI, Python + Django",
          "Database: PostgreSQL, MySQL"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The application provides a product management interface displaying product records with options to add, view, edit and delete individual products.",
            "evidence": "Frontend components, page implementations and UI event handlers"
          },
          {
            "id": "R2",
            "text": "The application stores one entity named Product with the fields `id`, `name`, `sku`, `category`, `quantity`, `unit_price` and `created_at`, with `id` as its unique identifier.",
            "evidence": "Database schema, initialization scripts and entity definitions"
          },
          {
            "id": "R3",
            "text": "The REST API implements `GET /api/products` (200), `GET /api/products/:id` (200 or 404), `POST /api/products` (201), `PUT /api/products/:id` (200 or 404) and `DELETE /api/products/:id` (200 or 404).",
            "evidence": "API route definitions, HTTP method handlers and response declarations"
          },
          {
            "id": "R4",
            "text": "The API validates product creation and updates: `name`, `sku` and `category` must be non-empty strings, `quantity` must be a non-negative integer, and `unit_price` must be a non-negative number. Invalid input returns 400 with an error message.",
            "evidence": "Validation functions, request handlers and API response definitions"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "FSD-02-T2",
        "themeCode": "T2",
        "tierOrder": 2,
        "title": "Invoice and Expense Management System",
        "overview": "Small businesses and independent professionals often struggle to manage invoices, track expenses and keep financial records organised across different transactions. Build a full-stack Invoice and Expense Management System that allows registered users to create accounts, securely log in, manage their own invoices and record expenses, with all records stored separately for each user.",
        "coreStack": [
          "React",
          "Node.js + Express",
          "SQLite",
          "REST API",
          "password hashing",
          "token-based authentication"
        ],
        "alternatives": [
          "Frontend framework: Vue, Angular",
          "Backend framework: Python + FastAPI, Python + Django",
          "Database: PostgreSQL, MySQL",
          "No approved alternative currently listed: Password hashing, token-based authentication"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The application provides registration and login interfaces with email and password fields, displaying authentication errors for invalid credentials and registration attempts using an existing email.",
            "evidence": "Frontend components, form handlers and authentication-related UI states"
          },
          {
            "id": "R2",
            "text": "The authentication implementation stores passwords as secure hashes and issues a token or session after successful login, with authentication middleware protecting user-specific API routes.",
            "evidence": "Password hashing functions, authentication handlers, middleware and session or token logic"
          },
          {
            "id": "R3",
            "text": "The REST API implements `POST /api/auth/register` (201), `POST /api/auth/login` (200), and `POST /api/auth/logout` (200), with defined request fields, response fields and error responses for invalid input or credentials.",
            "evidence": "API route definitions, request validation and response declarations"
          },
          {
            "id": "R4",
            "text": "The application provides authenticated interfaces to create, view, update and delete invoices and expenses, displaying only records belonging to the logged-in user.",
            "evidence": "Frontend components, authenticated event handlers and API integration"
          },
          {
            "id": "R5",
            "text": "The database stores Users, Invoices and Expenses with user ownership: Users have `id`, `name`, `email`, `password_hash`; Invoices have `id`, `user_id`, `invoice_number`, `client_name`, `amount`, `status`, `created_at`; Expenses have `id`, `user_id`, `description`, `category`, `amount`, `expense_date`.",
            "evidence": "Database schemas, entity definitions and persistence operations"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      }
    ],
    "30": [
      {
        "code": "FSD-01-T3",
        "themeCode": "T3",
        "tierOrder": 1,
        "title": "Learning Management Course Manager",
        "overview": "Training coordinators and learning administrators need a simple way to manage course information. Students build a Learning Management application that provides a course management interface, REST API and database persistence for creating, viewing, updating and deleting course records.",
        "coreStack": [
          "React",
          "Node.js + Express",
          "SQLite",
          "REST API"
        ],
        "alternatives": [
          "Frontend framework: Vue, Angular",
          "Backend framework: Python + FastAPI, Python + Django",
          "Database: PostgreSQL, MySQL"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The interface displays a course list showing ID, title, instructor, duration and level, with create, edit and delete form controls for title, description, instructor, duration and level.",
            "evidence": "Frontend list, form and action components"
          },
          {
            "id": "R2",
            "text": "The REST API exposes GET and POST `/api/courses` and GET, PUT and DELETE `/api/courses/:id` returning HTTP 200, 201 and 404 for matching or missing records.",
            "evidence": "API route definitions and status-code handling"
          },
          {
            "id": "R3",
            "text": "The database persists one Course entity containing `id`, `title`, `description`, `instructor`, `duration_hours` and `level` fields through create, read, update and delete operations.",
            "evidence": "Database schema, initialization scripts and data-access code"
          },
          {
            "id": "R4",
            "text": "The API validates request payloads and returns HTTP 400 when `title`, `description` or `instructor` is empty, `duration_hours` is non-positive, or `level` is outside the allowed enum.",
            "evidence": "Request validation logic and HTTP 400 responses"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "FSD-02-T4",
        "themeCode": "T4",
        "tierOrder": 2,
        "title": "Event Ticketing User Portal",
        "overview": "Event attendees need a secure way to manage their ticket information without accessing other users' records. Students build an Event Ticketing application with account registration, login and a personal ticket dashboard where each authenticated user can create and view their own event ticket records.",
        "coreStack": [
          "React",
          "Node.js + Express",
          "SQLite",
          "REST API",
          "login and signup",
          "password hashing",
          "token-based authentication"
        ],
        "alternatives": [
          "Frontend framework: Vue, Angular",
          "Backend framework: Python + FastAPI, Python + Django",
          "Database: PostgreSQL, MySQL",
          "No approved alternative currently listed: Password hashing, token-based authentication"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The interface provides registration, login and logout controls with email and password inputs, visible authentication error messages and a personal ticket dashboard showing event details.",
            "evidence": "Frontend auth forms, error states and dashboard components"
          },
          {
            "id": "R2",
            "text": "The authentication logic stores passwords using salted adaptive hashing and uses token-based or session-based verification to protect every personal ticket route.",
            "evidence": "Password hashing, verification and auth middleware code"
          },
          {
            "id": "R3",
            "text": "The auth API defines `POST /api/auth/register` (201, 409), `POST /api/auth/login` (200, 401) and `POST /api/auth/logout` (200) with documented request and response fields.",
            "evidence": "Auth route definitions and status-code handling"
          },
          {
            "id": "R4",
            "text": "The ticket API defines GET and POST `/api/tickets` (200, 201) and PUT and DELETE `/api/tickets/:id` (200, 403, 404), restricting every action to the authenticated owner.",
            "evidence": "Ticket route definitions and ownership authorization checks"
          },
          {
            "id": "R5",
            "text": "The database defines `Users` (`id`, `name`, `email`, `password_hash`) and `Tickets` (`id`, `user_id`, `event_name`, `venue`, `event_date`, `ticket_type`, `quantity`, `created_at`) linked by `user_id` with owner-scoped queries.",
            "evidence": "Database schema and owner-scoped query code"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      }
    ],
    "45": [
      {
        "code": "FSD-01-T2",
        "themeCode": "T2",
        "tierOrder": 1,
        "title": "Invoice & Expense Management System",
        "overview": "Freelancers and small business owners often lose track of unpaid invoices and scattered business expenses. Build a full-stack Invoice & Expense Management application that lets users create, view, update and delete financial entry records through a web interface connected to a REST API and database.",
        "coreStack": [
          "React",
          "Node.js + Express",
          "SQLite",
          "REST API"
        ],
        "alternatives": [
          "Frontend framework: Vue, Angular",
          "Backend framework: Python + FastAPI, Python + Django",
          "Database: PostgreSQL, MySQL"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The application provides a financial records interface displaying all invoice and expense entries with controls to add, view, edit and delete individual entries.",
            "evidence": "Frontend components, page implementations and UI event handlers"
          },
          {
            "id": "R2",
            "text": "The database stores one entity named `Entry` with the fields `id`, `title`, `entry_type`, `counterparty`, `amount`, `status`, `entry_date` and `created_at`, with `id` as its unique identifier and no relationships.",
            "evidence": "Database schema, initialization scripts and entity definitions"
          },
          {
            "id": "R3",
            "text": "The REST API implements `GET /api/entries` (200), `GET /api/entries/:id` (200 or 404), `POST /api/entries` (201), `PUT /api/entries/:id` (200 or 404) and `DELETE /api/entries/:id` (200 or 404).",
            "evidence": "API route definitions, HTTP method handlers and response declarations"
          },
          {
            "id": "R4",
            "text": "The API validates create and update requests: `title` and `counterparty` are non-empty strings, `entry_type` is `invoice` or `expense`, `amount` is a positive number, and `status` is `pending` or `paid`, returning 400 on invalid input.",
            "evidence": "Validation functions, request handlers and API error responses"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "FSD-02-T3",
        "themeCode": "T3",
        "tierOrder": 2,
        "title": "Learning Management Course Portal",
        "overview": "Instructors and independent learners need a private workspace to organize courses and track personal study progress without mixing records across accounts. Build a full-stack Learning Management portal with user registration, login and authenticated CRUD operations for each user's own courses and lessons.",
        "coreStack": [
          "React",
          "Node.js + Express",
          "SQLite",
          "REST API",
          "password hashing",
          "token-based authentication"
        ],
        "alternatives": [
          "Frontend framework: Vue, Angular",
          "Backend framework: Python + FastAPI, Python + Django",
          "Database: PostgreSQL, MySQL",
          "No approved alternative currently listed: Password hashing, token-based authentication"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The application provides registration and login views with email and password inputs, displaying error messages for invalid credentials or registration with an existing email address.",
            "evidence": "Frontend components, form handlers and authentication UI states"
          },
          {
            "id": "R2",
            "text": "The backend hashes passwords before storage, issues a token or session upon login, and applies authentication middleware to protect all course and lesson routes.",
            "evidence": "Password hashing utilities, authentication handlers and middleware"
          },
          {
            "id": "R3",
            "text": "The REST API implements `POST /api/auth/register` (201 or 409), `POST /api/auth/login` (200 or 401), and `POST /api/auth/logout` (200) with documented request and response fields.",
            "evidence": "Authentication route definitions and request-response handlers"
          },
          {
            "id": "R4",
            "text": "The authenticated interface lets users create, view, update and delete their own courses and lessons, restricting all displayed records to the signed-in account.",
            "evidence": "Frontend components, authenticated API calls and state handlers"
          },
          {
            "id": "R5",
            "text": "The database stores `Users` (`id`, `name`, `email`, `password_hash`), `Courses` (`id`, `user_id`, `title`, `category`, `status`, `created_at`) and `Lessons` (`id`, `course_id`, `user_id`, `title`, `duration_minutes`, `completed`) with ownership checks on every query.",
            "evidence": "Database schema, migration scripts and data-access queries"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "FSD-03-T4",
        "themeCode": "T4",
        "tierOrder": 3,
        "title": "Event Ticketing Management Platform",
        "overview": "Event organizers and attendees need separate permissions to manage published events while enriching event pages with live external data such as weather or location details. Build a full-stack Event Ticketing platform backed by a production-grade relational database, role-based access control and an integration with one free public external API.",
        "coreStack": [
          "React",
          "Node.js + Express",
          "REST API",
          "password hashing",
          "token-based authentication",
          "PostgreSQL",
          "user roles",
          "one external API"
        ],
        "alternatives": [
          "Frontend framework: Vue, Angular",
          "Backend framework: Python + FastAPI, Python + Django",
          "Database: MySQL",
          "No approved alternative currently listed: Password hashing, token-based authentication, user roles, external API integration"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The database uses a production-grade relational schema storing `Users` (`id`, `name`, `email`, `password_hash`, `role`), `Events` (`id`, `organizer_id`, `title`, `venue`, `event_date`, `capacity`, `ticket_price`) and `Bookings` (`id`, `event_id`, `user_id`, `quantity`, `status`, `created_at`) with foreign keys.",
            "evidence": "Relational database schema, migrations and connection configuration"
          },
          {
            "id": "R2",
            "text": "The authentication system assigns each user a role of `organizer` or `attendee`, and authorization middleware restricts event creation, editing and deletion routes exclusively to `organizer` accounts.",
            "evidence": "Role checks, authorization middleware and protected route handlers"
          },
          {
            "id": "R3",
            "text": "The REST API implements `GET /api/events` (200), `POST /api/events` (201 or 403), `PUT /api/events/:id` (200, 403 or 404), `DELETE /api/events/:id` (200, 403 or 404), `POST /api/events/:id/bookings` (201 or 400) and `GET /api/bookings/me` (200).",
            "evidence": "API route definitions, HTTP status handlers and validation logic"
          },
          {
            "id": "R4",
            "text": "The backend integrates one free public external API that requires no credit card, fetches supplemental venue or schedule information for an event, and handles upstream failure with a fallback response.",
            "evidence": "External API client module, timeout or error handling"
          },
          {
            "id": "R5",
            "text": "The frontend provides separate organizer and attendee views for creating or managing events, booking tickets, viewing personal bookings and displaying the supplemental external API data.",
            "evidence": "Frontend pages, role-aware navigation and API integration handlers"
          },
          {
            "id": "R6",
            "text": "The repository includes database initialization or migration files, seed scripts with synthetic events and roles, and `.env.example` documenting database and external API variables without secrets.",
            "evidence": "Migration files, seed scripts and committed `.env.example`"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      }
    ],
    "60": [
      {
        "code": "FSD-01-T4",
        "themeCode": "T4",
        "tierOrder": 1,
        "title": "Event Ticketing Management Application",
        "overview": "Independent event organizers often rely on scattered spreadsheets to track upcoming events, venues and ticket availability. Build a full-stack Event Ticketing application that lets users create, view, update and delete event records through a web interface connected to a REST API and database.",
        "coreStack": [
          "React",
          "Node.js + Express",
          "SQLite",
          "REST API"
        ],
        "alternatives": [
          "Frontend framework: Vue, Angular",
          "Backend framework: Python + FastAPI, Python + Django",
          "Database: PostgreSQL, MySQL"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The application provides an event management interface displaying all event records with controls to add, view, edit and delete individual events.",
            "evidence": "Frontend components, page implementations and UI event handlers"
          },
          {
            "id": "R2",
            "text": "The database stores one entity named `Event` with the fields `id`, `title`, `venue`, `event_date`, `capacity`, `ticket_price`, `status` and `created_at`, with `id` as its unique identifier and no relationships.",
            "evidence": "Database schema, initialization scripts and entity definitions"
          },
          {
            "id": "R3",
            "text": "The REST API implements `GET /api/events` (200), `GET /api/events/:id` (200 or 404), `POST /api/events` (201), `PUT /api/events/:id` (200 or 404) and `DELETE /api/events/:id` (200 or 404).",
            "evidence": "API route definitions, HTTP method handlers and response declarations"
          },
          {
            "id": "R4",
            "text": "The API validates create and update requests: `title` and `venue` are non-empty strings, `capacity` is a positive integer, `ticket_price` is non-negative, and `status` is `draft` or `published`, returning 400 on invalid input.",
            "evidence": "Validation functions, request handlers and API error responses"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "FSD-02-T5",
        "themeCode": "T5",
        "tierOrder": 2,
        "title": "Online Store Account Management Portal",
        "overview": "Independent merchants and customers need private accounts so product listings and personal orders remain separated across users. Build a full-stack Online Store portal with registration, login and authenticated CRUD operations for merchant products and customer orders.",
        "coreStack": [
          "React",
          "Node.js + Express",
          "SQLite",
          "REST API",
          "password hashing",
          "token-based authentication"
        ],
        "alternatives": [
          "Frontend framework: Vue, Angular",
          "Backend framework: Python + FastAPI, Python + Django",
          "Database: PostgreSQL, MySQL",
          "No approved alternative currently listed: Password hashing, token-based authentication"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The application provides registration and login views supporting merchant or customer accounts, displaying error messages for invalid credentials or duplicate email addresses.",
            "evidence": "Frontend components, form handlers and authentication UI states"
          },
          {
            "id": "R2",
            "text": "The backend hashes passwords before storage, issues a token or session upon login, and applies authentication middleware to protect all product and order routes.",
            "evidence": "Password hashing utilities, authentication handlers and middleware"
          },
          {
            "id": "R3",
            "text": "The REST API implements `POST /api/auth/register` (201/409), `POST /api/auth/login` (200/401), `POST /api/auth/logout` (200), `/api/products` CRUD (200/201/403/404), and `GET /api/orders`, `POST /api/orders`, `GET/DELETE /api/orders/:id` (200/201/400/403/404).",
            "evidence": "API route definitions, method handlers and status-code responses"
          },
          {
            "id": "R4",
            "text": "The authenticated interface lets merchants manage their own product listings and lets customers create, view and delete their own orders while enforcing `quantity <= stock`.",
            "evidence": "Frontend components, authenticated API calls and state handlers"
          },
          {
            "id": "R5",
            "text": "The database stores `Users` (`id`, `name`, `email`, `password_hash`, `account_type`), `Products` (`id`, `merchant_id`, `name`, `category`, `price`, `stock`) and `Orders` (`id`, `customer_id`, `product_id`, `customer_name`, `quantity`, `total_amount`, `status`, `created_at`) with ownership checks.",
            "evidence": "Database schema, migration scripts and data-access queries"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "FSD-03-T6",
        "themeCode": "T6",
        "tierOrder": 3,
        "title": "Appointment Booking Role-Based Platform",
        "overview": "Service clinics and studios need separate permissions for providers and clients while enriching booking pages with live external data such as holidays or timezone details. Build a full-stack Appointment Booking platform backed by a production-grade relational database, role-based access control and one free public external API.",
        "coreStack": [
          "React",
          "Node.js + Express",
          "REST API",
          "password hashing",
          "token-based authentication",
          "PostgreSQL",
          "user roles",
          "one external API"
        ],
        "alternatives": [
          "Frontend framework: Vue, Angular",
          "Backend framework: Python + FastAPI, Python + Django",
          "Database: MySQL",
          "No approved alternative currently listed: Password hashing, token-based authentication, user roles, external API integration"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The database uses a production-grade relational schema storing `Users` (`id`, `name`, `email`, `password_hash`, `role`), `Services` (`id`, `provider_id`, `title`, `duration_minutes`, `price`) and `Appointments` (`id`, `service_id`, `client_id`, `scheduled_at`, `status`, `notes`) with foreign keys.",
            "evidence": "Relational database schema, migrations and connection configuration"
          },
          {
            "id": "R2",
            "text": "The authentication system assigns each user a role of `provider` or `client`, and authorization middleware restricts service creation, editing and deletion routes exclusively to `provider` accounts.",
            "evidence": "Role checks, authorization middleware and protected route handlers"
          },
          {
            "id": "R3",
            "text": "The REST API implements `GET /api/services` (200), `POST /api/services` (201 or 403), `PUT /api/services/:id` (200, 403 or 404), `DELETE /api/services/:id` (200, 403 or 404) and `POST /api/appointments` (201 or 400).",
            "evidence": "API route definitions and status-code handlers"
          },
          {
            "id": "R4",
            "text": "The backend exposes `GET /api/appointments` returning all appointments for providers and only personal bookings for clients, plus `PATCH /api/appointments/:id/status` validating `confirmed`, `cancelled` or `completed` transitions.",
            "evidence": "Appointment query handlers and status validation logic"
          },
          {
            "id": "R5",
            "text": "The backend integrates one free public external API without requiring payment or a credit card, fetching supplemental timezone, holiday or weather data for appointment pages with fallback handling.",
            "evidence": "External API client module, route handler and error fallback"
          },
          {
            "id": "R6",
            "text": "The frontend provides role-aware views separating provider service-management controls from client booking screens, displaying external API data alongside loading and error states.",
            "evidence": "Frontend pages, conditional role rendering and API handlers"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      }
    ],
    "90": [
      {
        "code": "FSD-01-T5",
        "themeCode": "T5",
        "tierOrder": 1,
        "title": "Online Store Product Catalog",
        "overview": "Independent retailers struggle to keep product listings and stock quantities accurate across spreadsheets and manual notes. Build a full-stack Online Store product catalog that enables staff to create, view, update and delete store products through a web interface connected to an API and database.",
        "coreStack": [
          "React",
          "Node.js + Express",
          "SQLite",
          "REST API"
        ],
        "alternatives": [
          "Frontend framework: Vue, Angular",
          "Backend framework: Python + FastAPI, Python + Django",
          "Database: PostgreSQL, MySQL"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The application provides a product catalog interface displaying stored products with controls to add, view, edit and delete individual items.",
            "evidence": "Frontend components, page implementations and UI event handlers"
          },
          {
            "id": "R2",
            "text": "The database stores one entity named `Product` with fields `id`, `title`, `brand`, `category`, `sku`, `price`, `stock_count`, `availability_status` (`in_stock`, `out_of_stock` or `discontinued`) and `created_at`, enforcing unique `sku` with no relationships.",
            "evidence": "Database schema, initialization scripts and entity definitions"
          },
          {
            "id": "R3",
            "text": "The API implements `GET /api/products` (200), `GET /api/products/:id` (200 or 404), `POST /api/products` (201 or 409), `PUT /api/products/:id` (200, 404 or 409) and `DELETE /api/products/:id` (200 or 404).",
            "evidence": "API route definitions, HTTP method handlers and response declarations"
          },
          {
            "id": "R4",
            "text": "The API validates `title`, `brand`, `category` and `sku` as non-empty strings, `price` as non-negative, `stock_count` as a non-negative integer, `availability_status` against the allowed enum (400), and duplicate `sku` values (409).",
            "evidence": "Validation functions, request handlers and error responses"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "FSD-02-T6",
        "themeCode": "T6",
        "tierOrder": 2,
        "title": "Appointment Booking Web Application",
        "overview": "Service providers and clients need separate private accounts so appointment schedules do not mix across users. Build a full-stack Appointment Booking application supporting user registration, login and authenticated management of each user's own services and bookings.",
        "coreStack": [
          "React",
          "Node.js + Express",
          "SQLite",
          "REST API",
          "password hashing",
          "token-based authentication"
        ],
        "alternatives": [
          "Frontend framework: Vue, Angular",
          "Backend framework: Python + FastAPI, Python + Django",
          "Database: PostgreSQL, MySQL",
          "No approved alternative currently listed: Password hashing, token-based authentication"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The application provides registration and login views with email and password fields, displaying errors for invalid credentials and duplicate email registration attempts.",
            "evidence": "Frontend components, form handlers and authentication UI states"
          },
          {
            "id": "R2",
            "text": "The backend stores passwords as cryptographic hashes, issues a token or session on login, and enforces authentication middleware on all protected booking routes.",
            "evidence": "Password hashing utilities, authentication handlers and middleware"
          },
          {
            "id": "R3",
            "text": "The API implements `POST /api/auth/register` (201 or 409), `POST /api/auth/login` (200 or 401) and `POST /api/auth/logout` (200) with defined request fields and error responses.",
            "evidence": "Authentication route definitions and request-response handlers"
          },
          {
            "id": "R4",
            "text": "The authenticated interface lets users create, view, update and delete their own services and appointments, showing only records owned by the signed-in account.",
            "evidence": "Frontend components, authenticated API calls and UI handlers"
          },
          {
            "id": "R5",
            "text": "The database stores `Users` (`id`, `name`, `email`, `password_hash`), `Services` (`id`, `user_id`, `title`, `duration_minutes`, `price`) and `Appointments` (`id`, `user_id`, `service_id`, `client_name`, `scheduled_at`, `status`) with ownership filtering.",
            "evidence": "Database schema, migration scripts and data-access queries"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "FSD-03-T1",
        "themeCode": "T1",
        "tierOrder": 3,
        "title": "Role-Based Inventory Management Platform",
        "overview": "Growing retail teams need role-restricted stock controls and live reference data to prevent unauthorized inventory edits. Build a full-stack Inventory Management platform featuring role-based access control, relational persistence and one free public external API integration.",
        "coreStack": [
          "React",
          "Node.js + Express",
          "PostgreSQL",
          "REST API",
          "password hashing",
          "token-based authentication",
          "user roles",
          "external API integration"
        ],
        "alternatives": [
          "Frontend framework: Vue, Angular",
          "Backend framework: Python + FastAPI, Python + Django",
          "Database: MySQL",
          "No approved alternative currently listed: Password hashing, token-based authentication, user roles, external API integration"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The application supports registration, login and logout using hashed passwords and token- or session-based authentication, assigning each user a role of `admin` or `staff`.",
            "evidence": "Authentication routes, hashing utilities, role assignments and middleware"
          },
          {
            "id": "R2",
            "text": "The database defines relational tables for `Users`, `Categories`, `Products` and `StockMovements` with foreign-key constraints and an `updated_at` timestamp on inventory records.",
            "evidence": "Database schema files, migration scripts and table constraints"
          },
          {
            "id": "R3",
            "text": "The API enforces role-based access on `GET /api/products` (200), `POST /api/products` (201, admin only), `PUT /api/products/:id` (200, admin only), `DELETE /api/products/:id` (200, admin only) and `POST /api/movements` (201, staff or admin), returning 403 for unauthorized roles.",
            "evidence": "Route definitions, authorization middleware and status code handlers"
          },
          {
            "id": "R4",
            "text": "The backend integrates one free public external API to enrich inventory records with supplementary reference data and returns a 502 error payload if the upstream request fails.",
            "evidence": "External API client module, error handling and route integration"
          },
          {
            "id": "R5",
            "text": "The frontend renders role-aware navigation and actions, displaying create, edit and delete product controls only for admins while letting staff record stock movements.",
            "evidence": "Frontend components, role checks and API integration handlers"
          },
          {
            "id": "R6",
            "text": "The repository includes a `.env.example` documenting the database connection string, authentication secret and external API base URL without real credentials.",
            "evidence": "Environment example file and configuration loader"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "FSD-04-T2",
        "themeCode": "T2",
        "tierOrder": 4,
        "title": "Invoice & Expense Management Platform",
        "overview": "Finance teams handling hundreds of monthly invoices and receipts need fast search, structured pagination and secure receipt uploads alongside role-based access. Build a full-stack Invoice & Expense Management platform with indexed relational queries, filtering, pagination and validated file attachments.",
        "coreStack": [
          "React",
          "Node.js + Express",
          "PostgreSQL",
          "REST API",
          "password hashing",
          "token-based authentication",
          "user roles",
          "external API integration",
          "database indexes",
          "pagination and search",
          "file upload validation"
        ],
        "alternatives": [
          "Frontend framework: Vue, Angular",
          "Backend framework: Python + FastAPI, Python + Django",
          "Database: MySQL",
          "No approved alternative currently listed: Password hashing, token-based authentication, user roles, external API integration, database indexes, pagination and search, file upload validation"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The application implements hashed-password authentication and role-based access for `admin` and `member` accounts, restricting deletion and approval routes to admins while scoping member reads to owned records.",
            "evidence": "Auth handlers, role middleware and ownership query filters"
          },
          {
            "id": "R2",
            "text": "The database defines relational tables for `Users`, `Invoices`, `Expenses` and `Attachments` with foreign keys and explicit indexes on `user_id`, `status` and date columns.",
            "evidence": "Database schema, migration files and index definitions"
          },
          {
            "id": "R3",
            "text": "The API implements `GET /api/invoices` and `GET /api/expenses` supporting `search`, `status`, `from_date`, `to_date`, `page` and `limit` query parameters, returning paginated `items`, `total`, `page` and `total_pages`.",
            "evidence": "Route handlers, query builders and pagination response objects"
          },
          {
            "id": "R4",
            "text": "The API implements `POST /api/expenses/:id/receipt` (201) accepting file uploads validated for allowed MIME types (`application/pdf`, `image/png`, `image/jpeg`) and maximum size 5 MB, returning 400 or 413 otherwise.",
            "evidence": "Upload route, MIME validation logic and size limit checks"
          },
          {
            "id": "R5",
            "text": "The backend enriches invoice views with one free public external API and stores the external base URL, database URL and upload directory configuration in `.env.example` without secrets.",
            "evidence": "External client module, configuration loader and environment example file"
          },
          {
            "id": "R6",
            "text": "The frontend provides search inputs, status filters, date-range selectors, pagination controls and receipt upload forms displaying validation errors and uploaded attachment links.",
            "evidence": "Frontend components, filter state handlers and upload UI"
          },
          {
            "id": "R7",
            "text": "The repository includes a seed script creating at least 120 synthetic invoice and expense records so pagination and search behavior are verifiable from the code.",
            "evidence": "Seed script files and README setup instructions"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      }
    ],
    "180": [
      {
        "code": "FSD-01-T6",
        "themeCode": "T6",
        "tierOrder": 1,
        "title": "Appointment Booking System",
        "overview": "Small clinics, studios and service providers often rely on manual messages to track client bookings, causing double bookings and missed appointments. Build a full-stack Appointment Booking System that lets staff add, view, update and delete appointment records through a web interface connected to a REST API and database.",
        "coreStack": [
          "React",
          "Node.js + Express",
          "SQLite",
          "REST API"
        ],
        "alternatives": [
          "Frontend framework: Vue, Angular",
          "Backend framework: Python + FastAPI, Python + Django",
          "Database: PostgreSQL, MySQL"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The application provides an appointment management interface displaying appointment records with controls to add, view, edit and delete individual appointments.",
            "evidence": "Frontend components, page views and UI event handlers"
          },
          {
            "id": "R2",
            "text": "The database stores one entity named Appointment with fields `id`, `client_name`, `service_type`, `appointment_date`, `time_slot`, `status` and `notes`, with `id` as its unique identifier and no related entities.",
            "evidence": "Database schema, initialization scripts and entity definitions"
          },
          {
            "id": "R3",
            "text": "The REST API implements `GET /api/appointments` (200), `GET /api/appointments/:id` (200 or 404), `POST /api/appointments` (201), `PUT /api/appointments/:id` (200 or 404) and `DELETE /api/appointments/:id` (200 or 404).",
            "evidence": "API route definitions, HTTP handlers and response status codes"
          },
          {
            "id": "R4",
            "text": "The API validates appointment creation and updates: `client_name`, `service_type`, `appointment_date` and `time_slot` are non-empty strings, `status` is `scheduled`, `completed` or `cancelled`, and invalid input returns 400 with an error message.",
            "evidence": "Validation logic, request handlers and error response definitions"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "FSD-02-T1",
        "themeCode": "T1",
        "tierOrder": 2,
        "title": "Inventory Management System",
        "overview": "Small retail teams and warehouse operators struggle to keep stock records separated by account and protected from unauthorized edits. Build a full-stack Inventory Management System with registration, login and user-owned inventory management so each authenticated user can track only their own products and stock adjustments.",
        "coreStack": [
          "React",
          "Node.js + Express",
          "SQLite",
          "REST API",
          "password hashing",
          "token-based authentication"
        ],
        "alternatives": [
          "Frontend framework: Vue, Angular",
          "Backend framework: Python + FastAPI, Python + Django",
          "Database: PostgreSQL, MySQL",
          "No approved alternative currently listed: Password hashing, token-based authentication"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The application provides registration and login screens with email and password inputs, displaying error messages for invalid credentials and duplicate email registration attempts.",
            "evidence": "Frontend auth components, form handlers and error states"
          },
          {
            "id": "R2",
            "text": "The backend hashes stored passwords, issues a token or session on login, and applies authentication middleware rejecting unauthenticated requests to protected routes with status 401.",
            "evidence": "Password hashing code, login handlers and auth middleware"
          },
          {
            "id": "R3",
            "text": "The REST API implements `POST /api/auth/register` (201), `POST /api/auth/login` (200) and `POST /api/auth/logout` (200), returning defined request errors with status 400 or 401 on invalid input.",
            "evidence": "Auth route definitions, validation handlers and response declarations"
          },
          {
            "id": "R4",
            "text": "The authenticated interface provides controls to create, view, update and delete product items, displaying only inventory records owned by the signed-in user.",
            "evidence": "Protected frontend views, event handlers and API integration"
          },
          {
            "id": "R5",
            "text": "The database defines Users (`id`, `name`, `email`, `password_hash`) and Products (`id`, `user_id`, `name`, `sku`, `category`, `quantity`, `unit_price`, `updated_at`), scoping product queries by `user_id`.",
            "evidence": "Database schema, entity definitions and scoped query code"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "FSD-03-T2",
        "themeCode": "T2",
        "tierOrder": 3,
        "title": "Invoice and Expense Management System",
        "overview": "Growing agencies need role-based controls to separate financial approvals from everyday expense entry while referencing current currency rates. Build a full-stack Invoice and Expense Management System backed by a production-grade relational database, distinct user roles and one free public external API for currency conversion reference.",
        "coreStack": [
          "React",
          "Node.js + Express",
          "PostgreSQL",
          "REST API",
          "password hashing",
          "token-based authentication",
          "role-based access control",
          "external public API"
        ],
        "alternatives": [
          "Frontend framework: Vue, Angular",
          "Backend framework: Python + FastAPI, Python + Django",
          "Database: MySQL",
          "No approved alternative currently listed: Password hashing, token-based authentication, role-based access control, external public API"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The relational database schema defines Users, Invoices and Expenses with foreign keys, role field (`admin`, `manager`, `member`), and invoice fields including `id`, `user_id`, `client_name`, `amount`, `currency`, `status` and `due_date`.",
            "evidence": "Relational schema, migrations and constraint definitions"
          },
          {
            "id": "R2",
            "text": "The authentication layer hashes passwords, issues tokens or sessions, and enforces role-based middleware restricting approval and admin routes to authorized roles while returning 403 otherwise.",
            "evidence": "Auth middleware, role-check helpers and protected route definitions"
          },
          {
            "id": "R3",
            "text": "The REST API implements CRUD routes for `/api/invoices` and `/api/expenses` plus `PATCH /api/invoices/:id/status` (200 or 403) allowing only `admin` or `manager` roles to mark invoices approved or paid.",
            "evidence": "Invoice and expense route handlers and role checks"
          },
          {
            "id": "R4",
            "text": "The backend integrates one free public external API for currency exchange rates, handling network errors or timeouts and exposing `GET /api/rates` (200 or 502) without storing API secrets in code.",
            "evidence": "External API client, timeout handling and environment configuration"
          },
          {
            "id": "R5",
            "text": "The frontend displays role-specific controls for creating invoices, submitting expenses, viewing converted totals from the external rate endpoint, and hiding approval actions from `member` users.",
            "evidence": "Frontend pages, role-conditional UI and API calls"
          },
          {
            "id": "R6",
            "text": "The repository includes `.env.example` listing database connection, auth secret and external API base URL keys without real credentials, plus README setup commands for migrations and local execution.",
            "evidence": "`.env.example` and README setup documentation"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "FSD-04-T3",
        "themeCode": "T3",
        "tierOrder": 4,
        "title": "Learning Management Platform",
        "overview": "Training organizations managing dozens of courses and hundreds of lessons struggle with slow browsing and unvalidated resource uploads. Build a full-stack Learning Management Platform using a production-grade relational database with indexed search, filtering, pagination, role-based access and validated course-material file uploads.",
        "coreStack": [
          "React",
          "Node.js + Express",
          "PostgreSQL",
          "REST API",
          "password hashing",
          "token-based authentication",
          "role-based access control",
          "database indexes",
          "pagination and search",
          "file upload with type and size checks"
        ],
        "alternatives": [
          "Frontend framework: Vue, Angular",
          "Backend framework: Python + FastAPI, Python + Django",
          "Database: MySQL",
          "No approved alternative currently listed: Password hashing, token-based authentication, role-based access control, database indexes, pagination and search, file upload checks"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The relational database schema defines Users, Courses, Lessons and Resources with foreign keys and at least two explicit indexes covering searchable or frequently filtered course columns such as `title`, `category` or `status`.",
            "evidence": "Database migrations, schema files and index definitions"
          },
          {
            "id": "R2",
            "text": "The authentication and authorization layer hashes passwords, enforces session or token checks, and restricts course creation and deletion to `instructor` or `admin` roles returning 403 for unauthorized learners.",
            "evidence": "Auth middleware, role checks and route guards"
          },
          {
            "id": "R3",
            "text": "The API implements `GET /api/courses` (200) supporting query parameters `q`, `category`, `level`, `page` and `limit` with response fields `items`, `total`, `page` and `totalPages`.",
            "evidence": "Course listing handler, query builder and pagination logic"
          },
          {
            "id": "R4",
            "text": "The API implements `POST /api/courses/:id/resources` (201) validating file uploads to allow only PDF, PNG or JPEG formats and rejecting files over 5 MB with status 400 or 413.",
            "evidence": "Upload middleware, MIME/extension checks and size limit config"
          },
          {
            "id": "R5",
            "text": "The API implements `GET /api/resources/:id/download` (200 or 404) reading stored metadata, sanitizing file paths to prevent directory traversal, and serving the uploaded resource file.",
            "evidence": "Download route handler and path validation logic"
          },
          {
            "id": "R6",
            "text": "The frontend provides a course catalog with search input, category and level filters, pagination controls, lesson viewer and an instructor file-upload form displaying validation errors.",
            "evidence": "Frontend catalog, pagination, lesson and upload components"
          },
          {
            "id": "R7",
            "text": "The repository includes a seed script creating at least 40 synthetic courses across multiple categories and README instructions covering database migrations, seeding and local startup.",
            "evidence": "Seed script and README documentation"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "FSD-05-T4",
        "themeCode": "T4",
        "tierOrder": 5,
        "title": "Event Ticketing Platform",
        "overview": "Event organizers lose sales when seat availability lags behind real-time bookings, hot event pages overload the database, and expired holds stay locked forever. Build a full-stack Event Ticketing Platform featuring real-time seat updates, in-memory response caching with invalidation, and a scheduled background job releasing expired ticket holds.",
        "coreStack": [
          "React",
          "Node.js + Express",
          "PostgreSQL",
          "REST API",
          "password hashing",
          "token-based authentication",
          "role-based access control",
          "database indexes",
          "pagination and search",
          "file upload checks",
          "WebSockets or server-sent events",
          "in-memory cache",
          "scheduled background job"
        ],
        "alternatives": [
          "Frontend framework: Vue, Angular",
          "Backend framework: Python + FastAPI, Python + Django",
          "Database: MySQL",
          "No approved alternative currently listed: Password hashing, token-based authentication, role-based access control, database indexes, pagination and search, file upload checks, real-time updates, in-memory cache, scheduled background job"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The relational database schema defines Users, Events, TicketTiers and Reservations with foreign keys, status fields (`held`, `confirmed`, `expired`, `cancelled`), `expires_at` timestamps and indexes on event and reservation lookup columns.",
            "evidence": "Schema migrations, table definitions and index declarations"
          },
          {
            "id": "R2",
            "text": "The API enforces authentication and role-based access, permitting `organizer` or `admin` roles to create events and upload PNG/JPEG banners (max 5 MB) with MIME/type validation while restricting holds and confirmations to signed-in users.",
            "evidence": "Auth middleware, role guards and route definitions"
          },
          {
            "id": "R3",
            "text": "The API implements `GET /api/events` (200) with search, category filter, pagination and an in-memory cache storing responses with explicit TTL expiration and invalidation on event mutations.",
            "evidence": "Cache module, TTL configuration and invalidation calls"
          },
          {
            "id": "R4",
            "text": "The API implements `POST /api/events/:id/reservations` (201 or 409) atomically decrementing available quantity inside a database transaction and setting a 15-minute `expires_at` timestamp on each held reservation.",
            "evidence": "Reservation handler and database transaction logic"
          },
          {
            "id": "R5",
            "text": "The backend exposes a real-time channel broadcasting seat-availability updates to connected clients whenever a reservation is created, confirmed, cancelled or expired.",
            "evidence": "Real-time server module and broadcast trigger calls"
          },
          {
            "id": "R6",
            "text": "The scheduled background job runs on a documented interval to locate reservations where `status` is `held` and `expires_at` is in the past, marking them `expired` and restoring seat inventory.",
            "evidence": "Scheduler module, expiry query and inventory restoration logic"
          },
          {
            "id": "R7",
            "text": "The frontend displays searchable paginated events, live-updating seat counts synced over the real-time channel, reservation countdown timers and organizer event creation forms.",
            "evidence": "Frontend components, real-time client hook and event views"
          },
          {
            "id": "R8",
            "text": "The repository includes README documentation describing the caching strategy, TTL values, real-time event payload format, background job schedule and local execution commands.",
            "evidence": "README architecture and run instructions"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "FSD-06-T5",
        "themeCode": "T5",
        "tierOrder": 6,
        "title": "Online Store Platform",
        "overview": "Independent merchants need a complete, reproducible storefront supporting catalog browsing, cart management, real-time stock updates and safe checkout simulation before accepting real money. Build a containerized full-stack Online Store Platform combining authentication, roles, indexed search, caching, background jobs and a payment gateway integrated strictly in test mode.",
        "coreStack": [
          "React",
          "Node.js + Express",
          "PostgreSQL",
          "REST API",
          "password hashing",
          "token-based authentication",
          "role-based access control",
          "database indexes",
          "pagination and search",
          "file upload checks",
          "WebSockets or server-sent events",
          "in-memory cache",
          "scheduled background job",
          "Docker",
          "payment gateway in test mode"
        ],
        "alternatives": [
          "Frontend framework: Vue, Angular",
          "Backend framework: Python + FastAPI, Python + Django",
          "Database: MySQL",
          "Containerization: Podman",
          "No approved alternative currently listed: Password hashing, token-based authentication, role-based access control, database indexes, pagination and search, file upload checks, real-time updates, in-memory cache, scheduled background job, payment gateway in test mode"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The relational database schema defines Users, Products, CartItems, Orders, OrderItems and Payments with foreign keys, role fields (`customer`, `admin`), order status transitions and explicit indexes on searchable product columns.",
            "evidence": "Migrations, schema definitions and index declarations"
          },
          {
            "id": "R2",
            "text": "The authentication layer hashes passwords, enforces token or session authentication, protects admin product management and order fulfillment routes with role checks returning 403 for customers.",
            "evidence": "Auth middleware, role guards and route definitions"
          },
          {
            "id": "R3",
            "text": "The API implements `GET /api/products` (200) supporting search, category filter, price range, pagination and in-memory caching invalidated whenever products are created, updated or deleted.",
            "evidence": "Product list route, filter query and cache invalidation"
          },
          {
            "id": "R4",
            "text": "The API implements cart endpoints and `POST /api/orders` (201) validating stock availability inside a transaction, creating order items and initiating a payment session through a test-mode payment gateway.",
            "evidence": "Cart routes, order transaction and test-mode payment handler"
          },
          {
            "id": "R5",
            "text": "The payment webhook handler `POST /api/payments/webhook` (200 or 400) verifies the gateway signature using an environment variable secret, updates payment and order statuses idempotently, and prevents duplicate fulfillment.",
            "evidence": "Webhook handler, signature verification and idempotency logic"
          },
          {
            "id": "R6",
            "text": "The backend exposes real-time stock updates for connected storefront clients and runs a scheduled job releasing unpaid orders older than a configured expiration threshold.",
            "evidence": "Real-time module, scheduler and expiry logic"
          },
          {
            "id": "R7",
            "text": "The frontend provides catalog browsing with filters, product detail, cart, test-mode checkout, order history and an admin dashboard supporting PNG/JPEG image uploads (max 5 MB) with MIME/type validation.",
            "evidence": "Frontend pages, checkout flow and upload validation"
          },
          {
            "id": "R8",
            "text": "The repository contains containerization files defining base images, dependency installs, start commands and a multi-service compose configuration connecting frontend, backend and database using `.env.example` variables.",
            "evidence": "Containerfile definitions and multi-service compose configuration"
          },
          {
            "id": "R9",
            "text": "The README documents local containerized startup, database migration and seed commands, test-mode payment configuration, webhook verification setup and the role credentials for synthetic demo accounts.",
            "evidence": "README setup, payment and demo account sections"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      }
    ]
  },
  "web-development": {
    "15": [
      {
        "code": "WEB-01-T1",
        "themeCode": "T1",
        "tierOrder": 1,
        "title": "SaaS Product Marketing Website",
        "overview": "Small businesses and independent professionals need a clear way to understand SaaS products before choosing a subscription. Build a responsive SaaS product website that presents the product, its features, pricing plans and support information through a single marketing page.",
        "coreStack": [
          "HTML",
          "CSS (responsive layout)",
          "basic JavaScript"
        ],
        "alternatives": [
          "Programming language: TypeScript",
          "No approved alternative currently listed: HTML5, CSS3"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The page contains a header with product name and navigation, followed in order by Hero, Features, Pricing, FAQ and Footer sections.",
            "evidence": "HTML structure and page content"
          },
          {
            "id": "R2",
            "text": "The Hero section contains a product headline, a short description and a call-to-action link that navigates to the Pricing section; the Features section contains three feature descriptions.",
            "evidence": "HTML content and navigation links"
          },
          {
            "id": "R3",
            "text": "The Pricing section presents three plans named Starter, Professional and Business, each displaying a price, billing period and at least three included features; the FAQ section contains three questions with answers.",
            "evidence": "HTML pricing and FAQ content"
          },
          {
            "id": "R4",
            "text": "The layout adapts at 360px, 768px and 1280px widths, with navigation, feature cards and pricing plans arranged without horizontal page overflow at each breakpoint.",
            "evidence": "CSS responsive rules and layout declarations"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions."
        ]
      },
      {
        "code": "WEB-02-T2",
        "themeCode": "T2",
        "tierOrder": 2,
        "title": "Real Estate Property Listings Website",
        "overview": "Property seekers and real estate agents need an interactive way to explore available properties and compare their details. Build a real estate listings website that retrieves property data from a free public API and lets visitors browse property cards, view property details and filter listings by location and property type.",
        "coreStack": [
          "HTML",
          "CSS (responsive layout)",
          "basic JavaScript",
          "JavaScript calling a public API",
          "interactive UI"
        ],
        "alternatives": [
          "Programming language: TypeScript",
          "No approved alternative currently listed: HTML5, CSS3"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The listing page displays property cards containing a title, location, property type, price, image and a link to view further details, using data retrieved from a free public API.",
            "evidence": "API request logic and property card rendering"
          },
          {
            "id": "R2",
            "text": "The property detail view displays the selected property's title, location, property type, price, description and image using the corresponding API data.",
            "evidence": "Detail view implementation and API data handling"
          },
          {
            "id": "R3",
            "text": "The interface provides location and property-type filters whose selected values are applied to the displayed listings using API query parameters or client-side filtering.",
            "evidence": "Filter controls and filtering logic"
          },
          {
            "id": "R4",
            "text": "The interface includes loading, empty-result and API-error states, with visible messages for each state when retrieving or displaying property listings.",
            "evidence": "API request handling and UI state rendering"
          },
          {
            "id": "R5",
            "text": "The page adapts its navigation, property-card layout and filter controls for 360px, 768px and 1280px viewport widths without horizontal page overflow.",
            "evidence": "Responsive styles and breakpoint rules"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          ".env.example without secrets, where environment variables are required."
        ]
      }
    ],
    "30": [
      {
        "code": "WEB-01-T3",
        "themeCode": "T3",
        "tierOrder": 1,
        "title": "Online Course Catalogue Website",
        "overview": "Students and professionals exploring learning opportunities need a clear way to browse available online courses. Build a responsive Online Course Catalogue website following a defined design specification, presenting course information through an organized page layout that adapts to different screen sizes.",
        "coreStack": [
          "HTML",
          "CSS (responsive layout)",
          "basic JavaScript"
        ],
        "alternatives": [
          "Programming language: TypeScript",
          "No approved alternative currently listed: HTML5, CSS3"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The catalogue page displays sections in this order: header with site name, introductory banner, course catalogue, and footer with contact information.",
            "evidence": "HTML page structure and section elements"
          },
          {
            "id": "R2",
            "text": "The course catalogue displays at least six course cards, each containing a course title, category, instructor name, duration, difficulty level, and short description.",
            "evidence": "HTML course-card markup and course content"
          },
          {
            "id": "R3",
            "text": "The page styles define responsive layouts for 360px, 768px and 1280px viewport widths, with course cards arranged in one, two and three columns respectively.",
            "evidence": "CSS media queries and layout declarations"
          },
          {
            "id": "R4",
            "text": "The header, introductory banner, course cards and footer have defined typography, spacing, backgrounds and text colours, with readable content and no horizontal page overflow at the specified breakpoints.",
            "evidence": "CSS selectors, responsive styling and layout declarations"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "WEB-02-T4",
        "themeCode": "T4",
        "tierOrder": 2,
        "title": "Travel Guide Explorer Website",
        "overview": "Travellers planning trips need a convenient way to discover destinations and explore travel information. Build an interactive Travel Guide website that retrieves destination information from a free public API and presents it through searchable destination listings and detailed information views.",
        "coreStack": [
          "HTML",
          "CSS (responsive layout)",
          "JavaScript",
          "JavaScript calling a public API",
          "interactive UI"
        ],
        "alternatives": [
          "Programming language: TypeScript",
          "No approved alternative currently listed: HTML5, CSS3, public API integration, interactive UI"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The website displays a header, introductory section, destination search area, destination listing and destination details area in that order, with responsive layouts at 360px, 768px and 1280px and no horizontal overflow.",
            "evidence": "HTML structure, CSS media queries and layout rules"
          },
          {
            "id": "R2",
            "text": "The destination listing retrieves information from a free public API and displays at least six destinations with their names, countries and descriptions.",
            "evidence": "API request implementation and destination rendering logic"
          },
          {
            "id": "R3",
            "text": "The search interface accepts a destination name or country and filters the displayed destinations using the retrieved API data.",
            "evidence": "Search input, event handler and filtering logic"
          },
          {
            "id": "R4",
            "text": "The destination details view displays the selected destination's name, country, description and available attraction information from its API response.",
            "evidence": "Destination selection handler and details rendering logic"
          },
          {
            "id": "R5",
            "text": "The interface includes visible loading, empty-result and API-error states, with corresponding display logic for each state.",
            "evidence": "API request handling and interface state conditions"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          ".env.example without secrets, where environment variables are required."
        ]
      }
    ],
    "45": [
      {
        "code": "WEB-01-T2",
        "themeCode": "T2",
        "tierOrder": 1,
        "title": "Real Estate Property Listings Page",
        "overview": "Home buyers and renters need a clear visual layout to compare available properties, pricing tiers and agent contact details on any screen size. Build a responsive single-page Real Estate Listings website from the specified section structure and layout breakpoints using static synthetic property data.",
        "coreStack": [
          "HTML",
          "CSS (responsive layout)",
          "basic JavaScript"
        ],
        "alternatives": [
          "Programming language: TypeScript",
          "No approved alternative currently listed: HTML5, CSS3"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The page contains a Header with agency name and navigation links, followed in order by Hero, Featured Properties, Neighborhood Highlights, Contact and Footer sections.",
            "evidence": "HTML markup and section ordering"
          },
          {
            "id": "R2",
            "text": "The Hero section displays a headline, short subtitle and call-to-action link to Featured Properties; Featured Properties displays six synthetic property cards with image, title, location, bedrooms, bathrooms and price.",
            "evidence": "HTML content, cards and navigation links"
          },
          {
            "id": "R3",
            "text": "The Neighborhood Highlights section presents three area cards with name, summary and average price; the Contact section displays a static inquiry layout with name, email, property reference and message fields.",
            "evidence": "HTML cards, contact form markup and labels"
          },
          {
            "id": "R4",
            "text": "The stylesheet defines responsive layout rules for 360px, 768px and 1280px breakpoints, arranging property cards into 1, 2 and 3 columns respectively without horizontal overflow.",
            "evidence": "CSS media queries, grid or flex layout rules"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions."
        ]
      },
      {
        "code": "WEB-02-T3",
        "themeCode": "T3",
        "tierOrder": 2,
        "title": "Interactive Online Course Catalogue",
        "overview": "Prospective learners need an interactive way to browse available online courses, search by topic and inspect course details fetched from an external source. Build an Online Course Catalogue website that retrieves course data from a free public API and provides search, filtering and detail views.",
        "coreStack": [
          "HTML",
          "CSS (responsive layout)",
          "basic JavaScript",
          "JavaScript calling a public API",
          "interactive UI"
        ],
        "alternatives": [
          "Programming language: TypeScript",
          "No approved alternative currently listed: HTML5, CSS3"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The catalogue page fetches data from a free public API requiring no credit card and renders course cards displaying title, category, instructor or author, level or rating, and thumbnail image.",
            "evidence": "API fetch logic and course-card rendering code"
          },
          {
            "id": "R2",
            "text": "The interface opens a detail view or modal showing the selected course's title, full description, category, instructor or author, rating and image when a course card is selected.",
            "evidence": "Detail view or modal component and click handlers"
          },
          {
            "id": "R3",
            "text": "The interface includes a keyword search input and category filter control that narrow displayed courses using query parameters or client-side filtering logic.",
            "evidence": "Search input, filter controls and filtering functions"
          },
          {
            "id": "R4",
            "text": "The application displays distinct loading, empty-result and error messages when fetching or filtering course data fails or returns no matches.",
            "evidence": "Conditional UI rendering and fetch error handling"
          },
          {
            "id": "R5",
            "text": "The responsive styles adapt navigation, filter controls and the course-card grid at 360px, 768px and 1280px widths without horizontal overflow.",
            "evidence": "CSS media queries and responsive layout rules"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions."
        ]
      },
      {
        "code": "WEB-03-T4",
        "themeCode": "T4",
        "tierOrder": 3,
        "title": "Multi-Page Travel Guide Application",
        "overview": "Travelers planning multi-day trips need a structured web application to navigate between destinations, compare attraction details and save a personal itinerary across pages. Build a component-based Travel Guide web application with client-side routing, shared state management and persistent itinerary saving.",
        "coreStack": [
          "HTML",
          "CSS (responsive layout)",
          "basic JavaScript",
          "JavaScript calling a public API",
          "interactive UI",
          "React",
          "page routing",
          "state management"
        ],
        "alternatives": [
          "Programming language: TypeScript",
          "Frontend framework: Vue, Angular",
          "No approved alternative currently listed: HTML5, CSS3, page routing, state management"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The application is built from reusable UI components for navigation bar, destination card, attraction item, itinerary summary and error banner.",
            "evidence": "Component source files and module imports"
          },
          {
            "id": "R2",
            "text": "The client-side routing defines at least four views: Home (`/`), Destinations (`/destinations`), Destination Detail (`/destinations/:id`) and Saved Itinerary (`/itinerary`), plus a fallback not-found route.",
            "evidence": "Router configuration and page component declarations"
          },
          {
            "id": "R3",
            "text": "The centralized state store manages destination data, active region filter, search query and saved itinerary items, allowing users to add, remove and clear itinerary stops.",
            "evidence": "State provider, store or reducer definitions and dispatch handlers"
          },
          {
            "id": "R4",
            "text": "The Destinations view retrieves synthetic or free public API destination data and supports region filtering and keyword search synchronized with the shared application state.",
            "evidence": "Data-fetching module, filter controls and state selectors"
          },
          {
            "id": "R5",
            "text": "The Saved Itinerary view persists selected stops in browser local storage and displays total saved stops and estimated trip duration in days.",
            "evidence": "Storage read/write helpers and itinerary summary calculations"
          },
          {
            "id": "R6",
            "text": "The responsive styles define layout rules across 360px, 768px and 1280px breakpoints for navigation, destination grids and the itinerary list without horizontal overflow.",
            "evidence": "Stylesheets and responsive layout declarations"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          ".env.example without secrets, where environment variables are required."
        ]
      }
    ],
    "60": [
      {
        "code": "WEB-01-T4",
        "themeCode": "T4",
        "tierOrder": 1,
        "title": "Responsive Travel Guide Landing Page",
        "overview": "Independent travelers visiting a new destination often struggle to find key highlights, seasonal tips and sample itineraries on mobile screens. Build a responsive Travel Guide web page following a structured section layout across mobile, tablet and desktop breakpoints.",
        "coreStack": [
          "HTML",
          "CSS (responsive layout)",
          "basic JavaScript"
        ],
        "alternatives": [
          "Programming language: TypeScript",
          "No approved alternative currently listed: HTML5, CSS3"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The page contains six sections in order: navigation header, hero destination banner, top attractions grid, seasonal travel guide, three-day itinerary summary and contact footer.",
            "evidence": "HTML markup and ordered section structure"
          },
          {
            "id": "R2",
            "text": "The responsive layout defines explicit styling rules for 360px, 768px and 1280px breakpoints, collapsing the attractions grid from multi-column desktop layout to a single column on 360px screens.",
            "evidence": "Stylesheets and media-query declarations"
          },
          {
            "id": "R3",
            "text": "The interactive navigation script toggles a mobile menu open and closed on small screens and smoothly scrolls links to their matching page sections.",
            "evidence": "Script event listeners and navigation toggle handlers"
          },
          {
            "id": "R4",
            "text": "The document uses semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), descriptive alternative text on all images and readable color contrast declared in the styles.",
            "evidence": "HTML semantic elements, image attributes and style color tokens"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "WEB-02-T5",
        "themeCode": "T5",
        "tierOrder": 2,
        "title": "Interactive Healthcare Clinic Directory Site",
        "overview": "Patients searching for local clinics need quick ways to browse specialist profiles, view clinic hours and filter locations interactively without page reloads. Build an interactive Healthcare Clinic web interface powered by data from a free public API with live search and filtering controls.",
        "coreStack": [
          "HTML",
          "CSS (responsive layout)",
          "JavaScript calling a public API",
          "interactive UI"
        ],
        "alternatives": [
          "Programming language: TypeScript",
          "No approved alternative currently listed: HTML5, CSS3"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The application fetches clinic or practitioner records asynchronously from one free public API requiring no payment, mapping retrieved fields into synthetic healthcare clinic profiles.",
            "evidence": "API fetch module and data-transformation logic"
          },
          {
            "id": "R2",
            "text": "The interactive interface renders search input and specialty filter controls that dynamically update the displayed clinic cards in the browser without full page reloads.",
            "evidence": "Filter event handlers and DOM rendering functions"
          },
          {
            "id": "R3",
            "text": "The clinic card detail modal or expandable panel displays address, consultation hours, specialty and synthetic contact details when a user selects a clinic card.",
            "evidence": "Detail panel markup, click listeners and state toggle logic"
          },
          {
            "id": "R4",
            "text": "The UI implements distinct loading, empty-results and network-error states with visible user messaging and a retry control when the external request fails.",
            "evidence": "Conditional rendering states and retry handler"
          },
          {
            "id": "R5",
            "text": "The responsive stylesheet defines layout rules at 360px, 768px and 1280px breakpoints so filter controls and clinic cards remain readable without horizontal overflow.",
            "evidence": "Stylesheets and media-query declarations"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "WEB-03-T6",
        "themeCode": "T6",
        "tierOrder": 3,
        "title": "Finance Dashboard Single-Page Web Application",
        "overview": "Small business owners need a centralized browser workspace to switch between income summaries, expense categories and saved budget targets without losing filter context. Build a component-based Finance Dashboard web application with client-side routing and centralized state management.",
        "coreStack": [
          "HTML",
          "CSS (responsive layout)",
          "JavaScript",
          "React",
          "page routing",
          "state management"
        ],
        "alternatives": [
          "Programming language: TypeScript",
          "Frontend framework: Vue, Angular",
          "No approved alternative currently listed: HTML5, CSS3"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The application is built from reusable UI components for navigation sidebar, KPI summary card, transaction table, category filter bar and alert banner.",
            "evidence": "Component source files and module imports"
          },
          {
            "id": "R2",
            "text": "The client-side routing defines at least four views: Overview (`/`), Transactions (`/transactions`), Transaction Detail (`/transactions/:id`) and Budgets (`/budgets`), plus a fallback not-found route.",
            "evidence": "Router configuration and page component declarations"
          },
          {
            "id": "R3",
            "text": "The centralized state store manages synthetic transaction records, active category filter, date-range selector and monthly budget targets, supporting add, update and delete actions.",
            "evidence": "State provider, store or reducer definitions and dispatch handlers"
          },
          {
            "id": "R4",
            "text": "The Transactions view synchronizes keyword search and category filtering with the shared state store and displays matching count and net cash-flow totals.",
            "evidence": "Filter controls, state selectors and summary calculations"
          },
          {
            "id": "R5",
            "text": "The Budgets view persists custom monthly budget targets in browser local storage and displays remaining allowance per category using shared transaction totals.",
            "evidence": "Storage read/write helpers and budget calculation logic"
          },
          {
            "id": "R6",
            "text": "The responsive styles define layout rules across 360px, 768px and 1280px breakpoints for navigation, KPI grids and transaction tables without horizontal overflow.",
            "evidence": "Stylesheets and responsive layout declarations"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          ".env.example without secrets, where environment variables are required."
        ]
      }
    ],
    "90": [
      {
        "code": "WEB-01-T5",
        "themeCode": "T5",
        "tierOrder": 1,
        "title": "Healthcare Clinic Responsive Website",
        "overview": "Local clinics need a clear online presence so patients can quickly review medical services, clinic hours and booking contact details on any device. Build a responsive Healthcare Clinic website following a defined section layout across mobile, tablet and desktop screens.",
        "coreStack": [
          "HTML",
          "CSS (responsive layout)",
          "basic JavaScript"
        ],
        "alternatives": [
          "Programming language: TypeScript",
          "No approved alternative currently listed: HTML5, CSS3"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The page contains a header with clinic name and navigation links, followed in order by Hero, Services, Doctors, Clinic Hours, Contact and Footer sections.",
            "evidence": "Markup structure, semantic landmarks and section order"
          },
          {
            "id": "R2",
            "text": "The Hero section displays a headline, short summary and call-to-action link to the Contact section, while the Services section lists at least four medical services and Doctors lists three practitioner profiles.",
            "evidence": "Page markup content and internal anchor links"
          },
          {
            "id": "R3",
            "text": "The stylesheets define responsive layouts using breakpoints at `360px`, `768px` and `1280px`, stacking multi-column grids vertically on narrow screens and expanding them on wider viewports.",
            "evidence": "Stylesheet media queries, grid and flexbox layout rules"
          },
          {
            "id": "R4",
            "text": "The script implements an accessible mobile navigation menu toggle that updates the expanded state attribute and reveals or hides the header links.",
            "evidence": "Script event listeners, attribute toggles and stylesheet visibility rules"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "WEB-02-T6",
        "themeCode": "T6",
        "tierOrder": 2,
        "title": "Interactive Finance Dashboard",
        "overview": "Independent professionals monitoring currencies and market trends need an interactive browser dashboard instead of manually checking separate websites. Build a Finance Dashboard web application that fetches live financial reference data from a free public API and lets users filter and inspect results.",
        "coreStack": [
          "HTML",
          "CSS (responsive layout)",
          "JavaScript",
          "public API integration"
        ],
        "alternatives": [
          "Programming language: TypeScript",
          "No approved alternative currently listed: HTML5, CSS3"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The page contains a header followed by Summary Cards, Search and Filter Controls, Live Data Table and Error or Status Banner sections with responsive rules at `360px`, `768px` and `1280px`.",
            "evidence": "Markup structure and responsive stylesheet media queries"
          },
          {
            "id": "R2",
            "text": "The application fetches financial reference data from one free public API that requires no payment or credit card, parsing the response into normalized display objects.",
            "evidence": "Data-fetching functions, endpoint configuration and parsing logic"
          },
          {
            "id": "R3",
            "text": "The UI displays explicit loading, empty-result and network-error states, including a retry control that re-invokes the data-fetching function after a failed request.",
            "evidence": "UI state rendering functions and retry event handler"
          },
          {
            "id": "R4",
            "text": "The dashboard provides search input, category or currency filter controls and column sorting that update the rendered summary cards and table rows interactively.",
            "evidence": "Form inputs, filter and sort functions and DOM update logic"
          },
          {
            "id": "R5",
            "text": "The README documents the chosen public API, rate-limit notes and how to run the dashboard locally without requiring a paid key or backend server.",
            "evidence": "README documentation sections and setup instructions"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "WEB-03-T1",
        "themeCode": "T1",
        "tierOrder": 3,
        "title": "SaaS Product Multi-Page Web App",
        "overview": "Software teams evaluating a SaaS platform want structured navigation across product overview, pricing comparison and feature detail views without full page reloads. Build a component-based SaaS Product web application with client-side routing, centralized state management and interactive plan comparison.",
        "coreStack": [
          "HTML",
          "CSS (responsive layout)",
          "JavaScript",
          "React",
          "client-side routing",
          "state management"
        ],
        "alternatives": [
          "Programming language: TypeScript",
          "Frontend framework: Vue, Angular",
          "No approved alternative currently listed: HTML5, CSS3, client-side routing, state management"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The application configures client-side routes for `/`, `/features`, `/pricing`, `/features/:slug` and a fallback not-found route with persistent header and footer navigation.",
            "evidence": "Router configuration files, route definitions and navigation components"
          },
          {
            "id": "R2",
            "text": "The UI is organized into reusable components including navigation bar, feature card, pricing tier card, billing-cycle toggle and modal or drawer view.",
            "evidence": "Component files, props definitions and shared imports"
          },
          {
            "id": "R3",
            "text": "The application manages billing cycle (monthly or annual), selected plan and feature comparison list in centralized state shared across at least three components.",
            "evidence": "State provider, store definitions or context hooks"
          },
          {
            "id": "R4",
            "text": "The pricing view switches displayed prices between monthly and annual billing, updates the selected plan summary and lets users add or remove up to three features for comparison.",
            "evidence": "Pricing view components, calculation helpers and event handlers"
          },
          {
            "id": "R5",
            "text": "The stylesheets or utility rules define responsive layouts at `360px`, `768px` and `1280px` across all primary routes.",
            "evidence": "Stylesheet breakpoints, responsive layout definitions and component classes"
          },
          {
            "id": "R6",
            "text": "The repository stores structured product feature and pricing records in a local data module consumed by all routed views rather than duplicating static markup.",
            "evidence": "Local data modules and component import references"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "WEB-04-T2",
        "themeCode": "T2",
        "tierOrder": 4,
        "title": "Real Estate Listings Web Application",
        "overview": "Property seekers comparing homes need reliable filtering, validated inquiry forms and responsive interfaces that do not re-fetch identical listing data unnecessarily. Build a component-based Real Estate Listings application with routing, cached data fetching, validated inquiry forms and automated component tests.",
        "coreStack": [
          "HTML",
          "CSS (responsive layout)",
          "JavaScript",
          "React",
          "client-side routing",
          "state management",
          "form validation",
          "cached data fetching",
          "component tests"
        ],
        "alternatives": [
          "Programming language: TypeScript",
          "Frontend framework: Vue, Angular",
          "No approved alternative currently listed: HTML5, CSS3, client-side routing, state management, form validation, cached data fetching, component tests"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The application defines client-side routes for `/`, `/listings`, `/listings/:id` and `/saved`, plus a fallback route, sharing saved-property state across views.",
            "evidence": "Router configuration, state store and navigation link components"
          },
          {
            "id": "R2",
            "text": "The data-fetching layer retrieves property listings from a free public API or local mock endpoint with an explicit cache lifetime and error-retry handling.",
            "evidence": "Data-fetching module, cache configuration and retry logic"
          },
          {
            "id": "R3",
            "text": "The listings view provides filters for property type, minimum price, maximum price and bedroom count, displaying loading, empty and error states explicitly without blank screens.",
            "evidence": "Filter components, state logic and conditional rendering branches"
          },
          {
            "id": "R4",
            "text": "The property detail view includes an inquiry form validating required name, email format, phone pattern and minimum 20-character message before enabling submission confirmation.",
            "evidence": "Inquiry form component, validation schema and error feedback"
          },
          {
            "id": "R5",
            "text": "The application implements responsive layouts at `360px`, `768px` and `1280px` across listing grids, filter panels and detail views.",
            "evidence": "Responsive stylesheets, media queries or layout classes"
          },
          {
            "id": "R6",
            "text": "The repository contains at least six automated component tests covering filter updates, saved-property toggling and inquiry form validation success and failure paths.",
            "evidence": "Component test files and assertions"
          },
          {
            "id": "R7",
            "text": "The repository commits a test run summary file listing executed test names, pass count and fail count, and documents the test command in `README.md`.",
            "evidence": "Committed test report file and README command section"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          ".env.example without secrets, where environment variables are required."
        ]
      }
    ],
    "180": [
      {
        "code": "WEB-01-T6",
        "themeCode": "T6",
        "tierOrder": 1,
        "title": "Finance Dashboard Landing Page",
        "overview": "Personal finance advisors and small teams need a clear overview page communicating account summaries, spending categories and savings plans before clients sign up. Build a responsive Finance Dashboard marketing and summary page from a defined section order with layout rules covering mobile, tablet and desktop screens.",
        "coreStack": [
          "HTML5",
          "CSS3 (responsive layout)",
          "JavaScript"
        ],
        "alternatives": [
          "Programming language: TypeScript",
          "No approved alternative currently listed: HTML5, CSS3"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The page contains a header with brand title and navigation links, followed in order by Summary Hero, Account Metrics, Spending Breakdown, Savings Plans and Footer sections.",
            "evidence": "HTML structure and section order"
          },
          {
            "id": "R2",
            "text": "The Summary Hero displays a headline, short description and call-to-action link to Savings Plans; Account Metrics displays four metric cards with synthetic currency values and labels.",
            "evidence": "HTML content, card markup and navigation links"
          },
          {
            "id": "R3",
            "text": "The stylesheet defines responsive layout rules using media queries or fluid grids adapting layouts at 360px, 768px and 1280px viewports without fixed widths exceeding 360px on mobile.",
            "evidence": "CSS media queries, grid and flex layout rules"
          },
          {
            "id": "R4",
            "text": "The Spending Breakdown section displays at least five spending category rows with percentage values, and the Savings Plans section displays three comparison cards with plan name, target and monthly rate.",
            "evidence": "HTML content, list markup and comparison cards"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "WEB-02-T1",
        "themeCode": "T1",
        "tierOrder": 2,
        "title": "SaaS Product Interactive Site",
        "overview": "Prospective software buyers want to explore live pricing tiers, compare features and preview plan estimates before contacting sales. Build an interactive SaaS Product Site that calls one free public external API for currency or exchange data and updates displayed pricing and interactive UI sections dynamically.",
        "coreStack": [
          "HTML5",
          "CSS3 (responsive layout)",
          "JavaScript",
          "public API integration"
        ],
        "alternatives": [
          "Programming language: TypeScript",
          "No approved alternative currently listed: HTML5, CSS3, public API integration"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The page contains a header with navigation, followed in order by Hero, Feature Highlights, Interactive Pricing, FAQ Accordion and Footer sections, styled responsively at 360px, 768px and 1280px.",
            "evidence": "HTML structure and responsive CSS rules"
          },
          {
            "id": "R2",
            "text": "The script fetches live reference data from one free public external API without hardcoded API keys and renders loading, success and error fallback states in the interface.",
            "evidence": "Fetch client logic and UI state rendering"
          },
          {
            "id": "R3",
            "text": "The Interactive Pricing section provides a billing cycle toggle and currency selector that recalculate and update displayed prices for all three subscription tiers immediately on change.",
            "evidence": "Event listeners, calculation functions and DOM updates"
          },
          {
            "id": "R4",
            "text": "The Feature Highlights section filters displayed feature cards by category selection, and the FAQ Accordion expands and collapses answers using keyboard-accessible button controls with `aria-expanded`.",
            "evidence": "Filter handlers, accordion script and ARIA attributes"
          },
          {
            "id": "R5",
            "text": "The repository README documents the public API category used, fallback behavior when offline, setup instructions and steps to open the site locally without paid tools.",
            "evidence": "README API and local usage sections"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "WEB-03-T2",
        "themeCode": "T2",
        "tierOrder": 3,
        "title": "Real Estate Listings Web App",
        "overview": "Homebuyers searching across neighborhoods struggle to compare listings, track favorites and inspect property details across separate web pages. Build a component-based Real Estate Listings application with client-side routing, centralized state management, filterable search views and persistent favorites.",
        "coreStack": [
          "HTML5",
          "CSS3",
          "JavaScript",
          "React",
          "client-side routing",
          "state management"
        ],
        "alternatives": [
          "Programming language: TypeScript",
          "Frontend framework: Vue, Angular",
          "No approved alternative currently listed: HTML5, CSS3, client-side routing, state management"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The application defines client-side routes for Home (`/`), Listings (`/listings`), Property Detail (`/listings/:id`) and Saved Favorites (`/favorites`), plus a fallback not-found route.",
            "evidence": "Router configuration and page component declarations"
          },
          {
            "id": "R2",
            "text": "The application organizes UI into reusable components including header navigation, property card, filter bar, detail gallery and footer with responsive layouts at 360px, 768px and 1280px.",
            "evidence": "Component files and responsive stylesheets"
          },
          {
            "id": "R3",
            "text": "The centralized state management stores the listing dataset, active search filters (location, property type, min and max price) and the user's saved favorite listing IDs.",
            "evidence": "State store, context or provider definitions"
          },
          {
            "id": "R4",
            "text": "The Listings view filters at least 12 synthetic property records by location, type and price range, displaying an empty-state message when no listings match the active filters.",
            "evidence": "Synthetic data file, filter logic and empty-state markup"
          },
          {
            "id": "R5",
            "text": "The Property Detail view reads the route ID parameter, displays full property specs (price, bedrooms, bathrooms, area, description) and toggles saved favorite state synchronously.",
            "evidence": "Detail component, route parameter handling and toggle handler"
          },
          {
            "id": "R6",
            "text": "The Saved Favorites view persists favorite IDs across reloads using browser local storage, displays all saved properties and allows removing individual items.",
            "evidence": "Local storage sync logic and favorites view component"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "WEB-04-T3",
        "themeCode": "T3",
        "tierOrder": 4,
        "title": "Online Course Catalogue App",
        "overview": "Lifelong learners browsing online catalogs frequently lose time submitting invalid inquiry forms and re-fetching identical course lists on every visit. Build a component-based Online Course Catalogue with client-side routing, state management, validated inquiry forms, cached data fetching and automated component tests.",
        "coreStack": [
          "HTML5",
          "CSS3",
          "JavaScript",
          "React",
          "client-side routing",
          "state management",
          "form validation",
          "cached data fetching",
          "component tests"
        ],
        "alternatives": [
          "Programming language: TypeScript",
          "Frontend framework: Vue, Angular",
          "No approved alternative currently listed: HTML5, CSS3, client-side routing, state management, form validation, cached data fetching, component tests"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The application configures routes for Catalog (`/`), Course Detail (`/courses/:id`), Enrollment Inquiry (`/inquire`), Saved Courses (`/saved`) and a fallback not-found route, with shared layout adapting at 360px, 768px and 1280px.",
            "evidence": "Router definitions, shared layout and CSS breakpoints"
          },
          {
            "id": "R2",
            "text": "The centralized state manages active filters, sort order and saved courses while loading at least 15 synthetic course records through a data-fetching layer with in-memory or storage caching and expiration.",
            "evidence": "State module, data fetcher and cache expiration logic"
          },
          {
            "id": "R3",
            "text": "The Catalog view supports keyword search, category and difficulty filters, sort by rating or duration, and renders loading, error and empty-result states.",
            "evidence": "Catalog view, filter handlers and state UI blocks"
          },
          {
            "id": "R4",
            "text": "The Enrollment Inquiry form validates required name, email format, selected course and minimum 20-character message before submission, displaying inline error messages next to invalid fields.",
            "evidence": "Form component, validation schema and inline error markup"
          },
          {
            "id": "R5",
            "text": "The Course Detail view displays syllabus modules, instructor info, duration and a button saving or removing the course from the Saved Courses list.",
            "evidence": "Detail view, syllabus rendering and save handler"
          },
          {
            "id": "R6",
            "text": "The automated component tests cover course card rendering, filter interaction, inquiry form validation error display and saved-course toggle behavior with at least four test cases.",
            "evidence": "Component test files and assertions"
          },
          {
            "id": "R7",
            "text": "The repository contains a committed test run summary output and README instructions explaining the caching duration, form validation rules and command to run tests.",
            "evidence": "Committed test output file and README test section"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "WEB-05-T4",
        "themeCode": "T4",
        "tierOrder": 5,
        "title": "Installable Travel Guide Web App",
        "overview": "Travelers exploring unfamiliar cities frequently lose mobile connectivity while trying to read saved itineraries, neighborhood notes and attraction guides. Build an installable, offline-capable Travel Guide web application with a web app manifest, service worker caching strategies, validated itinerary forms and end-to-end tests.",
        "coreStack": [
          "HTML5",
          "CSS3",
          "JavaScript",
          "React",
          "client-side routing",
          "state management",
          "form validation",
          "cached data fetching",
          "component tests",
          "service worker",
          "web app manifest",
          "end-to-end tests"
        ],
        "alternatives": [
          "Programming language: TypeScript",
          "Frontend framework: Vue, Angular",
          "No approved alternative currently listed: HTML5, CSS3, client-side routing, state management, form validation, cached data fetching, component tests, service worker, web app manifest, end-to-end tests"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The application configures routes for Destinations (`/`), City Guide (`/cities/:id`), Itinerary Builder (`/itinerary`) and Offline Status (`/offline`), with responsive layouts at 360px, 768px and 1280px.",
            "evidence": "Router configuration, page components and responsive styles"
          },
          {
            "id": "R2",
            "text": "The valid web app manifest defines `name`, `short_name`, `start_url`, `display` (`standalone`), `theme_color`, `background_color` and icon entries for 192px and 512px sizes.",
            "evidence": "Web app manifest file and linked HTML tag"
          },
          {
            "id": "R3",
            "text": "The service worker registers in the application entry code, pre-caches core app shell assets during install, removes outdated caches on activate and serves cached responses when offline.",
            "evidence": "Service worker file and registration code"
          },
          {
            "id": "R4",
            "text": "The City Guide view caches viewed destination data locally so previously visited guides remain readable offline, displaying a clear offline banner when network connectivity is unavailable.",
            "evidence": "Caching layer, connectivity listeners and offline banner markup"
          },
          {
            "id": "R5",
            "text": "The Itinerary Builder form validates trip title, destination, start and end dates (end date not before start date) and notes, persisting created itineraries in local storage.",
            "evidence": "Form validation logic, date check and storage persistence"
          },
          {
            "id": "R6",
            "text": "The component tests cover destination filtering, itinerary validation and offline banner rendering across at least four test cases.",
            "evidence": "Component test suite files and assertions"
          },
          {
            "id": "R7",
            "text": "The end-to-end test scripts automate navigation from Destinations to City Guide, creating an itinerary entry and verifying the saved entry appears in the Itinerary Builder list.",
            "evidence": "End-to-end test specs and navigation assertions"
          },
          {
            "id": "R8",
            "text": "The repository contains a committed end-to-end test report file and README instructions explaining service worker caching strategies, manifest verification and test execution commands.",
            "evidence": "Committed test report and README PWA instructions"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "WEB-06-T5",
        "themeCode": "T5",
        "tierOrder": 6,
        "title": "Accessible Healthcare Clinic Website",
        "overview": "Patients seeking clinic appointments need fast, accessible websites that work reliably on mobile devices, screen readers and spotty connections. Build a multi-page accessible Healthcare Clinic Site featuring routing, validated booking forms, offline support, automated tests, committed Lighthouse audit reports and free static-host deployment configuration.",
        "coreStack": [
          "HTML5",
          "CSS3",
          "JavaScript",
          "React",
          "client-side routing",
          "state management",
          "form validation",
          "cached data fetching",
          "component tests",
          "service worker",
          "web app manifest",
          "end-to-end tests",
          "accessibility checks",
          "Lighthouse score reporting",
          "GitHub Pages deploy"
        ],
        "alternatives": [
          "Programming language: TypeScript",
          "Frontend framework: Vue, Angular",
          "No approved alternative currently listed: HTML5, CSS3, client-side routing, state management, form validation, cached data fetching, component tests, service worker, web app manifest, end-to-end tests, accessibility checks, Lighthouse score reporting, free static-host deployment"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The multi-page application provides routes for Home (`/`), Services (`/services`), Doctors (`/doctors`), Appointments (`/appointments`) and Contact (`/contact`), using semantic landmarks and a skip-to-content link.",
            "evidence": "Router config, semantic HTML landmarks and skip link"
          },
          {
            "id": "R2",
            "text": "The responsive stylesheets adapt layouts at 360px, 768px and 1280px viewports with visible focus indicators on interactive elements and form labels associated with every input control.",
            "evidence": "CSS breakpoints, focus styles and form label markup"
          },
          {
            "id": "R3",
            "text": "The Doctors view displays at least 8 synthetic clinician profiles with specialty filter, cached data loading and keyboard-accessible modal or detail view handling focus escape.",
            "evidence": "Doctor data, filter logic and modal accessibility code"
          },
          {
            "id": "R4",
            "text": "The Appointment Request form validates patient name, email, phone format, preferred doctor, date and reason, announcing validation errors with `aria-live` regions and saving requests locally.",
            "evidence": "Form validation schema, ARIA live markup and storage code"
          },
          {
            "id": "R5",
            "text": "The web app manifest and service worker enable offline access to clinic hours, services and cached doctor profiles while displaying an offline status notice.",
            "evidence": "Manifest file, service worker and offline banner"
          },
          {
            "id": "R6",
            "text": "The automated component tests and end-to-end test scripts verify navigation, specialty filtering, appointment form validation and accessibility checks such as landmark and label assertions.",
            "evidence": "Component, E2E and accessibility test files"
          },
          {
            "id": "R7",
            "text": "The repository contains a committed Lighthouse audit report recording the page tested and all four category scores (Performance, Accessibility, Best Practices, SEO) plus an automated accessibility audit report.",
            "evidence": "Committed Lighthouse and accessibility report files"
          },
          {
            "id": "R8",
            "text": "The repository contains free static-host deployment configuration specifying the build step, output directory and SPA route fallback handling without requiring paid hosting or credit cards.",
            "evidence": "Deployment workflow or static-host config files"
          },
          {
            "id": "R9",
            "text": "The README documents accessibility features implemented, test execution commands, Lighthouse audit command, static deployment steps and a notice confirming all clinic data is synthetic.",
            "evidence": "README accessibility, testing and deployment sections"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          ".env.example without secrets, where environment variables are required."
        ]
      }
    ]
  },
  "data-science-analytics": {
    "15": [
      {
        "code": "DSC-01-T1",
        "themeCode": "T1",
        "tierOrder": 1,
        "title": "Banking Loan Portfolio Data Analysis",
        "overview": "Banking analysts need to understand the quality and composition of loan portfolios to support informed lending decisions. Students build a data analysis project that prepares a banking loan portfolio dataset and produces descriptive statistics summarising its records and financial characteristics.",
        "coreStack": [
          "Python",
          "pandas",
          "Jupyter"
        ],
        "alternatives": [
          "Programming language: R",
          "Data processing (Python): Polars",
          "Data processing (R): No approved alternative currently listed",
          "No approved alternative currently listed: Jupyter"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains DATA.md listing the dataset's source, licence, row count and column count, and the dataset meets this tier's spec: at least 1,000 rows, 6 columns, and missing values or duplicate rows.",
            "evidence": "DATA.md and committed dataset file"
          },
          {
            "id": "R2",
            "text": "The repository contains a notebook or script that loads the banking loan portfolio dataset and identifies missing values and duplicate rows before data preparation.",
            "evidence": "Analysis notebooks or source scripts"
          },
          {
            "id": "R3",
            "text": "The repository contains a data preparation implementation that handles missing values and duplicate rows, with a committed summary reporting their counts before and after preparation.",
            "evidence": "Preparation code and committed summary output"
          },
          {
            "id": "R4",
            "text": "The repository contains a descriptive statistics report with count, mean, median, standard deviation, minimum and maximum for numeric data, plus frequency counts for categorical data.",
            "evidence": "Analysis notebook and committed statistics output"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required.",
          "DATA.md and dataset file or documented download script for Data Science and AI & ML projects."
        ]
      },
      {
        "code": "DSC-02-T2",
        "themeCode": "T2",
        "tierOrder": 2,
        "title": "Retail Sales and Inventory Analysis",
        "overview": "Retail business analysts need to understand sales patterns and inventory performance to support stock planning and business decisions. Students build an exploratory data analysis project that examines a retail sales and inventory dataset, presents visual insights, and documents findings about sales activity and stock levels.",
        "coreStack": [
          "Python",
          "pandas",
          "Jupyter",
          "matplotlib charts",
          "exploratory analysis"
        ],
        "alternatives": [
          "Programming language: R",
          "Data processing (Python): Polars",
          "Visualization (Python): Plotly",
          "Data processing (R): No approved alternative currently listed",
          "Visualization (R): No approved alternative currently listed",
          "No approved alternative currently listed: Jupyter"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains DATA.md listing the dataset's source, licence, row count and column count, and the dataset meets this tier's spec: at least 1,000 rows, 8 columns, 4 numeric columns and 2 categorical columns.",
            "evidence": "DATA.md and committed dataset file"
          },
          {
            "id": "R2",
            "text": "The repository contains an analysis notebook or script that loads the retail dataset and documents its structure, data types, missing-value counts and descriptive summaries.",
            "evidence": "Analysis notebooks or source scripts"
          },
          {
            "id": "R3",
            "text": "The repository contains exploratory analysis that examines retail sales and inventory patterns through at least four distinct analytical questions documented in the notebook or script.",
            "evidence": "Analysis notebooks or source scripts"
          },
          {
            "id": "R4",
            "text": "The repository contains at least three charts derived from the dataset, each with a title, labelled axes and a short interpretation explaining the displayed retail pattern.",
            "evidence": "Chart outputs and accompanying analysis"
          },
          {
            "id": "R5",
            "text": "The repository contains a written insights report describing at least three findings from the exploratory analysis and explaining their relevance to retail sales or inventory decisions.",
            "evidence": "Committed report and supporting analysis outputs"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required.",
          "DATA.md and dataset file or documented download script for Data Science and AI & ML projects."
        ]
      }
    ],
    "30": [
      {
        "code": "DSC-01-T3",
        "themeCode": "T3",
        "tierOrder": 1,
        "title": "Logistics Delivery Data Quality & Statistics",
        "overview": "Logistics analysts need to identify data quality issues and understand basic delivery performance from operational records. Students build a data analysis project that prepares a public logistics dataset by handling missing values or duplicate rows and produces descriptive statistics summarizing delivery performance.",
        "coreStack": [
          "Python",
          "pandas",
          "Jupyter"
        ],
        "alternatives": [
          "Programming language: R",
          "Data processing (Python): Polars",
          "Data processing (R): dplyr",
          "No approved alternative currently listed: Jupyter"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains DATA.md listing source, licence, row count and column count for a dataset of at least 1,000 rows and 6 columns containing missing values or duplicate rows.",
            "evidence": "DATA.md and dataset file or download script"
          },
          {
            "id": "R2",
            "text": "The repository contains an analysis notebook or script that handles missing values or duplicate rows and exports the processed dataset without altering the raw input.",
            "evidence": "Analysis notebook or script and data-processing logic"
          },
          {
            "id": "R3",
            "text": "The repository contains a committed processed-data summary reporting the original row count, missing-value count, duplicate-row count and remaining row count after processing.",
            "evidence": "Analysis output and committed summary file"
          },
          {
            "id": "R4",
            "text": "The repository contains a committed descriptive statistics report showing count, mean, median, standard deviation, min and max for numeric columns and frequency counts for categorical columns.",
            "evidence": "Analysis notebook or script and committed statistics report"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required.",
          "DATA.md and dataset file or documented download script for Data Science and AI & ML projects."
        ]
      },
      {
        "code": "DSC-02-T4",
        "themeCode": "T4",
        "tierOrder": 2,
        "title": "E-commerce Customer Behaviour Analysis",
        "overview": "E-commerce business analysts need to understand customer purchasing patterns and shopping behaviour to support business decisions. Students build an exploratory data analysis project that examines a public e-commerce dataset, creates visual summaries of customer behaviour and presents written insights based on the findings.",
        "coreStack": [
          "Python",
          "pandas",
          "Jupyter",
          "matplotlib charts",
          "exploratory analysis"
        ],
        "alternatives": [
          "Programming language: R",
          "Data processing (Python): Polars",
          "Visualization (Python): Plotly",
          "Data processing (R): dplyr",
          "Visualization (R): ggplot2"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains DATA.md listing source, licence, row count and column count for a dataset of at least 1,000 rows and 8 columns with at least 4 numeric and 2 categorical columns.",
            "evidence": "DATA.md and dataset file or download script"
          },
          {
            "id": "R2",
            "text": "The repository contains an analysis notebook or script documenting exploratory analysis with summary statistics, value distributions and missing-value counts.",
            "evidence": "Analysis notebook or script and committed analysis output"
          },
          {
            "id": "R3",
            "text": "The repository contains at least three distinct charts presenting e-commerce customer behaviour patterns, each with a descriptive title and labelled axes where applicable.",
            "evidence": "Analysis notebook or script and committed chart files"
          },
          {
            "id": "R4",
            "text": "The repository contains a written insights report presenting at least four analytical findings, each citing a specific reported statistic or chart.",
            "evidence": "Committed insights report and supporting analysis outputs"
          },
          {
            "id": "R5",
            "text": "The insights report includes at least three actionable recommendations tied directly to the reported e-commerce customer behaviour findings.",
            "evidence": "Committed insights report recommendations section"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required.",
          "DATA.md and dataset file or documented download script for Data Science and AI & ML projects."
        ]
      }
    ],
    "45": [
      {
        "code": "DSC-01-T2",
        "themeCode": "T2",
        "tierOrder": 1,
        "title": "Retail Sales & Inventory Data Preparation",
        "overview": "Retail operations managers often receive messy transaction and stock exports that distort revenue and inventory totals. Prepare a retail sales and inventory dataset by auditing data quality, applying documented cleaning steps and producing a descriptive statistics report.",
        "coreStack": [
          "Python",
          "pandas",
          "Jupyter"
        ],
        "alternatives": [
          "Programming language: R",
          "Data processing (Python): Polars",
          "Data processing (R): No approved alternative currently listed",
          "No approved alternative currently listed: Jupyter"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains DATA.md listing the dataset's source, licence, row count and column count, and the dataset meets this tier's spec: at least 1,000 rows and 6 columns, containing missing values or duplicate rows.",
            "evidence": "DATA.md and committed dataset file or download script"
          },
          {
            "id": "R2",
            "text": "The repository contains a notebook or script that loads the retail dataset and prints or exports an initial data-quality audit listing column data types, missing-value counts and duplicate-row counts.",
            "evidence": "Analysis notebook or script and initial audit output"
          },
          {
            "id": "R3",
            "text": "The data-cleaning implementation handles missing values and duplicate rows using documented rules, and commits a before-and-after cleaning summary showing exact record counts.",
            "evidence": "Cleaning code and committed summary table or file"
          },
          {
            "id": "R4",
            "text": "The committed descriptive statistics report includes count, mean, median, standard deviation, minimum and maximum for numeric fields, plus frequency counts for categorical fields.",
            "evidence": "Notebook outputs and committed statistics report file"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "DATA.md and dataset file or documented download script for Data Science and AI & ML projects."
        ]
      },
      {
        "code": "DSC-02-T3",
        "themeCode": "T3",
        "tierOrder": 2,
        "title": "Logistics & Delivery Performance EDA",
        "overview": "Supply chain analysts need to diagnose late deliveries, transit bottlenecks and regional variance across shipment records. Conduct an exploratory data analysis on a logistics and delivery dataset with visual charts and written business insights.",
        "coreStack": [
          "Python",
          "pandas",
          "Jupyter",
          "matplotlib charts",
          "exploratory analysis"
        ],
        "alternatives": [
          "Programming language: R",
          "Data processing (Python): Polars",
          "Visualization (Python): Plotly",
          "Data processing (R): No approved alternative currently listed",
          "Visualization (R): No approved alternative currently listed",
          "No approved alternative currently listed: Jupyter"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains DATA.md listing the dataset's source, licence, row count and column count, and the dataset meets this tier's spec: at least 1,000 rows and 8 columns with at least 4 numeric and 2 categorical columns.",
            "evidence": "DATA.md and committed dataset file or download script"
          },
          {
            "id": "R2",
            "text": "The repository contains a notebook or script that loads the dataset and documents row count, column types, missing-value counts and summary statistics before exploratory grouping begins.",
            "evidence": "Analysis notebook or script outputs"
          },
          {
            "id": "R3",
            "text": "The exploratory analysis investigates at least four distinct logistics performance questions covering delivery timeliness, distribution spreads and comparisons across categories or regions.",
            "evidence": "Analysis notebook sections and grouped summary outputs"
          },
          {
            "id": "R4",
            "text": "The repository includes at least four committed chart images, each containing a title, labelled axes and a written interpretation below or alongside the visualization.",
            "evidence": "Saved chart files and notebook commentary"
          },
          {
            "id": "R5",
            "text": "The committed written insights report summarizes at least four key findings, cites supporting numbers from the analysis and proposes three logistics actions grounded in those findings.",
            "evidence": "Committed markdown or report file"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "DATA.md and dataset file or documented download script for Data Science and AI & ML projects."
        ]
      },
      {
        "code": "DSC-03-T4",
        "themeCode": "T4",
        "tierOrder": 3,
        "title": "E-Commerce Behaviour SQL Dashboard Report",
        "overview": "E-commerce analytics teams need to combine separate operational tables to uncover purchasing patterns, repeat-order behaviour and category revenue. Build a multi-source SQL analysis pipeline on an e-commerce dataset and publish a dashboard-style summary report with charts and written recommendations.",
        "coreStack": [
          "Python",
          "pandas",
          "Jupyter",
          "matplotlib charts",
          "exploratory analysis",
          "SQL on SQLite",
          "combining multiple data sources",
          "dashboard-style report"
        ],
        "alternatives": [
          "Programming language: R",
          "Data processing (Python): Polars",
          "Visualization (Python): Plotly",
          "SQL database: DuckDB, PostgreSQL",
          "Data processing (R): No approved alternative currently listed",
          "Visualization (R): No approved alternative currently listed",
          "No approved alternative currently listed: Jupyter"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains DATA.md listing the dataset's source, licence, row count and column count, and the dataset meets this tier's spec: two tables joinable on a key, or one table split into two.",
            "evidence": "DATA.md and dataset files or download script"
          },
          {
            "id": "R2",
            "text": "The loading script or notebook imports both tables into the local SQL database, defines table schemas with primary and join keys, and outputs unmatched and duplicate join-key counts.",
            "evidence": "Database loading script, schema definitions and join-validation output"
          },
          {
            "id": "R3",
            "text": "The repository contains at least six committed SQL queries that join both tables and apply aggregations, filtering, sorting and at least one window function or common table expression.",
            "evidence": "Committed `.sql` files or notebook SQL cells"
          },
          {
            "id": "R4",
            "text": "The query results are exported or saved as committed summary tables displaying record counts, revenue or activity totals and category or segment breakdowns.",
            "evidence": "Committed CSV, JSON or markdown result tables"
          },
          {
            "id": "R5",
            "text": "The dashboard-style report combines at least four visual charts derived from the SQL outputs, each with a title, labelled axes and key numeric takeaway.",
            "evidence": "Committed report file (HTML, PDF or Markdown) and chart images"
          },
          {
            "id": "R6",
            "text": "The report closes with a written decision summary presenting at least three e-commerce recommendations directly linked to figures from the SQL queries and charts.",
            "evidence": "Report recommendation section with cited numbers"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          "DATA.md and dataset file or documented download script for Data Science and AI & ML projects."
        ]
      }
    ],
    "60": [
      {
        "code": "DSC-01-T4",
        "themeCode": "T4",
        "tierOrder": 1,
        "title": "E-commerce Customer Behaviour Data Preparation",
        "overview": "E-commerce analysts often receive raw browsing and purchase logs with missing entries and duplicate rows that skew customer metrics. Prepare an e-commerce customer behaviour dataset by auditing data quality, applying documented preparation steps and producing a descriptive statistics report.",
        "coreStack": [
          "Python",
          "pandas",
          "Jupyter"
        ],
        "alternatives": [
          "Programming language: R",
          "Data processing (Python): Polars",
          "Data processing (R): No approved alternative currently listed",
          "No approved alternative currently listed: Jupyter"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains DATA.md listing the dataset's source, licence, row count and column count, and the dataset meets this tier's spec: at least 1,000 rows and 6 columns, containing missing values or duplicate rows.",
            "evidence": "DATA.md and committed dataset file or download script"
          },
          {
            "id": "R2",
            "text": "The repository contains a notebook or script that loads the customer dataset and exports an initial data-quality audit listing column data types, missing-value counts and duplicate-row counts.",
            "evidence": "Analysis notebook or script and initial audit output"
          },
          {
            "id": "R3",
            "text": "The data-preparation code resolves missing values and duplicate rows using documented rules, and commits a before-and-after summary showing exact record counts.",
            "evidence": "Data-preparation code and committed summary table or file"
          },
          {
            "id": "R4",
            "text": "The committed descriptive statistics report includes count, mean, median, standard deviation, minimum and maximum for numeric fields, plus frequency counts for categorical fields.",
            "evidence": "Notebook outputs and committed statistics report file"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "DATA.md and dataset file or documented download script for Data Science and AI & ML projects."
        ]
      },
      {
        "code": "DSC-02-T5",
        "themeCode": "T5",
        "tierOrder": 2,
        "title": "Telecom Customer Churn Exploratory Analysis",
        "overview": "Telecom retention teams need visual insights into customer usage patterns and service segments associated with account cancellations. Perform an exploratory data analysis on a telecom customer churn dataset, generating committed visualizations and a structured written insights report.",
        "coreStack": [
          "Python",
          "pandas",
          "Jupyter",
          "matplotlib charts",
          "exploratory analysis"
        ],
        "alternatives": [
          "Programming language: R",
          "Data processing (Python): Polars",
          "Data processing (R): No approved alternative currently listed",
          "Visualization (Python): Plotly",
          "Visualization (R): No approved alternative currently listed",
          "No approved alternative currently listed: Jupyter"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains DATA.md listing the dataset's source, licence, row count and column count, and the dataset meets this tier's spec: at least 1,000 rows and 8 columns with at least 4 numeric and 2 categorical columns.",
            "evidence": "DATA.md and committed dataset file or download script"
          },
          {
            "id": "R2",
            "text": "The exploratory analysis code computes univariate summaries, missing-value percentages, outlier checks and grouped comparisons across at least two categorical dimensions.",
            "evidence": "Notebook or analysis script and computed summary tables"
          },
          {
            "id": "R3",
            "text": "The repository contains at least four committed chart images with titles, labeled axes and legends covering numeric distributions, categorical counts, segment comparisons and numeric correlations.",
            "evidence": "Committed chart image files and plotting code"
          },
          {
            "id": "R4",
            "text": "The correlation analysis exports a numeric correlation matrix table identifying the three strongest feature pairs with exact correlation values.",
            "evidence": "Correlation calculation code and committed table or output"
          },
          {
            "id": "R5",
            "text": "The committed written insights report contains headings for Executive Summary, Key Findings, Data Limitations and Retention Recommendations, referencing exact figures from the analysis outputs.",
            "evidence": "Committed insights markdown or report file"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "DATA.md and dataset file or documented download script for Data Science and AI & ML projects."
        ]
      },
      {
        "code": "DSC-03-T6",
        "themeCode": "T6",
        "tierOrder": 3,
        "title": "HR Attrition Multi-Source SQL Analysis",
        "overview": "Human resources leaders need unified workforce insights drawn from separate employee profile and performance or compensation tables to understand attrition patterns. Build a multi-source SQL analysis pipeline and dashboard-style report examining HR and employee attrition data.",
        "coreStack": [
          "Python",
          "pandas",
          "Jupyter",
          "matplotlib charts",
          "exploratory analysis",
          "SQL on SQLite",
          "combining multiple data sources",
          "dashboard-style report"
        ],
        "alternatives": [
          "Programming language: R",
          "Data processing (Python): Polars",
          "Data processing (R): No approved alternative currently listed",
          "Visualization (Python): Plotly",
          "Visualization (R): No approved alternative currently listed",
          "SQL database: DuckDB, PostgreSQL",
          "No approved alternative currently listed: Jupyter"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains DATA.md listing the dataset's source, licence, row count and column count, and the dataset meets this tier's spec: two tables joinable on a key, or one table split into two.",
            "evidence": "DATA.md and committed dataset file or download script"
          },
          {
            "id": "R2",
            "text": "The database loading script imports both tables into a relational database with documented primary and join keys, verifying row counts before and after loading.",
            "evidence": "Ingestion script, schema definitions and row-count checks"
          },
          {
            "id": "R3",
            "text": "The repository contains at least five committed SQL queries using joins, grouping, filtering and aggregations to analyze attrition rates, department summaries and tenure segments.",
            "evidence": "SQL query files or query strings in analysis code"
          },
          {
            "id": "R4",
            "text": "The analysis executes a multi-source join validation step checking unmatched keys, duplicate join records and missing attribute counts across the joined dataset.",
            "evidence": "Join-validation code and committed verification output"
          },
          {
            "id": "R5",
            "text": "The repository contains at least four committed chart images generated from the joined SQL query outputs, each containing a title, axis labels and legend.",
            "evidence": "Committed chart image files and plotting code"
          },
          {
            "id": "R6",
            "text": "The committed dashboard-style report presents headings for Workforce Overview, Key Attrition KPIs, Department Findings, Embedded Visuals and Actionable Recommendations referencing exact query results.",
            "evidence": "Committed dashboard report markdown or document"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "DATA.md and dataset file or documented download script for Data Science and AI & ML projects."
        ]
      }
    ],
    "90": [
      {
        "code": "DSC-01-T5",
        "themeCode": "T5",
        "tierOrder": 1,
        "title": "Telecom Customer Churn Data Audit",
        "overview": "Telecom operations teams face unreliable retention reporting when raw customer records contain duplicates and missing entries. Perform a data-cleaning and descriptive-statistics study on a public telecom churn dataset to produce a documented summary of data quality and core distributions.",
        "coreStack": [
          "Python",
          "pandas",
          "Jupyter"
        ],
        "alternatives": [
          "Programming language: R",
          "Data processing (Python): Polars",
          "Data processing (R): dplyr",
          "No approved alternative currently listed: Jupyter"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains DATA.md listing the dataset's source, licence, row count and column count, and the dataset has at least 1,000 rows and 6 columns, containing missing values or duplicate rows.",
            "evidence": "DATA.md documentation and dataset file or download script"
          },
          {
            "id": "R2",
            "text": "The analysis script or notebook profiles initial missing-value counts per column, duplicate row count and data types before applying transformations, saving the report to a file.",
            "evidence": "Script or notebook cells and committed initial audit output"
          },
          {
            "id": "R3",
            "text": "The cleaning step handles missing values with documented rules and removes duplicate rows, recording before-and-after row counts and remaining missing values in a committed summary file.",
            "evidence": "Cleaning code and committed before-after summary file"
          },
          {
            "id": "R4",
            "text": "The analysis computes descriptive statistics—count, mean, median, standard deviation, minimum and maximum—for numeric columns and category frequencies for categorical columns, saving results to a committed file.",
            "evidence": "Statistics computation code and committed descriptive summary file"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required.",
          "DATA.md and dataset file or documented download script for Data Science and AI & ML projects."
        ]
      },
      {
        "code": "DSC-02-T6",
        "themeCode": "T6",
        "tierOrder": 2,
        "title": "HR Attrition Exploratory Data Analysis",
        "overview": "Human resources teams struggle to identify which workforce factors correlate with employee departures when viewing raw spreadsheet tables alone. Conduct an exploratory data analysis with summary statistics, visualizations and written insights on a public HR attrition dataset.",
        "coreStack": [
          "Python",
          "pandas",
          "Jupyter",
          "Matplotlib"
        ],
        "alternatives": [
          "Programming language: R",
          "Data processing (Python): Polars",
          "Data processing (R): dplyr",
          "Visualization (Python): Plotly",
          "Visualization (R): ggplot2",
          "No approved alternative currently listed: Jupyter"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains DATA.md listing the dataset's source, licence, row count and column count, and the dataset has at least 1,000 rows and 8 columns with at least 4 numeric and 2 categorical columns.",
            "evidence": "DATA.md documentation and dataset file or download script"
          },
          {
            "id": "R2",
            "text": "The cleaning workflow reports missing values, duplicate rows and detected outliers before writing a summary table of final dimensions and cleaned column data types.",
            "evidence": "Notebook or script cells and committed cleaning summary"
          },
          {
            "id": "R3",
            "text": "The repository commits at least five visualizations—including distribution histograms, a correlation heatmap and grouped category comparisons—with axis labels, titles and readable legends.",
            "evidence": "Committed image files and plotting code"
          },
          {
            "id": "R4",
            "text": "The analysis evaluates relationships between numeric and categorical variables through grouped aggregations and cross-tabulations saved as committed output files.",
            "evidence": "Aggregation code and committed table outputs"
          },
          {
            "id": "R5",
            "text": "The repository includes an insights report with headings for Key Findings, Patterns Observed, Data Limitations and Recommended Follow-Up Questions grounded in the committed charts and tables.",
            "evidence": "Written insights markdown file and section headings"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required.",
          "DATA.md and dataset file or documented download script for Data Science and AI & ML projects."
        ]
      },
      {
        "code": "DSC-03-T1",
        "themeCode": "T1",
        "tierOrder": 3,
        "title": "Banking Loan Portfolio SQL Analysis",
        "overview": "Credit risk analysts working across fragmented loan and borrower tables need unified relational queries to monitor portfolio health. Load two related banking loan tables into a local SQL database and produce a multi-source analysis with a dashboard-style report.",
        "coreStack": [
          "Python",
          "pandas",
          "Jupyter",
          "Matplotlib",
          "SQLite"
        ],
        "alternatives": [
          "Programming language: R",
          "Data processing (Python): Polars",
          "Data processing (R): dplyr",
          "Visualization (Python): Plotly",
          "Visualization (R): ggplot2",
          "SQL database (when required): DuckDB, PostgreSQL",
          "No approved alternative currently listed: Jupyter"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains DATA.md listing the dataset's source, licence, row count and column count, and the dataset includes two tables joinable on a key, or one table split into two.",
            "evidence": "DATA.md documentation and dataset file or download script"
          },
          {
            "id": "R2",
            "text": "The data-loading script creates two normalized relational tables linked by a shared key and verifies join coverage and unmatched row counts in a committed output file.",
            "evidence": "Database loading script, schema definitions and join-audit output"
          },
          {
            "id": "R3",
            "text": "The repository contains at least eight documented SQL queries using joins, aggregations, grouped filters, window functions or common table expressions answering portfolio risk questions.",
            "evidence": "SQL script files or notebook query blocks"
          },
          {
            "id": "R4",
            "text": "The analysis exports query outputs as structured result files covering summary totals, risk-tier distributions and concentration metrics across segments.",
            "evidence": "Export scripts and committed query result files"
          },
          {
            "id": "R5",
            "text": "The repository commits at least four dashboard visualizations combining metrics across the joined tables with clear titles, units and source notes.",
            "evidence": "Chart image files and visualization code"
          },
          {
            "id": "R6",
            "text": "The repository includes a dashboard-style report with headings for Portfolio Overview, SQL Methodology, Key Metrics, Visual Summary and Risk Recommendations referencing the committed charts.",
            "evidence": "Report markdown or HTML file with headings"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required.",
          "DATA.md and dataset file or documented download script for Data Science and AI & ML projects."
        ]
      },
      {
        "code": "DSC-04-T2",
        "themeCode": "T2",
        "tierOrder": 4,
        "title": "Retail Sales Statistical & Trend Analysis",
        "overview": "Retail planning teams often misread seasonal fluctuations as permanent sales shifts when relying only on simple averages. Perform statistical hypothesis testing, confidence-interval estimation and time-series trend analysis on a public retail sales dataset with committed visual and written reports.",
        "coreStack": [
          "Python",
          "pandas",
          "Jupyter",
          "Matplotlib",
          "SQLite",
          "scipy or statsmodels"
        ],
        "alternatives": [
          "Programming language: R",
          "Data processing (Python): Polars",
          "Data processing (R): dplyr",
          "Visualization (Python): Plotly",
          "Visualization (R): ggplot2",
          "SQL database (when required): DuckDB, PostgreSQL",
          "No approved alternative currently listed: Jupyter, scipy or statsmodels"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains DATA.md listing the dataset's source, licence, row count and column count, and the dataset has at least 2,000 rows with a date column.",
            "evidence": "DATA.md documentation and dataset file or download script"
          },
          {
            "id": "R2",
            "text": "The preprocessing script parses date records, validates chronological ordering, aggregates metrics across at least two time granularities and saves the cleaned time-series summary to a file.",
            "evidence": "Preprocessing code and committed time-series summary"
          },
          {
            "id": "R3",
            "text": "The statistical module conducts at least three formal hypothesis tests comparing segments or periods, documenting null hypotheses, test statistics, p-values and alpha thresholds in a committed report.",
            "evidence": "Statistical test code and committed results table"
          },
          {
            "id": "R4",
            "text": "The analysis computes 95% confidence intervals for key segment or period metrics and verifies test assumptions such as sample size or distribution checks in committed output.",
            "evidence": "Confidence-interval code, assumption checks and output files"
          },
          {
            "id": "R5",
            "text": "The repository commits at least four trend visualizations showing time-series movements, rolling averages or seasonal patterns and comparative interval plots with titles and units.",
            "evidence": "Committed chart images and plotting code"
          },
          {
            "id": "R6",
            "text": "The analysis script separates exploratory calculations from reusable statistical helper functions accompanied by brief inline documentation.",
            "evidence": "Modular script files and helper function definitions"
          },
          {
            "id": "R7",
            "text": "The repository contains a written decision report with headings for Data Scope, Hypothesis Results, Confidence Intervals, Trend Insights, Caveats and Business Recommendations citing committed numbers.",
            "evidence": "Written report markdown file and section headings"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required.",
          "DATA.md and dataset file or documented download script for Data Science and AI & ML projects."
        ]
      }
    ],
    "180": [
      {
        "code": "DSC-01-T6",
        "themeCode": "T6",
        "tierOrder": 1,
        "title": "HR and Employee Attrition Data Analysis",
        "overview": "People operations teams struggle to turn raw workforce records into accurate summary figures when files contain missing entries and duplicate rows. Build a reproducible data analysis workflow on HR and Employee Attrition data that prepares the raw dataset, computes descriptive statistics and saves summary outputs.",
        "coreStack": [
          "Python",
          "pandas",
          "Jupyter"
        ],
        "alternatives": [
          "Programming language: R (using dplyr)",
          "Data processing (Python): Polars",
          "No approved alternative currently listed: Jupyter (notebook environment)"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains `DATA.md` listing the dataset's source, licence, row count and column count, and confirms at least 1,000 rows, 6 columns and missing values or duplicate rows.",
            "evidence": "`DATA.md` and dataset file or download script"
          },
          {
            "id": "R2",
            "text": "The analysis script or notebook loads the raw dataset, removes duplicate records, handles missing values using a documented rule, and records before-and-after row counts and missing-value counts.",
            "evidence": "Analysis notebook or script and preprocessing code"
          },
          {
            "id": "R3",
            "text": "The repository contains a committed summary output file reporting mean, median, standard deviation, minimum and maximum for each numeric field and value counts for categorical fields.",
            "evidence": "Committed summary report or CSV output"
          },
          {
            "id": "R4",
            "text": "The README documents the data preparation rules, the exact command to reproduce the analysis, and a note confirming no real personal data is published.",
            "evidence": "README reproduction and privacy sections"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required.",
          "DATA.md and dataset file or documented download script for Data Science and AI & ML projects."
        ]
      },
      {
        "code": "DSC-02-T1",
        "themeCode": "T1",
        "tierOrder": 2,
        "title": "Banking Loan Portfolio Exploratory Analysis",
        "overview": "Credit risk analysts need visual summaries of loan portfolios to spot skewed balances, category imbalances and relationships between numeric attributes before modeling. Build an exploratory data analysis project on Banking Loan Portfolio data that prepares the dataset, generates labeled charts and commits written insights.",
        "coreStack": [
          "Python",
          "pandas",
          "Jupyter",
          "Matplotlib"
        ],
        "alternatives": [
          "Programming language: R (using dplyr and ggplot2)",
          "Data processing (Python): Polars",
          "Visualization (Python): Plotly",
          "No approved alternative currently listed: Jupyter (notebook environment)"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains `DATA.md` listing the dataset's source, licence, row count and column count, and confirms at least 1,000 rows, 8 columns, 4 numeric columns and 2 categorical columns.",
            "evidence": "`DATA.md` and dataset file or download script"
          },
          {
            "id": "R2",
            "text": "The preprocessing script or notebook removes duplicates, imputes or filters missing values, validates numeric data types and outputs summary counts before and after preparation.",
            "evidence": "Notebook or script preprocessing cells"
          },
          {
            "id": "R3",
            "text": "The analysis computes descriptive statistics and a correlation table across numeric variables, saving the resulting numeric summary tables as committed output files.",
            "evidence": "Analysis code and committed summary table files"
          },
          {
            "id": "R4",
            "text": "The repository contains at least four committed chart images (distribution plot, categorical bar chart, relationship scatter or box plot, and correlation heatmap) with titles and axis labels.",
            "evidence": "Committed image files and plotting code"
          },
          {
            "id": "R5",
            "text": "The repository includes a written insights report organized into Data Overview, Key Patterns, Outliers or Anomalies and Business Recommendations referencing the generated charts and metrics.",
            "evidence": "Committed markdown insights report"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required.",
          "DATA.md and dataset file or documented download script for Data Science and AI & ML projects."
        ]
      },
      {
        "code": "DSC-03-T2",
        "themeCode": "T2",
        "tierOrder": 3,
        "title": "Retail Sales and Inventory SQL Analysis",
        "overview": "Retail managers often store sales transactions and product inventory separately, preventing unified visibility into stock turnover and revenue concentration. Build a multi-source Retail Sales and Inventory analysis that joins two tables inside a relational SQL database, answers business questions with queries and commits a dashboard-style report.",
        "coreStack": [
          "Python",
          "pandas",
          "Jupyter",
          "Matplotlib",
          "SQLite (SQL analysis)",
          "multi-source data joining",
          "dashboard-style report"
        ],
        "alternatives": [
          "Programming language: R (using dplyr and ggplot2)",
          "Data processing (Python): Polars",
          "Visualization (Python): Plotly",
          "SQL database: DuckDB, PostgreSQL",
          "No approved alternative currently listed: Jupyter (notebook environment)"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains `DATA.md` listing the dataset's source, licence, row count and column count, and confirms two tables joinable on a shared key or one table split into two.",
            "evidence": "`DATA.md` and dataset files or download script"
          },
          {
            "id": "R2",
            "text": "The data ingestion script loads both source tables into a local relational database with defined schemas, primary or join keys and documented handling of unmatched records.",
            "evidence": "Database loading script and schema definitions"
          },
          {
            "id": "R3",
            "text": "The repository contains at least six SQL query scripts or notebook cells using joins, aggregations, grouping, sorting and window or subquery logic to answer stated retail questions.",
            "evidence": "SQL files or embedded SQL query cells"
          },
          {
            "id": "R4",
            "text": "The analysis exports joined KPI summary tables covering overall totals, category-level breakdowns and top or bottom performers as committed output files.",
            "evidence": "Committed KPI CSV or markdown tables"
          },
          {
            "id": "R5",
            "text": "The repository contains at least five committed visual charts with clear titles, axis labels and legends illustrating revenue, volume and inventory comparison metrics.",
            "evidence": "Committed chart image files and visualization code"
          },
          {
            "id": "R6",
            "text": "The repository includes a dashboard-style summary report uniting headline KPIs, embedded charts, SQL query summaries and at least three concrete inventory or merchandising recommendations.",
            "evidence": "Committed dashboard report file"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required.",
          "DATA.md and dataset file or documented download script for Data Science and AI & ML projects."
        ]
      },
      {
        "code": "DSC-04-T3",
        "themeCode": "T3",
        "tierOrder": 4,
        "title": "Logistics and Delivery Performance Analysis",
        "overview": "Operations leaders managing shipment networks need statistical evidence—not guesswork—to tell whether transit delays differ across carriers or shift over time. Build a Logistics and Delivery Performance analysis combining data preparation, multi-table SQL checks, formal hypothesis tests, confidence intervals and time-series trend visuals.",
        "coreStack": [
          "Python",
          "pandas",
          "Jupyter",
          "Matplotlib",
          "SQLite (SQL analysis)",
          "scipy or statsmodels (hypothesis tests, confidence intervals, trend charts)"
        ],
        "alternatives": [
          "Programming language: R (using dplyr and ggplot2)",
          "Data processing (Python): Polars",
          "Visualization (Python): Plotly",
          "SQL database: DuckDB, PostgreSQL",
          "No approved alternative currently listed: Jupyter (notebook environment), statistical testing library"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains `DATA.md` listing the dataset's source, licence, row count and column count, and confirms at least 2,000 rows containing a date column.",
            "evidence": "`DATA.md` and dataset file or download script"
          },
          {
            "id": "R2",
            "text": "The preparation script standardizes dates, duplicates, missing values and outliers with before-and-after counts, loads records into a local SQL database, and runs SQL aggregation and data-quality check queries.",
            "evidence": "Prep script, SQL queries and check outputs"
          },
          {
            "id": "R3",
            "text": "The analysis checks statistical assumptions and performs at least two formal hypothesis tests comparing groups or periods, recording null hypotheses, test statistics, p-values and significance thresholds in committed output.",
            "evidence": "Statistical test code, assumption checks and results table"
          },
          {
            "id": "R4",
            "text": "The analysis computes 95% confidence intervals for at least two key numeric performance metrics across relevant segments and saves the interval table in the repository.",
            "evidence": "Confidence interval code and committed output file"
          },
          {
            "id": "R5",
            "text": "The trend analysis aggregates metrics over time (daily, weekly or monthly), applies rolling averages or seasonality checks, and saves at least two time-series trend charts.",
            "evidence": "Trend analysis code and committed chart files"
          },
          {
            "id": "R6",
            "text": "The repository contains at least four total committed charts covering group comparisons, metric distributions and temporal trends with titles, axis labels and annotated summaries.",
            "evidence": "Committed chart image files"
          },
          {
            "id": "R7",
            "text": "The repository includes a committed executive report detailing Methodology, Hypothesis Test Outcomes, Confidence Intervals, Trend Findings and at least three actionable operations recommendations.",
            "evidence": "Committed markdown or HTML report"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required.",
          "DATA.md and dataset file or documented download script for Data Science and AI & ML projects."
        ]
      },
      {
        "code": "DSC-05-T4",
        "themeCode": "T4",
        "tierOrder": 5,
        "title": "E-Commerce Customer Behaviour Segmentation",
        "overview": "E-commerce teams sending identical promotions to every shopper waste budget and miss churn signals across buyer lifecycles. Build an E-Commerce Customer Behaviour analysis applying unsupervised clustering and cohort retention analysis to group buyers, quantify segment differences and deliver prioritized marketing recommendations.",
        "coreStack": [
          "Python",
          "pandas",
          "Jupyter",
          "Matplotlib",
          "SQLite (SQL analysis)",
          "scipy or statsmodels",
          "scikit-learn (clustering)",
          "cohort tables"
        ],
        "alternatives": [
          "Programming language: R (using dplyr and ggplot2)",
          "Data processing (Python): Polars",
          "Visualization (Python): Plotly",
          "SQL database: DuckDB, PostgreSQL",
          "No approved alternative currently listed: Jupyter (notebook environment), statistical testing library, clustering library"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains `DATA.md` listing the dataset's source, licence, row count and column count, and confirms at least 5,000 rows and at least 6 numeric columns.",
            "evidence": "`DATA.md` and dataset file or download script"
          },
          {
            "id": "R2",
            "text": "The preprocessing pipeline handles missing values, duplicates, outlier treatment and feature scaling prior to clustering, logging all transformation choices in committed code or summary output.",
            "evidence": "Preprocessing script or notebook and summary log"
          },
          {
            "id": "R3",
            "text": "The clustering workflow tests at least three candidate cluster counts, computes an internal validation score (such as silhouette or inertia) for each, and saves the selection chart.",
            "evidence": "Clustering script, metrics table and elbow or silhouette plot"
          },
          {
            "id": "R4",
            "text": "The final segmentation assigns every record to a cluster, profiles cluster sizes and summary averages across numeric attributes, and saves the segment profile table.",
            "evidence": "Committed segment profile CSV or markdown file"
          },
          {
            "id": "R5",
            "text": "The analysis builds a cohort retention or behavioral matrix across time windows or grouped tiers, committing the cohort table values and a visual heatmap chart.",
            "evidence": "Cohort code, committed matrix file and heatmap image"
          },
          {
            "id": "R6",
            "text": "The repository runs at least one statistical test validating differences across segments and commits test statistics, p-values and confidence intervals in a results file.",
            "evidence": "Statistical validation code and committed test results"
          },
          {
            "id": "R7",
            "text": "The repository contains at least five committed visual charts including cluster selection, segment comparison, cohort heatmap and key distribution visuals with clear labels.",
            "evidence": "Committed chart image files"
          },
          {
            "id": "R8",
            "text": "The repository includes a strategic recommendations report naming each segment, describing behavioral profiles, highlighting cohort drop-offs and proposing prioritized actions tied directly to observed metrics.",
            "evidence": "Committed segmentation strategy report"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required.",
          "DATA.md and dataset file or documented download script for Data Science and AI & ML projects."
        ]
      },
      {
        "code": "DSC-06-T5",
        "themeCode": "T5",
        "tierOrder": 6,
        "title": "Telecom Customer Churn Decision Pipeline",
        "overview": "Subscription telecom teams lose recurring revenue when churn insights stay trapped in scattered notebooks that cannot be rerun reliably after new data arrives. Build an end-to-end, one-command reproducible Telecom Customer Churn analysis pipeline transforming raw data into exploratory visuals, statistical tests, segments and an executive decision report.",
        "coreStack": [
          "Python",
          "pandas",
          "Jupyter",
          "Matplotlib",
          "SQLite (SQL analysis)",
          "scipy or statsmodels",
          "scikit-learn (clustering)",
          "cohort tables",
          "one-command reproducible pipeline"
        ],
        "alternatives": [
          "Programming language: R (using dplyr and ggplot2)",
          "Data processing (Python): Polars",
          "Visualization (Python): Plotly",
          "SQL database: DuckDB, PostgreSQL",
          "No approved alternative currently listed: Jupyter (notebook environment), statistical testing library, clustering library, reproducible run script"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains `DATA.md` listing the dataset's source, licence, row count and column count, and confirms at least 5,000 rows fitting telecom customer churn analysis.",
            "evidence": "`DATA.md` and dataset file or download script"
          },
          {
            "id": "R2",
            "text": "The modular preprocessing script loads raw data, enforces schema checks, handles missing values and duplicates, and writes a prepared dataset summary with before-and-after counts.",
            "evidence": "Preprocessing module and committed summary output"
          },
          {
            "id": "R3",
            "text": "The pipeline runs exploratory analysis and SQL aggregations over a local relational database, exporting summary KPI tables covering churn rates and service-group breakdowns.",
            "evidence": "SQL query modules and committed KPI files"
          },
          {
            "id": "R4",
            "text": "The statistical analysis executes at least two hypothesis tests and computes 95% confidence intervals comparing churned and retained groups, committing all test statistics and p-values.",
            "evidence": "Statistical module and committed test output"
          },
          {
            "id": "R5",
            "text": "The segmentation analysis assigns customers into clusters using validated cluster counts, profiles each segment's metrics and churn share, and saves segment profile and cohort tables.",
            "evidence": "Segmentation module, cluster table and cohort file"
          },
          {
            "id": "R6",
            "text": "The repository commits at least six labeled chart images covering distributions, group churn comparisons, temporal or tenure trends, cluster profiles and cohort heatmap views.",
            "evidence": "Committed chart image files and plotting code"
          },
          {
            "id": "R7",
            "text": "The single entry-point script executes ingestion, preparation, SQL aggregation, statistics, segmentation and chart generation end to end without manual notebook cell reordering.",
            "evidence": "Entry-point pipeline script and stage imports"
          },
          {
            "id": "R8",
            "text": "The repository includes a committed decision report summarizing Problem Scope, Data Quality, Key Findings, High-Risk Segments, Limitations and prioritized retention recommendations with supporting numbers.",
            "evidence": "Committed final decision report"
          },
          {
            "id": "R9",
            "text": "The README documents the exact one-command reproduction step, dependency installation, expected generated output files and a clear statement confirming all data complies with public licensing.",
            "evidence": "README reproduction and licensing sections"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required.",
          "DATA.md and dataset file or documented download script for Data Science and AI & ML projects."
        ]
      }
    ]
  },
  "ai-machine-learning": {
    "15": [
      {
        "code": "AML-01-T1",
        "themeCode": "T1",
        "tierOrder": 1,
        "title": "Customer Churn Prediction Model",
        "overview": "Customer retention analysts need to identify customers who may discontinue a service. The student builds a basic machine learning model using customer churn data and produces a report showing the model's evaluation metrics.",
        "coreStack": [
          "Python",
          "scikit-learn",
          "Jupyter"
        ],
        "alternatives": [
          "Programming language: R",
          "Machine learning (R): Tidymodels, Caret",
          "No approved alternative currently listed: Machine learning (Python), Jupyter"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains DATA.md listing the dataset's source, licence, row count and column count, and the dataset meets this tier's spec: at least 2,000 rows and 8 feature columns with a binary or categorical target.",
            "evidence": "Dataset documentation and dataset metadata"
          },
          {
            "id": "R2",
            "text": "The dataset contains customer churn records with a binary or categorical target, and the repository documents the selected target and the features used for prediction.",
            "evidence": "Dataset description and training notebook or script"
          },
          {
            "id": "R3",
            "text": "The repository contains a training notebook or script using a fixed random seed, leak-free missing-value handling fitted on training data, a train-test split and at least one basic classification model for churn prediction.",
            "evidence": "Model training implementation and data-splitting logic"
          },
          {
            "id": "R4",
            "text": "The repository contains a committed metrics report showing the trained model's accuracy, precision, recall, F1-score and confusion matrix for the test data.",
            "evidence": "Generated model evaluation report"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete project implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required.",
          "DATA.md and dataset file or documented download script for Data Science and AI & ML projects."
        ]
      },
      {
        "code": "AML-02-T2",
        "themeCode": "T2",
        "tierOrder": 2,
        "title": "Loan Default Prediction Model",
        "overview": "Lending risk analysts need to identify borrowers who may fail to repay their loans. The student builds a machine learning project that applies feature engineering and compares multiple classification models to predict loan default.",
        "coreStack": [
          "Python",
          "scikit-learn",
          "Jupyter",
          "feature engineering",
          "comparing several models"
        ],
        "alternatives": [
          "Programming language: R",
          "Data processing (Python): Polars",
          "Data processing (R): No approved alternative currently listed",
          "Machine learning (R): Tidymodels, Caret",
          "No approved alternative currently listed: Machine learning (Python)"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains DATA.md listing the dataset's source, licence, row count and column count, and the dataset meets this tier's spec: at least 2,000 rows, 8 feature columns and a binary or categorical target, without personal data.",
            "evidence": "Dataset documentation and dataset metadata"
          },
          {
            "id": "R2",
            "text": "The repository contains a documented feature engineering process that transforms the original input features into additional or modified predictive features, with the transformations visible in the implementation.",
            "evidence": "Feature engineering implementation and notebook documentation"
          },
          {
            "id": "R3",
            "text": "The repository contains training code using a fixed random seed and leak-free preprocessing pipeline fitted on training data to train at least three distinct classification models for loan default prediction.",
            "evidence": "Model training implementation and model definitions"
          },
          {
            "id": "R4",
            "text": "The repository contains a committed model comparison report showing accuracy, precision, recall, F1-score and ROC-AUC for each trained model using the same test data.",
            "evidence": "Model evaluation outputs and comparison report"
          },
          {
            "id": "R5",
            "text": "The repository contains documented findings identifying the selected model and explaining its selection using the reported comparison metrics.",
            "evidence": "Written analysis and model comparison report"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required.",
          "DATA.md and dataset file or documented download script for Data Science and AI & ML projects."
        ]
      }
    ],
    "30": [
      {
        "code": "AML-01-T3",
        "themeCode": "T3",
        "tierOrder": 1,
        "title": "Marketing Campaign Response Prediction Model",
        "overview": "Marketing analysts need to identify which customers are likely to respond to promotional campaigns. The student builds a basic classification model using a public marketing campaign dataset and reports its predictive performance through evaluation metrics.",
        "coreStack": [
          "Python",
          "pandas",
          "scikit-learn",
          "Jupyter"
        ],
        "alternatives": [
          "Programming language: R",
          "Data processing (Python): Polars",
          "Data processing (R): dplyr",
          "Machine learning (R): Tidymodels, Caret",
          "No approved alternative currently listed: Jupyter, Machine learning (Python)"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains DATA.md listing source, licence, row count and column count for tabular data with a binary or categorical target, at least 2,000 rows and 8 feature columns.",
            "evidence": "DATA.md and dataset file or download script"
          },
          {
            "id": "R2",
            "text": "The training script or notebook uses a fixed-seed train/test split and leakage-free preprocessing fitted only on training data to train a classification model.",
            "evidence": "Training script or notebook and split/preprocessing code"
          },
          {
            "id": "R3",
            "text": "The repository contains a saved model artifact produced by the training process.",
            "evidence": "Serialized model artifact and related training code"
          },
          {
            "id": "R4",
            "text": "The repository contains a committed evaluation report showing accuracy, precision, recall, F1-score and a confusion matrix computed on the held-out test set.",
            "evidence": "Evaluation report or structured metrics output"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required.",
          "DATA.md and dataset file or documented download script for Data Science and AI & ML projects."
        ]
      },
      {
        "code": "AML-02-T4",
        "themeCode": "T4",
        "tierOrder": 2,
        "title": "Purchase Conversion Prediction Model",
        "overview": "Marketing analysts need to predict which potential customers are likely to complete a purchase. The student builds a classification project that engineers useful features from a public purchase-conversion dataset, trains multiple models and compares their predictive performance.",
        "coreStack": [
          "Python",
          "pandas",
          "scikit-learn",
          "Jupyter",
          "feature engineering",
          "comparing several models"
        ],
        "alternatives": [
          "Programming language: R",
          "Data processing (Python): Polars",
          "Data processing (R): dplyr",
          "Machine learning (R): Tidymodels, Caret",
          "No approved alternative currently listed: Jupyter, Machine learning (Python)"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains DATA.md listing source, licence, row count and column count for tabular data with a binary or categorical target, at least 2,000 rows and 8 feature columns.",
            "evidence": "DATA.md and dataset file or download script"
          },
          {
            "id": "R2",
            "text": "The training script or notebook applies a fixed-seed train/test split, performs leakage-free preprocessing fitted only on training data, and creates at least two derived features.",
            "evidence": "Feature engineering and split/preprocessing implementation"
          },
          {
            "id": "R3",
            "text": "The training code compares at least three distinct model families on the identical fixed-seed training and held-out testing split.",
            "evidence": "Model training and comparison implementation"
          },
          {
            "id": "R4",
            "text": "The repository contains a committed comparison report showing accuracy, precision, recall, F1-score and ROC-AUC for every evaluated model on the held-out test set.",
            "evidence": "Model evaluation report or structured metrics output"
          },
          {
            "id": "R5",
            "text": "The comparison report identifies the selected model and provides a written model-selection explanation grounded in the reported evaluation metrics.",
            "evidence": "Committed comparison report rationale section"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required.",
          "DATA.md and dataset file or documented download script for Data Science and AI & ML projects."
        ]
      }
    ],
    "45": [
      {
        "code": "AML-01-T2",
        "themeCode": "T2",
        "tierOrder": 1,
        "title": "Loan Default Prediction Baseline Model",
        "overview": "Credit risk analysts need an initial statistical benchmark to identify applications at risk of default. Build a baseline supervised classification workflow using a public loan default dataset and publish a committed evaluation report with core metrics.",
        "coreStack": [
          "Python",
          "scikit-learn",
          "Jupyter"
        ],
        "alternatives": [
          "Programming language: R",
          "Machine learning (R): Tidymodels, Caret",
          "No approved alternative currently listed: Machine learning (Python), Jupyter"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains DATA.md listing the dataset's source, licence, row count and column count, and the dataset meets this tier's spec: at least 2,000 rows and 8 feature columns with a binary or categorical target.",
            "evidence": "DATA.md and dataset file or download script"
          },
          {
            "id": "R2",
            "text": "The notebook or script documents the target definition, selected feature types, missing-value handling and preprocessing steps before model fitting begins.",
            "evidence": "Preprocessing code and notebook documentation"
          },
          {
            "id": "R3",
            "text": "The training code splits data into train and test subsets using a fixed random seed and trains at least one baseline classification model.",
            "evidence": "Data-splitting code and model training script or notebook"
          },
          {
            "id": "R4",
            "text": "The committed metrics report lists test-set accuracy, precision, recall, F1-score and confusion-matrix counts for the trained model.",
            "evidence": "Committed metrics JSON, CSV or Markdown report"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "DATA.md and dataset file or documented download script for Data Science and AI & ML projects."
        ]
      },
      {
        "code": "AML-02-T3",
        "themeCode": "T3",
        "tierOrder": 2,
        "title": "Marketing Campaign Response Model Comparison",
        "overview": "Marketing teams need to target customers most likely to respond to campaigns instead of wasting outreach budget across every segment. Engineer predictive features on a marketing campaign dataset, compare multiple classification models under identical evaluation splits and justify the winning model.",
        "coreStack": [
          "Python",
          "scikit-learn",
          "Jupyter",
          "pandas",
          "feature engineering",
          "comparing several models"
        ],
        "alternatives": [
          "Programming language: R",
          "Data processing (Python): Polars",
          "Machine learning (R): Tidymodels, Caret",
          "Data processing (R): No approved alternative currently listed",
          "No approved alternative currently listed: Machine learning (Python), Jupyter"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains DATA.md listing the dataset's source, licence, row count and column count, and the dataset meets this tier's spec: at least 2,000 rows and 8 feature columns with a binary or categorical target.",
            "evidence": "DATA.md and dataset file or download script"
          },
          {
            "id": "R2",
            "text": "The feature-engineering code creates at least three derived or transformed features and documents the rationale behind each transformation alongside the baseline feature set.",
            "evidence": "Feature-engineering functions and notebook commentary"
          },
          {
            "id": "R3",
            "text": "The training code uses one fixed train/test split and preprocessing pipeline without data leakage to train at least three distinct classification model families.",
            "evidence": "Model training code, split seed and pipeline definitions"
          },
          {
            "id": "R4",
            "text": "The committed comparison table reports test accuracy, precision, recall, F1-score and ROC-AUC (or equivalent macro score) for all three models before and after feature engineering.",
            "evidence": "Committed comparison CSV or Markdown report"
          },
          {
            "id": "R5",
            "text": "The written selection note identifies the chosen model and justifies the choice using trade-offs among the reported evaluation metrics and marketing outreach costs.",
            "evidence": "Written model-selection section in notebook or report"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "DATA.md and dataset file or documented download script for Data Science and AI & ML projects."
        ]
      },
      {
        "code": "AML-03-T4",
        "themeCode": "T4",
        "tierOrder": 3,
        "title": "Purchase Conversion Tuned Pipeline & API",
        "overview": "E-commerce product teams need a deployable scoring service that turns session data into real-time purchase conversion probabilities. Build a hyperparameter-tuned machine learning pipeline, serialize the trained artifact and expose it through a local inference API endpoint with schema validation.",
        "coreStack": [
          "Python",
          "scikit-learn",
          "Jupyter",
          "pandas",
          "feature engineering",
          "comparing several models",
          "model tuning pipeline",
          "FastAPI endpoint"
        ],
        "alternatives": [
          "Programming language: R",
          "Data processing (Python): Polars",
          "Machine learning (R): Tidymodels, Caret",
          "API framework: Flask",
          "Data processing (R): No approved alternative currently listed",
          "No approved alternative currently listed: Machine learning (Python), Jupyter"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains DATA.md listing the dataset's source, licence, row count and column count, and the dataset meets this tier's spec: at least 3,000 rows and 8 feature columns with a binary or categorical target.",
            "evidence": "DATA.md and dataset file or download script"
          },
          {
            "id": "R2",
            "text": "The training script builds a single reproducible preprocessing-and-model pipeline and executes cross-validated hyperparameter tuning over a declared parameter grid with a fixed random seed.",
            "evidence": "Training script, pipeline definition and tuning configuration"
          },
          {
            "id": "R3",
            "text": "The committed tuning report records tested parameter combinations, cross-validation mean and standard deviation scores, selected best parameters and final held-out test metrics (accuracy, precision, recall, F1-score, ROC-AUC).",
            "evidence": "Committed metrics and tuning report files"
          },
          {
            "id": "R4",
            "text": "The training script saves the fitted pipeline artifact alongside a metadata file listing feature names, target labels, training date and library versions.",
            "evidence": "Serialization code and committed model metadata file"
          },
          {
            "id": "R5",
            "text": "The inference API exposes `GET /health` (200) and `POST /predict` (200 or 422/400), validates incoming feature fields and returns predicted class plus probability score.",
            "evidence": "API route definitions, request-response schemas and error handlers"
          },
          {
            "id": "R6",
            "text": "The repository includes at least three committed sample prediction payloads and recorded responses (one positive-like, one negative-like and one invalid payload showing validation failure).",
            "evidence": "Sample payload files or documented request-response examples"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          ".env.example without secrets, where environment variables are required.",
          "DATA.md and dataset file or documented download script for Data Science and AI & ML projects."
        ]
      }
    ],
    "60": [
      {
        "code": "AML-01-T4",
        "themeCode": "T4",
        "tierOrder": 1,
        "title": "Purchase Conversion Baseline Prediction Model",
        "overview": "Digital commerce teams need an initial predictive model to estimate whether browsing sessions will end in a completed purchase. Build a reproducible machine learning pipeline that prepares tabular session data, trains a baseline classifier and commits an evaluation metrics report.",
        "coreStack": [
          "Python",
          "scikit-learn",
          "Jupyter"
        ],
        "alternatives": [
          "Programming language: R",
          "Machine learning (Python): No approved alternative currently listed",
          "Machine learning (R): Tidymodels, Caret",
          "No approved alternative currently listed: Jupyter"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains DATA.md listing the dataset's source, licence, row count and column count, and the dataset meets this tier's spec: tabular data with a binary or categorical target column, at least 2,000 rows and 8 feature columns.",
            "evidence": "DATA.md and committed dataset file or download script"
          },
          {
            "id": "R2",
            "text": "The training code splits data into reproducible train and test sets using a fixed random seed and applies numeric scaling or categorical encoding without data leakage.",
            "evidence": "Preprocessing and split logic in training script or notebook"
          },
          {
            "id": "R3",
            "text": "The training pipeline fits at least one baseline classification model on the training set and saves the trained model artifact or serialized pipeline configuration.",
            "evidence": "Model training code and saved artifact or export logic"
          },
          {
            "id": "R4",
            "text": "The committed evaluation report records accuracy, precision, recall, F1 score and a confusion matrix table evaluated strictly on the held-out test set.",
            "evidence": "Evaluation code and committed metrics report file"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "DATA.md and dataset file or documented download script for Data Science and AI & ML projects."
        ]
      },
      {
        "code": "AML-02-T5",
        "themeCode": "T5",
        "tierOrder": 2,
        "title": "Delivery Delay Model Comparison Pipeline",
        "overview": "Logistics coordinators want more accurate delivery delay predictions by engineering informative features and benchmarking multiple candidate algorithms. Build a machine learning workflow that constructs engineered features, compares at least three models under cross-validation and commits a comparison report.",
        "coreStack": [
          "Python",
          "scikit-learn",
          "Jupyter",
          "feature engineering",
          "comparing several models"
        ],
        "alternatives": [
          "Programming language: R",
          "Machine learning (Python): No approved alternative currently listed",
          "Machine learning (R): Tidymodels, Caret",
          "No approved alternative currently listed: Jupyter"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains DATA.md listing the dataset's source, licence, row count and column count, and the dataset meets this tier's spec: tabular data with a binary or categorical target column, at least 2,000 rows and 8 feature columns.",
            "evidence": "DATA.md and committed dataset file or download script"
          },
          {
            "id": "R2",
            "text": "The preprocessing pipeline creates at least three engineered features using ratios, interactions, binning or aggregations, documenting each feature's rationale in code comments or markdown.",
            "evidence": "Feature-engineering functions and explanatory documentation"
          },
          {
            "id": "R3",
            "text": "The training workflow evaluates at least three distinct classification model families using identical train-test splits and stratified cross-validation inside a leakage-free pipeline.",
            "evidence": "Model-training loops, pipeline objects and validation splits"
          },
          {
            "id": "R4",
            "text": "The committed comparison table reports cross-validation mean and standard deviation plus held-out test accuracy, precision, recall and F1 score for every candidate model.",
            "evidence": "Committed model-comparison report or table file"
          },
          {
            "id": "R5",
            "text": "The repository includes a written model-selection summary identifying the chosen model, justifying the selection from reported metrics and documenting observed trade-offs.",
            "evidence": "Model-selection narrative in report or notebook"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "DATA.md and dataset file or documented download script for Data Science and AI & ML projects."
        ]
      },
      {
        "code": "AML-03-T6",
        "themeCode": "T6",
        "tierOrder": 3,
        "title": "Predictive Maintenance Tuned Inference API",
        "overview": "Operations engineers need automated failure-risk predictions served through a reliable local API built from a tuned machine learning pipeline. Build a Predictive Maintenance workflow that tunes a classification pipeline, exports the selected artifact and exposes an inference API endpoint.",
        "coreStack": [
          "Python",
          "scikit-learn",
          "Jupyter",
          "feature engineering",
          "comparing several models",
          "model tuning pipeline",
          "FastAPI endpoint"
        ],
        "alternatives": [
          "Programming language: R",
          "Machine learning (Python): No approved alternative currently listed",
          "Machine learning (R): Tidymodels, Caret",
          "API framework: Flask",
          "No approved alternative currently listed: Jupyter"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains DATA.md listing the dataset's source, licence, row count and column count, and the dataset meets this tier's spec: tabular data with a binary or categorical target column, at least 3,000 rows and 8 feature columns.",
            "evidence": "DATA.md and committed dataset file or download script"
          },
          {
            "id": "R2",
            "text": "The training code uses a fixed random seed with preprocessing fitted only on training data, performs grid or randomized search cross-validation, and commits tested parameter ranges and best parameters.",
            "evidence": "Hyperparameter tuning script and committed search results"
          },
          {
            "id": "R3",
            "text": "The pipeline compares baseline versus tuned performance on the held-out test set in a committed report containing accuracy, precision, recall, F1 score and ROC-AUC.",
            "evidence": "Evaluation script and committed metrics report"
          },
          {
            "id": "R4",
            "text": "The training workflow serializes the complete tuned preprocessing-and-model pipeline artifact and loads it inside the inference service without retraining at startup.",
            "evidence": "Artifact export code and API startup loader"
          },
          {
            "id": "R5",
            "text": "The inference API implements `GET /health` (200) and `POST /predict` (200 or 422), validating request feature schemas and returning predicted label and probability fields.",
            "evidence": "API route handlers and request/response schema definitions"
          },
          {
            "id": "R6",
            "text": "The README documents sample JSON request and response payloads for `POST /predict`, the command to start the local inference server and offline artifact limitations.",
            "evidence": "README API usage and execution sections"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "DATA.md and dataset file or documented download script for Data Science and AI & ML projects."
        ]
      }
    ],
    "90": [
      {
        "code": "AML-01-T5",
        "themeCode": "T5",
        "tierOrder": 1,
        "title": "Delivery Delay Baseline Prediction Model",
        "overview": "Logistics coordinators want to estimate which shipments risk late arrival using historical delivery records before dispatching orders. Train a baseline supervised classification model on a public delivery delay dataset and commit reproducible evaluation metrics.",
        "coreStack": [
          "Python",
          "Scikit-learn",
          "Jupyter"
        ],
        "alternatives": [
          "Programming language: R",
          "Data processing (Python): pandas, Polars",
          "Data processing (R): dplyr",
          "Machine learning (R): Tidymodels, Caret",
          "No approved alternative currently listed: Jupyter"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains DATA.md listing the dataset's source, licence, row count and column count, and the dataset is tabular data with a binary or categorical target, at least 2,000 rows and 8 feature columns.",
            "evidence": "DATA.md documentation and dataset file or download script"
          },
          {
            "id": "R2",
            "text": "The training script separates features from the target column and creates a reproducible train-test split using a fixed random seed, documenting split proportions.",
            "evidence": "Training script or notebook split logic"
          },
          {
            "id": "R3",
            "text": "The preprocessing step handles missing values and encodes categorical features strictly after fitting on the training split to prevent data leakage.",
            "evidence": "Preprocessing pipeline or transformation code"
          },
          {
            "id": "R4",
            "text": "The workflow trains a baseline classification model and commits a metrics report recording accuracy, precision, recall, F1 score and a confusion matrix on the test set.",
            "evidence": "Model training code and committed metrics report"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required.",
          "DATA.md and dataset file or documented download script for Data Science and AI & ML projects."
        ]
      },
      {
        "code": "AML-02-T6",
        "themeCode": "T6",
        "tierOrder": 2,
        "title": "Predictive Maintenance Model Comparison",
        "overview": "Industrial maintenance teams need to anticipate equipment failures early by evaluating engineered sensor features across multiple algorithms rather than guessing with one model. Engineer domain features and compare several classification models on a public predictive maintenance dataset.",
        "coreStack": [
          "Python",
          "Scikit-learn",
          "Jupyter",
          "feature engineering",
          "model comparison"
        ],
        "alternatives": [
          "Programming language: R",
          "Data processing (Python): pandas, Polars",
          "Data processing (R): dplyr",
          "Machine learning (R): Tidymodels, Caret",
          "No approved alternative currently listed: Jupyter"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains DATA.md listing the dataset's source, licence, row count and column count, and the dataset is tabular data with a binary or categorical target, at least 2,000 rows and 8 feature columns.",
            "evidence": "DATA.md documentation and dataset file or download script"
          },
          {
            "id": "R2",
            "text": "The feature-engineering module creates at least three derived features from existing columns using documented domain rationale and saves feature descriptions in a committed file.",
            "evidence": "Feature-engineering code and committed feature dictionary"
          },
          {
            "id": "R3",
            "text": "The training pipeline applies imputation, scaling and categorical encoding within a leak-free workflow fitted only on the training partition with a fixed random seed.",
            "evidence": "Pipeline code and split configuration"
          },
          {
            "id": "R4",
            "text": "The workflow trains and evaluates at least three distinct model families using cross-validation and commits a comparison table listing accuracy, precision, recall, F1 and ROC-AUC.",
            "evidence": "Model comparison script and committed metrics table"
          },
          {
            "id": "R5",
            "text": "The repository includes a written selection note explaining which model was chosen, its trade-offs between false positives and false negatives, and saved baseline versus engineered results.",
            "evidence": "Model selection markdown report and committed comparison output"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required.",
          "DATA.md and dataset file or documented download script for Data Science and AI & ML projects."
        ]
      },
      {
        "code": "AML-03-T1",
        "themeCode": "T1",
        "tierOrder": 3,
        "title": "Customer Churn Tuning & Inference API",
        "overview": "Subscription businesses need both well-tuned retention predictions and a reliable local prediction endpoint that downstream software can query consistently. Build a hyperparameter-tuned customer churn pipeline paired with a documented inference API service.",
        "coreStack": [
          "Python",
          "Scikit-learn",
          "Jupyter",
          "model tuning pipeline",
          "FastAPI"
        ],
        "alternatives": [
          "Programming language: R",
          "Data processing (Python): pandas, Polars",
          "Data processing (R): dplyr",
          "Machine learning (R): Tidymodels, Caret",
          "API framework (when required): Flask",
          "No approved alternative currently listed: Jupyter"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains DATA.md listing the dataset's source, licence, row count and column count, and the dataset is tabular data with a binary or categorical target, at least 3,000 rows and 8 feature columns.",
            "evidence": "DATA.md documentation and dataset file or download script"
          },
          {
            "id": "R2",
            "text": "The training script uses a fixed random seed, fits preprocessing only on training data, runs cross-validated hyperparameter tuning over at least two parameter combinations per model family, and saves winning parameter values.",
            "evidence": "Tuning script and committed best-parameters file"
          },
          {
            "id": "R3",
            "text": "The pipeline persists the fitted preprocessing and model artifact to disk and commits a test-set metrics report listing precision, recall, F1 score, ROC-AUC and confusion matrix.",
            "evidence": "Serialization code, saved artifact metadata and metrics report"
          },
          {
            "id": "R4",
            "text": "The inference service exposes `GET /health` (200) and `POST /predict` (200) returning a predicted label and probability score, validating request field types and returning 400 or 422 on invalid input.",
            "evidence": "API route handlers, validation schemas and error responses"
          },
          {
            "id": "R5",
            "text": "The repository includes example request and response payloads in documentation and at least two automated tests covering valid prediction requests and invalid payload rejection.",
            "evidence": "Documentation examples and API test files"
          },
          {
            "id": "R6",
            "text": "The README lists the exact commands to retrain the model, export the serialized artifact and start the local inference service with sample query commands.",
            "evidence": "README command sections and execution notes"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required.",
          "DATA.md and dataset file or documented download script for Data Science and AI & ML projects."
        ]
      },
      {
        "code": "AML-04-T2",
        "themeCode": "T2",
        "tierOrder": 4,
        "title": "Imbalanced Loan Default Prediction System",
        "overview": "Lending risk teams lose significant capital when models ignore rare loan defaults behind high overall accuracy. Build an imbalanced loan-default modeling workflow with class weighting or resampling, decision-threshold tuning, permutation feature importance and a local inference API.",
        "coreStack": [
          "Python",
          "Scikit-learn",
          "Jupyter",
          "FastAPI",
          "class-weighting or resampling",
          "threshold tuning",
          "permutation importance"
        ],
        "alternatives": [
          "Programming language: R",
          "Data processing (Python): pandas, Polars",
          "Data processing (R): dplyr",
          "Machine learning (R): Tidymodels, Caret",
          "API framework (when required): Flask",
          "No approved alternative currently listed: Jupyter, class-weighting or resampling, threshold tuning, permutation importance"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains DATA.md listing source, licence, row and column counts; the dataset is tabular data with a binary or categorical target, at least 2,000 rows, 8 feature columns and minority class at most 20% of rows.",
            "evidence": "DATA.md documentation and dataset file or download script"
          },
          {
            "id": "R2",
            "text": "The training pipeline documents the class-distribution ratio and compares a baseline model against at least one imbalance-handling strategy applied solely to the training split.",
            "evidence": "Training code and committed class-balance comparison output"
          },
          {
            "id": "R3",
            "text": "The evaluation script reports precision, recall, F1 score, PR-AUC and ROC-AUC, saving committed before-and-after metrics tables demonstrating how imbalance handling alters minority-class detection.",
            "evidence": "Evaluation code and committed metrics comparison files"
          },
          {
            "id": "R4",
            "text": "The threshold-tuning module sweeps probability cutoffs from 0.1 to 0.9, records precision-recall trade-offs in a committed file and selects a documented operating threshold.",
            "evidence": "Threshold sweep script and committed results file"
          },
          {
            "id": "R5",
            "text": "The repository computes permutation feature importance on the held-out test set and commits both a ranked importance table and a plotted visualization.",
            "evidence": "Importance script, table output and chart image"
          },
          {
            "id": "R6",
            "text": "The inference API exposes `GET /health` (200) and `POST /predict` (200), applying the chosen decision threshold and returning predicted label, probability and active threshold.",
            "evidence": "API route definitions, threshold loading and response schemas"
          },
          {
            "id": "R7",
            "text": "The repository includes a written risk report explaining the chosen imbalance method, threshold cost trade-offs, top influential features and known model limitations.",
            "evidence": "Written markdown report with section headings"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required.",
          "DATA.md and dataset file or documented download script for Data Science and AI & ML projects."
        ]
      }
    ],
    "180": [
      {
        "code": "AML-01-T6",
        "themeCode": "T6",
        "tierOrder": 1,
        "title": "Predictive Maintenance Baseline Classifier",
        "overview": "Factory operators face costly unplanned downtime when equipment failures are noticed only after machines stop running. Build a baseline Predictive Maintenance machine learning workflow that prepares tabular sensor or operations data, trains a supervised classification model and commits evaluation metrics.",
        "coreStack": [
          "Python",
          "scikit-learn",
          "pandas",
          "Jupyter"
        ],
        "alternatives": [
          "Programming language: R",
          "Data processing (Python): Polars",
          "Data processing (R): dplyr",
          "Machine learning (R): Tidymodels, Caret",
          "No approved alternative currently listed: Machine learning (Python), Jupyter (notebook environment)"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains `DATA.md` listing the dataset's source, licence, row count and column count, and confirms tabular data with a binary or categorical target, at least 2,000 rows and 8 feature columns.",
            "evidence": "`DATA.md` and dataset file or download script"
          },
          {
            "id": "R2",
            "text": "The training script or notebook performs a stratified train/test split with a fixed random seed, handles missing values and encodes categorical features without using test data during fitting.",
            "evidence": "Training script, split logic and preprocessing code"
          },
          {
            "id": "R3",
            "text": "The workflow trains at least one supervised classification model predicting the target variable and saves both the evaluation code and a serialized model artifact or documented output path.",
            "evidence": "Model training code and saved artifact reference"
          },
          {
            "id": "R4",
            "text": "The repository contains a committed metrics report listing accuracy, precision, recall, F1 score and a confusion matrix on the held-out test set.",
            "evidence": "Committed metrics report file"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required.",
          "DATA.md and dataset file or documented download script for Data Science and AI & ML projects."
        ]
      },
      {
        "code": "AML-02-T1",
        "themeCode": "T1",
        "tierOrder": 2,
        "title": "Customer Churn Prediction Model Comparison",
        "overview": "Subscription businesses often deploy the first classification model they try without checking whether engineered features or alternative algorithms improve detection. Build a Customer Churn Prediction workflow featuring engineered attributes, a leak-free preprocessing pipeline, systematic model comparison and committed evaluation outputs.",
        "coreStack": [
          "Python",
          "scikit-learn",
          "pandas",
          "Jupyter",
          "feature engineering",
          "model comparison"
        ],
        "alternatives": [
          "Programming language: R",
          "Data processing (Python): Polars",
          "Data processing (R): dplyr",
          "Machine learning (R): Tidymodels, Caret",
          "No approved alternative currently listed: Machine learning (Python), Jupyter (notebook environment)"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains `DATA.md` listing the dataset's source, licence, row count and column count, and confirms tabular data with a binary or categorical target, at least 2,000 rows and 8 feature columns.",
            "evidence": "`DATA.md` and dataset file or download script"
          },
          {
            "id": "R2",
            "text": "The preprocessing pipeline splits data before fitting scalers, encoders or imputers, uses a fixed random seed and creates at least three documented engineered features.",
            "evidence": "Pipeline code, feature engineering logic and comments"
          },
          {
            "id": "R3",
            "text": "The workflow trains and evaluates at least three distinct classification algorithms using cross-validation or a shared held-out test split with identical evaluation metrics.",
            "evidence": "Training scripts comparing multiple estimators"
          },
          {
            "id": "R4",
            "text": "The repository contains a committed comparison table reporting accuracy, precision, recall, F1 score and ROC-AUC for every trained model plus a confusion matrix for the top model.",
            "evidence": "Committed comparison table and metrics file"
          },
          {
            "id": "R5",
            "text": "The repository includes a written model selection note justifying the chosen model based on evaluation trade-offs, engineered feature impact and observed failure cases.",
            "evidence": "Committed model selection summary"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required.",
          "DATA.md and dataset file or documented download script for Data Science and AI & ML projects."
        ]
      },
      {
        "code": "AML-03-T2",
        "themeCode": "T2",
        "tierOrder": 3,
        "title": "Loan Default Prediction Inference Service",
        "overview": "Lending teams need more than static notebooks; they require tuned, reproducible pipelines accessible through a validated prediction endpoint. Build a Loan Default Prediction system combining feature engineering, hyperparameter tuning over multiple models and a local inference API serving structured predictions.",
        "coreStack": [
          "Python",
          "scikit-learn",
          "pandas",
          "Jupyter",
          "hyperparameter tuning pipeline",
          "FastAPI"
        ],
        "alternatives": [
          "Programming language: R",
          "Data processing (Python): Polars",
          "Data processing (R): dplyr",
          "Machine learning (R): Tidymodels, Caret",
          "API framework: Flask",
          "No approved alternative currently listed: Machine learning (Python), Jupyter (notebook environment)"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains `DATA.md` listing the dataset's source, licence, row count and column count, and confirms tabular data with a binary or categorical target, at least 3,000 rows and 8 feature columns.",
            "evidence": "`DATA.md` and dataset file or download script"
          },
          {
            "id": "R2",
            "text": "The training pipeline performs stratified splitting, leak-free preprocessing, feature engineering and compares at least three classifiers before running hyperparameter tuning on the leading candidate.",
            "evidence": "Training pipeline and hyperparameter search code"
          },
          {
            "id": "R3",
            "text": "The workflow saves the tuned preprocessing-and-model pipeline artifact alongside a committed evaluation report containing cross-validation scores, held-out accuracy, precision, recall, F1, ROC-AUC and confusion matrix.",
            "evidence": "Saved pipeline reference and committed metrics report"
          },
          {
            "id": "R4",
            "text": "The inference API implements `GET /health` (200) and `POST /predict` (200 or 422/400) loading the saved pipeline, validating input types and returning predicted class and probability.",
            "evidence": "API route handlers, schema definitions and response logic"
          },
          {
            "id": "R5",
            "text": "The API rejects missing or invalid feature values with descriptive 400 or 422 error responses and handles missing model artifact errors without exposing stack traces.",
            "evidence": "Validation schemas and exception handlers"
          },
          {
            "id": "R6",
            "text": "The repository includes automated test scripts checking health and prediction endpoint schemas plus README instructions documenting training, serving and sample request payloads.",
            "evidence": "API test files and README usage section"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required.",
          "DATA.md and dataset file or documented download script for Data Science and AI & ML projects."
        ]
      },
      {
        "code": "AML-04-T3",
        "themeCode": "T3",
        "tierOrder": 4,
        "title": "Marketing Campaign Response Imbalanced Pipeline",
        "overview": "Marketing teams targeting rare responders get misleading accuracy scores from standard classifiers and waste spend on unlikely prospects. Build a Marketing Campaign Response pipeline addressing severe class imbalance via weighting or resampling, decision threshold tuning, permutation feature importance and a validated inference API.",
        "coreStack": [
          "Python",
          "scikit-learn",
          "pandas",
          "Jupyter",
          "hyperparameter tuning pipeline",
          "FastAPI",
          "class-weighting or resampling",
          "threshold tuning",
          "permutation importance"
        ],
        "alternatives": [
          "Programming language: R",
          "Data processing (Python): Polars",
          "Data processing (R): dplyr",
          "Machine learning (R): Tidymodels, Caret",
          "API framework: Flask",
          "No approved alternative currently listed: Machine learning (Python), Jupyter (notebook environment)"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains `DATA.md` listing the dataset's source, licence, row count and column count, and confirms tabular data with binary or categorical target, at least 2,000 rows, 8 feature columns and minority class at most 20% of rows.",
            "evidence": "`DATA.md` and dataset file or download script"
          },
          {
            "id": "R2",
            "text": "The training pipeline implements leak-free preprocessing inside cross-validation and compares a baseline model against at least one class-weighting or resampling strategy for imbalance handling.",
            "evidence": "Training code, resampling or class-weight configuration"
          },
          {
            "id": "R3",
            "text": "The evaluation script compares precision, recall, F1, PR-AUC and ROC-AUC across at least five candidate probability thresholds and saves the selected threshold rationale.",
            "evidence": "Threshold tuning code and committed threshold table"
          },
          {
            "id": "R4",
            "text": "The analysis computes permutation feature importance on the held-out test set and commits both the ranked importance table and a plotted importance chart image.",
            "evidence": "Importance script, CSV table and chart image"
          },
          {
            "id": "R5",
            "text": "The repository commits evaluation metrics comparing baseline versus imbalance-adjusted models alongside precision-recall curve and confusion matrix plots at the selected threshold.",
            "evidence": "Committed metrics JSON/markdown and chart images"
          },
          {
            "id": "R6",
            "text": "The inference API exposes `GET /health` (200) and `POST /predict` (200 or 400/422) applying the tuned decision threshold and returning predicted label, probability and active threshold.",
            "evidence": "API handlers, threshold loading and response schema"
          },
          {
            "id": "R7",
            "text": "The README documents the imbalance ratio, chosen mitigation strategy, threshold selection trade-offs, training command and sample inference request payload.",
            "evidence": "README modeling and API sections"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required.",
          "DATA.md and dataset file or documented download script for Data Science and AI & ML projects."
        ]
      },
      {
        "code": "AML-05-T4",
        "themeCode": "T4",
        "tierOrder": 5,
        "title": "Purchase Conversion Neural vs Baseline Study",
        "overview": "E-commerce data teams often adopt complex neural networks without proving they outperform tuned classical baselines on tabular conversion records. Build a Purchase Conversion Prediction study comparing a tuned classical baseline against a small neural network model with structured experiment logging and reproducible evaluation reports.",
        "coreStack": [
          "Python",
          "scikit-learn",
          "pandas",
          "Jupyter",
          "hyperparameter tuning pipeline",
          "class-weighting or resampling",
          "threshold tuning",
          "permutation importance",
          "PyTorch",
          "experiment log"
        ],
        "alternatives": [
          "Programming language: R",
          "Data processing (Python): Polars",
          "Data processing (R): dplyr",
          "Machine learning (R): Tidymodels, Caret",
          "Neural network framework: TensorFlow",
          "No approved alternative currently listed: Machine learning (Python), Jupyter (notebook environment)"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains `DATA.md` listing the dataset's source, licence, row count and column count, and confirms tabular data with a binary or categorical target, at least 5,000 rows and 8 feature columns.",
            "evidence": "`DATA.md` and dataset file or download script"
          },
          {
            "id": "R2",
            "text": "The classical and neural workflows both share identical stratified train, validation and test splits created with a fixed random seed and leak-free preprocessing fit only on training data.",
            "evidence": "Shared split and preprocessing pipeline code"
          },
          {
            "id": "R3",
            "text": "The classical baseline workflow trains and tunes at least two tabular estimators using class imbalance handling and logs validation metrics to a structured experiment log file.",
            "evidence": "Classical training scripts and experiment log entries"
          },
          {
            "id": "R4",
            "text": "The neural network workflow defines a feedforward architecture with explicit layer dimensions, regularization, early stopping or validation tracking, and records training and validation loss curves.",
            "evidence": "Neural model definition, training loop and curve image"
          },
          {
            "id": "R5",
            "text": "The repository contains a committed experiment log file with at least six runs recording run ID, model type, hyperparameters, seed, validation metrics and training duration.",
            "evidence": "Committed JSON, CSV or markdown experiment log"
          },
          {
            "id": "R6",
            "text": "The evaluation script compares the best classical baseline against the neural model on the held-out test set using precision, recall, F1, PR-AUC, ROC-AUC and threshold analysis.",
            "evidence": "Comparison script and committed test metrics report"
          },
          {
            "id": "R7",
            "text": "The repository commits visual comparisons including training loss curves, precision-recall curves, a permutation feature importance chart and an error analysis plot highlighting failure slices.",
            "evidence": "Committed evaluation chart files"
          },
          {
            "id": "R8",
            "text": "The repository includes a written trade-off analysis recommending the final model by weighing test performance, complexity, calibration and inference speed, plus README reproduction steps.",
            "evidence": "Trade-off report and README instructions"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required.",
          "DATA.md and dataset file or documented download script for Data Science and AI & ML projects."
        ]
      },
      {
        "code": "AML-06-T5",
        "themeCode": "T5",
        "tierOrder": 6,
        "title": "Containerized Delivery Delay Prediction Service",
        "overview": "Supply-chain platforms need dependable, well-documented prediction services rather than isolated notebooks before trusting delay forecasts in operations. Build a containerized Delivery Delay Prediction system combining tuned baseline and neural comparisons, experiment logging, a validated inference API, automated tests and a complete model card.",
        "coreStack": [
          "Python",
          "scikit-learn",
          "pandas",
          "Jupyter",
          "hyperparameter tuning pipeline",
          "FastAPI",
          "class-weighting or resampling",
          "threshold tuning",
          "permutation importance",
          "PyTorch",
          "experiment log",
          "Docker",
          "model card"
        ],
        "alternatives": [
          "Programming language: R",
          "Data processing (Python): Polars",
          "Data processing (R): dplyr",
          "Machine learning (R): Tidymodels, Caret",
          "Neural network framework: TensorFlow",
          "API framework: Flask",
          "No approved alternative currently listed: Machine learning (Python), Jupyter (notebook environment), containerization, model card"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains `DATA.md` listing the dataset's source, licence, row count and column count, and confirms tabular data with a binary or categorical target, at least 5,000 rows and 8 feature columns.",
            "evidence": "`DATA.md` and dataset file or download script"
          },
          {
            "id": "R2",
            "text": "The reproducible training pipeline splits data with a fixed seed, handles missing values and imbalance, tunes classical and neural candidates and exports the selected model artifact.",
            "evidence": "Training pipeline modules and exported artifact reference"
          },
          {
            "id": "R3",
            "text": "The repository commits a structured experiment log comparing at least six training runs with model family, key hyperparameters, validation metrics and selection rationale.",
            "evidence": "Committed experiment log file"
          },
          {
            "id": "R4",
            "text": "The evaluation report commits held-out test metrics (accuracy, precision, recall, F1, PR-AUC, ROC-AUC), confusion matrix, threshold tuning table and permutation importance plot.",
            "evidence": "Committed evaluation report and chart images"
          },
          {
            "id": "R5",
            "text": "The inference API exposes `GET /health` (200) and `POST /predict` (200 or 400/422) validating input feature schemas, loading the model once at startup and returning prediction, probability and model version.",
            "evidence": "API routes, input schema and startup loader"
          },
          {
            "id": "R6",
            "text": "The automated test scripts verify preprocessing transforms, model prediction shapes, health responses and invalid-input API rejection using committed test fixtures.",
            "evidence": "Automated test files and fixture data"
          },
          {
            "id": "R7",
            "text": "The repository contains containerization configuration defining base image, dependency installation, exposed port, non-root runtime user, environment variables and the API start command.",
            "evidence": "Containerfile and ignore configuration"
          },
          {
            "id": "R8",
            "text": "The repository contains `MODEL_CARD.md` with sections for Intended Use, Out-of-Scope Uses, Training Data Summary, Evaluation Metrics, Threshold Policy, Limitations, Bias Checks and Maintenance Plan.",
            "evidence": "`MODEL_CARD.md` headings and metric summaries"
          },
          {
            "id": "R9",
            "text": "The README documents training commands, local containerized API build and run commands, sample HTTP prediction request payload, model card link and synthetic or licensed data compliance notes.",
            "evidence": "README run, API and compliance sections"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required.",
          "DATA.md and dataset file or documented download script for Data Science and AI & ML projects."
        ]
      }
    ]
  },
  "agentic-ai": {
    "15": [
      {
        "code": "AGT-01-T1",
        "themeCode": "T1",
        "tierOrder": 1,
        "title": "Customer Support Triage Agent",
        "overview": "Customer support teams need to classify incoming customer messages and direct them to the correct support category. The student builds a customer support triage agent that uses an LLM to generate structured JSON responses and validates every response against a predefined schema.",
        "coreStack": [
          "Python",
          "Ollama (local LLM runtime)",
          "Pydantic",
          "LLM client",
          "schema-validated JSON output"
        ],
        "alternatives": [
          "Programming language: JavaScript, TypeScript",
          "Schema validation (JavaScript/TypeScript): Zod",
          "No approved alternative currently listed: Schema validation (Python), Local LLM runtime"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository defines a triage schema containing `customer_message`, `intent`, `priority`, `summary` and `assigned_queue`, with intent values `billing`, `order_status`, `return_refund`, `product_support` and `other`, and priority values `low`, `medium` and `high`.",
            "evidence": "Schema definitions and validation models"
          },
          {
            "id": "R2",
            "text": "The repository contains an agent prompt instructing the LLM to classify customer messages and return JSON containing all five required fields with values matching the defined schema.",
            "evidence": "Agent prompt and configuration files"
          },
          {
            "id": "R3",
            "text": "The repository contains a validation function that parses generated JSON against the triage schema and rejects responses with missing fields, invalid values or incorrect data types.",
            "evidence": "Validation functions and error-handling code"
          },
          {
            "id": "R4",
            "text": "The repository contains at least three committed sample customer messages with corresponding schema-valid triage JSON outputs covering at least three different intent categories.",
            "evidence": "Sample input and output files"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "AGT-02-T2",
        "themeCode": "T2",
        "tierOrder": 2,
        "title": "Finance Operations Assistant Agent",
        "overview": "Finance operations teams need support with routine invoice calculations and employee expense-policy queries. The student builds a finance operations assistant agent that uses an LLM to select and call two defined tools: an invoice total calculator and an expense policy lookup, then presents the returned information in its response.",
        "coreStack": [
          "Python",
          "Ollama (local LLM runtime)",
          "Ollama Python client",
          "Pydantic",
          "tool calling (two tools)"
        ],
        "alternatives": [
          "Programming language: JavaScript, TypeScript",
          "Schema validation (JavaScript/TypeScript): Zod",
          "No approved alternative currently listed: Schema validation (Python), Local LLM runtime, LLM client"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository defines two tool specifications with names, descriptions, input parameters and output formats: `calculate_invoice_total` and `lookup_expense_policy`.",
            "evidence": "Tool definitions and function documentation"
          },
          {
            "id": "R2",
            "text": "The repository contains an invoice calculation function that accepts item amounts and a tax percentage, calculates subtotal, tax amount and grand total, and returns all three values.",
            "evidence": "Tool implementation and calculation logic"
          },
          {
            "id": "R3",
            "text": "The repository contains an expense policy lookup function that accepts an expense category and returns its matching policy description and reimbursement eligibility from student-created synthetic policy data.",
            "evidence": "Tool implementation and synthetic policy data"
          },
          {
            "id": "R4",
            "text": "The agent's tool-routing logic identifies invoice calculation requests and expense-policy queries, selects the corresponding tool, and passes the required input parameters.",
            "evidence": "Agent orchestration and tool-calling logic"
          },
          {
            "id": "R5",
            "text": "The repository contains at least four committed example interactions, including two invoice calculations and two expense-policy queries, showing tool selection, tool results and the assistant's final responses.",
            "evidence": "Example interaction records"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      }
    ],
    "30": [
      {
        "code": "AGT-01-T3",
        "themeCode": "T3",
        "tierOrder": 1,
        "title": "HR Policy Assistant",
        "overview": "HR employees often spend time searching lengthy workplace policies to answer routine staff questions. The student builds an AI-powered HR Policy Assistant that accepts a question and produces a structured answer validated against a defined response schema, using HR policy information created with synthetic content.",
        "coreStack": [
          "Python",
          "Ollama (local LLM runtime)",
          "Pydantic (schema validation)",
          "schema-validated JSON output"
        ],
        "alternatives": [
          "Programming language: JavaScript, TypeScript",
          "Schema validation (JavaScript/TypeScript): Zod",
          "No approved alternative currently listed: Schema validation (Python), Local LLM runtime"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains synthetic HR policy content covering leave, attendance, working hours, workplace conduct and employee benefits.",
            "evidence": "Policy content files"
          },
          {
            "id": "R2",
            "text": "The assistant implementation accepts an employee question and constructs a request using the available HR policy content as its context.",
            "evidence": "Question-handling and prompt construction code"
          },
          {
            "id": "R3",
            "text": "The assistant defines a response schema containing `answer`, `policy_topic` and `source_reference` fields and rejects invalid or missing fields without returning unvalidated output.",
            "evidence": "Response schema and validation function"
          },
          {
            "id": "R4",
            "text": "The repository contains committed sample outputs showing at least three synthetic questions with schema-valid JSON responses plus one rejected invalid example.",
            "evidence": "Committed sample output files"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "AGT-02-T4",
        "themeCode": "T4",
        "tierOrder": 2,
        "title": "Sales Operations Assistant",
        "overview": "Sales operations teams spend time retrieving order information and preparing basic sales summaries. The student builds an AI-powered Sales Operations Assistant that uses tool calling to look up individual order details and calculate sales summaries from synthetic business records.",
        "coreStack": [
          "Python",
          "Ollama (local LLM runtime)",
          "Pydantic (schema validation)",
          "tool calling (two tools)"
        ],
        "alternatives": [
          "Programming language: JavaScript, TypeScript",
          "Schema validation: Zod (with JavaScript/TypeScript)",
          "No approved alternative currently listed: Local LLM runtime"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains synthetic sales records with at least five orders, each including an order identifier, order date, product, quantity, unit price and order status.",
            "evidence": "Synthetic sales data files"
          },
          {
            "id": "R2",
            "text": "The assistant provides an order lookup tool accepting an order identifier and a sales summary tool accepting a date range to return matching totals.",
            "evidence": "Tool functions and calculation logic"
          },
          {
            "id": "R3",
            "text": "The agent identifies whether a question requires order lookup or sales summarisation and invokes the corresponding tool with its required arguments through a tool-calling flow.",
            "evidence": "Agent routing and tool-calling implementation"
          },
          {
            "id": "R4",
            "text": "The assistant incorporates the selected tool's result into its response, which is validated against a schema containing `answer` and `tool_used` fields.",
            "evidence": "Response schema, validation function and result-handling code"
          },
          {
            "id": "R5",
            "text": "The repository contains committed tool-calling transcripts for two order lookups and two sales summaries showing tool arguments, tool outputs and final JSON responses.",
            "evidence": "Committed tool-calling transcript files"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      }
    ],
    "45": [
      {
        "code": "AGT-01-T2",
        "themeCode": "T2",
        "tierOrder": 1,
        "title": "Finance Operations Schema Validation Agent",
        "overview": "Finance teams spend hours manually classifying incoming vendor emails and expense notices before routing them to accounting queues. Build a local Finance Operations Assistant agent that passes messages to an LLM and validates every structured JSON output against a strict schema.",
        "coreStack": [
          "Python",
          "Ollama (local LLM runtime)",
          "Pydantic",
          "LLM client",
          "schema-validated JSON output"
        ],
        "alternatives": [
          "Programming language: JavaScript, TypeScript",
          "Schema validation (JavaScript/TypeScript): Zod",
          "No approved alternative currently listed: Schema validation (Python), Local LLM runtime"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The schema defines `document_type` (`invoice`, `receipt`, `reimbursement`, `tax_notice`, `other`), `vendor_name`, `amount`, `currency`, `urgency` (`low`, `medium`, `high`), `summary` and `routing_queue`.",
            "evidence": "Schema model definitions and enum declarations"
          },
          {
            "id": "R2",
            "text": "The system prompt instructs the local LLM to extract finance fields from unstructured text and return strictly JSON matching all seven schema fields without extra prose.",
            "evidence": "Prompt template files and agent request builder"
          },
          {
            "id": "R3",
            "text": "The validation function parses the raw LLM output against the schema and rejects missing fields, invalid enum values, negative amounts or wrong types with structured error details.",
            "evidence": "Validation function and error-handling logic"
          },
          {
            "id": "R4",
            "text": "The repository contains at least four committed synthetic finance messages and corresponding validated JSON outputs covering at least three different `document_type` categories plus one rejected invalid example.",
            "evidence": "Committed sample input and output fixtures"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "AGT-02-T3",
        "themeCode": "T3",
        "tierOrder": 2,
        "title": "HR Policy Assistant Tool-Calling Agent",
        "overview": "Employees regularly ask repetitive questions about leave balances, remote-work rules and onboarding deadlines that overload HR teams. Build an HR Policy Assistant agent that routes natural-language questions to two local tools: a policy search lookup and a leave-entitlement calculator.",
        "coreStack": [
          "Python",
          "Ollama (local LLM runtime)",
          "Pydantic",
          "LLM client",
          "tool calling (two tools)"
        ],
        "alternatives": [
          "Programming language: JavaScript, TypeScript",
          "Schema validation (JavaScript/TypeScript): Zod",
          "No approved alternative currently listed: Schema validation (Python), Local LLM runtime"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The tool schemas declare name, purpose, required input arguments and output structure for `lookup_hr_policy` and `calculate_leave_balance`.",
            "evidence": "Tool specification files and schema declarations"
          },
          {
            "id": "R2",
            "text": "The `lookup_hr_policy` function queries a committed synthetic HR policy handbook covering leave, remote work, code of conduct and benefits, returning matched clause text and section title.",
            "evidence": "Tool implementation and synthetic policy data file"
          },
          {
            "id": "R3",
            "text": "The `calculate_leave_balance` function accepts tenure months, leave type and days already used, returning annual entitlement, remaining days and carryover eligibility from deterministic rules.",
            "evidence": "Calculation tool function and parameter validation"
          },
          {
            "id": "R4",
            "text": "The agent orchestration loop interprets user queries, selects the required tool, validates extracted arguments against the schema and injects tool results into the final answer.",
            "evidence": "Agent runner and tool-dispatch handlers"
          },
          {
            "id": "R5",
            "text": "The repository contains at least four committed example transcripts that demonstrate two policy lookups and two leave-balance calculations, displaying user prompt, selected tool, arguments, tool output and final answer.",
            "evidence": "Committed transcript or fixture files"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "AGT-03-T4",
        "themeCode": "T4",
        "tierOrder": 3,
        "title": "Sales Operations Multi-Step Agent",
        "overview": "Sales operations teams need assistants that can hold multi-turn context, look up CRM records, calculate quotes and recover gracefully from transient model failures. Build a multi-step Sales Operations Assistant agent with conversation memory, tool orchestration and bounded retry with backoff logic.",
        "coreStack": [
          "Python",
          "Ollama (local LLM runtime)",
          "Pydantic",
          "LLM client",
          "tool calling (two tools)",
          "memory",
          "multi-step flow",
          "retry on errors and rate limits"
        ],
        "alternatives": [
          "Programming language: JavaScript, TypeScript",
          "Schema validation (JavaScript/TypeScript): Zod",
          "No approved alternative currently listed: Schema validation (Python), Local LLM runtime"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The agent implements two callable tools, `lookup_account_record` (reading synthetic CRM accounts by name or ID) and `calculate_quote` (applying quantity, unit price, tier discount and tax).",
            "evidence": "Tool modules and synthetic CRM data file"
          },
          {
            "id": "R2",
            "text": "The conversation memory manager stores ordered user, assistant and tool messages across turns with a configurable maximum turn window or token cap before trimming older entries.",
            "evidence": "Memory class or module and truncation logic"
          },
          {
            "id": "R3",
            "text": "The multi-step execution loop chains sequential tool calls within a single user request (such as account lookup followed by quote calculation) up to a defined maximum step limit.",
            "evidence": "Agent state loop and step-counter guard"
          },
          {
            "id": "R4",
            "text": "The retry wrapper retries transient LLM or tool errors and rate-limit responses using exponential backoff, a maximum retry count of three, and structured failure output once exhausted.",
            "evidence": "Retry helper function and backoff configuration"
          },
          {
            "id": "R5",
            "text": "The agent validates all tool arguments and final structured summaries against defined schemas before returning, rejecting malformed model responses and triggering a controlled repair or fallback error.",
            "evidence": "Validation schemas and error-handling branches"
          },
          {
            "id": "R6",
            "text": "The repository contains at least three committed multi-turn transcripts that show follow-up context recall from memory, chained two-tool execution and a simulated retry-and-recovery or exhausted-retry log.",
            "evidence": "Committed transcript and log files"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          ".env.example without secrets, where environment variables are required."
        ]
      }
    ],
    "60": [
      {
        "code": "AGT-01-T4",
        "themeCode": "T4",
        "tierOrder": 1,
        "title": "Sales Operations Structured Output Assistant",
        "overview": "Sales operations teams spend hours manually converting unstructured prospect notes into structured CRM fields. Build a local Sales Operations Assistant that sends deal notes to a local language model runtime and validates responses against a strict output schema.",
        "coreStack": [
          "Python",
          "Ollama (local LLM runtime)",
          "Pydantic (schema-validated JSON output)"
        ],
        "alternatives": [
          "Programming language: JavaScript, TypeScript",
          "Schema validation (JavaScript/TypeScript): Zod",
          "Local LLM runtime: No approved alternative currently listed"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The application connects to a configurable local language model endpoint via environment variable without hardcoding hosted service keys or specific model credentials.",
            "evidence": "Model client wrapper and `.env.example` configuration"
          },
          {
            "id": "R2",
            "text": "The schema definition enforces structured sales fields: `deal_name`, `account_tier` (`enterprise`, `mid_market`, `smb`), `priority` (`high`, `medium`, `low`), `next_action` and `follow_up_days` (integer).",
            "evidence": "Output schema definition file or class"
          },
          {
            "id": "R3",
            "text": "The validation handler parses model responses into the defined schema, retries or catches malformed JSON outputs and logs structured validation errors on failure.",
            "evidence": "Parsing, validation and error-handling functions"
          },
          {
            "id": "R4",
            "text": "The repository includes at least five committed synthetic sales-note inputs and matching committed validated output records demonstrating schema compliance.",
            "evidence": "Sample input files and committed output JSON records"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "AGT-02-T5",
        "themeCode": "T5",
        "tierOrder": 2,
        "title": "Product Documentation Tool-Calling Agent",
        "overview": "Product engineers answering documentation questions need an assistant that can look up accurate local reference entries rather than relying solely on generated text. Build a local Product Documentation Assistant that invokes two deterministic lookup tools and returns schema-validated answers.",
        "coreStack": [
          "Python",
          "Ollama (local LLM runtime)",
          "Pydantic (schema-validated JSON output)",
          "tool calling (1–2 tools)"
        ],
        "alternatives": [
          "Programming language: JavaScript, TypeScript",
          "Schema validation (JavaScript/TypeScript): Zod",
          "Local LLM runtime: No approved alternative currently listed"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository defines two deterministic local tools: a documentation keyword search tool and an article lookup-by-ID tool operating over committed synthetic product documentation entries.",
            "evidence": "Tool function definitions and synthetic documentation store"
          },
          {
            "id": "R2",
            "text": "The agent dispatcher parses structured tool-call selections from the local model output, executes only registered tool names and rejects unknown tool identifiers.",
            "evidence": "Tool registry and dispatch routing logic"
          },
          {
            "id": "R3",
            "text": "The final response schema validates `answer`, `cited_doc_ids` (list of strings), `tool_used` (string or null) and `confidence` (`high`, `medium`, `low`).",
            "evidence": "Response schema definition and validation calls"
          },
          {
            "id": "R4",
            "text": "The agent gracefully handles empty search results and malformed tool arguments by returning structured error or fallback messages instead of crashing.",
            "evidence": "Input validation and fallback error handlers"
          },
          {
            "id": "R5",
            "text": "The repository includes committed sample transcripts for at least four documentation queries showing user prompt, selected tool call, tool result and final validated JSON output.",
            "evidence": "Committed sample transcript or trace files"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "AGT-03-T6",
        "themeCode": "T6",
        "tierOrder": 3,
        "title": "IT Helpdesk Multi-Step Memory Agent",
        "overview": "IT support analysts handling multi-turn incident troubleshooting need an assistant that remembers prior context, recovers from transient model errors and follows step-by-step resolution workflows. Build a local IT Helpdesk Assistant supporting multi-step execution, conversation memory and retry handling.",
        "coreStack": [
          "Python",
          "Ollama (local LLM runtime)",
          "Pydantic (schema-validated JSON output)",
          "tool calling (1–2 tools)",
          "memory",
          "multi-step flow",
          "retry on errors and rate limits"
        ],
        "alternatives": [
          "Programming language: JavaScript, TypeScript",
          "Schema validation (JavaScript/TypeScript): Zod",
          "Local LLM runtime: No approved alternative currently listed"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The agent implements a multi-step loop separating intent classification, local tool lookup and response synthesis with a configurable maximum step limit preventing infinite execution.",
            "evidence": "Agent loop orchestrator and step-limit configuration"
          },
          {
            "id": "R2",
            "text": "The conversation memory module stores turn-by-turn user and assistant messages, trims older entries when exceeding a configured window limit and passes recent context to each call.",
            "evidence": "Memory store class, trimming logic and context injection"
          },
          {
            "id": "R3",
            "text": "The local model client implements retry logic with exponential backoff and a maximum retry count for transient timeouts, connection errors and rate-limit responses.",
            "evidence": "Retry wrapper, backoff calculation and exception handling"
          },
          {
            "id": "R4",
            "text": "The agent registers two local IT helpdesk tools querying synthetic ticket status and knowledge-base troubleshooting steps, enforcing schema validation on both tool arguments and final responses.",
            "evidence": "Tool registry, schemas and synthetic IT dataset"
          },
          {
            "id": "R5",
            "text": "The final response schema validates `intent`, `ticket_id`, `resolution_steps` (list of strings), `escalate` (boolean) and `error_note` (string or null) across all execution paths.",
            "evidence": "Response schema definitions and validator calls"
          },
          {
            "id": "R6",
            "text": "The repository includes committed multi-turn execution traces covering at least three helpdesk conversations plus one simulated retry-recovery scenario showing attempt counts and outcomes.",
            "evidence": "Committed trace logs or JSON transcript files"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          ".env.example without secrets, where environment variables are required."
        ]
      }
    ],
    "90": [
      {
        "code": "AGT-01-T5",
        "themeCode": "T5",
        "tierOrder": 1,
        "title": "Product Documentation Schema-Validated Assistant",
        "overview": "Support engineers reading long product manuals waste time manually extracting structured answers for recurring questions. Build a local Product Documentation Assistant that queries a local language model and validates every response against a strict output schema.",
        "coreStack": [
          "Python",
          "Ollama",
          "Pydantic",
          "schema-validated structured output"
        ],
        "alternatives": [
          "Programming language: JavaScript, TypeScript",
          "Schema validation (JavaScript/TypeScript): Zod",
          "No approved alternative currently listed: Ollama"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The application connects to a local language model runtime using a configurable endpoint and model name read from environment variables without requiring any hosted service or paid key.",
            "evidence": "Model client module, configuration loader and environment example file"
          },
          {
            "id": "R2",
            "text": "The assistant defines an output schema containing `question`, `answer`, `source_section`, `confidence` (`low`, `medium`, or `high`) and `needs_escalation` (boolean).",
            "evidence": "Schema definitions and field constraint declarations"
          },
          {
            "id": "R3",
            "text": "The validation function parses raw model responses into the defined schema and returns a structured error object whenever required fields are missing or fail type checks.",
            "evidence": "Parsing and validation functions with error-handling branches"
          },
          {
            "id": "R4",
            "text": "The repository includes a committed sample output file containing at least five validated responses and at least one handled invalid-response test case.",
            "evidence": "Sample output files and validation test cases"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "AGT-02-T6",
        "themeCode": "T6",
        "tierOrder": 2,
        "title": "IT Helpdesk Tool-Calling Assistant",
        "overview": "Internal IT teams repeatedly look up device status and ticket histories before replying to common employee issues. Build a local IT Helpdesk Assistant that selects and invokes one or two local diagnostic tools and returns schema-validated troubleshooting guidance.",
        "coreStack": [
          "Python",
          "Ollama",
          "Pydantic",
          "tool calling (1–2 tools)"
        ],
        "alternatives": [
          "Programming language: JavaScript, TypeScript",
          "Schema validation (JavaScript/TypeScript): Zod",
          "No approved alternative currently listed: Ollama"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The agent connects to a local language model runtime configured through environment variables and requires no external hosted model service or API key.",
            "evidence": "Client wrapper, configuration loader and environment example file"
          },
          {
            "id": "R2",
            "text": "The application defines two local tool functions—a ticket lookup tool and a device status tool—reading from committed synthetic data files with typed parameter schemas.",
            "evidence": "Tool function modules, parameter schemas and synthetic data files"
          },
          {
            "id": "R3",
            "text": "The routing logic lets the model choose whether to answer directly or invoke one of the declared tools, validating tool arguments before execution.",
            "evidence": "Intent routing code, tool dispatch logic and argument validation"
          },
          {
            "id": "R4",
            "text": "The agent validates every final response against a schema containing `summary`, `recommended_steps`, `tool_used` and `ticket_status`, handling unknown tool names and malformed output safely.",
            "evidence": "Output schema definitions and fallback error handlers"
          },
          {
            "id": "R5",
            "text": "The repository includes at least three test scripts or committed transcripts demonstrating direct responses, valid tool invocation and fallback handling on invalid inputs.",
            "evidence": "Test files and committed sample transcripts"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "AGT-03-T1",
        "themeCode": "T1",
        "tierOrder": 3,
        "title": "Multi-Step Customer Support Triage Agent",
        "overview": "Customer support queues stall when multi-turn requests lose earlier context or fail permanently on transient model errors. Build a local Customer Support Triage agent featuring conversation memory, multi-step workflow execution, tool calling and bounded retry logic.",
        "coreStack": [
          "Python",
          "Ollama",
          "Pydantic",
          "tool calling",
          "conversation memory",
          "multi-step flow",
          "retry with backoff"
        ],
        "alternatives": [
          "Programming language: JavaScript, TypeScript",
          "Schema validation (JavaScript/TypeScript): Zod",
          "No approved alternative currently listed: Ollama"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The agent executes against a local language model runtime configured via environment variables and uses synthetic support tickets stored in the repository.",
            "evidence": "Model client, environment configuration and synthetic ticket data"
          },
          {
            "id": "R2",
            "text": "The workflow implements at least three sequential stages—intent classification, priority scoring and draft response generation—passing validated structured data between each stage.",
            "evidence": "Multi-step orchestration code and intermediate schema definitions"
          },
          {
            "id": "R3",
            "text": "The agent maintains bounded conversation memory across turns for each session identifier, including a configured maximum turn or message limit and reset function.",
            "evidence": "Memory store module, session keying and truncation logic"
          },
          {
            "id": "R4",
            "text": "The model client implements retry logic with exponential backoff and a maximum retry count for timeouts, connection errors or invalid structured outputs.",
            "evidence": "Retry wrapper, backoff calculation and error-type checks"
          },
          {
            "id": "R5",
            "text": "The agent exposes two local tools—account tier lookup and known-issue search—validating arguments and logging tool name, latency and success status per call.",
            "evidence": "Tool modules, validation handlers and call logging code"
          },
          {
            "id": "R6",
            "text": "The repository commits at least three multi-turn sample traces demonstrating memory retention across turns, chained tool calls with logged results, and a simulated retry-recovery or exhausted-retry log.",
            "evidence": "Committed trace logs and retry test files"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "AGT-04-T2",
        "themeCode": "T2",
        "tierOrder": 4,
        "title": "Finance Operations Guardrailed AI Agent",
        "overview": "Finance operations teams cannot deploy automated assistants if prompt injections, fabricated figures or unverified actions slip through undetected. Build a local Finance Operations Assistant with input and output guardrails, multi-step tool workflows, memory, retry handling and an automated evaluation suite over a fixed test set.",
        "coreStack": [
          "Python",
          "Ollama",
          "Pydantic",
          "tool calling",
          "conversation memory",
          "retry with backoff",
          "input and output guardrails",
          "evaluation script"
        ],
        "alternatives": [
          "Programming language: JavaScript, TypeScript",
          "Schema validation (JavaScript/TypeScript): Zod",
          "No approved alternative currently listed: Ollama"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The agent runs against a local language model runtime with environment-driven configuration, synthetic finance records, session memory and bounded retry with backoff.",
            "evidence": "Client wrapper, memory store, retry logic and synthetic data"
          },
          {
            "id": "R2",
            "text": "The input guardrail module inspects user queries before model invocation and blocks requests containing prompt-injection patterns, credential requests or prohibited account actions.",
            "evidence": "Input guardrail rules, blocklist patterns and rejection responses"
          },
          {
            "id": "R3",
            "text": "The output guardrail module validates structured responses against a schema and rejects replies containing ungrounded currency totals, banned phrases or unauthorized data disclosures.",
            "evidence": "Output validation module, grounding checks and fallback responses"
          },
          {
            "id": "R4",
            "text": "The agent exposes two local read-only tools—expense policy lookup and invoice status query—with typed arguments and explicit allowlist enforcement preventing arbitrary actions.",
            "evidence": "Tool definitions, allowlist checks and parameter schemas"
          },
          {
            "id": "R5",
            "text": "The repository includes a fixed evaluation dataset containing at least 15 labeled test cases covering normal queries, edge cases and at least five prompt-injection attempts.",
            "evidence": "Committed evaluation test set file with labeled cases"
          },
          {
            "id": "R6",
            "text": "The evaluation script executes the agent pipeline against the fixed test set and computes schema pass rate, guardrail block rate and expected-action accuracy.",
            "evidence": "Evaluation runner script and metric calculation functions"
          },
          {
            "id": "R7",
            "text": "The repository commits an evaluation report file listing per-case pass or fail outcomes, aggregate scores and a short summary of remaining failure modes.",
            "evidence": "Committed evaluation report and failure summary notes"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      }
    ],
    "180": [
      {
        "code": "AGT-01-T6",
        "themeCode": "T6",
        "tierOrder": 1,
        "title": "IT Helpdesk Structured Triage Assistant",
        "overview": "Internal IT teams waste time reading unstructured ticket messages that omit urgency, category and troubleshooting hints. Build a local IT Helpdesk Assistant that sends ticket text to a local language model runtime, validates the JSON response against a strict schema and outputs structured triage records.",
        "coreStack": [
          "Python",
          "Ollama (local LLM runtime)",
          "Pydantic (schema validation)",
          "schema-validated JSON output"
        ],
        "alternatives": [
          "Programming language: JavaScript, TypeScript",
          "Schema validation (JavaScript/TypeScript): Zod",
          "No approved alternative currently listed: Local LLM runtime (Ollama), schema validation (Python: Pydantic)"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The application connects to a local model runtime configured via environment variables without hardcoding any hosted service URL, API key or mandatory model name.",
            "evidence": "Model client module and `.env.example`"
          },
          {
            "id": "R2",
            "text": "The strict output schema defines fields `ticket_id`, `category` (`hardware`, `software`, `network`, `access`, `email`, `other`), `priority` (`low`, `medium`, `high`, `critical`), `summary`, `suggested_steps` (list of strings) and `needs_escalation` (boolean).",
            "evidence": "Schema definition file and field constraints"
          },
          {
            "id": "R3",
            "text": "The response parser validates raw model output against the schema, catches malformed JSON or missing fields, and returns a structured validation error instead of silently accepting invalid output.",
            "evidence": "Validation handler and error branch code"
          },
          {
            "id": "R4",
            "text": "The repository contains a committed synthetic ticket input file (at least five tickets), sample validated JSON output and README instructions for local execution.",
            "evidence": "Input file, sample output and README"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "AGT-02-T1",
        "themeCode": "T1",
        "tierOrder": 2,
        "title": "Customer Support Tool-Calling Triage Agent",
        "overview": "Support representatives repeatedly switch between ticket text, order lookup records and FAQ documents before replying to customers. Build a local Customer Support Triage Agent powered by a local model runtime that validates structured output and invokes two local lookup tools to gather ticket context before drafting responses.",
        "coreStack": [
          "Python",
          "Ollama (local LLM runtime)",
          "Pydantic (schema validation)",
          "schema-validated JSON output",
          "tool calling (1–2 tools)"
        ],
        "alternatives": [
          "Programming language: JavaScript, TypeScript",
          "Schema validation (JavaScript/TypeScript): Zod",
          "No approved alternative currently listed: Local LLM runtime (Ollama), schema validation (Python: Pydantic)"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The agent configures its local model runtime endpoint and model identifier through environment variables, without referencing hosted services or embedding credentials in source code.",
            "evidence": "Client configuration code and `.env.example`"
          },
          {
            "id": "R2",
            "text": "The agent defines two local tools with typed input schemas: one querying synthetic order status records and another searching a local support policy FAQ document.",
            "evidence": "Tool modules, input schemas and synthetic data files"
          },
          {
            "id": "R3",
            "text": "The orchestration loop parses requested tool calls, rejects unknown tool names or invalid arguments, executes matching tools and returns tool results to the model for final synthesis.",
            "evidence": "Agent dispatch loop and error handling"
          },
          {
            "id": "R4",
            "text": "The final responses validate against a structured schema containing `intent`, `priority`, `tools_used`, `draft_reply` and `escalation_required`, reporting errors on validation failure.",
            "evidence": "Output schema and parser code"
          },
          {
            "id": "R5",
            "text": "The repository includes committed sample transcripts showing at least three synthetic support requests, the tool calls invoked and README instructions for local setup.",
            "evidence": "Committed transcript file and README"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "AGT-03-T2",
        "themeCode": "T2",
        "tierOrder": 3,
        "title": "Finance Operations Multi-Step Memory Agent",
        "overview": "Finance analysts handling multi-turn reconciliation questions lose context when assistants forget prior turns or crash on transient runtime errors. Build a local Finance Operations Assistant that maintains conversation memory, runs multi-step tool workflows over synthetic ledger data and applies retry with backoff on failures.",
        "coreStack": [
          "Python",
          "Ollama (local LLM runtime)",
          "Pydantic (schema validation)",
          "schema-validated JSON output",
          "tool calling (1–2 tools)",
          "conversation memory",
          "multi-step flow",
          "retry on errors and rate limits"
        ],
        "alternatives": [
          "Programming language: JavaScript, TypeScript",
          "Schema validation (JavaScript/TypeScript): Zod",
          "No approved alternative currently listed: Local LLM runtime (Ollama), schema validation (Python: Pydantic)"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The agent reads local model runtime settings from environment variables and defines typed schemas for both tool inputs and final structured finance summaries.",
            "evidence": "Config module, `.env.example` and schema definitions"
          },
          {
            "id": "R2",
            "text": "The agent provides at least two local tools operating on synthetic invoice and ledger records, supporting filtering, aggregation and discrepancy lookup without external network calls.",
            "evidence": "Tool functions and synthetic finance dataset"
          },
          {
            "id": "R3",
            "text": "The conversation memory module stores turn history across interactions with a configurable turn or message limit, trimming older entries predictably while retaining active session context.",
            "evidence": "Memory module and context-window logic"
          },
          {
            "id": "R4",
            "text": "The multi-step execution loop enforces a maximum step cap per request, feeds intermediate tool outputs into subsequent turns and terminates gracefully when the cap is reached.",
            "evidence": "Agent loop, step counter and exit branch"
          },
          {
            "id": "R5",
            "text": "The retry wrapper handles transient model or tool errors using bounded exponential backoff, a maximum retry count and fallback error reporting when retries exhaust.",
            "evidence": "Retry helper function and exception handling"
          },
          {
            "id": "R6",
            "text": "The repository commits at least three multi-turn session traces showing memory continuity and retry-recovery or exhausted-retry logs, plus README documentation covering retry settings, memory limits and run commands.",
            "evidence": "Committed session traces and README"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "AGT-04-T3",
        "themeCode": "T3",
        "tierOrder": 4,
        "title": "HR Policy Assistant With Guardrails",
        "overview": "Employees asking policy questions need accurate answers grounded in company handbooks without exposing sensitive fields or falling for prompt-injection attacks. Build a local HR Policy Assistant featuring multi-step tool lookup, memory, input and output guardrails, prompt-injection test cases and a committed evaluation report.",
        "coreStack": [
          "Python",
          "Ollama (local LLM runtime)",
          "Pydantic (schema validation)",
          "schema-validated JSON output",
          "tool calling",
          "conversation memory",
          "multi-step flow",
          "retry logic",
          "input and output guardrails",
          "prompt-injection test cases",
          "evaluation script"
        ],
        "alternatives": [
          "Programming language: JavaScript, TypeScript",
          "Schema validation (JavaScript/TypeScript): Zod",
          "No approved alternative currently listed: Local LLM runtime (Ollama), schema validation (Python: Pydantic)"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The agent connects to a local model runtime via environment variables and exposes local tools searching a synthetic HR policy handbook and leave-balance lookup records.",
            "evidence": "Runtime client, tool definitions and synthetic HR files"
          },
          {
            "id": "R2",
            "text": "The input guardrails inspect user prompts before model execution, blocking or flagging empty inputs, oversized prompts and known prompt-injection patterns with logged refusal reasons.",
            "evidence": "Input guardrail module and refusal logic"
          },
          {
            "id": "R3",
            "text": "The output guardrails validate final responses against a strict schema, redact synthetic sensitive patterns (such as identification or bank numbers) and block disallowed instruction leaks.",
            "evidence": "Output guardrail, redaction rules and schema validator"
          },
          {
            "id": "R4",
            "text": "The conversation memory and retry logic maintain bounded session history across turns while retrying transient runtime errors with exponential backoff and a step limit.",
            "evidence": "Memory module, retry wrapper and loop guard"
          },
          {
            "id": "R5",
            "text": "The repository contains a fixed evaluation dataset of at least 15 labeled prompts including standard policy queries, out-of-scope requests and at least 5 prompt-injection attempts.",
            "evidence": "Evaluation dataset file and labels"
          },
          {
            "id": "R6",
            "text": "The automated evaluation script runs the agent pipeline against all test cases, capturing actual execution outputs for schema validity, citation presence and guardrail refusal rate rather than manually written JSON.",
            "evidence": "Evaluation script, execution outputs and scoring logic"
          },
          {
            "id": "R7",
            "text": "The repository commits an evaluation report summarizing pass rates, guardrail detections and failure notes, plus README instructions for running the agent and evaluation suite.",
            "evidence": "Committed evaluation report and README"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "AGT-05-T4",
        "themeCode": "T4",
        "tierOrder": 5,
        "title": "Sales Operations Planner-Executor Agent",
        "overview": "Revenue operations teams need assistants that can decompose complex pipeline questions into ordered subtasks, call multiple internal tools and leave auditable execution traces. Build a local Sales Operations Assistant implementing a planner-executor architecture orchestrating three or more tools with guardrails, retry logic and structured trace logging.",
        "coreStack": [
          "Python",
          "Ollama (local LLM runtime)",
          "Pydantic (schema validation)",
          "schema-validated JSON output",
          "conversation memory",
          "retry logic",
          "input and output guardrails",
          "planner-executor loop",
          "3+ tools",
          "structured trace logs"
        ],
        "alternatives": [
          "Programming language: JavaScript, TypeScript",
          "Schema validation (JavaScript/TypeScript): Zod",
          "No approved alternative currently listed: Local LLM runtime (Ollama), schema validation (Python: Pydantic)"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The system separates planning and execution modules: a planner generates a schema-validated list of ordered subtasks, and an executor runs each step sequentially under a maximum step cap.",
            "evidence": "Planner module, executor module and plan schema"
          },
          {
            "id": "R2",
            "text": "The agent integrates at least three local tools operating on synthetic sales data (pipeline deals, account notes and quota targets) with validated input and output schemas.",
            "evidence": "Tool registry, schemas and synthetic sales records"
          },
          {
            "id": "R3",
            "text": "The input and output guardrails block prompt-injection patterns, enforce schema validation on final answers and redact sensitive contact fields before returning responses.",
            "evidence": "Guardrail modules and redaction checks"
          },
          {
            "id": "R4",
            "text": "The conversation memory maintains bounded multi-turn context while retry logic with exponential backoff handles transient local model runtime or tool execution failures.",
            "evidence": "Memory module and retry wrapper"
          },
          {
            "id": "R5",
            "text": "The runtime emits structured trace logs (JSON lines or equivalent) capturing run ID, timestamp, planned steps, tool names, arguments, duration, retry count and final status.",
            "evidence": "Trace logger module and schema"
          },
          {
            "id": "R6",
            "text": "The repository includes a fixed evaluation suite of at least 15 scenarios covering multi-tool queries, tool-failure recovery and prompt-injection tests with an automated scoring script.",
            "evidence": "Evaluation dataset and runner script"
          },
          {
            "id": "R7",
            "text": "The repository commits at least three sample structured trace logs demonstrating multi-tool planner-executor runs and an evaluation summary report with pass rates.",
            "evidence": "Committed trace logs and evaluation report"
          },
          {
            "id": "R8",
            "text": "The README documents the planner-executor architecture, tool registry contracts, trace log fields, local runtime configuration and commands for executing runs and evaluations.",
            "evidence": "README architecture and usage sections"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "AGT-06-T5",
        "themeCode": "T5",
        "tierOrder": 6,
        "title": "Product Documentation RAG Agent System",
        "overview": "Engineering and support teams need trustworthy answers from large product manuals without hallucinations, missing citations or unverified workflow changes. Build a local Product Documentation Assistant implementing retrieval-augmented generation (RAG) over synthetic technical docs with citations, guardrails, structured traces, evaluation scripts and automated tests.",
        "coreStack": [
          "Python",
          "Ollama (local LLM runtime)",
          "Pydantic (schema validation)",
          "schema-validated JSON output",
          "tool calling",
          "conversation memory",
          "retry logic",
          "input and output guardrails",
          "planner-executor loop",
          "structured trace logs",
          "RAG workflow",
          "automated test suite"
        ],
        "alternatives": [
          "Programming language: JavaScript, TypeScript",
          "Schema validation (JavaScript/TypeScript): Zod",
          "No approved alternative currently listed: Local LLM runtime (Ollama), schema validation (Python: Pydantic)"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The ingestion pipeline splits a committed corpus of synthetic product documentation into overlapping chunks with metadata (`doc_id`, `section`, `chunk_id`) and persists a local searchable index.",
            "evidence": "Ingestion script, synthetic docs and local index"
          },
          {
            "id": "R2",
            "text": "The retrieval module queries the local index, ranks top-k relevant chunks with similarity scores and applies a relevance threshold returning an explicit insufficient-context signal when none qualify.",
            "evidence": "Retrieval module, ranking and threshold logic"
          },
          {
            "id": "R3",
            "text": "The response generator grounds answers exclusively in retrieved chunks using a local model runtime configured via environment variables, returning schema-validated JSON with `answer`, `citations` and `confidence`.",
            "evidence": "Generator module, `.env.example` and output schema"
          },
          {
            "id": "R4",
            "text": "The tool orchestration integrates document search, version lookup and section lookup tools inside a bounded step loop with retry backoff and conversation memory across follow-up turns.",
            "evidence": "Tool registry, loop guard, memory and retry code"
          },
          {
            "id": "R5",
            "text": "The input and output guardrails block prompt-injection attempts, enforce citation verification against retrieved chunk IDs and refuse unsupported claims outside the documentation corpus.",
            "evidence": "Guardrail module and citation check logic"
          },
          {
            "id": "R6",
            "text": "The structured trace logs record query ID, retrieved chunk IDs, scores, tool calls, latency, guardrail decisions and final status for every executed query.",
            "evidence": "Trace logger and committed sample trace file"
          },
          {
            "id": "R7",
            "text": "The automated tests verify chunking overlap, retrieval ranking, insufficient-context refusal, citation schema validity, guardrail injection blocking and retry behavior using deterministic test fixtures.",
            "evidence": "Automated test suite files and fixtures"
          },
          {
            "id": "R8",
            "text": "The evaluation script tests at least 20 labeled documentation questions (including unanswerable and adversarial prompts) and commits an evaluation summary with retrieval and citation accuracy metrics.",
            "evidence": "Evaluation dataset, script and committed report"
          },
          {
            "id": "R9",
            "text": "The README documents RAG architecture, index build command, query execution command, test and evaluation commands and a confirmation that no hosted model service is required.",
            "evidence": "README architecture, run and testing sections"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      }
    ]
  },
  "cybersecurity": {
    "15": [
      {
        "code": "CYB-01-T1",
        "themeCode": "T1",
        "tierOrder": 1,
        "title": "Online Retail Password Security Auditor",
        "overview": "Online retail security teams need to identify weak account passwords before they create security risks. Students build a local password auditing script that checks synthetic retail account records against defined password-strength rules and produces an audit report without exposing the passwords.",
        "coreStack": [
          "Python",
          "Linux command line"
        ],
        "alternatives": [
          "Programming / scripting language: Bash, PowerShell"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The password auditing script checks each supplied password against five rules: minimum 12 characters, at least one uppercase letter, one lowercase letter, one digit and one special character.",
            "evidence": "Script implementation containing password validation logic"
          },
          {
            "id": "R2",
            "text": "The repository contains synthetic online retail account records with `account_id` and `password` fields, including examples that pass and fail each password-strength rule.",
            "evidence": "Committed synthetic input data"
          },
          {
            "id": "R3",
            "text": "The repository contains a committed audit report showing total accounts audited, accounts passing, accounts failing and failed rule names for each account ID, without displaying passwords.",
            "evidence": "Committed audit report"
          },
          {
            "id": "R4",
            "text": "The README documents the audit rules, input format, report fields, local-only testing scope and command required to run the script.",
            "evidence": "README documentation and execution instructions"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "CYB-02-T2",
        "themeCode": "T2",
        "tierOrder": 2,
        "title": "Internet Banking Portal Security Remediation",
        "overview": "Internet banking development teams need to identify and fix application vulnerabilities before deploying services that handle sensitive account information. Students build a locally developed vulnerable banking portal, identify three specified security flaws, and create a corrected version that preserves the same account features while implementing visible security fixes.",
        "coreStack": [
          "Python",
          "Linux command line",
          "Node.js + Express (locally developed vulnerable demonstration application)"
        ],
        "alternatives": [
          "Programming / scripting language: Bash, PowerShell",
          "Demo application framework: Python + Flask, Python + Django"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The `vulnerable-version/` application contains account login, account balance and transaction history features, with command injection, cross-site scripting (XSS) and plaintext password storage vulnerabilities represented in its implementation.",
            "evidence": "Vulnerable application source code and synthetic account data"
          },
          {
            "id": "R2",
            "text": "The `fixed-version/` application preserves the same three account features and removes the command injection, XSS and plaintext password storage vulnerabilities.",
            "evidence": "Fixed application source code and corresponding feature implementations"
          },
          {
            "id": "R3",
            "text": "The fixed application processes account-related user input without executing user-controlled operating-system commands, using fixed operations and input validation instead.",
            "evidence": "Input-handling and command-execution code in both versions"
          },
          {
            "id": "R4",
            "text": "The fixed application encodes untrusted account and transaction content before displaying it and stores passwords using a salted adaptive password-hashing method instead of plaintext.",
            "evidence": "Output-rendering and password-storage implementations"
          },
          {
            "id": "R5",
            "text": "The repository contains `FLAWS.md` documenting all three vulnerabilities, their locations, impacts, corresponding fixes and an explicit localhost-only safety warning against external deployment or testing.",
            "evidence": "Committed FLAWS.md vulnerability documentation"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      }
    ],
    "30": [
      {
        "code": "CYB-01-T3",
        "themeCode": "T3",
        "tierOrder": 1,
        "title": "SaaS Admin Dashboard Password Auditor",
        "overview": "SaaS administrators need to identify weak passwords in administrator accounts to reduce the risk of unauthorized access. The student builds a local password-audit script that checks synthetic admin account records against defined password security rules and produces an audit report.",
        "coreStack": [
          "Python",
          "Linux command line"
        ],
        "alternatives": [],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains synthetic SaaS administrator account records with at least 10 entries, each containing an account identifier and a test password value.",
            "evidence": "Synthetic input data files"
          },
          {
            "id": "R2",
            "text": "The audit script checks every password against five rules: at least 12 characters, one uppercase letter, one lowercase letter, one digit and one special character.",
            "evidence": "Password audit script and rule definitions"
          },
          {
            "id": "R3",
            "text": "The audit script identifies each account as passing or failing and records every failed password rule against its account identifier.",
            "evidence": "Audit logic and sample output"
          },
          {
            "id": "R4",
            "text": "The repository contains a committed audit report showing total, passing and failing account counts and failed rules per account identifier, without displaying plaintext passwords.",
            "evidence": "Committed audit report file"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "CYB-02-T4",
        "themeCode": "T4",
        "tierOrder": 2,
        "title": "Payments Merchant Portal Security Remediation",
        "overview": "Payment operations teams need to protect merchant portals from vulnerabilities that could expose transaction information or allow unauthorized actions. The student builds a locally developed, intentionally vulnerable merchant portal and a corrected version, demonstrating how security flaws are identified and remediated.",
        "coreStack": [
          "Python",
          "Linux command line",
          "Node.js + Express (locally developed vulnerable application)"
        ],
        "alternatives": [],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains separate `vulnerable-version/` and `fixed-version/` applications with merchant login, transaction listing and transaction-detail features using synthetic merchant and payment records.",
            "evidence": "Both application versions and synthetic data files"
          },
          {
            "id": "R2",
            "text": "The vulnerable application contains an authentication flaw allowing access to merchant transaction pages without valid authentication, while the fixed version enforces authenticated access.",
            "evidence": "Authentication implementation in both versions"
          },
          {
            "id": "R3",
            "text": "The vulnerable application contains an authorization flaw allowing one merchant to access another merchant's transaction details, while the fixed version restricts access to records owned by the authenticated merchant.",
            "evidence": "Transaction access-control implementation in both versions"
          },
          {
            "id": "R4",
            "text": "The vulnerable application contains a cross-site scripting flaw in merchant-controlled transaction display content, while the fixed version safely handles that content before rendering.",
            "evidence": "Transaction display and output-handling code"
          },
          {
            "id": "R5",
            "text": "The repository contains `FLAWS.md` documenting each vulnerability's location, impact and corresponding fix, with separate entries for authentication bypass, cross-merchant access and cross-site scripting.",
            "evidence": "FLAWS.md and corresponding application code"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      }
    ],
    "45": [
      {
        "code": "CYB-01-T2",
        "themeCode": "T2",
        "tierOrder": 1,
        "title": "Internet Banking Access Log Auditor",
        "overview": "Banking security analysts need quick command-line utilities to inspect authentication logs for suspicious activity before threats escalate. Build a local log-auditing script that parses synthetic internet banking access logs, counts failed logins and unusual events, and writes a structured audit summary.",
        "coreStack": [
          "Python",
          "Linux command line"
        ],
        "alternatives": [
          "Programming / scripting language: Bash, PowerShell"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The script parses a committed synthetic banking access log containing timestamp, `account_id`, `ip_address`, `action` and `status` (`SUCCESS` or `FAILURE`) fields per entry.",
            "evidence": "Log parsing script and committed synthetic log file"
          },
          {
            "id": "R2",
            "text": "The audit logic counts total events, successful logins, failed logins, unique IP addresses and accounts with at least three failed login attempts within the log.",
            "evidence": "Counting and aggregation functions in script"
          },
          {
            "id": "R3",
            "text": "The committed audit report displays overall summary counts, flagged `account_id` entries, associated failure counts and top failing source IP addresses without exposing secrets or passwords.",
            "evidence": "Committed audit report file"
          },
          {
            "id": "R4",
            "text": "The README documents the log input schema, flagging threshold (three failures), local-only scope and exact command to run the audit script on the synthetic log.",
            "evidence": "README usage and security-scope sections"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions."
        ]
      },
      {
        "code": "CYB-02-T3",
        "themeCode": "T3",
        "tierOrder": 2,
        "title": "SaaS Admin Dashboard Vulnerability Remediation",
        "overview": "SaaS engineering teams must detect and eliminate common injection, access-control and output-encoding flaws in internal admin dashboards before production release. Build a locally developed vulnerable SaaS Admin Dashboard alongside its remediated counterpart and document every identified flaw and fix.",
        "coreStack": [
          "Python",
          "Linux command line",
          "Node.js + Express (locally developed vulnerable demonstration application)"
        ],
        "alternatives": [
          "Programming / scripting language: Bash, PowerShell",
          "Demo application framework: Python + Flask, Python + Django"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The `vulnerable-version/` directory contains a local admin dashboard with user search, admin role action and announcement display features exhibiting SQL injection, missing authorization check and XSS flaws.",
            "evidence": "Source files inside `vulnerable-version/` and synthetic seed data"
          },
          {
            "id": "R2",
            "text": "The `fixed-version/` directory preserves the same three dashboard features while eliminating SQL injection, missing authorization check and XSS vulnerabilities.",
            "evidence": "Source files inside `fixed-version/` and route handlers"
          },
          {
            "id": "R3",
            "text": "The fixed user-search handler uses parameterized database queries instead of string concatenation when filtering synthetic user records.",
            "evidence": "Database query functions across both versions"
          },
          {
            "id": "R4",
            "text": "The fixed admin action enforces server-side role verification returning 403 for non-admin users, and the announcement view escapes untrusted content before rendering.",
            "evidence": "Authorization middleware and template escaping code"
          },
          {
            "id": "R5",
            "text": "The repository contains `FLAWS.md` documenting all three vulnerabilities with exact file locations in `vulnerable-version/`, security impact, remediation strategy, corresponding fix locations in `fixed-version/`, and a localhost-only safety warning prohibiting public deployment.",
            "evidence": "Committed `FLAWS.md` documentation file"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "CYB-03-T4",
        "themeCode": "T4",
        "tierOrder": 3,
        "title": "Payments Merchant Portal Detection Automation",
        "overview": "Payment platform security teams need automated log-detection scripts to catch credential stuffing, API abuse and high-risk refund bursts across merchant portals. Build a local detection-automation pipeline that evaluates synthetic merchant portal logs against explicit rules and thresholds and generates prioritized alert reports.",
        "coreStack": [
          "Python",
          "Linux command line",
          "log analysis",
          "detection automation"
        ],
        "alternatives": [
          "Programming / scripting language: Bash, PowerShell"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The synthetic merchant portal log dataset contains at least 200 structured entries with timestamp, `merchant_id`, `user_id`, `ip_address`, `endpoint`, `http_status` and `event_type` fields.",
            "evidence": "Committed synthetic log file and schema note"
          },
          {
            "id": "R2",
            "text": "The detection script implements four explicit rules: brute-force login (5+ failures from one IP in 5 minutes), impossible burst (20+ requests/minute per IP), unauthorized admin access (2+ 403 responses) and refund spike (5+ refunds/hour per merchant).",
            "evidence": "Rule functions and threshold constants in script"
          },
          {
            "id": "R3",
            "text": "The triggered alert record outputs `rule_id`, `severity` (`low`, `medium`, `high`), `subject` (IP or merchant ID), `event_count`, `time_window`, `first_seen` and `last_seen`.",
            "evidence": "Alert builder code and structured output schema"
          },
          {
            "id": "R4",
            "text": "The rule thresholds and log input/output paths are defined in an external configuration file rather than hardcoded inside the detection loop.",
            "evidence": "Configuration file and config-loading logic"
          },
          {
            "id": "R5",
            "text": "The committed detection report lists total logs scanned, malformed lines skipped, alert counts grouped by rule and severity, and every triggered alert entry from the synthetic dataset.",
            "evidence": "Committed JSON or Markdown alert report"
          },
          {
            "id": "R6",
            "text": "The README documents each detection rule, severity mapping, threshold tuning steps, local-only testing scope and exact command to execute the detection pipeline.",
            "evidence": "README detection-rules and execution sections"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions."
        ]
      }
    ],
    "60": [
      {
        "code": "CYB-01-T4",
        "themeCode": "T4",
        "tierOrder": 1,
        "title": "Payments Merchant Portal Log Auditor",
        "overview": "Payments security analysts need lightweight command-line scripts to inspect merchant portal transaction logs for refund spikes and suspicious void activity. Build a local log-auditing script that parses synthetic merchant payment-event logs, skips malformed lines and outputs a risk-tier audit summary.",
        "coreStack": [
          "Python",
          "Linux command line"
        ],
        "alternatives": [
          "Programming / scripting language: Bash, PowerShell"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The script parses a committed synthetic merchant payment-event log containing timestamp, `merchant_id`, `event_type` (`payment`, `refund`, `void`, `payout`), `amount` and `status` fields, skipping malformed lines while counting them.",
            "evidence": "Log parsing script and committed synthetic log file"
          },
          {
            "id": "R2",
            "text": "The audit logic detects time-windowed refund or void bursts per merchant, flags merchants exceeding configured burst thresholds and computes summary counts grouped by merchant risk tier.",
            "evidence": "Burst-detection, threshold and risk-tier aggregation functions"
          },
          {
            "id": "R3",
            "text": "The committed audit report displays total processed and skipped lines, flagged `merchant_id` burst windows, merchant risk-tier summary counts and top refund-volume merchants without exposing secrets.",
            "evidence": "Committed audit report file"
          },
          {
            "id": "R4",
            "text": "The README documents the payment-event log schema, burst time window and threshold, malformed-line handling, local-only scope and exact command to run the audit script.",
            "evidence": "README usage and security-scope sections"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions."
        ]
      },
      {
        "code": "CYB-02-T5",
        "themeCode": "T5",
        "tierOrder": 2,
        "title": "Cloud File-Sharing Portal Vulnerability Remediation",
        "overview": "Security engineers maintaining file-sharing portals must eliminate injection, path-traversal and access-control defects before customer data is exposed. Build a locally developed vulnerable Cloud File-Sharing Portal alongside its remediated version and document every flaw and fix.",
        "coreStack": [
          "Python",
          "Linux command line",
          "Node.js + Express (locally developed vulnerable demonstration application)"
        ],
        "alternatives": [
          "Programming / scripting language: Bash, PowerShell",
          "Demo application framework: Python + Flask, Python + Django"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The `vulnerable-version/` directory contains a local file-sharing portal with file search, file download and owner-management features exhibiting SQL injection, path traversal and missing authorization flaws.",
            "evidence": "Source files inside `vulnerable-version/` and synthetic seed data"
          },
          {
            "id": "R2",
            "text": "The `fixed-version/` directory preserves the same three file-sharing features while eliminating SQL injection, path traversal and missing authorization vulnerabilities.",
            "evidence": "Source files inside `fixed-version/` and route handlers"
          },
          {
            "id": "R3",
            "text": "The fixed file-search handler uses parameterized database queries instead of string concatenation when filtering synthetic file metadata records.",
            "evidence": "Database query functions across both versions"
          },
          {
            "id": "R4",
            "text": "The fixed file-download and owner-management handlers validate resolved file paths against an allowed base directory and enforce authenticated ownership checks before access.",
            "evidence": "Path-validation helpers and authorization middleware in fixed version"
          },
          {
            "id": "R5",
            "text": "The committed `FLAWS.md` documents each flaw's location, impact, fix summary and verification steps, and the README displays a localhost-only warning prohibiting public deployment or external testing of `vulnerable-version/`.",
            "evidence": "`FLAWS.md` document headings and README safety warning"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "CYB-03-T6",
        "themeCode": "T6",
        "tierOrder": 3,
        "title": "HR Portal Log Detection Automation",
        "overview": "Security operations teams protecting HR employee portals need automated scripts that turn raw local access logs into actionable alert summaries using clear detection rules. Build a local detection automation script that evaluates synthetic HR portal logs against defined thresholds and outputs structured alerts.",
        "coreStack": [
          "Python",
          "Linux command line",
          "log analysis",
          "detection automation"
        ],
        "alternatives": [
          "Programming / scripting language: Bash, PowerShell"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains a synthetic HR portal log file with timestamp, `employee_id`, `ip_address`, `endpoint`, `http_status` and `action` fields covering normal and anomalous events.",
            "evidence": "Committed synthetic log file and format documentation"
          },
          {
            "id": "R2",
            "text": "The script skips malformed lines with three rules: brute force (5+ HTTP 401 per IP, 5 min), privilege probe (2+ HTTP 403 admin, 10 min) and bulk export (3+ exports/user, 1 hour).",
            "evidence": "Rule functions, time-window logic and threshold constants"
          },
          {
            "id": "R3",
            "text": "The generated alert record format contains `rule_id`, `severity` (`high`, `medium`, `low`), `source_ip`, `employee_id`, `event_count`, `matched_timestamps` and `recommended_action`.",
            "evidence": "Alert schema builder and serialization logic"
          },
          {
            "id": "R4",
            "text": "The script exports alerts in both structured machine-readable format and a human-readable summary report committed to the repository.",
            "evidence": "Export functions and committed alert output files"
          },
          {
            "id": "R5",
            "text": "The committed detection report contains headings for Log Scope, Detection Rules, Alert Summary, High-Severity Findings and Limitations using exact counts from the processed log.",
            "evidence": "Committed detection report markdown file"
          },
          {
            "id": "R6",
            "text": "The README documents rule thresholds, local-only execution scope, exit behavior and the command to regenerate alert outputs from the synthetic log file.",
            "evidence": "README configuration and usage sections"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions."
        ]
      }
    ],
    "90": [
      {
        "code": "CYB-01-T5",
        "themeCode": "T5",
        "tierOrder": 1,
        "title": "Cloud File-Sharing Portal Audit Script",
        "overview": "Administrators of small file-sharing portals often miss weak credentials and suspicious sign-in failures buried inside raw access logs. Build a local command-line audit script that analyzes synthetic passwords and portal authentication logs to generate a structured security report.",
        "coreStack": [
          "Python",
          "Linux command line"
        ],
        "alternatives": [
          "Programming / scripting language: Bash, PowerShell"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The script accepts a local file path for synthetic credential samples or access logs via command-line arguments and prints usage guidance on missing inputs.",
            "evidence": "Script argument parsing and usage help output"
          },
          {
            "id": "R2",
            "text": "The audit logic checks each password entry against minimum length 12, uppercase, lowercase, digit, symbol and common-word rules, flagging weak entries with specific failure reasons.",
            "evidence": "Password policy checks and rule evaluation functions"
          },
          {
            "id": "R3",
            "text": "The log parser extracts timestamps, usernames, source addresses and event outcomes from synthetic portal logs, flagging any user or source address with five or more failures.",
            "evidence": "Log parsing logic and threshold detection code"
          },
          {
            "id": "R4",
            "text": "The repository includes committed synthetic sample inputs and a generated audit report containing headings for Summary Counts, Weak Passwords, Suspicious Access Events and Remediation Notes.",
            "evidence": "Synthetic sample files and committed markdown report"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "CYB-02-T6",
        "themeCode": "T6",
        "tierOrder": 2,
        "title": "Vulnerable HR Portal Remediation Project",
        "overview": "Internal HR portals holding employee records expose severe risk when built with insecure queries, weak passwords or missing access checks. Create a locally developed vulnerable HR Employee Portal alongside a remediated version and a complete vulnerability report documenting every flaw and fix.",
        "coreStack": [
          "Python",
          "Linux command line",
          "Node.js + Express (local demonstration app)"
        ],
        "alternatives": [
          "Programming / scripting language: Bash, PowerShell",
          "Demo application framework (when required): Python + Flask, Python + Django"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains two separate folders named `vulnerable-version/` and `fixed-version/`, each holding a complete local HR Employee Portal using synthetic employee data.",
            "evidence": "Separate directory trees for vulnerable and fixed applications"
          },
          {
            "id": "R2",
            "text": "The `vulnerable-version/` application demonstrates at least four distinct flaws: SQL injection, stored or reflected cross-site scripting, plaintext password storage and missing authorization checks.",
            "evidence": "Vulnerable route handlers, database queries and template rendering"
          },
          {
            "id": "R3",
            "text": "The `fixed-version/` application resolves each flaw using parameterized queries, output escaping, salted password hashing and explicit session plus ownership or role checks.",
            "evidence": "Fixed query calls, escaping helpers, hashing and middleware"
          },
          {
            "id": "R4",
            "text": "The repository includes `FLAWS.md` documenting each vulnerability's identifier, severity, exact file location in `vulnerable-version/`, security impact and corresponding fix in `fixed-version/`.",
            "evidence": "Committed FLAWS.md with structured vulnerability entries"
          },
          {
            "id": "R5",
            "text": "The `README.md` documents local setup instructions for running both versions safely on localhost with a warning prohibiting public deployment or testing against external systems.",
            "evidence": "README setup commands and safety warning section"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "CYB-03-T1",
        "themeCode": "T1",
        "tierOrder": 3,
        "title": "Online Retail Security Log Detector",
        "overview": "Online retail platforms generate continuous authentication, checkout and administrative logs that hide automated attacks when reviewed manually. Build a local log-analysis and detection automation pipeline that identifies attack patterns against explicit rules and emits structured alerts.",
        "coreStack": [
          "Python",
          "Linux command line",
          "automated log detection"
        ],
        "alternatives": [
          "Programming / scripting language: Bash, PowerShell"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository includes a synthetic retail log generator or committed dataset with timestamps, source addresses, routes, status codes, user identifiers and user-agent strings.",
            "evidence": "Synthetic log files or generator script"
          },
          {
            "id": "R2",
            "text": "The detection script parses normalized log events and skips malformed lines without crashing, recording skipped-line counts in the execution summary.",
            "evidence": "Parser module, validation checks and malformed-line counters"
          },
          {
            "id": "R3",
            "text": "The engine implements four thresholded rules: brute-force login (`>=5` failures in 5 minutes), credential stuffing (`>=3` usernames per IP in 10 minutes), path enumeration (`>=10` 404s in 5 minutes) and admin probing (`>=2` requests to `/admin` endpoints in 5 minutes).",
            "evidence": "Rule definitions, sliding-window logic and threshold constants"
          },
          {
            "id": "R4",
            "text": "The script writes structured alert records containing rule ID, severity, timestamp window, source address, event count and sample evidence lines to a committed output file.",
            "evidence": "Alert serialization logic and committed alert output"
          },
          {
            "id": "R5",
            "text": "The repository includes a committed detection report summarizing analyzed volume, alert counts by severity and rule, false-positive considerations and recommended response actions.",
            "evidence": "Committed markdown report with defined headings"
          },
          {
            "id": "R6",
            "text": "The repository includes at least four automated unit tests verifying each detection rule triggers on matching log sequences and stays silent on benign traffic.",
            "evidence": "Unit test files and test fixture logs"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "CYB-04-T2",
        "themeCode": "T2",
        "tierOrder": 4,
        "title": "Internet Banking Static Security Triage",
        "overview": "Security teams supporting banking portals must catch insecure code patterns and vulnerable third-party packages before software reaches production. Build a local Internet Banking demo application, run static analysis and dependency auditing tools, remediate priority findings and publish a structured triage report.",
        "coreStack": [
          "Python",
          "Linux command line",
          "Node.js + Express (local demonstration app)",
          "static analysis",
          "dependency audit",
          "triage report"
        ],
        "alternatives": [
          "Programming / scripting language: Bash, PowerShell",
          "Demo application framework (when required): Python + Flask, Python + Django"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains a local Internet Banking demonstration service built with synthetic accounts, transfer endpoints and a committed dependency manifest file.",
            "evidence": "Application source files, synthetic data and package manifest"
          },
          {
            "id": "R2",
            "text": "The repository includes scripts or command documentation running at least one static code analysis tool and one dependency vulnerability audit against the application locally.",
            "evidence": "Audit script files and README command sections"
          },
          {
            "id": "R3",
            "text": "The repository commits raw or summarized output files from both the static analysis scan and the dependency audit capturing finding IDs, severities and affected locations.",
            "evidence": "Committed scan output files and finding records"
          },
          {
            "id": "R4",
            "text": "The repository includes `TRIAGE.md` categorizing every finding as `fix`, `mitigate`, or `accept risk` with severity, exploitability note, rationale and target owner.",
            "evidence": "Committed TRIAGE.md with structured finding table"
          },
          {
            "id": "R5",
            "text": "The codebase applies fixes for at least three priority findings—such as hardcoded secrets removal, insecure configuration hardening or dependency upgrades—visible in source and manifest files.",
            "evidence": "Remediated source code, configuration and updated manifest"
          },
          {
            "id": "R6",
            "text": "The repository commits follow-up rescan outputs showing the resolved findings no longer appear or have documented mitigation status compared with the baseline scan.",
            "evidence": "Before-and-after scan reports and comparison notes"
          },
          {
            "id": "R7",
            "text": "The `README.md` documents local scan execution, triage criteria, baseline versus post-fix counts and a notice restricting all testing to the local demonstration project.",
            "evidence": "README documentation sections and safety notice"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      }
    ],
    "180": [
      {
        "code": "CYB-01-T6",
        "themeCode": "T6",
        "tierOrder": 1,
        "title": "HR Employee Portal Log Audit Script",
        "overview": "HR operations teams reviewing portal access logs manually miss repeated failed logins, off-hours access and weak password patterns. Build a local command-line audit script for synthetic HR Employee Portal logs that parses entries, applies detection rules and writes a structured findings summary.",
        "coreStack": [
          "Python",
          "Linux command line"
        ],
        "alternatives": [
          "Programming / scripting language: Bash, PowerShell"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The script accepts a log file path argument via the command line, handles missing or unreadable files with a non-zero exit message and parses structured log lines without crashing on malformed entries.",
            "evidence": "CLI argument parsing and file error handling"
          },
          {
            "id": "R2",
            "text": "The script implements at least three audit checks with explicit thresholds: repeated failed logins (5 or more per account), off-hours access attempts (outside 08:00–18:00 UTC) and admin-role access events.",
            "evidence": "Detection rule functions and threshold constants"
          },
          {
            "id": "R3",
            "text": "The repository includes a committed synthetic HR portal log file containing normal traffic, malformed lines and records triggering each implemented audit rule.",
            "evidence": "Synthetic log file and sample entries"
          },
          {
            "id": "R4",
            "text": "The script writes a committed audit summary report listing Total Lines Processed, Malformed Lines Skipped, Findings by Rule, Flagged Accounts and Recommended Actions.",
            "evidence": "Committed report file and report-generation code"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "CYB-02-T1",
        "themeCode": "T1",
        "tierOrder": 2,
        "title": "Online Retail Platform Vulnerability Remediation",
        "overview": "Small e-commerce teams often ship web portals containing injection, broken authentication and unsafe output vulnerabilities without documenting fixes. Build a locally developed Online Retail Platform demonstration in both vulnerable and remediated versions, accompanied by a structured report cataloging every flaw and fix.",
        "coreStack": [
          "Python",
          "Node.js + Express (locally developed vulnerable app)",
          "security remediation"
        ],
        "alternatives": [
          "Programming / scripting language: Bash, PowerShell",
          "Demo application framework: Python + Flask, Python + Django"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains two separate directories, `vulnerable-version/` and `fixed-version/`, each holding a complete locally runnable Online Retail Platform demonstration app using synthetic data.",
            "evidence": "Top-level `vulnerable-version/` and `fixed-version/` directories"
          },
          {
            "id": "R2",
            "text": "The `vulnerable-version/` directory demonstrates four distinct flaws: SQL injection in product search, unescaped output allowing cross-site scripting, plaintext password storage, and missing ownership checks.",
            "evidence": "Vulnerable route handlers, templates and auth code"
          },
          {
            "id": "R3",
            "text": "The `fixed-version/` directory remediates each flaw using parameterized queries, output escaping or encoding, salted password hashing and server-side ownership or authorization verification.",
            "evidence": "Fixed route handlers, templates and auth middleware"
          },
          {
            "id": "R4",
            "text": "The repository includes `FLAWS.md` documenting each vulnerability's identifier, severity, location in `vulnerable-version/`, security impact, proof-of-concept description and corresponding fix in `fixed-version/`.",
            "evidence": "`FLAWS.md` sections and file references"
          },
          {
            "id": "R5",
            "text": "The README documents local startup commands for both versions, confirms all testing uses local synthetic data only and warns never to expose the vulnerable version publicly.",
            "evidence": "README run instructions and safety notice"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "CYB-03-T2",
        "themeCode": "T2",
        "tierOrder": 3,
        "title": "Internet Banking Log Detection Automation",
        "overview": "Security analysts monitoring banking portals need automated alert scripts rather than manual spreadsheet reviews to spot brute-force attempts and anomalous transfers. Build a local log analysis and detection automation tool for synthetic Internet Banking Portal logs implementing configurable rules, thresholds and alert summaries.",
        "coreStack": [
          "Python",
          "Linux command line",
          "log analysis",
          "detection automation"
        ],
        "alternatives": [
          "Programming / scripting language: Bash, PowerShell"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The tool reads log file paths and rule thresholds from a configuration file or CLI flags, validating missing files and malformed entries with summary error counts.",
            "evidence": "Config loader, CLI parser and error handlers"
          },
          {
            "id": "R2",
            "text": "The detection logic implements four rules: brute-force (5+ failures in 5 minutes), impossible travel (2 countries within 60 minutes), high-value transfer spike (3+ transfers >=10,000 in 1 hour) and privilege escalation (any role-change or admin 403 event).",
            "evidence": "Detection rule modules and threshold settings"
          },
          {
            "id": "R3",
            "text": "The alert record schema includes structured fields: `alert_id`, `timestamp`, `rule_name`, `severity`, `account_id`, `source_ip`, `evidence_count` and `recommended_action`.",
            "evidence": "Alert schema and formatting code"
          },
          {
            "id": "R4",
            "text": "The repository includes a committed synthetic banking log generator and sample log dataset containing benign events alongside scripted attack scenarios triggering all four rules.",
            "evidence": "Generator script and committed synthetic log file"
          },
          {
            "id": "R5",
            "text": "The tool exports committed alert output files in structured machine-readable format and a human-readable summary organized by Executive Summary, Alerts by Severity, Rule Breakdown and Tuning Notes.",
            "evidence": "Committed alert output and summary report"
          },
          {
            "id": "R6",
            "text": "The README documents each detection rule, default threshold, false-positive considerations, CLI execution command and a statement confirming all logs are synthetic.",
            "evidence": "README rules and usage sections"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "CYB-04-T3",
        "themeCode": "T3",
        "tierOrder": 4,
        "title": "SaaS Admin Dashboard Security Audit Pipeline",
        "overview": "Product teams adding features to admin dashboards routinely overlook insecure code patterns and vulnerable third-party dependencies before release. Build a local SaaS Admin Dashboard demonstration paired with automated static analysis, dependency auditing, committed scan outputs and a prioritized triage report.",
        "coreStack": [
          "Python",
          "Node.js + Express (locally developed demo app)",
          "static analysis",
          "dependency audit",
          "triage report"
        ],
        "alternatives": [
          "Programming / scripting language: Bash, PowerShell",
          "Demo application framework: Python + Flask, Python + Django"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains a locally developed SaaS Admin Dashboard demonstration with synthetic tenant data, authentication routes and admin management endpoints serving as the scan target.",
            "evidence": "Demo application source code and synthetic data"
          },
          {
            "id": "R2",
            "text": "The automated script or workflow executes static code analysis across the demo application directory and writes the full findings output to a committed report file.",
            "evidence": "Audit script and committed static analysis output"
          },
          {
            "id": "R3",
            "text": "The same automation runs a dependency vulnerability audit against the project manifest and lockfile, saving the structured scan output inside the repository.",
            "evidence": "Dependency audit command and committed output file"
          },
          {
            "id": "R4",
            "text": "The triage script or documented process normalizes findings from both scans into a unified table containing `finding_id`, `source`, `severity`, `location`, `issue_summary` and `disposition`.",
            "evidence": "Triage script or committed unified findings table"
          },
          {
            "id": "R5",
            "text": "The repository includes a committed triage report separating Findings Summary, True Positives to Fix, Accepted Risks or False Positives and Remediation Priorities with severity ratings.",
            "evidence": "Committed triage report headings and entries"
          },
          {
            "id": "R6",
            "text": "The repository documents code or dependency fixes for at least two identified high- or medium-severity issues alongside before-and-after verification references.",
            "evidence": "Fixed source or manifest changes and notes"
          },
          {
            "id": "R7",
            "text": "The README documents local commands to run static analysis, dependency auditing and report generation without paid accounts or external infrastructure.",
            "evidence": "README audit execution section"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "CYB-05-T4",
        "themeCode": "T4",
        "tierOrder": 5,
        "title": "Payments Merchant Portal Threat Model & Hardening",
        "overview": "Payment teams releasing merchant dashboards without structured threat modeling leave payout changes, webhook handlers and API keys exposed to architectural attacks. Build a local Payments Merchant Portal service accompanied by a data-flow diagram, STRIDE threat model table and implemented secure-design mitigations.",
        "coreStack": [
          "Python",
          "Node.js + Express (locally developed service)",
          "log analysis",
          "static analysis",
          "dependency audit",
          "threat model (DFD + STRIDE)",
          "mitigation fixes"
        ],
        "alternatives": [
          "Programming / scripting language: Bash, PowerShell",
          "Demo application framework: Python + Flask, Python + Django"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains a locally developed Payments Merchant Portal service managing synthetic merchant profiles, payout destinations, API key metadata and webhook settings with role-based endpoints.",
            "evidence": "Service source code, routes and synthetic data"
          },
          {
            "id": "R2",
            "text": "The repository contains a committed threat model document featuring a Data-Flow Diagram (DFD) marking external entities, processes, data stores, data flows and trust boundaries.",
            "evidence": "Threat model doc and diagram file or markup"
          },
          {
            "id": "R3",
            "text": "The threat model includes a STRIDE table covering all six threat categories (Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service, Elevation of Privilege) with at least 12 specific threats.",
            "evidence": "STRIDE table rows and category coverage"
          },
          {
            "id": "R4",
            "text": "The STRIDE table records `threat_id`, `component`, `category`, `likelihood`, `impact`, `risk_rating`, `mitigation_control` and exact repository location of the implemented control or backlog note.",
            "evidence": "Threat table columns and file references"
          },
          {
            "id": "R5",
            "text": "The service implements at least four secure-design mitigations covering hashed secrets or API keys, signed webhook verification, server-side role/tenant authorization checks and security audit logging.",
            "evidence": "Security middleware, hashing, webhook and logging code"
          },
          {
            "id": "R6",
            "text": "The rate limiting or request-size constraints and parameterized database queries protect exposed endpoints against abuse and injection flaws.",
            "evidence": "Limiter config, body-size limits and query code"
          },
          {
            "id": "R7",
            "text": "The automated static analysis and dependency audit outputs are committed alongside a remediation summary mapping findings to risk ratings and applied fixes.",
            "evidence": "Committed scan reports and summary doc"
          },
          {
            "id": "R8",
            "text": "The README documents the service setup, threat model location, mitigation map, security scan commands and a statement confirming all merchant records are synthetic.",
            "evidence": "README security and setup sections"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "CYB-06-T5",
        "themeCode": "T5",
        "tierOrder": 6,
        "title": "Cloud File-Sharing Portal Security Assessment",
        "overview": "Organizations deploying internal file-sharing portals risk path traversal, broken share permissions and leaked tokens unless every security layer is verified systematically. Build a local Cloud File-Sharing Portal alongside a complete security assessment combining threat modeling, static and dependency audits, remediation fixes, automated regression tests and a final report.",
        "coreStack": [
          "Python",
          "Node.js + Express (locally developed service)",
          "log analysis",
          "static analysis",
          "dependency audit",
          "threat model (DFD + STRIDE)",
          "mitigation fixes",
          "written assessment report",
          "regression tests"
        ],
        "alternatives": [
          "Programming / scripting language: Bash, PowerShell",
          "Demo application framework: Python + Flask, Python + Django"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains a locally developed Cloud File-Sharing Portal using synthetic data with user login, file upload, metadata listing, share-link management and role-restricted admin endpoints.",
            "evidence": "Service source code, routes and synthetic fixtures"
          },
          {
            "id": "R2",
            "text": "The security controls enforce path normalization against traversal, file-type and size allowlists, hashed passwords, scoped ownership checks and expiring signed or random share tokens.",
            "evidence": "Upload, download, auth and token handlers"
          },
          {
            "id": "R3",
            "text": "The repository contains a threat model documenting a Data-Flow Diagram with trust boundaries and a STRIDE table mapping at least 12 threats to specific portal components.",
            "evidence": "Threat model document and DFD diagram"
          },
          {
            "id": "R4",
            "text": "The committed static analysis and dependency audit reports document automated security scans executed locally against the portal source code and manifest files.",
            "evidence": "Committed scan output files"
          },
          {
            "id": "R5",
            "text": "The security audit logging records authentication failures, share-link creations, permission denials and admin actions with timestamps, actor IDs and target resource identifiers.",
            "evidence": "Audit logger code and sample log output"
          },
          {
            "id": "R6",
            "text": "The automated security regression tests cover path traversal rejection, disallowed file upload rejection, unauthorized cross-user file access (403) and expired share-token denial.",
            "evidence": "Regression test suite files and assertions"
          },
          {
            "id": "R7",
            "text": "The repository commits a test execution report summarizing regression test counts, passed cases and any residual skips or known limitations.",
            "evidence": "Committed test output file"
          },
          {
            "id": "R8",
            "text": "The repository contains a formal written assessment report with Executive Summary, Scope and Methodology, Threat Model Summary, Findings Table, Remediations Applied, Residual Risks and Regression Evidence.",
            "evidence": "Assessment report headings and content"
          },
          {
            "id": "R9",
            "text": "The README provides local startup instructions, scan and regression-test commands, report links and an explicit notice restricting all testing to this local synthetic environment.",
            "evidence": "README setup, testing and safety notice"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      }
    ]
  },
  "mobile-development": {
    "15": [
      {
        "code": "MOB-01-T1",
        "themeCode": "T1",
        "tierOrder": 1,
        "title": "Fitness & Wellness Daily Tracker",
        "overview": "Individuals who want to monitor their daily fitness and wellness activities need a simple way to record and review their progress. Students build a single-screen mobile tracker that lets users record daily activity details, view their saved entries and track basic wellness progress using local application state.",
        "coreStack": [
          "React Native + Expo or Flutter",
          "local state"
        ],
        "alternatives": [
          "Mobile development framework: Flutter (when React Native + Expo is selected), React Native + Expo (when Flutter is selected).",
          "No approved alternative currently listed: Local state management."
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The application contains one screen with sections for entering daily activity details, displaying saved activity entries and showing a daily activity summary.",
            "evidence": "Screen components and UI layout definitions"
          },
          {
            "id": "R2",
            "text": "The activity entry contains exactly one record type with fields for activity name, duration in minutes, activity date and notes.",
            "evidence": "Data model and activity entry definitions"
          },
          {
            "id": "R3",
            "text": "The screen provides input controls for all four activity fields and a save action that adds the entered record to the local application state.",
            "evidence": "Input components, event handlers and state update logic"
          },
          {
            "id": "R4",
            "text": "The screen displays saved activity entries and calculates the total recorded activity duration in minutes from the current local application state.",
            "evidence": "Entry-list rendering and summary calculation logic"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions."
        ]
      },
      {
        "code": "MOB-02-T2",
        "themeCode": "T2",
        "tierOrder": 2,
        "title": "Delivery Tracker Mobile Application",
        "overview": "Delivery customers and delivery coordinators need a convenient way to check shipment progress and estimated arrival information. Students build a multi-screen delivery tracking application with navigation between delivery listings and details, retrieving delivery information from a free public API.",
        "coreStack": [
          "React Native + Expo or Flutter",
          "local state",
          "multiple screens with navigation",
          "API data"
        ],
        "alternatives": [
          "Mobile development framework: Flutter (when React Native + Expo is selected), React Native + Expo (when Flutter is selected).",
          "No approved alternative currently listed: Local state management, screen navigation, public API integration."
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The application contains separate delivery-list and delivery-detail screens, with navigation from each listed delivery to its corresponding detail screen.",
            "evidence": "Screen components and navigation definitions"
          },
          {
            "id": "R2",
            "text": "The delivery-list screen displays at least five delivery records retrieved from a free public API, including tracking identifier, delivery status and estimated arrival date.",
            "evidence": "API request logic and delivery-list rendering"
          },
          {
            "id": "R3",
            "text": "The delivery-detail screen displays the selected delivery's tracking identifier, current status, estimated arrival date, origin and destination using API response data.",
            "evidence": "Detail screen components and API response mapping"
          },
          {
            "id": "R4",
            "text": "The application includes visible loading, empty-result and API-error states for delivery data retrieval.",
            "evidence": "API request state handling and screen rendering logic"
          },
          {
            "id": "R5",
            "text": "The README documents the selected public API's source, required request details, expected response fields and local setup and execution instructions.",
            "evidence": "README API documentation and setup instructions"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      }
    ],
    "30": [
      {
        "code": "MOB-01-T3",
        "themeCode": "T3",
        "tierOrder": 1,
        "title": "Field Service Appointment Scheduler",
        "overview": "Field service coordinators need a simple way to organize upcoming service visits. The student builds a single-screen Field Service Scheduler that manages service appointment records using local application state.",
        "coreStack": [
          "React Native + Expo or Flutter",
          "local state"
        ],
        "alternatives": [],
        "requirements": [
          {
            "id": "R1",
            "text": "The application contains one screen for managing service appointments, with fields for customer name, service address, service type, scheduled date, scheduled time and notes.",
            "evidence": "Screen implementation and appointment form definitions"
          },
          {
            "id": "R2",
            "text": "The screen displays service appointment records with their customer name, service type, scheduled date and scheduled time.",
            "evidence": "Screen components and appointment display logic"
          },
          {
            "id": "R3",
            "text": "The application allows users to create a service appointment and stores its field values in local application state.",
            "evidence": "State declarations and appointment creation logic"
          },
          {
            "id": "R4",
            "text": "The application allows users to edit and delete service appointments, with changes reflected in the displayed records through local state.",
            "evidence": "State update and deletion logic"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "MOB-02-T4",
        "themeCode": "T4",
        "tierOrder": 2,
        "title": "Team Messaging Application",
        "overview": "Teams need a simple way to exchange updates and coordinate their daily work. The student builds a multi-screen Team Messaging application with conversation navigation and message data retrieved from a free public API.",
        "coreStack": [
          "React Native + Expo or Flutter",
          "local state",
          "multiple screens with navigation",
          "API data"
        ],
        "alternatives": [],
        "requirements": [
          {
            "id": "R1",
            "text": "The application contains separate conversation-list and conversation-detail screens, with navigation from each listed conversation to its corresponding detail screen.",
            "evidence": "Screen components and navigation configuration"
          },
          {
            "id": "R2",
            "text": "The conversation list displays at least five messaging conversations with a conversation title, participant name and latest message preview.",
            "evidence": "Conversation data definitions and list-screen implementation"
          },
          {
            "id": "R3",
            "text": "The conversation detail screen displays messages with sender name, message text and timestamp for the selected conversation.",
            "evidence": "Message data definitions and detail-screen implementation"
          },
          {
            "id": "R4",
            "text": "The application maps a documented free public API endpoint into conversation and message fields, with endpoint details and field mapping recorded in README.md.",
            "evidence": "API mapping code and README.md"
          },
          {
            "id": "R5",
            "text": "The application includes visible loading, empty and error states for API data retrieval, with a retry control displayed in the error state.",
            "evidence": "Screen state logic and retry UI components"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      }
    ],
    "45": [
      {
        "code": "MOB-01-T2",
        "themeCode": "T2",
        "tierOrder": 1,
        "title": "Delivery Tracker Single-Screen Mobile App",
        "overview": "Independent couriers need a quick mobile log to capture delivery drops and review total completed packages during a shift. Build a single-screen mobile Delivery Tracker application that records delivery entries in local state and displays live summary counts.",
        "coreStack": [
          "React Native + Expo or Flutter",
          "local state"
        ],
        "alternatives": [
          "Mobile development framework: Flutter (when React Native + Expo is selected), React Native + Expo (when Flutter is selected)",
          "No approved alternative currently listed: Local state management"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The application renders exactly one screen containing sections for adding a delivery entry, viewing the saved delivery list and displaying a shift summary count.",
            "evidence": "Screen component source file and layout definitions"
          },
          {
            "id": "R2",
            "text": "The data model contains exactly one record type representing a delivery with fields for tracking code, recipient name, status (`pending` or `delivered`) and delivery notes.",
            "evidence": "Model class or type definition file"
          },
          {
            "id": "R3",
            "text": "The screen provides input controls for all four fields, validation rejecting empty tracking codes or recipient names, and actions to save entries, toggle delivery status (`pending` ↔ `delivered`) or delete entries in local state.",
            "evidence": "Input components, validation checks and state handlers"
          },
          {
            "id": "R4",
            "text": "The saved list renders every entered delivery and displays summary totals for total entries and completed (`delivered`) entries computed directly from local state.",
            "evidence": "List rendering and summary calculation code"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions."
        ]
      },
      {
        "code": "MOB-02-T3",
        "themeCode": "T3",
        "tierOrder": 2,
        "title": "Field Service Scheduler Mobile App",
        "overview": "Field technicians need a mobile schedule viewer to browse assigned service jobs and inspect site details while moving between customer locations. Build a multi-screen Field Service Scheduler mobile application with screen navigation and job listings retrieved from a free public API.",
        "coreStack": [
          "React Native + Expo or Flutter",
          "local state",
          "multiple screens with navigation",
          "API data"
        ],
        "alternatives": [
          "Mobile development framework: Flutter (when React Native + Expo is selected), React Native + Expo (when Flutter is selected)",
          "No approved alternative currently listed: Local state management, screen navigation, public API integration"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The application defines separate Job List and Job Detail screens wired through framework navigation so tapping any listed job opens its matching detail view.",
            "evidence": "Screen files and navigation route definitions"
          },
          {
            "id": "R2",
            "text": "The Job List screen fetches data from a free public API requiring no credit card and renders at least five entries showing job ID, title and status.",
            "evidence": "API client code and list-item rendering"
          },
          {
            "id": "R3",
            "text": "The Job Detail screen displays the selected job's identifier, title, description or notes, contact or assignee field and status mapped from API response data.",
            "evidence": "Detail screen component and field bindings"
          },
          {
            "id": "R4",
            "text": "The Job List screen implements distinct loading, empty-list and error states with visible messages and a retry control when the API request fails.",
            "evidence": "Request state variables and conditional UI blocks"
          },
          {
            "id": "R5",
            "text": "The README documents the chosen public API, endpoint structure, mapped fields and local run instructions for mobile emulators or devices.",
            "evidence": "README API and setup sections"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "MOB-03-T4",
        "themeCode": "T4",
        "tierOrder": 3,
        "title": "Team Messaging Mobile App with Storage",
        "overview": "Distributed project teams need a mobile messaging client that remembers signed-in sessions, organizes channel conversations and preserves message history across app restarts. Build a multi-screen Team Messaging mobile application featuring login flow, centralized state management and local persistence.",
        "coreStack": [
          "React Native + Expo or Flutter",
          "local state",
          "multiple screens with navigation",
          "API data",
          "local storage",
          "state management",
          "login flow"
        ],
        "alternatives": [
          "Mobile development framework: Flutter (when React Native + Expo is selected), React Native + Expo (when Flutter is selected)",
          "No approved alternative currently listed: Local storage, state management, login flow, screen navigation"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The application implements Login, Channel List, Channel Chat and Profile screens connected via navigation, gating Channel and Profile screens behind authenticated state.",
            "evidence": "Navigation configuration and auth-gated screen routes"
          },
          {
            "id": "R2",
            "text": "The Login screen validates email format and minimum password length, signs in against synthetic local credentials or a free public API, and shows inline error messages on failure.",
            "evidence": "Login form handlers and validation logic"
          },
          {
            "id": "R3",
            "text": "The centralized state management layer manages authentication session, active user profile, channels list and messages per channel outside individual screen widgets.",
            "evidence": "Store, provider or controller source files"
          },
          {
            "id": "R4",
            "text": "The local device storage persists the authenticated session flag, user profile metadata and newly composed messages so data restores on application restart.",
            "evidence": "Storage read/write helper module and hydration calls"
          },
          {
            "id": "R5",
            "text": "The Channel Chat screen renders message sender, text and timestamp, supports sending new messages appended to local state and storage, and includes a logout action clearing session state.",
            "evidence": "Chat screen components, send handler and logout function"
          },
          {
            "id": "R6",
            "text": "The app fetches initial channel or sample message seed data from a free public API with loading, empty and error fallback states documented in the README.",
            "evidence": "API fetch module, fallback states and README notes"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          ".env.example without secrets, where environment variables are required."
        ]
      }
    ],
    "60": [
      {
        "code": "MOB-01-T4",
        "themeCode": "T4",
        "tierOrder": 1,
        "title": "Team Messaging Single-Screen Mobile App",
        "overview": "Small project teams need a quick mobile scratchpad to post, categorize and clear short status messages without setting up external accounts. Build a single-screen Team Messaging mobile app that manages message records entirely in local component state.",
        "coreStack": [
          "React Native + Expo",
          "local state"
        ],
        "alternatives": [
          "Mobile development framework: Flutter"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The application renders a single main screen containing a message composer form, category filter chips and a scrollable list of message cards.",
            "evidence": "Main screen component and UI layout definitions"
          },
          {
            "id": "R2",
            "text": "The local state stores one entity named `Message` with fields `id`, `sender_name`, `body`, `category` (`update`, `blocker`, `question`) and `sent_at`, with no relationships.",
            "evidence": "Entity type definition and local state initialization"
          },
          {
            "id": "R3",
            "text": "The screen supports adding new messages with non-empty validation on `sender_name` and `body`, filtering displayed messages by category and deleting individual messages.",
            "evidence": "Form validation logic, filter state and delete handlers"
          },
          {
            "id": "R4",
            "text": "The app displays a total visible message count and an empty-state notice whenever no messages match the selected category filter.",
            "evidence": "Conditional empty-state view and count rendering"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions."
        ]
      },
      {
        "code": "MOB-02-T5",
        "themeCode": "T5",
        "tierOrder": 2,
        "title": "Healthcare Appointments Multi-Screen Mobile App",
        "overview": "Patients scheduling routine checkups need a mobile experience to browse available clinics, inspect practitioner schedules and review appointment details across multiple screens. Build a multi-screen Healthcare Appointments mobile app connected to a free public API with full navigation.",
        "coreStack": [
          "React Native + Expo",
          "local state",
          "multiple screens with navigation",
          "API data"
        ],
        "alternatives": [
          "Mobile development framework: Flutter"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The application implements navigation across at least three screens: Clinic List, Clinic Detail and Appointment Summary, passing selected clinic identifiers between routes.",
            "evidence": "Navigation configuration and screen route declarations"
          },
          {
            "id": "R2",
            "text": "The data layer fetches clinic or practitioner records asynchronously from one free public API without requiring payment, mapping retrieved fields into synthetic healthcare appointment items.",
            "evidence": "API service module and response mapping functions"
          },
          {
            "id": "R3",
            "text": "The Clinic List screen provides keyword search and specialty filter controls that dynamically update visible clinic entries without re-fetching remote data on every keystroke.",
            "evidence": "Search input handler and client-side filter logic"
          },
          {
            "id": "R4",
            "text": "The Clinic Detail screen displays practitioner specialty, available time slots and a booking confirmation action that adds the selected appointment into shared screen state.",
            "evidence": "Detail screen UI and selection state handler"
          },
          {
            "id": "R5",
            "text": "The application handles API loading, empty-results and network-error states with visible user messages and a retry button on failed requests.",
            "evidence": "Conditional state views and retry trigger"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "MOB-03-T6",
        "themeCode": "T6",
        "tierOrder": 3,
        "title": "Expense Reporting Authenticated Mobile App",
        "overview": "Field employees submitting travel receipts need a mobile app that keeps their session active, manages expense records consistently and retains entries across restarts. Build an Expense Reporting mobile app with a login flow, centralized state management and local device storage.",
        "coreStack": [
          "React Native + Expo",
          "local state",
          "multiple screens with navigation",
          "API data",
          "local storage",
          "state management",
          "login flow"
        ],
        "alternatives": [
          "Mobile development framework: Flutter"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The application implements a login screen validating non-empty credentials against a synthetic local account or free auth endpoint, guarding expense screens behind authenticated session state.",
            "evidence": "Auth screen, validation logic and navigation guard"
          },
          {
            "id": "R2",
            "text": "The logout action clears the active session token or flag from both in-memory state and local device storage, returning the user to the login screen.",
            "evidence": "Logout handler and storage removal calls"
          },
          {
            "id": "R3",
            "text": "The centralized state management layer manages authentication status, expense records, active category filter and running total reimbursement amount across all screens.",
            "evidence": "State store, provider or controller definitions"
          },
          {
            "id": "R4",
            "text": "The expense form creates and edits entries with `title`, `category` (`travel`, `meals`, `supplies`, `other`), `amount` (positive number), `expense_date` and `status` (`draft`, `submitted`).",
            "evidence": "Form component, field validation and state actions"
          },
          {
            "id": "R5",
            "text": "The local storage layer persists expense records and active session preferences to device storage, reloading saved data automatically when the app initializes.",
            "evidence": "Storage read/write helper module and startup hydration"
          },
          {
            "id": "R6",
            "text": "The app fetches initial currency or sample expense category data from a free public API with loading, empty and error fallback states documented in the README.",
            "evidence": "API fetch module, fallback states and README notes"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          ".env.example without secrets, where environment variables are required."
        ]
      }
    ],
    "90": [
      {
        "code": "MOB-01-T5",
        "themeCode": "T5",
        "tierOrder": 1,
        "title": "Healthcare Appointments Single-Screen App",
        "overview": "Patients visiting small clinics often forget upcoming appointment times when tracking bookings across text messages and paper cards. Build a single-screen Healthcare Appointments mobile app managing appointment items in local component state with no backend or multi-screen routing.",
        "coreStack": [
          "React Native + Expo",
          "local state"
        ],
        "alternatives": [
          "Mobile development framework: Flutter"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The app renders a single appointment screen displaying a list of appointments, an input form for new bookings and a count summary of total bookings.",
            "evidence": "Main screen component and UI layout files"
          },
          {
            "id": "R2",
            "text": "The app manages one entity named `Appointment` containing `id`, `patient_name`, `doctor_name`, `appointment_time`, `reason` and `status` (`scheduled` or `completed`) in local component state only.",
            "evidence": "Data type definitions and local state declarations"
          },
          {
            "id": "R3",
            "text": "The interface supports adding a new appointment, toggling status between `scheduled` and `completed`, and deleting an appointment entry with immediate UI state updates.",
            "evidence": "Form submission handler and state update functions"
          },
          {
            "id": "R4",
            "text": "The form validates that `patient_name`, `doctor_name` and `appointment_time` are non-empty before adding a record and displays an inline validation message on invalid submission.",
            "evidence": "Validation logic and inline error text rendering"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "MOB-02-T6",
        "themeCode": "T6",
        "tierOrder": 2,
        "title": "Expense Reporting Multi-Screen Mobile App",
        "overview": "Travelling employees need a quick mobile workflow to browse submitted expenses, inspect category summaries and review details on the move. Build a multi-screen Expense Reporting mobile app with navigation and data fetched from a free public API or documented local mock endpoint.",
        "coreStack": [
          "React Native + Expo",
          "multi-screen navigation",
          "API data fetching"
        ],
        "alternatives": [
          "Mobile development framework: Flutter"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The app configures navigation across at least three screens: Expense List, Expense Detail and Category Summary with typed route parameters passed to the detail view.",
            "evidence": "Navigation setup files and screen components"
          },
          {
            "id": "R2",
            "text": "The data layer fetches expense or currency reference data from one free public API requiring no payment or credit card, normalizing records into app models.",
            "evidence": "API client module, model types and parsing helpers"
          },
          {
            "id": "R3",
            "text": "The Expense List screen renders explicit loading, empty-result and error states alongside a retry control that repeats the failed data request.",
            "evidence": "Conditional state rendering and retry event handler"
          },
          {
            "id": "R4",
            "text": "The Expense Detail screen displays category, amount, date, merchant and status fields, while Category Summary computes aggregated totals per category from fetched records.",
            "evidence": "Detail view markup and aggregation helper functions"
          },
          {
            "id": "R5",
            "text": "The `README.md` lists the chosen framework, selected public API or mock server setup, navigation map and local simulator or device launch commands.",
            "evidence": "README documentation sections and launch commands"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "MOB-03-T1",
        "themeCode": "T1",
        "tierOrder": 3,
        "title": "Fitness & Wellness Tracker Mobile App",
        "overview": "Health-conscious users lose workout history when mobile apps drop sessions on restart or fail to separate logged-in profiles. Build a Fitness & Wellness Tracker mobile app with a login flow, centralized state management, multi-screen navigation and persistent local storage.",
        "coreStack": [
          "React Native + Expo",
          "local state",
          "multi-screen navigation",
          "API data fetching",
          "local storage",
          "state management",
          "login flow"
        ],
        "alternatives": [
          "Mobile development framework: Flutter"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The app implements a login flow screen gating authenticated screens behind session state, storing login status and user profile metadata with explicit logout reset.",
            "evidence": "Auth screen, session guards and logout handlers"
          },
          {
            "id": "R2",
            "text": "The navigation structure defines screens for Login, Dashboard, Workout List, Log Workout and Profile using guarded navigation switching between unauthenticated and authenticated stacks.",
            "evidence": "Navigation router configuration and screen files"
          },
          {
            "id": "R3",
            "text": "The app centralizes workout entries, active filter selection and user profile state inside a single state management store or provider shared across screens.",
            "evidence": "State provider or store definitions and screen imports"
          },
          {
            "id": "R4",
            "text": "The persistence layer saves workout logs and user preferences to device local storage and restores them on app initialization without losing recorded entries.",
            "evidence": "Local storage adapter, save calls and hydration logic"
          },
          {
            "id": "R5",
            "text": "The Log Workout form fetches exercise catalog options from a free public API (with loading, empty and error fallbacks) and validates activity name, positive duration and calorie count before saving to state and storage.",
            "evidence": "API client module, form validation rules and submit handler"
          },
          {
            "id": "R6",
            "text": "The Dashboard computes daily workout count, total active minutes and calories burned from stored records, displaying empty-state guidance when no workouts exist.",
            "evidence": "Dashboard screen calculations and empty-state component"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "MOB-04-T2",
        "themeCode": "T2",
        "tierOrder": 4,
        "title": "Offline-Ready Delivery Tracker Mobile App",
        "overview": "Couriers operating in low-signal neighborhoods cannot afford lost proof-of-delivery updates when mobile connections drop mid-route. Build a Delivery Tracker mobile app featuring local storage, login flow, an offline action queue with retry logic, network-status detection and camera or location capture.",
        "coreStack": [
          "React Native + Expo",
          "multi-screen navigation",
          "API data fetching",
          "local storage",
          "state management",
          "login flow",
          "offline queue with retry",
          "network-status detection",
          "camera or location access"
        ],
        "alternatives": [
          "Mobile development framework: Flutter"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The app includes a login flow, multi-screen navigation (Deliveries, Delivery Detail, Queue Status, Profile) and centralized state synced with persistent local storage.",
            "evidence": "Router configuration, auth flow, state store and storage calls"
          },
          {
            "id": "R2",
            "text": "The network monitor detects online and offline connectivity transitions, exposes connection state globally and displays an offline banner when connectivity drops.",
            "evidence": "Connectivity listener module, global state and banner component"
          },
          {
            "id": "R3",
            "text": "The offline queue persists pending delivery status updates locally with unique action IDs, timestamps, payload data, retry counts and sync statuses (`pending`, `synced`, `failed`).",
            "evidence": "Queue model definitions, persistence adapter and status fields"
          },
          {
            "id": "R4",
            "text": "The sync engine replays queued actions automatically when connectivity returns, applying exponential backoff or a maximum retry cap and handling permanent errors without infinite loops.",
            "evidence": "Sync runner module, backoff logic and max-retry guard"
          },
          {
            "id": "R5",
            "text": "The app integrates camera proof-of-delivery photo capture or device GPS location capture, declaring required platform permissions and handling permission-denied states explicitly.",
            "evidence": "Device capture module, permission checks and platform manifest entries"
          },
          {
            "id": "R6",
            "text": "The Queue Status screen displays pending, synced and failed update counts plus a manual retry trigger for failed items and payload preview.",
            "evidence": "Queue screen components, count selectors and retry handler"
          },
          {
            "id": "R7",
            "text": "The `README.md` documents declared permissions, offline queue data structure, retry policy thresholds and instructions to simulate offline and online transitions locally.",
            "evidence": "README documentation sections and simulation instructions"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      }
    ],
    "180": [
      {
        "code": "MOB-01-T6",
        "themeCode": "T6",
        "tierOrder": 1,
        "title": "Expense Reporting Single-Screen App",
        "overview": "Employees tracking small out-of-pocket expenses on the go often forget receipts and totals before submitting reimbursement claims. Build a single-screen mobile Expense Reporting app using local component state that lets users add, view, edit and delete individual expense records without any backend or external storage.",
        "coreStack": [
          "React Native + Expo",
          "local state"
        ],
        "alternatives": [
          "Mobile development framework: Flutter"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The application renders one main screen displaying a scrollable list of expense entries, a running total amount and controls to add, edit and delete entries.",
            "evidence": "Main screen file, list component and action handlers"
          },
          {
            "id": "R2",
            "text": "The local state manages one entity named Expense with fields `id`, `title`, `category`, `amount` and `date`, using no related entities or external database.",
            "evidence": "Entity type definition and local state initialization"
          },
          {
            "id": "R3",
            "text": "The form validation ensures `title` and `category` are non-empty, `amount` is a positive number and `date` is provided, showing inline error text for invalid submissions.",
            "evidence": "Input validation logic and error message display"
          },
          {
            "id": "R4",
            "text": "The app updates the displayed list and computed expense total immediately after every add, edit or delete action without requiring manual screen refreshes.",
            "evidence": "State update handlers and total calculation code"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "MOB-02-T1",
        "themeCode": "T1",
        "tierOrder": 2,
        "title": "Fitness and Wellness Multi-Screen Tracker",
        "overview": "Everyday fitness enthusiasts lose track of workouts and hydration goals when exercises and reference tips live in separate places. Build a multi-screen mobile Fitness & Wellness Tracker with screen navigation, workout logging and live wellness reference data fetched from one free public API.",
        "coreStack": [
          "React Native + Expo",
          "local state",
          "multiple screens with navigation",
          "API data"
        ],
        "alternatives": [
          "Mobile development framework: Flutter"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The application configures navigation across at least three screens: Home Summary, Workout Catalog and Workout Detail, with accessible back navigation and clear screen titles.",
            "evidence": "Navigator config and screen components"
          },
          {
            "id": "R2",
            "text": "The app fetches wellness or exercise reference items from one free public external API without hardcoded API keys and displays loading, success and error states.",
            "evidence": "Network client module and UI state branches"
          },
          {
            "id": "R3",
            "text": "The Workout Catalog screen supports searching or filtering fetched items by category or keyword and displays an empty-state message when no entries match.",
            "evidence": "Search input handler, filter logic and empty view"
          },
          {
            "id": "R4",
            "text": "The Workout Detail screen displays item metadata and allows logging a completed session in local state, updating the Home Summary counts synchronously.",
            "evidence": "Detail screen, log handler and summary view"
          },
          {
            "id": "R5",
            "text": "The README documents the free public API category used, offline error behavior, selected mobile framework and steps to launch locally on an emulator or device.",
            "evidence": "README API and local launch sections"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "MOB-03-T2",
        "themeCode": "T2",
        "tierOrder": 3,
        "title": "Delivery Tracker Mobile App",
        "overview": "Couriers and recipients need mobile apps that remember login state, fetch delivery data, persist stop updates locally and stay organized across multiple views. Build a mobile Delivery Tracker featuring login, public API fetching, centralized state, local storage and multi-screen stop tracking.",
        "coreStack": [
          "React Native + Expo",
          "multiple screens with navigation",
          "API data",
          "local storage",
          "local state",
          "state management",
          "login flow"
        ],
        "alternatives": [
          "Mobile development framework: Flutter"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The application defines a login screen with email and password validation that blocks unauthenticated entry to protected screens and provides a sign-out action clearing session state.",
            "evidence": "Login screen, validation code and auth navigation guard"
          },
          {
            "id": "R2",
            "text": "The centralized state management tracks authenticated user info, delivery assignments, active status filters and loading or error indicators across all screens.",
            "evidence": "Store, provider or state-management modules"
          },
          {
            "id": "R3",
            "text": "The persistent local storage saves the delivery list and user session preferences on the device so status edits remain visible after restarting the application.",
            "evidence": "Local storage read/write helper modules"
          },
          {
            "id": "R4",
            "text": "The Deliveries screen fetches at least 10 delivery records from a free public API with loading, empty and error fallbacks, plus status filters (`pending`, `in_transit`, `delivered`) and recipient or tracking-code search.",
            "evidence": "API fetch helper, fallback UI and list screen"
          },
          {
            "id": "R5",
            "text": "The Delivery Detail screen displays address, package notes, scheduled window and controls updating stop status with immediate state and local storage persistence.",
            "evidence": "Detail screen and status update handler"
          },
          {
            "id": "R6",
            "text": "The README documents demo login credentials for synthetic testing, local storage keys used, architecture overview and commands to run the app locally.",
            "evidence": "README auth, storage and run sections"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "MOB-04-T3",
        "themeCode": "T3",
        "tierOrder": 4,
        "title": "Field Service Offline-First Scheduler",
        "overview": "Field technicians repairing equipment inside basements and remote sites lose job updates whenever mobile connectivity drops mid-visit. Build a mobile Field Service Scheduler with login, persistent local storage, network-status detection, an offline action queue with retry logic and a camera or location capture feature.",
        "coreStack": [
          "React Native + Expo",
          "multiple screens with navigation",
          "API data",
          "local storage",
          "state management",
          "login flow",
          "offline queue with retry",
          "network-status detection",
          "camera or location access"
        ],
        "alternatives": [
          "Mobile development framework: Flutter"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The app provides authenticated multi-screen navigation covering Job List, Job Detail, Sync Queue and Login, protecting job views behind session state.",
            "evidence": "Navigator config, auth guard and screen modules"
          },
          {
            "id": "R2",
            "text": "The network-status detection monitors connectivity changes and displays a visible offline banner whenever the device loses connection while keeping cached job records accessible.",
            "evidence": "Connectivity listener module and banner UI"
          },
          {
            "id": "R3",
            "text": "The offline action queue persists pending job status edits and inspection notes locally whenever offline, storing unique action IDs, timestamps, payload data and retry counts.",
            "evidence": "Queue manager module and local storage calls"
          },
          {
            "id": "R4",
            "text": "The queue synchronization replays queued actions sequentially upon reconnection using bounded exponential backoff retry logic and marks permanently failed items for manual retry.",
            "evidence": "Sync worker, backoff logic and retry state"
          },
          {
            "id": "R5",
            "text": "The Job Detail screen integrates a device capability—either camera photo capture or GPS location tagging—requesting runtime permissions and handling denied permissions gracefully.",
            "evidence": "Permission request code and camera or location handler"
          },
          {
            "id": "R6",
            "text": "The Sync Queue screen lists queued, synced and failed actions with manual retry and clear controls so technicians can inspect pending field updates.",
            "evidence": "Sync Queue screen and action handlers"
          },
          {
            "id": "R7",
            "text": "The README documents permission usage, offline queue schema, retry cap configuration, local backend or mock setup and emulator testing steps.",
            "evidence": "README offline, permissions and testing sections"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "MOB-05-T4",
        "themeCode": "T4",
        "tierOrder": 5,
        "title": "Real-Time Team Messaging Mobile App",
        "overview": "Distributed project teams rely on responsive messaging apps that protect auth tokens, deliver live messages and notify members immediately when channels update. Build a mobile Team Messaging app featuring secure token storage, offline queueing, real-time channel updates and local notification alerts.",
        "coreStack": [
          "React Native + Expo",
          "multiple screens with navigation",
          "API data",
          "local storage",
          "state management",
          "login flow",
          "offline queue with retry",
          "network-status detection",
          "local notifications",
          "real-time updates",
          "secure token storage"
        ],
        "alternatives": [
          "Mobile development framework: Flutter"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The authentication stores session or access tokens using encrypted device secure storage rather than plain local storage, deleting stored tokens completely on logout.",
            "evidence": "Secure storage wrapper and logout handler"
          },
          {
            "id": "R2",
            "text": "The multi-screen navigation connects Login, Channel List, Conversation Thread and Notification Settings screens with centralized state managing channels, messages and unread counts.",
            "evidence": "Router setup, state store and screen modules"
          },
          {
            "id": "R3",
            "text": "The real-time client connects to a configurable messaging endpoint, subscribes to active channels, appends incoming messages live and handles reconnection with backoff on drops.",
            "evidence": "Real-time client module and reconnect logic"
          },
          {
            "id": "R4",
            "text": "The outbound messages created while offline enter a persisted retry queue displaying pending status indicators until transmitted successfully after connectivity returns.",
            "evidence": "Outbound queue module and status indicator UI"
          },
          {
            "id": "R5",
            "text": "The local notifications trigger for incoming messages when enabled in Notification Settings, handling runtime notification permissions and gracefully degrading when denied.",
            "evidence": "Notification service, permission check and settings screen"
          },
          {
            "id": "R6",
            "text": "The conversation threads support sending text messages, displaying sender timestamps and grouping messages by date with empty and loading state indicators.",
            "evidence": "Thread screen, composer input and date grouping logic"
          },
          {
            "id": "R7",
            "text": "The automated unit tests verify token storage lifecycle calls, offline queue retry state transitions and message grouping logic with committed test output.",
            "evidence": "Test suite files and committed test summary"
          },
          {
            "id": "R8",
            "text": "The README documents secure token storage usage, real-time endpoint configuration via environment variables, notification permission testing and local run commands.",
            "evidence": "README configuration, security and run sections"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "MOB-06-T5",
        "themeCode": "T5",
        "tierOrder": 6,
        "title": "Healthcare Appointments Full Mobile Platform",
        "overview": "Patients scheduling clinic visits expect reliable mobile apps with secure sign-in, offline access to booked visits, timely reminders and verified backend integration. Build a complete Healthcare Appointments mobile platform connected to a local companion backend with tests, notifications, real-time status updates and release build configuration.",
        "coreStack": [
          "React Native + Expo",
          "multiple screens with navigation",
          "API data",
          "local storage",
          "state management",
          "login flow",
          "offline queue with retry",
          "network-status detection",
          "camera or location access",
          "local notifications",
          "real-time updates",
          "secure token storage",
          "backend connection",
          "tests",
          "release configuration"
        ],
        "alternatives": [
          "Mobile development framework: Flutter"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository includes both the mobile application and a local companion backend API serving synthetic doctor profiles, appointment slots and booking endpoints with authentication.",
            "evidence": "Mobile app directory, backend routes and synthetic data"
          },
          {
            "id": "R2",
            "text": "The authentication stores tokens in encrypted device secure storage, attaches credentials to backend requests and handles expired or unauthorized (401) responses by redirecting to login.",
            "evidence": "Secure token helper and API interceptor"
          },
          {
            "id": "R3",
            "text": "The multi-screen navigation connects Login, Doctor Directory, Booking Form, My Appointments, Clinic Map/Info and Settings screens backed by centralized state.",
            "evidence": "Navigator configuration, state store and screen files"
          },
          {
            "id": "R4",
            "text": "The offline support caches viewed doctors and booked appointments locally, detects connectivity loss and queues booking or cancellation actions with bounded retry on reconnection.",
            "evidence": "Cache helper, connectivity listener and retry queue"
          },
          {
            "id": "R5",
            "text": "The app schedules local appointment reminder notifications and listens for real-time appointment status updates from the companion backend when online.",
            "evidence": "Notification helper and real-time subscription client"
          },
          {
            "id": "R6",
            "text": "The Booking Form validates doctor selection, future date/time slot, visit reason and contact phone number before submission, displaying clear inline validation errors.",
            "evidence": "Form validation schema and inline error markup"
          },
          {
            "id": "R7",
            "text": "The automated tests cover mobile validation, offline queue behavior, auth state transitions and companion backend API route responses with a committed test summary report.",
            "evidence": "Test files and committed test report"
          },
          {
            "id": "R8",
            "text": "The release configuration files specify app name, bundle/package identifier, version number, build profiles, permissions list and environment variable separation without embedded secrets.",
            "evidence": "Release config files and `.env.example`"
          },
          {
            "id": "R9",
            "text": "The README documents backend startup, mobile local launch, test execution, release build preparation steps and a notice confirming all clinic and patient data is synthetic.",
            "evidence": "README setup, testing, release and privacy sections"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      }
    ]
  },
  "devops": {
    "15": [
      {
        "code": "DOP-01-T1",
        "themeCode": "T1",
        "tierOrder": 1,
        "title": "Inventory Service Containerization",
        "overview": "Small business inventory teams need a consistent way to package and run a basic inventory application across development environments. Students build a simple Inventory Service application that displays a predefined set of synthetic inventory items and package it as a containerized application.",
        "coreStack": [
          "Docker"
        ],
        "alternatives": [
          "Containerization: Podman"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains an Inventory Service application with at least five predefined synthetic inventory items, each displaying an item name, item code and available quantity.",
            "evidence": "Application source files and inventory item definitions"
          },
          {
            "id": "R2",
            "text": "The application source includes an identifiable entry point and the instructions or configuration needed to launch the application.",
            "evidence": "Application source files and startup instructions"
          },
          {
            "id": "R3",
            "text": "The repository contains container configuration identifying a base image, application dependency installation, source-file copying and an application start command.",
            "evidence": "Container build configuration"
          },
          {
            "id": "R4",
            "text": "The README documents the container build command, container run command, application access instructions and the purpose of the container configuration.",
            "evidence": "README.md containerization section"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "DOP-02-T2",
        "themeCode": "T2",
        "tierOrder": 2,
        "title": "Invoice Service CI Pipeline",
        "overview": "Development teams maintaining invoice services need an automated process to check application changes before integrating them into the project. Students build an Invoice Service application and configure a continuous integration pipeline that performs linting, automated tests and application build checks whenever code changes are submitted.",
        "coreStack": [
          "Docker",
          "Docker Compose",
          "GitHub Actions",
          "linting",
          "automated testing",
          "application build"
        ],
        "alternatives": [
          "Containerization: Podman",
          "Container orchestration: Podman Compose",
          "No approved alternative currently listed: CI pipeline platform, linting, automated testing, application build"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains an Invoice Service application that represents synthetic invoices with invoice identifier, customer name, issue date, due date, total amount and payment status.",
            "evidence": "Application source files and invoice data definitions"
          },
          {
            "id": "R2",
            "text": "The repository contains automated tests covering invoice creation, required invoice fields, valid amount values and payment-status values.",
            "evidence": "Test source files and test cases"
          },
          {
            "id": "R3",
            "text": "The repository contains linting configuration identifying the application source files and the rules or checks applied to them.",
            "evidence": "Lint configuration and application source files"
          },
          {
            "id": "R4",
            "text": "The repository contains container configuration identifying the application image, dependency installation and application startup command, alongside orchestration configuration defining the application service.",
            "evidence": "Container and orchestration configuration files"
          },
          {
            "id": "R5",
            "text": "The repository contains a CI workflow configured to trigger on pushes and pull requests, with separate linting, automated testing and application build stages.",
            "evidence": "CI workflow configuration and stage definitions"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      }
    ],
    "30": [
      {
        "code": "DOP-01-T3",
        "themeCode": "T3",
        "tierOrder": 1,
        "title": "Learning Platform Containerization",
        "overview": "Developers need a consistent way to package learning platform applications for local use. The student creates a learning platform application independently and containerizes it with configuration that defines its runtime environment, dependencies and startup instructions.",
        "coreStack": [
          "Docker"
        ],
        "alternatives": [],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains a learning platform service exposing `GET /health` returning HTTP 200 and serving at least five synthetic courses with `course_id`, `title`, `instructor` and `published` fields.",
            "evidence": "Application source files and synthetic course data"
          },
          {
            "id": "R2",
            "text": "The repository contains container configuration using a pinned base image tag (not `latest`), dependency installation steps, a startup command and a `.dockerignore` file.",
            "evidence": "Container configuration and `.dockerignore` files"
          },
          {
            "id": "R3",
            "text": "The container configuration specifies the application working directory and exposes the application port through an explicit configuration value.",
            "evidence": "Container configuration files"
          },
          {
            "id": "R4",
            "text": "The README.md documents the container build command, container start command and application access instructions for local use.",
            "evidence": "README.md and container configuration files"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "DOP-02-T4",
        "themeCode": "T4",
        "tierOrder": 2,
        "title": "Ticketing Service CI Pipeline",
        "overview": "Development teams need a repeatable process to check application changes before integrating them into a ticketing service. The student develops an independent ticketing service application and creates a continuous integration pipeline that runs linting, tests and build stages whenever code changes are pushed or a pull request is opened.",
        "coreStack": [
          "Docker",
          "Docker Compose",
          "GitHub Actions",
          "CI pipeline (lint, test, build)"
        ],
        "alternatives": [
          "Containerization: Podman",
          "Container orchestration: Podman Compose",
          "No approved alternative currently listed: CI pipeline platform"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains a ticketing service exposing `GET /health` returning HTTP 200 and using at least five synthetic ticket records with defined fields documented in README.md.",
            "evidence": "Application source files, synthetic data and README.md"
          },
          {
            "id": "R2",
            "text": "The repository contains container orchestration configuration defining the ticketing application service, its build context, port mapping and startup command.",
            "evidence": "Container orchestration configuration"
          },
          {
            "id": "R3",
            "text": "The repository contains a continuous integration workflow configured to trigger on code pushes and pull requests to the main branch.",
            "evidence": "CI workflow configuration"
          },
          {
            "id": "R4",
            "text": "The repository includes an explicit linting configuration file, and the workflow lint stage installs dependencies and runs the documented lint command.",
            "evidence": "Linting configuration and CI workflow files"
          },
          {
            "id": "R5",
            "text": "The workflow defines a test stage running the documented test command and a build stage that executes an actual container image build.",
            "evidence": "CI workflow, test files and container build step"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      }
    ],
    "45": [
      {
        "code": "DOP-01-T2",
        "themeCode": "T2",
        "tierOrder": 1,
        "title": "Invoice Service Containerized Application",
        "overview": "Finance engineering teams need repeatable local environments so an invoice service runs identically on every developer laptop. Build a small synthetic Invoice Service application and package it inside a container image with documented build and run instructions.",
        "coreStack": [
          "Docker"
        ],
        "alternatives": [
          "Containerization: Podman"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains a runnable Invoice Service returning or displaying at least five synthetic invoices with `invoice_id`, `client_name`, `amount`, `due_date` and `status` fields.",
            "evidence": "Application source files and synthetic invoice dataset"
          },
          {
            "id": "R2",
            "text": "The application defines an explicit start entry point, port configuration and dependency manifest listing every library needed to launch the service.",
            "evidence": "Entry-point code and dependency manifest file"
          },
          {
            "id": "R3",
            "text": "The container build file specifies a base image, working directory, dependency installation, source copy, exposed port and startup command.",
            "evidence": "Container build configuration file"
          },
          {
            "id": "R4",
            "text": "The README documents exact commands to build the image, run the container locally, inspect running containers and verify the Invoice Service response.",
            "evidence": "README container build and run section"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "DOP-02-T3",
        "themeCode": "T3",
        "tierOrder": 2,
        "title": "Learning Platform Automated CI Pipeline",
        "overview": "Development teams maintaining learning platforms need automated checks on every commit to prevent broken code and style regressions from merging. Build a synthetic Learning Platform service, define local container orchestration and configure a continuous integration pipeline covering linting, testing and build stages.",
        "coreStack": [
          "Docker",
          "Docker Compose",
          "GitHub Actions pipeline (lint, test, build)"
        ],
        "alternatives": [
          "Containerization: Podman",
          "Container orchestration: Podman Compose",
          "No approved alternative currently listed: CI pipeline platform, linting, automated testing, application build"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains a Learning Platform service exposing or presenting synthetic course records with `course_id`, `title`, `instructor`, `module_count` and `published` fields.",
            "evidence": "Application source files and synthetic course data"
          },
          {
            "id": "R2",
            "text": "The automated test files validate course listing output, required field presence, positive module counts and invalid-record handling without needing external paid services.",
            "evidence": "Test suite files and assertion statements"
          },
          {
            "id": "R3",
            "text": "The linting configuration file declares code-quality rules and target source paths, with a corresponding script command to run linting locally.",
            "evidence": "Lint config file and package or task scripts"
          },
          {
            "id": "R4",
            "text": "The container build and multi-service or single-service orchestration configurations define image build context, port mapping, environment variables and restart policy.",
            "evidence": "Containerfile and compose orchestration file"
          },
          {
            "id": "R5",
            "text": "The CI workflow triggers on push and pull-request events and defines three distinct stages for linting, automated test execution and application or container image build.",
            "evidence": "CI workflow YAML configuration"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "DOP-03-T4",
        "themeCode": "T4",
        "tierOrder": 3,
        "title": "Ticketing Service Local Infrastructure Automation",
        "overview": "Platform teams supporting event ticketing services need reproducible infrastructure definitions instead of manual container setup commands. Build a synthetic Ticketing Service with CI validation and define local container infrastructure using infrastructure-as-code plus an automated local deployment script.",
        "coreStack": [
          "Docker",
          "Docker Compose",
          "GitHub Actions pipeline (lint, test, build)",
          "Terraform (Docker provider) on local Docker",
          "automated deploy"
        ],
        "alternatives": [
          "Containerization: Podman",
          "Container orchestration: Podman Compose",
          "Infrastructure as Code: OpenTofu",
          "No approved alternative currently listed: CI pipeline platform"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains a Ticketing Service exposing a health endpoint (`/health`) and synthetic event ticket records with `ticket_id`, `event_name`, `venue`, `price` and `status` fields.",
            "evidence": "Application source files, route handlers and sample data"
          },
          {
            "id": "R2",
            "text": "The automated tests and lint configuration verify the ticket records and health endpoint response, referenced by a CI workflow running lint, test and build stages on push and pull requests.",
            "evidence": "Test files, lint config and CI workflow file"
          },
          {
            "id": "R3",
            "text": "The infrastructure-as-code configuration declares the local container provider, an isolated container network, a named persistent volume, the built application image and the service container resource.",
            "evidence": "IaC definition files (`.tf` or equivalent)"
          },
          {
            "id": "R4",
            "text": "The input variables and output definitions parameterize container name, host port, image tag and environment label, outputting the deployed container ID and local access URL.",
            "evidence": "IaC variables and outputs files"
          },
          {
            "id": "R5",
            "text": "The automated local deployment script executes container build, infrastructure initialization, configuration validation and apply commands with error-exit handling and rollback notes.",
            "evidence": "Deployment shell script and command documentation"
          },
          {
            "id": "R6",
            "text": "The README documents prerequisites, local-only scope (no cloud account required), IaC plan/apply/destroy commands and how to verify deployed container, network and volume resources.",
            "evidence": "README infrastructure and deployment sections"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          ".env.example without secrets, where environment variables are required."
        ]
      }
    ],
    "60": [
      {
        "code": "DOP-01-T4",
        "themeCode": "T4",
        "tierOrder": 1,
        "title": "Ticketing Service Containerized Local Application",
        "overview": "Event engineering teams need repeatable local runtime environments so a ticketing service behaves identically across every developer laptop. Build a small synthetic Ticketing Service application and package it inside a container image with documented build and run instructions.",
        "coreStack": [
          "Docker"
        ],
        "alternatives": [
          "Containerization: Podman"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains a runnable Ticketing Service returning or displaying at least five synthetic events with `event_id`, `title`, `venue`, `available_seats` and `ticket_price` fields.",
            "evidence": "Application source files and synthetic event dataset"
          },
          {
            "id": "R2",
            "text": "The application defines an explicit start entry point, port configuration and dependency manifest listing every library needed to launch the service.",
            "evidence": "Entry-point code and dependency manifest file"
          },
          {
            "id": "R3",
            "text": "The container build file specifies a base image, working directory, dependency installation, source copy, exposed port and startup command.",
            "evidence": "Container build configuration file"
          },
          {
            "id": "R4",
            "text": "The README documents exact commands to build the image, run the container locally, inspect running containers and verify the Ticketing Service response.",
            "evidence": "README container build and run section"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "DOP-02-T5",
        "themeCode": "T5",
        "tierOrder": 2,
        "title": "Store Service Automated CI Pipeline",
        "overview": "E-commerce development teams need automated checks on every commit to prevent broken code and container configuration regressions from merging. Build a synthetic Store Service, define local container orchestration and configure a continuous integration pipeline covering linting, testing and build stages.",
        "coreStack": [
          "Docker",
          "Docker Compose",
          "GitHub Actions pipeline (lint, test, build)"
        ],
        "alternatives": [
          "Containerization: Podman",
          "Container orchestration: Podman Compose",
          "No approved alternative currently listed: CI pipeline platform, linting, automated testing, application build"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains a Store Service exposing or presenting synthetic product records with `product_id`, `name`, `category`, `price` and `stock_count` fields.",
            "evidence": "Application source files and synthetic product data"
          },
          {
            "id": "R2",
            "text": "The automated test files validate product listing output, required field presence, non-negative prices and invalid-record handling without needing external paid services.",
            "evidence": "Test suite files and assertion statements"
          },
          {
            "id": "R3",
            "text": "The linting configuration file declares code-quality rules and target source paths, with a corresponding script command to run linting locally.",
            "evidence": "Lint config file and package or task scripts"
          },
          {
            "id": "R4",
            "text": "The container build and orchestration configurations define image build context, port mapping, environment variables and restart policy for local execution.",
            "evidence": "Containerfile and compose orchestration file"
          },
          {
            "id": "R5",
            "text": "The CI workflow triggers on push and pull-request events and defines three distinct stages for linting, automated test execution and application or container image build.",
            "evidence": "CI workflow YAML configuration"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "DOP-03-T6",
        "themeCode": "T6",
        "tierOrder": 3,
        "title": "Booking Service Local IaC Deployment",
        "overview": "Platform engineering teams managing booking services need declarative local infrastructure definitions so containers, networks and volumes can be provisioned repeatably without manual steps. Build a synthetic Booking Service deployed through local infrastructure-as-code definitions and an automated deployment script.",
        "coreStack": [
          "Docker",
          "Docker Compose",
          "GitHub Actions pipeline (lint, test, build)",
          "Terraform (Docker provider) on local Docker",
          "automated deploy"
        ],
        "alternatives": [
          "Containerization: Podman",
          "Container orchestration: Podman Compose",
          "Infrastructure as Code: OpenTofu",
          "No approved alternative currently listed: CI pipeline platform, linting, automated testing, application build, automated deploy"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains a Booking Service exposing synthetic reservation records with `booking_id`, `customer_name`, `service_name`, `scheduled_date` and `status` fields plus a health endpoint.",
            "evidence": "Application source files, synthetic data and health route"
          },
          {
            "id": "R2",
            "text": "The infrastructure-as-code files declare local container image, container resource, isolated network and persistent volume resources using configurable input variables and defined output values.",
            "evidence": "IaC configuration files, variables and outputs"
          },
          {
            "id": "R3",
            "text": "The CI pipeline runs linting, automated tests, container build and infrastructure configuration validation checks on every push and pull request.",
            "evidence": "CI workflow YAML configuration"
          },
          {
            "id": "R4",
            "text": "The automated deployment script validates prerequisites, initializes infrastructure state, applies the local deployment plan and confirms container readiness using a health-check probe.",
            "evidence": "Deployment script and health-check logic"
          },
          {
            "id": "R5",
            "text": "The repository includes an `.env.example` documenting environment variables such as service port, image tag and network name without any hardcoded secrets or cloud credentials.",
            "evidence": "`.env.example` file and variable references in configs"
          },
          {
            "id": "R6",
            "text": "The README documents exact local-only commands to run the CI checks locally, initialize and apply infrastructure-as-code definitions, execute deployment and destroy local resources.",
            "evidence": "README deployment and teardown sections"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          ".env.example without secrets, where environment variables are required."
        ]
      }
    ],
    "90": [
      {
        "code": "DOP-01-T5",
        "themeCode": "T5",
        "tierOrder": 1,
        "title": "Containerized Online Store Service",
        "overview": "Developers shipping an online store service frequently encounter inconsistent runtime versions across laptops and testing environments. Containerize a student-built Store Service locally with a reproducible container image configuration, health endpoint and documented run commands without any cloud account.",
        "coreStack": [
          "Docker"
        ],
        "alternatives": [
          "Containerization: Podman"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains a small Store Service exposing `GET /health` (200) and `GET /api/products` (200) returning synthetic product records with no external cloud dependencies.",
            "evidence": "Service source code and route definitions"
          },
          {
            "id": "R2",
            "text": "The container build file defines a pinned base image version, installs dependencies, copies application code, runs as a non-root user and declares a start command.",
            "evidence": "Container build configuration instructions"
          },
          {
            "id": "R3",
            "text": "The repository includes a container ignore file excluding local dependencies, version-control metadata, environment files containing secrets and temporary build artifacts.",
            "evidence": "Container ignore file patterns"
          },
          {
            "id": "R4",
            "text": "The `README.md` documents exact local build, run, port-mapping and health-check commands along with a `.env.example` file listing configuration variables without secrets.",
            "evidence": "README command sections and environment example file"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "DOP-02-T6",
        "themeCode": "T6",
        "tierOrder": 2,
        "title": "Automated CI Pipeline for Booking Service",
        "overview": "Teams maintaining a booking API risk broken releases when code formatting, unit tests and container builds are checked only on individual laptops. Create a containerized Booking Service orchestrated locally with an automated continuous integration pipeline covering lint, test and build stages.",
        "coreStack": [
          "Docker",
          "Docker Compose",
          "GitHub Actions",
          "linting",
          "automated testing",
          "application build"
        ],
        "alternatives": [
          "Containerization: Podman",
          "Container orchestration: Podman Compose",
          "No approved alternative currently listed: GitHub Actions"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains a student-built Booking Service exposing `GET /health` (200) and basic booking endpoints backed by synthetic data or a local database container.",
            "evidence": "Service source files, route handlers and sample data"
          },
          {
            "id": "R2",
            "text": "The container build file uses a pinned base image and non-root user, paired with a local multi-service orchestration file configuring ports, networks, volumes and health checks.",
            "evidence": "Container build file and compose orchestration configuration"
          },
          {
            "id": "R3",
            "text": "The automated CI workflow triggers on push and pull request events and defines separate steps or jobs for dependency installation, linting, automated tests and container image build.",
            "evidence": "CI workflow configuration YAML and job definitions"
          },
          {
            "id": "R4",
            "text": "The repository includes at least three automated tests covering the health endpoint and booking routes, plus a linter configuration file referenced by the CI workflow.",
            "evidence": "Test suite files and linter configuration"
          },
          {
            "id": "R5",
            "text": "The `README.md` documents local orchestration commands, CI workflow stage descriptions, required environment variables via `.env.example` and confirmation that zero cloud accounts are needed.",
            "evidence": "README sections and environment example file"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "DOP-03-T1",
        "themeCode": "T1",
        "tierOrder": 3,
        "title": "Local IaC Inventory Service Deployment",
        "overview": "Manual container commands lead to configuration drift across networks, storage volumes and environment variables for an inventory service. Build a containerized Inventory Service managed with local infrastructure-as-code definitions, a CI pipeline and an automated local deploy script requiring no cloud account.",
        "coreStack": [
          "Docker",
          "Docker Compose",
          "GitHub Actions",
          "Terraform (local container provider)",
          "automated deploy"
        ],
        "alternatives": [
          "Containerization: Podman",
          "Container orchestration: Podman Compose",
          "Infrastructure as Code (when required): OpenTofu",
          "No approved alternative currently listed: GitHub Actions"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains an Inventory Service with `GET /health` (200), synthetic inventory routes, automated tests, a pinned container build file and local compose orchestration.",
            "evidence": "Service source, tests, container build and compose files"
          },
          {
            "id": "R2",
            "text": "The infrastructure-as-code configuration provisions local container resources—image build or pull, private network, persistent volume and service container—using parameterized input variables.",
            "evidence": "IaC resource definitions and variable files"
          },
          {
            "id": "R3",
            "text": "The IaC configuration defines output values for container name, network name and mapped local port, and commits a `.tfvars.example` file without secrets.",
            "evidence": "IaC output declarations and example variables file"
          },
          {
            "id": "R4",
            "text": "The repository includes an automated deploy script executing validation, planning and local apply steps with error checks and clear exit handling on failure.",
            "evidence": "Deploy script files and error-handling branches"
          },
          {
            "id": "R5",
            "text": "The CI workflow executes linting, automated tests, container image build and IaC syntax or format validation on every push and pull request.",
            "evidence": "CI workflow YAML stages and validation commands"
          },
          {
            "id": "R6",
            "text": "The `README.md` documents local IaC setup, initialization, apply and destroy commands, state-file ignore rules and confirmation that all infrastructure runs locally.",
            "evidence": "README sections and ignore file entries"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "DOP-04-T2",
        "themeCode": "T2",
        "tierOrder": 4,
        "title": "Secure CI/CD & IaC Invoice Service",
        "overview": "Invoice services handling sensitive financial records cannot risk leaked secrets, misconfigured environments or unpatched container vulnerabilities reaching deployment. Build a locally deployed Invoice Service with infrastructure-as-code, environment-specific configurations, secrets handling and automated container image vulnerability scanning in CI.",
        "coreStack": [
          "Docker",
          "Docker Compose",
          "GitHub Actions",
          "Terraform (local container provider)",
          "secrets handling",
          "environment-specific configs",
          "image vulnerability scan in CI"
        ],
        "alternatives": [
          "Containerization: Podman",
          "Container orchestration: Podman Compose",
          "Infrastructure as Code (when required): OpenTofu",
          "No approved alternative currently listed: GitHub Actions, secrets handling, environment-specific configs, image vulnerability scan in CI"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains a containerized Invoice Service with `GET /health` (200), synthetic invoice endpoints, unit tests, non-root container build file and local compose setup.",
            "evidence": "Service source, tests, container build and compose files"
          },
          {
            "id": "R2",
            "text": "The repository separates configuration into explicit `dev` and `staging` environment files controlling ports, log levels and resource settings without hardcoding values in source code.",
            "evidence": "Environment-specific config files and loader code"
          },
          {
            "id": "R3",
            "text": "The secrets-handling setup loads sensitive keys exclusively from runtime environment variables or mounted secret files, with `.gitignore` excluding real env files and `.env.example` committed.",
            "evidence": "Secret loader code, ignore rules and environment example file"
          },
          {
            "id": "R4",
            "text": "The local IaC definitions provision network, volume and Invoice Service container resources parameterized by environment selection and documented variable files.",
            "evidence": "IaC resource definitions, variables and example tfvars"
          },
          {
            "id": "R5",
            "text": "The CI workflow runs linting, tests, container build, IaC validation and an automated container image vulnerability scan failing on critical or high severities or saving a report artifact.",
            "evidence": "CI workflow YAML and image-scanning step configuration"
          },
          {
            "id": "R6",
            "text": "The repository commits a sample image scan report and a brief triage note documenting finding counts, severity breakdown and mitigation decisions for any reported vulnerabilities.",
            "evidence": "Committed scan report and triage markdown notes"
          },
          {
            "id": "R7",
            "text": "The `README.md` documents switching between `dev` and `staging`, injecting local secrets safely, running the image scanner locally and executing full local teardown without cloud accounts.",
            "evidence": "README documentation sections and command guides"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      }
    ],
    "180": [
      {
        "code": "DOP-01-T6",
        "themeCode": "T6",
        "tierOrder": 1,
        "title": "Containerized Appointment Booking Service",
        "overview": "Developers handing off a booking service often hit mismatched runtime versions and missing dependency errors on teammate laptops. Build a minimal synthetic Appointment Booking web service and containerize it locally so anyone can build, configure and run the service reproducibly without cloud accounts.",
        "coreStack": [
          "Docker"
        ],
        "alternatives": [
          "Containerization: Podman"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains a minimal runnable Appointment Booking API service exposing `GET /health` (200) and `GET /api/appointments` (200) returning synthetic booking records.",
            "evidence": "Service source code and route handlers"
          },
          {
            "id": "R2",
            "text": "The container build file defines an explicit base image tag (not `latest`), dependency installation, application copy, non-root user, exposed port and startup command.",
            "evidence": "Containerfile instructions and user directive"
          },
          {
            "id": "R3",
            "text": "The container ignore file excludes unnecessary local files such as dependency folders, version control metadata, logs and environment secret files from the build context.",
            "evidence": "Container ignore configuration file"
          },
          {
            "id": "R4",
            "text": "The README documents exact local build, run, port-mapping and health-check commands plus `.env.example` listing configurable runtime variables without secrets.",
            "evidence": "README container commands and `.env.example`"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "DOP-02-T1",
        "themeCode": "T1",
        "tierOrder": 2,
        "title": "Inventory Service Compose and CI Pipeline",
        "overview": "Teams maintaining containerized inventory services risk shipping broken builds when linting, testing and image compilation happen only on individual laptops. Build a local multi-container Inventory Service setup paired with an automated continuous integration workflow validating lint, tests and container builds.",
        "coreStack": [
          "Docker",
          "Docker Compose",
          "GitHub Actions pipeline (lint, test, build)"
        ],
        "alternatives": [
          "Containerization: Podman",
          "Container orchestration: Podman Compose",
          "No approved alternative currently listed: CI pipeline"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains a runnable Inventory Service API with automated unit tests, a lint script and container build configuration using a pinned base image and non-root user.",
            "evidence": "Service code, test files, lint config and Containerfile"
          },
          {
            "id": "R2",
            "text": "The multi-container compose file defines the API service and a database service connected on a dedicated internal network with persistent volume storage and health checks.",
            "evidence": "Compose YAML services, networks, volumes and healthcheck"
          },
          {
            "id": "R3",
            "text": "The continuous integration workflow triggers on pushes and pull requests and runs distinct stages for dependency installation, linting, automated tests and container image build.",
            "evidence": "CI workflow YAML file and job steps"
          },
          {
            "id": "R4",
            "text": "The environment variables for service port and database connection are referenced from `.env.example` without hardcoded passwords or credentials committed to the repository.",
            "evidence": "`.env.example` and compose variable references"
          },
          {
            "id": "R5",
            "text": "The README documents local multi-container startup, shutdown, test and lint commands, CI workflow stages and confirmation that no cloud account is required.",
            "evidence": "README local orchestration and CI sections"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "DOP-03-T2",
        "themeCode": "T2",
        "tierOrder": 3,
        "title": "Invoice Service Local Infrastructure as Code",
        "overview": "Manual container setup commands drift across developer machines and make recreating local invoice service environments error-prone. Build a local Invoice Service deployment combining container orchestration, CI verification and declarative Infrastructure as Code provisioning local container networks, volumes and services without cloud credentials.",
        "coreStack": [
          "Docker",
          "Docker Compose",
          "GitHub Actions pipeline (lint, test, build)",
          "Terraform (Docker provider on local Docker)",
          "automated deploy"
        ],
        "alternatives": [
          "Containerization: Podman",
          "Container orchestration: Podman Compose",
          "Infrastructure as Code: OpenTofu",
          "No approved alternative currently listed: CI pipeline"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains an Invoice Service API with health endpoint, automated tests, linting configuration and hardened container build file using a pinned tag and non-root user.",
            "evidence": "Service code, tests, lint config and Containerfile"
          },
          {
            "id": "R2",
            "text": "The declarative Infrastructure as Code files configure a local container provider, pull or build required images and declare an isolated network, persistent volume, database and API containers.",
            "evidence": "IaC main, resource and provider config files"
          },
          {
            "id": "R3",
            "text": "The infrastructure definitions separate input variables, sensible defaults and outputs (service endpoint, container name, network name) with no hardcoded secrets in version control.",
            "evidence": "IaC variables, outputs and example variable files"
          },
          {
            "id": "R4",
            "text": "The automated local deploy script runs formatting/validation checks and applies the infrastructure definition idempotently, plus a corresponding teardown command documented safely.",
            "evidence": "Deploy script and validation commands"
          },
          {
            "id": "R5",
            "text": "The CI workflow executes linting, unit tests, container build and IaC syntax/validation checks on pushes and pull requests without requiring paid cloud credentials.",
            "evidence": "CI workflow YAML and validation steps"
          },
          {
            "id": "R6",
            "text": "The README documents prerequisites, local deploy and teardown commands, state file ignore rules and architecture diagram or list of provisioned local resources.",
            "evidence": "README IaC, deploy and architecture sections"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "DOP-04-T3",
        "themeCode": "T3",
        "tierOrder": 4,
        "title": "Learning Platform Secure Local Delivery Pipeline",
        "overview": "Platforms moving from local dev to staging risk leaking credentials, mixing environment settings and deploying images with known high-severity vulnerabilities. Build a local Learning Platform delivery pipeline combining IaC, environment-specific configurations, secrets handling patterns and automated container image vulnerability scanning in CI.",
        "coreStack": [
          "Docker",
          "Docker Compose",
          "GitHub Actions pipeline (lint, test, build)",
          "Terraform (Docker provider on local Docker)",
          "automated deploy",
          "secrets handling",
          "environment-specific configs",
          "image vulnerability scan in CI"
        ],
        "alternatives": [
          "Containerization: Podman",
          "Container orchestration: Podman Compose",
          "Infrastructure as Code: OpenTofu",
          "No approved alternative currently listed: CI pipeline, image vulnerability scanner"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains a runnable Learning Platform API with health endpoint, unit tests, lint config and multi-stage or minimal non-root container build configuration.",
            "evidence": "Service code, tests and Containerfile"
          },
          {
            "id": "R2",
            "text": "The environment-specific configuration files separate `dev` and `staging` settings (ports, replica counts, log levels, resource names) consumed dynamically by orchestration or IaC definitions.",
            "evidence": "Environment variable files and config templates"
          },
          {
            "id": "R3",
            "text": "The secrets handling keeps all passwords, tokens and keys out of git via `.env.example`, ignore rules and runtime secret injection or file-based secret mounts.",
            "evidence": "Ignore rules, `.env.example` and secret mount config"
          },
          {
            "id": "R4",
            "text": "The declarative local IaC definitions provision isolated networks, persistent volumes and environment-tagged containers parameterized by the active environment name.",
            "evidence": "IaC resource, variable and output definitions"
          },
          {
            "id": "R5",
            "text": "The CI workflow adds an automated container image vulnerability scanning stage failing or flagging configured high/critical severity findings alongside lint, test and build stages.",
            "evidence": "CI workflow YAML and scanner step"
          },
          {
            "id": "R6",
            "text": "The repository commits a sample image vulnerability scan output report documenting scanned image reference, severity counts and at least one remediation or suppression note.",
            "evidence": "Committed scan report file"
          },
          {
            "id": "R7",
            "text": "The README documents switching between `dev` and `staging`, injecting local secrets safely, running image scans locally and executing IaC deploy and teardown.",
            "evidence": "README environments, secrets and scan sections"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "DOP-05-T4",
        "themeCode": "T4",
        "tierOrder": 5,
        "title": "Ticketing Service Zero-Downtime Local Deploy",
        "overview": "High-traffic ticketing services drop active requests when deployments stop old containers before new versions pass health checks. Build a local Ticketing Service delivery setup combining IaC, secrets handling, CI vulnerability scanning and a blue-green or rolling deployment script featuring health verification and automatic rollback.",
        "coreStack": [
          "Docker",
          "Docker Compose",
          "GitHub Actions pipeline (lint, test, build)",
          "Terraform (Docker provider on local Docker)",
          "automated deploy",
          "secrets handling",
          "environment-specific configs",
          "image vulnerability scan in CI",
          "rolling or blue-green deploy script with health check and automatic rollback"
        ],
        "alternatives": [
          "Containerization: Podman",
          "Container orchestration: Podman Compose",
          "Infrastructure as Code: OpenTofu",
          "No approved alternative currently listed: CI pipeline, image vulnerability scanner, reverse proxy"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains a Ticketing Service API exposing versioned `/health` and `/api/tickets` endpoints, unit tests, lint config and a hardened non-root container build file.",
            "evidence": "Service code, versioned health endpoint and Containerfile"
          },
          {
            "id": "R2",
            "text": "The local reverse-proxy routing configuration directs traffic to the active service slot (`blue` or `green`) or upstream pool so cutover happens without restarting the entrypoint.",
            "evidence": "Reverse-proxy config template and upstream definitions"
          },
          {
            "id": "R3",
            "text": "The deployment script launches the candidate version alongside the live version, polls the candidate health endpoint with retry limit and timeout, and switches traffic only after passing.",
            "evidence": "Deploy script, health-check loop and switch command"
          },
          {
            "id": "R4",
            "text": "The automatic rollback logic catches failed health checks or smoke-test errors, restores routing to the previous healthy slot, stops the failed candidate and exits non-zero.",
            "evidence": "Rollback branch in deploy script and error traps"
          },
          {
            "id": "R5",
            "text": "The environment-specific configs and local IaC definitions manage `dev` and `staging` networks, volumes, reverse-proxy service and secret-injection settings with no credentials committed.",
            "evidence": "IaC files, env configs and `.env.example`"
          },
          {
            "id": "R6",
            "text": "The CI workflow runs linting, unit tests, container build, image vulnerability scanning and IaC/script syntax validation on every push and pull request.",
            "evidence": "CI workflow YAML and validation jobs"
          },
          {
            "id": "R7",
            "text": "The repository commits a sample deployment and rollback log transcript demonstrating both a successful blue-green/rolling cutover and a simulated failed-health-check rollback.",
            "evidence": "Committed deployment transcript file"
          },
          {
            "id": "R8",
            "text": "The README documents zero-downtime architecture, slot-switch mechanism, rollback trigger conditions, simulated failure command and local execution instructions without cloud dependencies.",
            "evidence": "README deployment and rollback sections"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      },
      {
        "code": "DOP-06-T5",
        "themeCode": "T5",
        "tierOrder": 6,
        "title": "Online Store Full Local DevOps Platform",
        "overview": "Production-ready storefronts depend on cohesive pipelines uniting reproducible builds, security scanning, declarative infrastructure, safe rollbacks and live observability. Build a complete local DevOps platform for a synthetic Online Store Service integrating full CI/CD, local IaC, secrets handling, zero-downtime deploy with rollback and a local monitoring stack.",
        "coreStack": [
          "Docker",
          "Docker Compose",
          "GitHub Actions pipeline (lint, test, build)",
          "Terraform (Docker provider on local Docker)",
          "automated deploy",
          "secrets handling",
          "environment-specific configs",
          "image vulnerability scan in CI",
          "rolling or blue-green deploy script with health check and automatic rollback",
          "local monitoring stack"
        ],
        "alternatives": [
          "Containerization: Podman",
          "Container orchestration: Podman Compose",
          "Infrastructure as Code: OpenTofu",
          "No approved alternative currently listed: CI pipeline, image vulnerability scanner, reverse proxy, monitoring stack"
        ],
        "requirements": [
          {
            "id": "R1",
            "text": "The repository contains a synthetic Online Store Service API exposing `/health`, `/ready`, `/metrics` and `/api/products` endpoints, automated tests and a hardened non-root multi-stage container build.",
            "evidence": "Service code, metrics endpoint, tests and Containerfile"
          },
          {
            "id": "R2",
            "text": "The declarative local IaC definitions and environment-specific configs (`dev`, `staging`) provision isolated networks, persistent volumes, database, reverse proxy and application services without cloud accounts.",
            "evidence": "IaC modules, env files and outputs"
          },
          {
            "id": "R3",
            "text": "The secrets management excludes credentials from version control via `.env.example`, ignore rules and runtime secret injection across application, database and monitoring services.",
            "evidence": "Ignore rules, `.env.example` and secret references"
          },
          {
            "id": "R4",
            "text": "The local monitoring stack configuration collects service metrics from `/metrics`, defines retention and scrape intervals, and provisions at least one dashboard JSON covering requests, errors and latency.",
            "evidence": "Metrics scraper config and dashboard JSON file"
          },
          {
            "id": "R5",
            "text": "The alerting rule definitions specify explicit thresholds for service downtime, elevated error rate and high latency with documented routing to a local receiver or log sink.",
            "evidence": "Alert rules config file and threshold values"
          },
          {
            "id": "R6",
            "text": "The blue-green or rolling deployment script performs health and smoke checks against the candidate slot, switches reverse-proxy traffic on success and rolls back automatically on failure.",
            "evidence": "Deploy script, smoke checks and rollback logic"
          },
          {
            "id": "R7",
            "text": "The full CI/CD workflow executes linting, unit tests, container build, image vulnerability scanning, IaC validation and deployment script checks on pushes and pull requests.",
            "evidence": "CI/CD workflow YAML and job graph"
          },
          {
            "id": "R8",
            "text": "The committed operational artifacts include a sample image vulnerability scan output, a simulated rollback deployment log and an architecture diagram showing traffic and telemetry flows.",
            "evidence": "Committed scan report, deploy log and diagram"
          },
          {
            "id": "R9",
            "text": "The README provides an architecture summary, local bring-up and teardown commands, monitoring dashboard access details, rollback test command and runbook steps for common incidents.",
            "evidence": "README runbook, monitoring and setup sections"
          }
        ],
        "deliverables": [
          "Public GitHub repository containing complete implementation and required committed reports or outputs.",
          "README.md with selected technology stack, project overview, implemented features, prerequisites, setup instructions and local execution instructions.",
          "Database setup artifacts and instructions, where applicable.",
          ".env.example without secrets, where environment variables are required."
        ]
      }
    ]
  }
};

export function getCatalogProjects(
  domainSlug: FieldSlug,
  planDays: PlanDays
): CatalogProjectEntry[] {
  return PROJECT_CATALOG[domainSlug]?.[planDays] ?? [];
}
