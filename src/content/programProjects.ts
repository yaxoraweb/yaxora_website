// Auto-generated from verified Internship_Project/Project Details/*.md (160 projects).
// Do not edit manually; re-run generator after updating source markdown briefs.

export type TierKey =
  | "beginner"
  | "intermediate"
  | "advanced"
  | "advanced-plus"
  | "expert"
  | "capstone";

export type FieldSlug =
  | "full-stack-development"
  | "web-development"
  | "data-science-analytics"
  | "ai-machine-learning"
  | "agentic-ai"
  | "cybersecurity"
  | "mobile-development"
  | "devops";

export type PlanDays = 15 | 30 | 45 | 60 | 90 | 180;

export interface ProgramProject {
  levelKey: TierKey;
  order: number;
  title: string;
  summary: string;
  skills?: string[];
  deliverable?: string;
  conceptsCombined?: string;
  requirementsCount?: string;
}

export type ProgramProjects = Partial<
  Record<FieldSlug, Partial<Record<PlanDays, ProgramProject[]>>>
>;

export const PROGRAM_PROJECTS: ProgramProjects = {
  "full-stack-development": {
    "15": [
      {
        "levelKey": "beginner",
        "order": 1,
        "title": "Inventory Management System",
        "summary": "Small businesses often struggle to track their product stock and maintain accurate inventory records. Build a full-stack Inventory Management System that allows users to add, view, update and delete product records through a web interface connected to a REST API and database.",
        "skills": [
          "React",
          "Node.js + Express",
          "SQLite",
          "REST API"
        ],
        "requirementsCount": "4 requirements"
      },
      {
        "levelKey": "intermediate",
        "order": 2,
        "title": "Invoice and Expense Management System",
        "summary": "Small businesses and independent professionals often struggle to manage invoices, track expenses and keep financial records organised across different transactions. Build a full-stack Invoice and Expense Management System that allows registered users to create accounts, securely log in, manage their own invoices and record expenses, with all records stored separately for each user.",
        "skills": [
          "React",
          "Node.js + Express",
          "SQLite",
          "REST API",
          "password hashing",
          "token-based authentication"
        ],
        "requirementsCount": "5 requirements"
      }
    ],
    "30": [
      {
        "levelKey": "beginner",
        "order": 1,
        "title": "Learning Management Course Manager",
        "summary": "Training coordinators and learning administrators need a simple way to manage course information. Students build a Learning Management application that provides a course management interface, REST API and database persistence for creating, viewing, updating and deleting course records.",
        "skills": [
          "React",
          "Node.js + Express",
          "SQLite",
          "REST API"
        ],
        "requirementsCount": "4 requirements"
      },
      {
        "levelKey": "intermediate",
        "order": 2,
        "title": "Event Ticketing User Portal",
        "summary": "Event attendees need a secure way to manage their ticket information without accessing other users' records. Students build an Event Ticketing application with account registration, login and a personal ticket dashboard where each authenticated user can create and view their own event ticket records.",
        "skills": [
          "React",
          "Node.js + Express",
          "SQLite",
          "REST API",
          "login and signup",
          "password hashing",
          "token-based authentication"
        ],
        "requirementsCount": "5 requirements"
      }
    ],
    "45": [
      {
        "levelKey": "beginner",
        "order": 1,
        "title": "Invoice & Expense Management System",
        "summary": "Freelancers and small business owners often lose track of unpaid invoices and scattered business expenses. Build a full-stack Invoice & Expense Management application that lets users create, view, update and delete financial entry records through a web interface connected to a REST API and database.",
        "skills": [
          "React",
          "Node.js + Express",
          "SQLite",
          "REST API"
        ],
        "requirementsCount": "4 requirements"
      },
      {
        "levelKey": "intermediate",
        "order": 2,
        "title": "Learning Management Course Portal",
        "summary": "Instructors and independent learners need a private workspace to organize courses and track personal study progress without mixing records across accounts. Build a full-stack Learning Management portal with user registration, login and authenticated CRUD operations for each user's own courses and lessons.",
        "skills": [
          "React",
          "Node.js + Express",
          "SQLite",
          "REST API",
          "password hashing",
          "token-based authentication"
        ],
        "requirementsCount": "5 requirements"
      },
      {
        "levelKey": "advanced",
        "order": 3,
        "title": "Event Ticketing Management Platform",
        "summary": "Event organizers and attendees need separate permissions to manage published events while enriching event pages with live external data such as weather or location details. Build a full-stack Event Ticketing platform backed by a production-grade relational database, role-based access control and an integration with one free public external API.",
        "skills": [
          "React",
          "Node.js + Express",
          "REST API",
          "password hashing",
          "token-based authentication",
          "PostgreSQL",
          "user roles",
          "one external API"
        ],
        "requirementsCount": "6 requirements"
      }
    ],
    "60": [
      {
        "levelKey": "beginner",
        "order": 1,
        "title": "Event Ticketing Management Application",
        "summary": "Independent event organizers often rely on scattered spreadsheets to track upcoming events, venues and ticket availability. Build a full-stack Event Ticketing application that lets users create, view, update and delete event records through a web interface connected to a REST API and database.",
        "skills": [
          "React",
          "Node.js + Express",
          "SQLite",
          "REST API"
        ],
        "requirementsCount": "4 requirements"
      },
      {
        "levelKey": "intermediate",
        "order": 2,
        "title": "Online Store Account Management Portal",
        "summary": "Independent merchants and customers need private accounts so product listings and personal orders remain separated across users. Build a full-stack Online Store portal with registration, login and authenticated CRUD operations for merchant products and customer orders.",
        "skills": [
          "React",
          "Node.js + Express",
          "SQLite",
          "REST API",
          "password hashing",
          "token-based authentication"
        ],
        "requirementsCount": "5 requirements"
      },
      {
        "levelKey": "advanced",
        "order": 3,
        "title": "Appointment Booking Role-Based Platform",
        "summary": "Service clinics and studios need separate permissions for providers and clients while enriching booking pages with live external data such as holidays or timezone details. Build a full-stack Appointment Booking platform backed by a production-grade relational database, role-based access control and one free public external API.",
        "skills": [
          "React",
          "Node.js + Express",
          "REST API",
          "password hashing",
          "token-based authentication",
          "PostgreSQL",
          "user roles",
          "one external API"
        ],
        "requirementsCount": "6 requirements"
      }
    ],
    "90": [
      {
        "levelKey": "beginner",
        "order": 1,
        "title": "Online Store Product Catalog",
        "summary": "Independent retailers struggle to keep product listings and stock quantities accurate across spreadsheets and manual notes. Build a full-stack Online Store product catalog that enables staff to create, view, update and delete store products through a web interface connected to an API and database.",
        "skills": [
          "React",
          "Node.js + Express",
          "SQLite",
          "REST API"
        ],
        "requirementsCount": "4 requirements"
      },
      {
        "levelKey": "intermediate",
        "order": 2,
        "title": "Appointment Booking Web Application",
        "summary": "Service providers and clients need separate private accounts so appointment schedules do not mix across users. Build a full-stack Appointment Booking application supporting user registration, login and authenticated management of each user's own services and bookings.",
        "skills": [
          "React",
          "Node.js + Express",
          "SQLite",
          "REST API",
          "password hashing",
          "token-based authentication"
        ],
        "requirementsCount": "5 requirements"
      },
      {
        "levelKey": "advanced",
        "order": 3,
        "title": "Role-Based Inventory Management Platform",
        "summary": "Growing retail teams need role-restricted stock controls and live reference data to prevent unauthorized inventory edits. Build a full-stack Inventory Management platform featuring role-based access control, relational persistence and one free public external API integration.",
        "skills": [
          "React",
          "Node.js + Express",
          "PostgreSQL",
          "REST API",
          "password hashing",
          "token-based authentication",
          "user roles",
          "external API integration"
        ],
        "requirementsCount": "6 requirements"
      },
      {
        "levelKey": "advanced-plus",
        "order": 4,
        "title": "Invoice & Expense Management Platform",
        "summary": "Finance teams handling hundreds of monthly invoices and receipts need fast search, structured pagination and secure receipt uploads alongside role-based access. Build a full-stack Invoice & Expense Management platform with indexed relational queries, filtering, pagination and validated file attachments.",
        "skills": [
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
        "requirementsCount": "7 requirements"
      }
    ],
    "180": [
      {
        "levelKey": "beginner",
        "order": 1,
        "title": "Appointment Booking System",
        "summary": "Small clinics, studios and service providers often rely on manual messages to track client bookings, causing double bookings and missed appointments. Build a full-stack Appointment Booking System that lets staff add, view, update and delete appointment records through a web interface connected to a REST API and database.",
        "skills": [
          "React",
          "Node.js + Express",
          "SQLite",
          "REST API"
        ],
        "requirementsCount": "4 requirements"
      },
      {
        "levelKey": "intermediate",
        "order": 2,
        "title": "Inventory Management System",
        "summary": "Small retail teams and warehouse operators struggle to keep stock records separated by account and protected from unauthorized edits. Build a full-stack Inventory Management System with registration, login and user-owned inventory management so each authenticated user can track only their own products and stock adjustments.",
        "skills": [
          "React",
          "Node.js + Express",
          "SQLite",
          "REST API",
          "password hashing",
          "token-based authentication"
        ],
        "requirementsCount": "5 requirements"
      },
      {
        "levelKey": "advanced",
        "order": 3,
        "title": "Invoice and Expense Management System",
        "summary": "Growing agencies need role-based controls to separate financial approvals from everyday expense entry while referencing current currency rates. Build a full-stack Invoice and Expense Management System backed by a production-grade relational database, distinct user roles and one free public external API for currency conversion reference.",
        "skills": [
          "React",
          "Node.js + Express",
          "PostgreSQL",
          "REST API",
          "password hashing",
          "token-based authentication",
          "role-based access control",
          "external public API"
        ],
        "requirementsCount": "6 requirements"
      },
      {
        "levelKey": "advanced-plus",
        "order": 4,
        "title": "Learning Management Platform",
        "summary": "Training organizations managing dozens of courses and hundreds of lessons struggle with slow browsing and unvalidated resource uploads. Build a full-stack Learning Management Platform using a production-grade relational database with indexed search, filtering, pagination, role-based access and validated course-material file uploads.",
        "skills": [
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
        "requirementsCount": "7 requirements"
      },
      {
        "levelKey": "expert",
        "order": 5,
        "title": "Event Ticketing Platform",
        "summary": "Event organizers lose sales when seat availability lags behind real-time bookings, hot event pages overload the database, and expired holds stay locked forever. Build a full-stack Event Ticketing Platform featuring real-time seat updates, in-memory response caching with invalidation, and a scheduled background job releasing expired ticket holds.",
        "skills": [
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
        "requirementsCount": "8 requirements"
      },
      {
        "levelKey": "capstone",
        "order": 6,
        "title": "Online Store Platform",
        "summary": "Independent merchants need a complete, reproducible storefront supporting catalog browsing, cart management, real-time stock updates and safe checkout simulation before accepting real money. Build a containerized full-stack Online Store Platform combining authentication, roles, indexed search, caching, background jobs and a payment gateway integrated strictly in test mode.",
        "skills": [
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
        "requirementsCount": "9 requirements"
      }
    ]
  },
  "web-development": {
    "15": [
      {
        "levelKey": "beginner",
        "order": 1,
        "title": "SaaS Product Marketing Website",
        "summary": "Small businesses and independent professionals need a clear way to understand SaaS products before choosing a subscription. Build a responsive SaaS product website that presents the product, its features, pricing plans and support information through a single marketing page.",
        "skills": [
          "HTML",
          "CSS (responsive layout)",
          "basic JavaScript"
        ],
        "requirementsCount": "4 requirements"
      },
      {
        "levelKey": "intermediate",
        "order": 2,
        "title": "Real Estate Property Listings Website",
        "summary": "Property seekers and real estate agents need an interactive way to explore available properties and compare their details. Build a real estate listings website that retrieves property data from a free public API and lets visitors browse property cards, view property details and filter listings by location and property type.",
        "skills": [
          "HTML",
          "CSS (responsive layout)",
          "basic JavaScript",
          "JavaScript calling a public API",
          "interactive UI"
        ],
        "requirementsCount": "5 requirements"
      }
    ],
    "30": [
      {
        "levelKey": "beginner",
        "order": 1,
        "title": "Online Course Catalogue Website",
        "summary": "Students and professionals exploring learning opportunities need a clear way to browse available online courses. Build a responsive Online Course Catalogue website following a defined design specification, presenting course information through an organized page layout that adapts to different screen sizes.",
        "skills": [
          "HTML",
          "CSS (responsive layout)",
          "basic JavaScript"
        ],
        "requirementsCount": "4 requirements"
      },
      {
        "levelKey": "intermediate",
        "order": 2,
        "title": "Travel Guide Explorer Website",
        "summary": "Travellers planning trips need a convenient way to discover destinations and explore travel information. Build an interactive Travel Guide website that retrieves destination information from a free public API and presents it through searchable destination listings and detailed information views.",
        "skills": [
          "HTML",
          "CSS (responsive layout)",
          "JavaScript",
          "JavaScript calling a public API",
          "interactive UI"
        ],
        "requirementsCount": "5 requirements"
      }
    ],
    "45": [
      {
        "levelKey": "beginner",
        "order": 1,
        "title": "Real Estate Property Listings Page",
        "summary": "Home buyers and renters need a clear visual layout to compare available properties, pricing tiers and agent contact details on any screen size. Build a responsive single-page Real Estate Listings website from the specified section structure and layout breakpoints using static synthetic property data.",
        "skills": [
          "HTML",
          "CSS (responsive layout)",
          "basic JavaScript"
        ],
        "requirementsCount": "4 requirements"
      },
      {
        "levelKey": "intermediate",
        "order": 2,
        "title": "Interactive Online Course Catalogue",
        "summary": "Prospective learners need an interactive way to browse available online courses, search by topic and inspect course details fetched from an external source. Build an Online Course Catalogue website that retrieves course data from a free public API and provides search, filtering and detail views.",
        "skills": [
          "HTML",
          "CSS (responsive layout)",
          "basic JavaScript",
          "JavaScript calling a public API",
          "interactive UI"
        ],
        "requirementsCount": "5 requirements"
      },
      {
        "levelKey": "advanced",
        "order": 3,
        "title": "Multi-Page Travel Guide Application",
        "summary": "Travelers planning multi-day trips need a structured web application to navigate between destinations, compare attraction details and save a personal itinerary across pages. Build a component-based Travel Guide web application with client-side routing, shared state management and persistent itinerary saving.",
        "skills": [
          "HTML",
          "CSS (responsive layout)",
          "basic JavaScript",
          "JavaScript calling a public API",
          "interactive UI",
          "React",
          "page routing",
          "state management"
        ],
        "requirementsCount": "6 requirements"
      }
    ],
    "60": [
      {
        "levelKey": "beginner",
        "order": 1,
        "title": "Responsive Travel Guide Landing Page",
        "summary": "Independent travelers visiting a new destination often struggle to find key highlights, seasonal tips and sample itineraries on mobile screens. Build a responsive Travel Guide web page following a structured section layout across mobile, tablet and desktop breakpoints.",
        "skills": [
          "HTML",
          "CSS (responsive layout)",
          "basic JavaScript"
        ],
        "requirementsCount": "4 requirements"
      },
      {
        "levelKey": "intermediate",
        "order": 2,
        "title": "Interactive Healthcare Clinic Directory Site",
        "summary": "Patients searching for local clinics need quick ways to browse specialist profiles, view clinic hours and filter locations interactively without page reloads. Build an interactive Healthcare Clinic web interface powered by data from a free public API with live search and filtering controls.",
        "skills": [
          "HTML",
          "CSS (responsive layout)",
          "JavaScript calling a public API",
          "interactive UI"
        ],
        "requirementsCount": "5 requirements"
      },
      {
        "levelKey": "advanced",
        "order": 3,
        "title": "Finance Dashboard Single-Page Web Application",
        "summary": "Small business owners need a centralized browser workspace to switch between income summaries, expense categories and saved budget targets without losing filter context. Build a component-based Finance Dashboard web application with client-side routing and centralized state management.",
        "skills": [
          "HTML",
          "CSS (responsive layout)",
          "JavaScript",
          "React",
          "page routing",
          "state management"
        ],
        "requirementsCount": "6 requirements"
      }
    ],
    "90": [
      {
        "levelKey": "beginner",
        "order": 1,
        "title": "Healthcare Clinic Responsive Website",
        "summary": "Local clinics need a clear online presence so patients can quickly review medical services, clinic hours and booking contact details on any device. Build a responsive Healthcare Clinic website following a defined section layout across mobile, tablet and desktop screens.",
        "skills": [
          "HTML",
          "CSS (responsive layout)",
          "basic JavaScript"
        ],
        "requirementsCount": "4 requirements"
      },
      {
        "levelKey": "intermediate",
        "order": 2,
        "title": "Interactive Finance Dashboard",
        "summary": "Independent professionals monitoring currencies and market trends need an interactive browser dashboard instead of manually checking separate websites. Build a Finance Dashboard web application that fetches live financial reference data from a free public API and lets users filter and inspect results.",
        "skills": [
          "HTML",
          "CSS (responsive layout)",
          "JavaScript",
          "public API integration"
        ],
        "requirementsCount": "5 requirements"
      },
      {
        "levelKey": "advanced",
        "order": 3,
        "title": "SaaS Product Multi-Page Web App",
        "summary": "Software teams evaluating a SaaS platform want structured navigation across product overview, pricing comparison and feature detail views without full page reloads. Build a component-based SaaS Product web application with client-side routing, centralized state management and interactive plan comparison.",
        "skills": [
          "HTML",
          "CSS (responsive layout)",
          "JavaScript",
          "React",
          "client-side routing",
          "state management"
        ],
        "requirementsCount": "6 requirements"
      },
      {
        "levelKey": "advanced-plus",
        "order": 4,
        "title": "Real Estate Listings Web Application",
        "summary": "Property seekers comparing homes need reliable filtering, validated inquiry forms and responsive interfaces that do not re-fetch identical listing data unnecessarily. Build a component-based Real Estate Listings application with routing, cached data fetching, validated inquiry forms and automated component tests.",
        "skills": [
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
        "requirementsCount": "7 requirements"
      }
    ],
    "180": [
      {
        "levelKey": "beginner",
        "order": 1,
        "title": "Finance Dashboard Landing Page",
        "summary": "Personal finance advisors and small teams need a clear overview page communicating account summaries, spending categories and savings plans before clients sign up. Build a responsive Finance Dashboard marketing and summary page from a defined section order with layout rules covering mobile, tablet and desktop screens.",
        "skills": [
          "HTML5",
          "CSS3 (responsive layout)",
          "JavaScript"
        ],
        "requirementsCount": "4 requirements"
      },
      {
        "levelKey": "intermediate",
        "order": 2,
        "title": "SaaS Product Interactive Site",
        "summary": "Prospective software buyers want to explore live pricing tiers, compare features and preview plan estimates before contacting sales. Build an interactive SaaS Product Site that calls one free public external API for currency or exchange data and updates displayed pricing and interactive UI sections dynamically.",
        "skills": [
          "HTML5",
          "CSS3 (responsive layout)",
          "JavaScript",
          "public API integration"
        ],
        "requirementsCount": "5 requirements"
      },
      {
        "levelKey": "advanced",
        "order": 3,
        "title": "Real Estate Listings Web App",
        "summary": "Homebuyers searching across neighborhoods struggle to compare listings, track favorites and inspect property details across separate web pages. Build a component-based Real Estate Listings application with client-side routing, centralized state management, filterable search views and persistent favorites.",
        "skills": [
          "HTML5",
          "CSS3",
          "JavaScript",
          "React",
          "client-side routing",
          "state management"
        ],
        "requirementsCount": "6 requirements"
      },
      {
        "levelKey": "advanced-plus",
        "order": 4,
        "title": "Online Course Catalogue App",
        "summary": "Lifelong learners browsing online catalogs frequently lose time submitting invalid inquiry forms and re-fetching identical course lists on every visit. Build a component-based Online Course Catalogue with client-side routing, state management, validated inquiry forms, cached data fetching and automated component tests.",
        "skills": [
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
        "requirementsCount": "7 requirements"
      },
      {
        "levelKey": "expert",
        "order": 5,
        "title": "Installable Travel Guide Web App",
        "summary": "Travelers exploring unfamiliar cities frequently lose mobile connectivity while trying to read saved itineraries, neighborhood notes and attraction guides. Build an installable, offline-capable Travel Guide web application with a web app manifest, service worker caching strategies, validated itinerary forms and end-to-end tests.",
        "skills": [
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
        "requirementsCount": "8 requirements"
      },
      {
        "levelKey": "capstone",
        "order": 6,
        "title": "Accessible Healthcare Clinic Website",
        "summary": "Patients seeking clinic appointments need fast, accessible websites that work reliably on mobile devices, screen readers and spotty connections. Build a multi-page accessible Healthcare Clinic Site featuring routing, validated booking forms, offline support, automated tests, committed Lighthouse audit reports and free static-host deployment configuration.",
        "skills": [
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
        "requirementsCount": "9 requirements"
      }
    ]
  },
  "data-science-analytics": {
    "15": [
      {
        "levelKey": "beginner",
        "order": 1,
        "title": "Banking Loan Portfolio Data Analysis",
        "summary": "Banking analysts need to understand the quality and composition of loan portfolios to support informed lending decisions. Students build a data analysis project that prepares a banking loan portfolio dataset and produces descriptive statistics summarising its records and financial characteristics.",
        "skills": [
          "Python",
          "pandas",
          "Jupyter"
        ],
        "requirementsCount": "4 requirements"
      },
      {
        "levelKey": "intermediate",
        "order": 2,
        "title": "Retail Sales and Inventory Analysis",
        "summary": "Retail business analysts need to understand sales patterns and inventory performance to support stock planning and business decisions. Students build an exploratory data analysis project that examines a retail sales and inventory dataset, presents visual insights, and documents findings about sales activity and stock levels.",
        "skills": [
          "Python",
          "pandas",
          "Jupyter",
          "matplotlib charts",
          "exploratory analysis"
        ],
        "requirementsCount": "5 requirements"
      }
    ],
    "30": [
      {
        "levelKey": "beginner",
        "order": 1,
        "title": "Logistics Delivery Data Quality & Statistics",
        "summary": "Logistics analysts need to identify data quality issues and understand basic delivery performance from operational records. Students build a data analysis project that prepares a public logistics dataset by handling missing values or duplicate rows and produces descriptive statistics summarizing delivery performance.",
        "skills": [
          "Python",
          "pandas",
          "Jupyter"
        ],
        "requirementsCount": "4 requirements"
      },
      {
        "levelKey": "intermediate",
        "order": 2,
        "title": "E-commerce Customer Behaviour Analysis",
        "summary": "E-commerce business analysts need to understand customer purchasing patterns and shopping behaviour to support business decisions. Students build an exploratory data analysis project that examines a public e-commerce dataset, creates visual summaries of customer behaviour and presents written insights based on the findings.",
        "skills": [
          "Python",
          "pandas",
          "Jupyter",
          "matplotlib charts",
          "exploratory analysis"
        ],
        "requirementsCount": "5 requirements"
      }
    ],
    "45": [
      {
        "levelKey": "beginner",
        "order": 1,
        "title": "Retail Sales & Inventory Data Preparation",
        "summary": "Retail operations managers often receive messy transaction and stock exports that distort revenue and inventory totals. Prepare a retail sales and inventory dataset by auditing data quality, applying documented cleaning steps and producing a descriptive statistics report.",
        "skills": [
          "Python",
          "pandas",
          "Jupyter"
        ],
        "requirementsCount": "4 requirements"
      },
      {
        "levelKey": "intermediate",
        "order": 2,
        "title": "Logistics & Delivery Performance EDA",
        "summary": "Supply chain analysts need to diagnose late deliveries, transit bottlenecks and regional variance across shipment records. Conduct an exploratory data analysis on a logistics and delivery dataset with visual charts and written business insights.",
        "skills": [
          "Python",
          "pandas",
          "Jupyter",
          "matplotlib charts",
          "exploratory analysis"
        ],
        "requirementsCount": "5 requirements"
      },
      {
        "levelKey": "advanced",
        "order": 3,
        "title": "E-Commerce Behaviour SQL Dashboard Report",
        "summary": "E-commerce analytics teams need to combine separate operational tables to uncover purchasing patterns, repeat-order behaviour and category revenue. Build a multi-source SQL analysis pipeline on an e-commerce dataset and publish a dashboard-style summary report with charts and written recommendations.",
        "skills": [
          "Python",
          "pandas",
          "Jupyter",
          "matplotlib charts",
          "exploratory analysis",
          "SQL on SQLite",
          "combining multiple data sources",
          "dashboard-style report"
        ],
        "requirementsCount": "6 requirements"
      }
    ],
    "60": [
      {
        "levelKey": "beginner",
        "order": 1,
        "title": "E-commerce Customer Behaviour Data Preparation",
        "summary": "E-commerce analysts often receive raw browsing and purchase logs with missing entries and duplicate rows that skew customer metrics. Prepare an e-commerce customer behaviour dataset by auditing data quality, applying documented preparation steps and producing a descriptive statistics report.",
        "skills": [
          "Python",
          "pandas",
          "Jupyter"
        ],
        "requirementsCount": "4 requirements"
      },
      {
        "levelKey": "intermediate",
        "order": 2,
        "title": "Telecom Customer Churn Exploratory Analysis",
        "summary": "Telecom retention teams need visual insights into customer usage patterns and service segments associated with account cancellations. Perform an exploratory data analysis on a telecom customer churn dataset, generating committed visualizations and a structured written insights report.",
        "skills": [
          "Python",
          "pandas",
          "Jupyter",
          "matplotlib charts",
          "exploratory analysis"
        ],
        "requirementsCount": "5 requirements"
      },
      {
        "levelKey": "advanced",
        "order": 3,
        "title": "HR Attrition Multi-Source SQL Analysis",
        "summary": "Human resources leaders need unified workforce insights drawn from separate employee profile and performance or compensation tables to understand attrition patterns. Build a multi-source SQL analysis pipeline and dashboard-style report examining HR and employee attrition data.",
        "skills": [
          "Python",
          "pandas",
          "Jupyter",
          "matplotlib charts",
          "exploratory analysis",
          "SQL on SQLite",
          "combining multiple data sources",
          "dashboard-style report"
        ],
        "requirementsCount": "6 requirements"
      }
    ],
    "90": [
      {
        "levelKey": "beginner",
        "order": 1,
        "title": "Telecom Customer Churn Data Audit",
        "summary": "Telecom operations teams face unreliable retention reporting when raw customer records contain duplicates and missing entries. Perform a data-cleaning and descriptive-statistics study on a public telecom churn dataset to produce a documented summary of data quality and core distributions.",
        "skills": [
          "Python",
          "pandas",
          "Jupyter"
        ],
        "requirementsCount": "4 requirements"
      },
      {
        "levelKey": "intermediate",
        "order": 2,
        "title": "HR Attrition Exploratory Data Analysis",
        "summary": "Human resources teams struggle to identify which workforce factors correlate with employee departures when viewing raw spreadsheet tables alone. Conduct an exploratory data analysis with summary statistics, visualizations and written insights on a public HR attrition dataset.",
        "skills": [
          "Python",
          "pandas",
          "Jupyter",
          "Matplotlib"
        ],
        "requirementsCount": "5 requirements"
      },
      {
        "levelKey": "advanced",
        "order": 3,
        "title": "Banking Loan Portfolio SQL Analysis",
        "summary": "Credit risk analysts working across fragmented loan and borrower tables need unified relational queries to monitor portfolio health. Load two related banking loan tables into a local SQL database and produce a multi-source analysis with a dashboard-style report.",
        "skills": [
          "Python",
          "pandas",
          "Jupyter",
          "Matplotlib",
          "SQLite"
        ],
        "requirementsCount": "6 requirements"
      },
      {
        "levelKey": "advanced-plus",
        "order": 4,
        "title": "Retail Sales Statistical & Trend Analysis",
        "summary": "Retail planning teams often misread seasonal fluctuations as permanent sales shifts when relying only on simple averages. Perform statistical hypothesis testing, confidence-interval estimation and time-series trend analysis on a public retail sales dataset with committed visual and written reports.",
        "skills": [
          "Python",
          "pandas",
          "Jupyter",
          "Matplotlib",
          "SQLite",
          "scipy or statsmodels"
        ],
        "requirementsCount": "7 requirements"
      }
    ],
    "180": [
      {
        "levelKey": "beginner",
        "order": 1,
        "title": "HR and Employee Attrition Data Analysis",
        "summary": "People operations teams struggle to turn raw workforce records into accurate summary figures when files contain missing entries and duplicate rows. Build a reproducible data analysis workflow on HR and Employee Attrition data that prepares the raw dataset, computes descriptive statistics and saves summary outputs.",
        "skills": [
          "Python",
          "pandas",
          "Jupyter"
        ],
        "requirementsCount": "4 requirements"
      },
      {
        "levelKey": "intermediate",
        "order": 2,
        "title": "Banking Loan Portfolio Exploratory Analysis",
        "summary": "Credit risk analysts need visual summaries of loan portfolios to spot skewed balances, category imbalances and relationships between numeric attributes before modeling. Build an exploratory data analysis project on Banking Loan Portfolio data that prepares the dataset, generates labeled charts and commits written insights.",
        "skills": [
          "Python",
          "pandas",
          "Jupyter",
          "Matplotlib"
        ],
        "requirementsCount": "5 requirements"
      },
      {
        "levelKey": "advanced",
        "order": 3,
        "title": "Retail Sales and Inventory SQL Analysis",
        "summary": "Retail managers often store sales transactions and product inventory separately, preventing unified visibility into stock turnover and revenue concentration. Build a multi-source Retail Sales and Inventory analysis that joins two tables inside a relational SQL database, answers business questions with queries and commits a dashboard-style report.",
        "skills": [
          "Python",
          "pandas",
          "Jupyter",
          "Matplotlib",
          "SQLite (SQL analysis)",
          "multi-source data joining",
          "dashboard-style report"
        ],
        "requirementsCount": "6 requirements"
      },
      {
        "levelKey": "advanced-plus",
        "order": 4,
        "title": "Logistics and Delivery Performance Analysis",
        "summary": "Operations leaders managing shipment networks need statistical evidence—not guesswork—to tell whether transit delays differ across carriers or shift over time. Build a Logistics and Delivery Performance analysis combining data preparation, multi-table SQL checks, formal hypothesis tests, confidence intervals and time-series trend visuals.",
        "skills": [
          "Python",
          "pandas",
          "Jupyter",
          "Matplotlib",
          "SQLite (SQL analysis)",
          "scipy or statsmodels (hypothesis tests, confidence intervals, trend charts)"
        ],
        "requirementsCount": "7 requirements"
      },
      {
        "levelKey": "expert",
        "order": 5,
        "title": "E-Commerce Customer Behaviour Segmentation",
        "summary": "E-commerce teams sending identical promotions to every shopper waste budget and miss churn signals across buyer lifecycles. Build an E-Commerce Customer Behaviour analysis applying unsupervised clustering and cohort retention analysis to group buyers, quantify segment differences and deliver prioritized marketing recommendations.",
        "skills": [
          "Python",
          "pandas",
          "Jupyter",
          "Matplotlib",
          "SQLite (SQL analysis)",
          "scipy or statsmodels",
          "scikit-learn (clustering)",
          "cohort tables"
        ],
        "requirementsCount": "8 requirements"
      },
      {
        "levelKey": "capstone",
        "order": 6,
        "title": "Telecom Customer Churn Decision Pipeline",
        "summary": "Subscription telecom teams lose recurring revenue when churn insights stay trapped in scattered notebooks that cannot be rerun reliably after new data arrives. Build an end-to-end, one-command reproducible Telecom Customer Churn analysis pipeline transforming raw data into exploratory visuals, statistical tests, segments and an executive decision report.",
        "skills": [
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
        "requirementsCount": "9 requirements"
      }
    ]
  },
  "ai-machine-learning": {
    "15": [
      {
        "levelKey": "beginner",
        "order": 1,
        "title": "Customer Churn Prediction Model",
        "summary": "Customer retention analysts need to identify customers who may discontinue a service. The student builds a basic machine learning model using customer churn data and produces a report showing the model's evaluation metrics.",
        "skills": [
          "Python",
          "scikit-learn",
          "Jupyter"
        ],
        "requirementsCount": "4 requirements"
      },
      {
        "levelKey": "intermediate",
        "order": 2,
        "title": "Loan Default Prediction Model",
        "summary": "Lending risk analysts need to identify borrowers who may fail to repay their loans. The student builds a machine learning project that applies feature engineering and compares multiple classification models to predict loan default.",
        "skills": [
          "Python",
          "scikit-learn",
          "Jupyter",
          "feature engineering",
          "comparing several models"
        ],
        "requirementsCount": "5 requirements"
      }
    ],
    "30": [
      {
        "levelKey": "beginner",
        "order": 1,
        "title": "Marketing Campaign Response Prediction Model",
        "summary": "Marketing analysts need to identify which customers are likely to respond to promotional campaigns. The student builds a basic classification model using a public marketing campaign dataset and reports its predictive performance through evaluation metrics.",
        "skills": [
          "Python",
          "pandas",
          "scikit-learn",
          "Jupyter"
        ],
        "requirementsCount": "4 requirements"
      },
      {
        "levelKey": "intermediate",
        "order": 2,
        "title": "Purchase Conversion Prediction Model",
        "summary": "Marketing analysts need to predict which potential customers are likely to complete a purchase. The student builds a classification project that engineers useful features from a public purchase-conversion dataset, trains multiple models and compares their predictive performance.",
        "skills": [
          "Python",
          "pandas",
          "scikit-learn",
          "Jupyter",
          "feature engineering",
          "comparing several models"
        ],
        "requirementsCount": "5 requirements"
      }
    ],
    "45": [
      {
        "levelKey": "beginner",
        "order": 1,
        "title": "Loan Default Prediction Baseline Model",
        "summary": "Credit risk analysts need an initial statistical benchmark to identify applications at risk of default. Build a baseline supervised classification workflow using a public loan default dataset and publish a committed evaluation report with core metrics.",
        "skills": [
          "Python",
          "scikit-learn",
          "Jupyter"
        ],
        "requirementsCount": "4 requirements"
      },
      {
        "levelKey": "intermediate",
        "order": 2,
        "title": "Marketing Campaign Response Model Comparison",
        "summary": "Marketing teams need to target customers most likely to respond to campaigns instead of wasting outreach budget across every segment. Engineer predictive features on a marketing campaign dataset, compare multiple classification models under identical evaluation splits and justify the winning model.",
        "skills": [
          "Python",
          "scikit-learn",
          "Jupyter",
          "pandas",
          "feature engineering",
          "comparing several models"
        ],
        "requirementsCount": "5 requirements"
      },
      {
        "levelKey": "advanced",
        "order": 3,
        "title": "Purchase Conversion Tuned Pipeline & API",
        "summary": "E-commerce product teams need a deployable scoring service that turns session data into real-time purchase conversion probabilities. Build a hyperparameter-tuned machine learning pipeline, serialize the trained artifact and expose it through a local inference API endpoint with schema validation.",
        "skills": [
          "Python",
          "scikit-learn",
          "Jupyter",
          "pandas",
          "feature engineering",
          "comparing several models",
          "model tuning pipeline",
          "FastAPI endpoint"
        ],
        "requirementsCount": "6 requirements"
      }
    ],
    "60": [
      {
        "levelKey": "beginner",
        "order": 1,
        "title": "Purchase Conversion Baseline Prediction Model",
        "summary": "Digital commerce teams need an initial predictive model to estimate whether browsing sessions will end in a completed purchase. Build a reproducible machine learning pipeline that prepares tabular session data, trains a baseline classifier and commits an evaluation metrics report.",
        "skills": [
          "Python",
          "scikit-learn",
          "Jupyter"
        ],
        "requirementsCount": "4 requirements"
      },
      {
        "levelKey": "intermediate",
        "order": 2,
        "title": "Delivery Delay Model Comparison Pipeline",
        "summary": "Logistics coordinators want more accurate delivery delay predictions by engineering informative features and benchmarking multiple candidate algorithms. Build a machine learning workflow that constructs engineered features, compares at least three models under cross-validation and commits a comparison report.",
        "skills": [
          "Python",
          "scikit-learn",
          "Jupyter",
          "feature engineering",
          "comparing several models"
        ],
        "requirementsCount": "5 requirements"
      },
      {
        "levelKey": "advanced",
        "order": 3,
        "title": "Predictive Maintenance Tuned Inference API",
        "summary": "Operations engineers need automated failure-risk predictions served through a reliable local API built from a tuned machine learning pipeline. Build a Predictive Maintenance workflow that tunes a classification pipeline, exports the selected artifact and exposes an inference API endpoint.",
        "skills": [
          "Python",
          "scikit-learn",
          "Jupyter",
          "feature engineering",
          "comparing several models",
          "model tuning pipeline",
          "FastAPI endpoint"
        ],
        "requirementsCount": "6 requirements"
      }
    ],
    "90": [
      {
        "levelKey": "beginner",
        "order": 1,
        "title": "Delivery Delay Baseline Prediction Model",
        "summary": "Logistics coordinators want to estimate which shipments risk late arrival using historical delivery records before dispatching orders. Train a baseline supervised classification model on a public delivery delay dataset and commit reproducible evaluation metrics.",
        "skills": [
          "Python",
          "Scikit-learn",
          "Jupyter"
        ],
        "requirementsCount": "4 requirements"
      },
      {
        "levelKey": "intermediate",
        "order": 2,
        "title": "Predictive Maintenance Model Comparison",
        "summary": "Industrial maintenance teams need to anticipate equipment failures early by evaluating engineered sensor features across multiple algorithms rather than guessing with one model. Engineer domain features and compare several classification models on a public predictive maintenance dataset.",
        "skills": [
          "Python",
          "Scikit-learn",
          "Jupyter",
          "feature engineering",
          "model comparison"
        ],
        "requirementsCount": "5 requirements"
      },
      {
        "levelKey": "advanced",
        "order": 3,
        "title": "Customer Churn Tuning & Inference API",
        "summary": "Subscription businesses need both well-tuned retention predictions and a reliable local prediction endpoint that downstream software can query consistently. Build a hyperparameter-tuned customer churn pipeline paired with a documented inference API service.",
        "skills": [
          "Python",
          "Scikit-learn",
          "Jupyter",
          "model tuning pipeline",
          "FastAPI"
        ],
        "requirementsCount": "6 requirements"
      },
      {
        "levelKey": "advanced-plus",
        "order": 4,
        "title": "Imbalanced Loan Default Prediction System",
        "summary": "Lending risk teams lose significant capital when models ignore rare loan defaults behind high overall accuracy. Build an imbalanced loan-default modeling workflow with class weighting or resampling, decision-threshold tuning, permutation feature importance and a local inference API.",
        "skills": [
          "Python",
          "Scikit-learn",
          "Jupyter",
          "FastAPI",
          "class-weighting or resampling",
          "threshold tuning",
          "permutation importance"
        ],
        "requirementsCount": "7 requirements"
      }
    ],
    "180": [
      {
        "levelKey": "beginner",
        "order": 1,
        "title": "Predictive Maintenance Baseline Classifier",
        "summary": "Factory operators face costly unplanned downtime when equipment failures are noticed only after machines stop running. Build a baseline Predictive Maintenance machine learning workflow that prepares tabular sensor or operations data, trains a supervised classification model and commits evaluation metrics.",
        "skills": [
          "Python",
          "scikit-learn",
          "pandas",
          "Jupyter"
        ],
        "requirementsCount": "4 requirements"
      },
      {
        "levelKey": "intermediate",
        "order": 2,
        "title": "Customer Churn Prediction Model Comparison",
        "summary": "Subscription businesses often deploy the first classification model they try without checking whether engineered features or alternative algorithms improve detection. Build a Customer Churn Prediction workflow featuring engineered attributes, a leak-free preprocessing pipeline, systematic model comparison and committed evaluation outputs.",
        "skills": [
          "Python",
          "scikit-learn",
          "pandas",
          "Jupyter",
          "feature engineering",
          "model comparison"
        ],
        "requirementsCount": "5 requirements"
      },
      {
        "levelKey": "advanced",
        "order": 3,
        "title": "Loan Default Prediction Inference Service",
        "summary": "Lending teams need more than static notebooks; they require tuned, reproducible pipelines accessible through a validated prediction endpoint. Build a Loan Default Prediction system combining feature engineering, hyperparameter tuning over multiple models and a local inference API serving structured predictions.",
        "skills": [
          "Python",
          "scikit-learn",
          "pandas",
          "Jupyter",
          "hyperparameter tuning pipeline",
          "FastAPI"
        ],
        "requirementsCount": "6 requirements"
      },
      {
        "levelKey": "advanced-plus",
        "order": 4,
        "title": "Marketing Campaign Response Imbalanced Pipeline",
        "summary": "Marketing teams targeting rare responders get misleading accuracy scores from standard classifiers and waste spend on unlikely prospects. Build a Marketing Campaign Response pipeline addressing severe class imbalance via weighting or resampling, decision threshold tuning, permutation feature importance and a validated inference API.",
        "skills": [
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
        "requirementsCount": "7 requirements"
      },
      {
        "levelKey": "expert",
        "order": 5,
        "title": "Purchase Conversion Neural vs Baseline Study",
        "summary": "E-commerce data teams often adopt complex neural networks without proving they outperform tuned classical baselines on tabular conversion records. Build a Purchase Conversion Prediction study comparing a tuned classical baseline against a small neural network model with structured experiment logging and reproducible evaluation reports.",
        "skills": [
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
        "requirementsCount": "8 requirements"
      },
      {
        "levelKey": "capstone",
        "order": 6,
        "title": "Containerized Delivery Delay Prediction Service",
        "summary": "Supply-chain platforms need dependable, well-documented prediction services rather than isolated notebooks before trusting delay forecasts in operations. Build a containerized Delivery Delay Prediction system combining tuned baseline and neural comparisons, experiment logging, a validated inference API, automated tests and a complete model card.",
        "skills": [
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
        "requirementsCount": "9 requirements"
      }
    ]
  },
  "agentic-ai": {
    "15": [
      {
        "levelKey": "beginner",
        "order": 1,
        "title": "Customer Support Triage Agent",
        "summary": "Customer support teams need to classify incoming customer messages and direct them to the correct support category. The student builds a customer support triage agent that uses an LLM to generate structured JSON responses and validates every response against a predefined schema.",
        "skills": [
          "Python",
          "Ollama (local LLM runtime)",
          "Pydantic",
          "LLM client",
          "schema-validated JSON output"
        ],
        "requirementsCount": "4 requirements"
      },
      {
        "levelKey": "intermediate",
        "order": 2,
        "title": "Finance Operations Assistant Agent",
        "summary": "Finance operations teams need support with routine invoice calculations and employee expense-policy queries. The student builds a finance operations assistant agent that uses an LLM to select and call two defined tools: an invoice total calculator and an expense policy lookup, then presents the returned information in its response.",
        "skills": [
          "Python",
          "Ollama (local LLM runtime)",
          "Ollama Python client",
          "Pydantic",
          "tool calling (two tools)"
        ],
        "requirementsCount": "5 requirements"
      }
    ],
    "30": [
      {
        "levelKey": "beginner",
        "order": 1,
        "title": "HR Policy Assistant",
        "summary": "HR employees often spend time searching lengthy workplace policies to answer routine staff questions. The student builds an AI-powered HR Policy Assistant that accepts a question and produces a structured answer validated against a defined response schema, using HR policy information created with synthetic content.",
        "skills": [
          "Python",
          "Ollama (local LLM runtime)",
          "Pydantic (schema validation)",
          "schema-validated JSON output"
        ],
        "requirementsCount": "4 requirements"
      },
      {
        "levelKey": "intermediate",
        "order": 2,
        "title": "Sales Operations Assistant",
        "summary": "Sales operations teams spend time retrieving order information and preparing basic sales summaries. The student builds an AI-powered Sales Operations Assistant that uses tool calling to look up individual order details and calculate sales summaries from synthetic business records.",
        "skills": [
          "Python",
          "Ollama (local LLM runtime)",
          "Pydantic (schema validation)",
          "tool calling (two tools)"
        ],
        "requirementsCount": "5 requirements"
      }
    ],
    "45": [
      {
        "levelKey": "beginner",
        "order": 1,
        "title": "Finance Operations Schema Validation Agent",
        "summary": "Finance teams spend hours manually classifying incoming vendor emails and expense notices before routing them to accounting queues. Build a local Finance Operations Assistant agent that passes messages to an LLM and validates every structured JSON output against a strict schema.",
        "skills": [
          "Python",
          "Ollama (local LLM runtime)",
          "Pydantic",
          "LLM client",
          "schema-validated JSON output"
        ],
        "requirementsCount": "4 requirements"
      },
      {
        "levelKey": "intermediate",
        "order": 2,
        "title": "HR Policy Assistant Tool-Calling Agent",
        "summary": "Employees regularly ask repetitive questions about leave balances, remote-work rules and onboarding deadlines that overload HR teams. Build an HR Policy Assistant agent that routes natural-language questions to two local tools: a policy search lookup and a leave-entitlement calculator.",
        "skills": [
          "Python",
          "Ollama (local LLM runtime)",
          "Pydantic",
          "LLM client",
          "tool calling (two tools)"
        ],
        "requirementsCount": "5 requirements"
      },
      {
        "levelKey": "advanced",
        "order": 3,
        "title": "Sales Operations Multi-Step Agent",
        "summary": "Sales operations teams need assistants that can hold multi-turn context, look up CRM records, calculate quotes and recover gracefully from transient model failures. Build a multi-step Sales Operations Assistant agent with conversation memory, tool orchestration and bounded retry with backoff logic.",
        "skills": [
          "Python",
          "Ollama (local LLM runtime)",
          "Pydantic",
          "LLM client",
          "tool calling (two tools)",
          "memory",
          "multi-step flow",
          "retry on errors and rate limits"
        ],
        "requirementsCount": "6 requirements"
      }
    ],
    "60": [
      {
        "levelKey": "beginner",
        "order": 1,
        "title": "Sales Operations Structured Output Assistant",
        "summary": "Sales operations teams spend hours manually converting unstructured prospect notes into structured CRM fields. Build a local Sales Operations Assistant that sends deal notes to a local language model runtime and validates responses against a strict output schema.",
        "skills": [
          "Python",
          "Ollama (local LLM runtime)",
          "Pydantic (schema-validated JSON output)"
        ],
        "requirementsCount": "4 requirements"
      },
      {
        "levelKey": "intermediate",
        "order": 2,
        "title": "Product Documentation Tool-Calling Agent",
        "summary": "Product engineers answering documentation questions need an assistant that can look up accurate local reference entries rather than relying solely on generated text. Build a local Product Documentation Assistant that invokes two deterministic lookup tools and returns schema-validated answers.",
        "skills": [
          "Python",
          "Ollama (local LLM runtime)",
          "Pydantic (schema-validated JSON output)",
          "tool calling (1–2 tools)"
        ],
        "requirementsCount": "5 requirements"
      },
      {
        "levelKey": "advanced",
        "order": 3,
        "title": "IT Helpdesk Multi-Step Memory Agent",
        "summary": "IT support analysts handling multi-turn incident troubleshooting need an assistant that remembers prior context, recovers from transient model errors and follows step-by-step resolution workflows. Build a local IT Helpdesk Assistant supporting multi-step execution, conversation memory and retry handling.",
        "skills": [
          "Python",
          "Ollama (local LLM runtime)",
          "Pydantic (schema-validated JSON output)",
          "tool calling (1–2 tools)",
          "memory",
          "multi-step flow",
          "retry on errors and rate limits"
        ],
        "requirementsCount": "6 requirements"
      }
    ],
    "90": [
      {
        "levelKey": "beginner",
        "order": 1,
        "title": "Product Documentation Schema-Validated Assistant",
        "summary": "Support engineers reading long product manuals waste time manually extracting structured answers for recurring questions. Build a local Product Documentation Assistant that queries a local language model and validates every response against a strict output schema.",
        "skills": [
          "Python",
          "Ollama",
          "Pydantic",
          "schema-validated structured output"
        ],
        "requirementsCount": "4 requirements"
      },
      {
        "levelKey": "intermediate",
        "order": 2,
        "title": "IT Helpdesk Tool-Calling Assistant",
        "summary": "Internal IT teams repeatedly look up device status and ticket histories before replying to common employee issues. Build a local IT Helpdesk Assistant that selects and invokes one or two local diagnostic tools and returns schema-validated troubleshooting guidance.",
        "skills": [
          "Python",
          "Ollama",
          "Pydantic",
          "tool calling (1–2 tools)"
        ],
        "requirementsCount": "5 requirements"
      },
      {
        "levelKey": "advanced",
        "order": 3,
        "title": "Multi-Step Customer Support Triage Agent",
        "summary": "Customer support queues stall when multi-turn requests lose earlier context or fail permanently on transient model errors. Build a local Customer Support Triage agent featuring conversation memory, multi-step workflow execution, tool calling and bounded retry logic.",
        "skills": [
          "Python",
          "Ollama",
          "Pydantic",
          "tool calling",
          "conversation memory",
          "multi-step flow",
          "retry with backoff"
        ],
        "requirementsCount": "6 requirements"
      },
      {
        "levelKey": "advanced-plus",
        "order": 4,
        "title": "Finance Operations Guardrailed AI Agent",
        "summary": "Finance operations teams cannot deploy automated assistants if prompt injections, fabricated figures or unverified actions slip through undetected. Build a local Finance Operations Assistant with input and output guardrails, multi-step tool workflows, memory, retry handling and an automated evaluation suite over a fixed test set.",
        "skills": [
          "Python",
          "Ollama",
          "Pydantic",
          "tool calling",
          "conversation memory",
          "retry with backoff",
          "input and output guardrails",
          "evaluation script"
        ],
        "requirementsCount": "7 requirements"
      }
    ],
    "180": [
      {
        "levelKey": "beginner",
        "order": 1,
        "title": "IT Helpdesk Structured Triage Assistant",
        "summary": "Internal IT teams waste time reading unstructured ticket messages that omit urgency, category and troubleshooting hints. Build a local IT Helpdesk Assistant that sends ticket text to a local language model runtime, validates the JSON response against a strict schema and outputs structured triage records.",
        "skills": [
          "Python",
          "Ollama (local LLM runtime)",
          "Pydantic (schema validation)",
          "schema-validated JSON output"
        ],
        "requirementsCount": "4 requirements"
      },
      {
        "levelKey": "intermediate",
        "order": 2,
        "title": "Customer Support Tool-Calling Triage Agent",
        "summary": "Support representatives repeatedly switch between ticket text, order lookup records and FAQ documents before replying to customers. Build a local Customer Support Triage Agent powered by a local model runtime that validates structured output and invokes two local lookup tools to gather ticket context before drafting responses.",
        "skills": [
          "Python",
          "Ollama (local LLM runtime)",
          "Pydantic (schema validation)",
          "schema-validated JSON output",
          "tool calling (1–2 tools)"
        ],
        "requirementsCount": "5 requirements"
      },
      {
        "levelKey": "advanced",
        "order": 3,
        "title": "Finance Operations Multi-Step Memory Agent",
        "summary": "Finance analysts handling multi-turn reconciliation questions lose context when assistants forget prior turns or crash on transient runtime errors. Build a local Finance Operations Assistant that maintains conversation memory, runs multi-step tool workflows over synthetic ledger data and applies retry with backoff on failures.",
        "skills": [
          "Python",
          "Ollama (local LLM runtime)",
          "Pydantic (schema validation)",
          "schema-validated JSON output",
          "tool calling (1–2 tools)",
          "conversation memory",
          "multi-step flow",
          "retry on errors and rate limits"
        ],
        "requirementsCount": "6 requirements"
      },
      {
        "levelKey": "advanced-plus",
        "order": 4,
        "title": "HR Policy Assistant With Guardrails",
        "summary": "Employees asking policy questions need accurate answers grounded in company handbooks without exposing sensitive fields or falling for prompt-injection attacks. Build a local HR Policy Assistant featuring multi-step tool lookup, memory, input and output guardrails, prompt-injection test cases and a committed evaluation report.",
        "skills": [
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
        "requirementsCount": "7 requirements"
      },
      {
        "levelKey": "expert",
        "order": 5,
        "title": "Sales Operations Planner-Executor Agent",
        "summary": "Revenue operations teams need assistants that can decompose complex pipeline questions into ordered subtasks, call multiple internal tools and leave auditable execution traces. Build a local Sales Operations Assistant implementing a planner-executor architecture orchestrating three or more tools with guardrails, retry logic and structured trace logging.",
        "skills": [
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
        "requirementsCount": "8 requirements"
      },
      {
        "levelKey": "capstone",
        "order": 6,
        "title": "Product Documentation RAG Agent System",
        "summary": "Engineering and support teams need trustworthy answers from large product manuals without hallucinations, missing citations or unverified workflow changes. Build a local Product Documentation Assistant implementing retrieval-augmented generation (RAG) over synthetic technical docs with citations, guardrails, structured traces, evaluation scripts and automated tests.",
        "skills": [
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
        "requirementsCount": "9 requirements"
      }
    ]
  },
  "cybersecurity": {
    "15": [
      {
        "levelKey": "beginner",
        "order": 1,
        "title": "Online Retail Password Security Auditor",
        "summary": "Online retail security teams need to identify weak account passwords before they create security risks. Students build a local password auditing script that checks synthetic retail account records against defined password-strength rules and produces an audit report without exposing the passwords.",
        "skills": [
          "Python",
          "Linux command line"
        ],
        "requirementsCount": "4 requirements"
      },
      {
        "levelKey": "intermediate",
        "order": 2,
        "title": "Internet Banking Portal Security Remediation",
        "summary": "Internet banking development teams need to identify and fix application vulnerabilities before deploying services that handle sensitive account information. Students build a locally developed vulnerable banking portal, identify three specified security flaws, and create a corrected version that preserves the same account features while implementing visible security fixes.",
        "skills": [
          "Python",
          "Linux command line",
          "Node.js + Express (locally developed vulnerable demonstration application)"
        ],
        "requirementsCount": "5 requirements"
      }
    ],
    "30": [
      {
        "levelKey": "beginner",
        "order": 1,
        "title": "SaaS Admin Dashboard Password Auditor",
        "summary": "SaaS administrators need to identify weak passwords in administrator accounts to reduce the risk of unauthorized access. The student builds a local password-audit script that checks synthetic admin account records against defined password security rules and produces an audit report.",
        "skills": [
          "Python",
          "Linux command line"
        ],
        "requirementsCount": "4 requirements"
      },
      {
        "levelKey": "intermediate",
        "order": 2,
        "title": "Payments Merchant Portal Security Remediation",
        "summary": "Payment operations teams need to protect merchant portals from vulnerabilities that could expose transaction information or allow unauthorized actions. The student builds a locally developed, intentionally vulnerable merchant portal and a corrected version, demonstrating how security flaws are identified and remediated.",
        "skills": [
          "Python",
          "Linux command line",
          "Node.js + Express (locally developed vulnerable application)"
        ],
        "requirementsCount": "5 requirements"
      }
    ],
    "45": [
      {
        "levelKey": "beginner",
        "order": 1,
        "title": "Internet Banking Access Log Auditor",
        "summary": "Banking security analysts need quick command-line utilities to inspect authentication logs for suspicious activity before threats escalate. Build a local log-auditing script that parses synthetic internet banking access logs, counts failed logins and unusual events, and writes a structured audit summary.",
        "skills": [
          "Python",
          "Linux command line"
        ],
        "requirementsCount": "4 requirements"
      },
      {
        "levelKey": "intermediate",
        "order": 2,
        "title": "SaaS Admin Dashboard Vulnerability Remediation",
        "summary": "SaaS engineering teams must detect and eliminate common injection, access-control and output-encoding flaws in internal admin dashboards before production release. Build a locally developed vulnerable SaaS Admin Dashboard alongside its remediated counterpart and document every identified flaw and fix.",
        "skills": [
          "Python",
          "Linux command line",
          "Node.js + Express (locally developed vulnerable demonstration application)"
        ],
        "requirementsCount": "5 requirements"
      },
      {
        "levelKey": "advanced",
        "order": 3,
        "title": "Payments Merchant Portal Detection Automation",
        "summary": "Payment platform security teams need automated log-detection scripts to catch credential stuffing, API abuse and high-risk refund bursts across merchant portals. Build a local detection-automation pipeline that evaluates synthetic merchant portal logs against explicit rules and thresholds and generates prioritized alert reports.",
        "skills": [
          "Python",
          "Linux command line",
          "log analysis",
          "detection automation"
        ],
        "requirementsCount": "6 requirements"
      }
    ],
    "60": [
      {
        "levelKey": "beginner",
        "order": 1,
        "title": "Payments Merchant Portal Log Auditor",
        "summary": "Payments security analysts need lightweight command-line scripts to inspect merchant portal transaction logs for refund spikes and suspicious void activity. Build a local log-auditing script that parses synthetic merchant payment-event logs, skips malformed lines and outputs a risk-tier audit summary.",
        "skills": [
          "Python",
          "Linux command line"
        ],
        "requirementsCount": "4 requirements"
      },
      {
        "levelKey": "intermediate",
        "order": 2,
        "title": "Cloud File-Sharing Portal Vulnerability Remediation",
        "summary": "Security engineers maintaining file-sharing portals must eliminate injection, path-traversal and access-control defects before customer data is exposed. Build a locally developed vulnerable Cloud File-Sharing Portal alongside its remediated version and document every flaw and fix.",
        "skills": [
          "Python",
          "Linux command line",
          "Node.js + Express (locally developed vulnerable demonstration application)"
        ],
        "requirementsCount": "5 requirements"
      },
      {
        "levelKey": "advanced",
        "order": 3,
        "title": "HR Portal Log Detection Automation",
        "summary": "Security operations teams protecting HR employee portals need automated scripts that turn raw local access logs into actionable alert summaries using clear detection rules. Build a local detection automation script that evaluates synthetic HR portal logs against defined thresholds and outputs structured alerts.",
        "skills": [
          "Python",
          "Linux command line",
          "log analysis",
          "detection automation"
        ],
        "requirementsCount": "6 requirements"
      }
    ],
    "90": [
      {
        "levelKey": "beginner",
        "order": 1,
        "title": "Cloud File-Sharing Portal Audit Script",
        "summary": "Administrators of small file-sharing portals often miss weak credentials and suspicious sign-in failures buried inside raw access logs. Build a local command-line audit script that analyzes synthetic passwords and portal authentication logs to generate a structured security report.",
        "skills": [
          "Python",
          "Linux command line"
        ],
        "requirementsCount": "4 requirements"
      },
      {
        "levelKey": "intermediate",
        "order": 2,
        "title": "Vulnerable HR Portal Remediation Project",
        "summary": "Internal HR portals holding employee records expose severe risk when built with insecure queries, weak passwords or missing access checks. Create a locally developed vulnerable HR Employee Portal alongside a remediated version and a complete vulnerability report documenting every flaw and fix.",
        "skills": [
          "Python",
          "Linux command line",
          "Node.js + Express (local demonstration app)"
        ],
        "requirementsCount": "5 requirements"
      },
      {
        "levelKey": "advanced",
        "order": 3,
        "title": "Online Retail Security Log Detector",
        "summary": "Online retail platforms generate continuous authentication, checkout and administrative logs that hide automated attacks when reviewed manually. Build a local log-analysis and detection automation pipeline that identifies attack patterns against explicit rules and emits structured alerts.",
        "skills": [
          "Python",
          "Linux command line",
          "automated log detection"
        ],
        "requirementsCount": "6 requirements"
      },
      {
        "levelKey": "advanced-plus",
        "order": 4,
        "title": "Internet Banking Static Security Triage",
        "summary": "Security teams supporting banking portals must catch insecure code patterns and vulnerable third-party packages before software reaches production. Build a local Internet Banking demo application, run static analysis and dependency auditing tools, remediate priority findings and publish a structured triage report.",
        "skills": [
          "Python",
          "Linux command line",
          "Node.js + Express (local demonstration app)",
          "static analysis",
          "dependency audit",
          "triage report"
        ],
        "requirementsCount": "7 requirements"
      }
    ],
    "180": [
      {
        "levelKey": "beginner",
        "order": 1,
        "title": "HR Employee Portal Log Audit Script",
        "summary": "HR operations teams reviewing portal access logs manually miss repeated failed logins, off-hours access and weak password patterns. Build a local command-line audit script for synthetic HR Employee Portal logs that parses entries, applies detection rules and writes a structured findings summary.",
        "skills": [
          "Python",
          "Linux command line"
        ],
        "requirementsCount": "4 requirements"
      },
      {
        "levelKey": "intermediate",
        "order": 2,
        "title": "Online Retail Platform Vulnerability Remediation",
        "summary": "Small e-commerce teams often ship web portals containing injection, broken authentication and unsafe output vulnerabilities without documenting fixes. Build a locally developed Online Retail Platform demonstration in both vulnerable and remediated versions, accompanied by a structured report cataloging every flaw and fix.",
        "skills": [
          "Python",
          "Node.js + Express (locally developed vulnerable app)",
          "security remediation"
        ],
        "requirementsCount": "5 requirements"
      },
      {
        "levelKey": "advanced",
        "order": 3,
        "title": "Internet Banking Log Detection Automation",
        "summary": "Security analysts monitoring banking portals need automated alert scripts rather than manual spreadsheet reviews to spot brute-force attempts and anomalous transfers. Build a local log analysis and detection automation tool for synthetic Internet Banking Portal logs implementing configurable rules, thresholds and alert summaries.",
        "skills": [
          "Python",
          "Linux command line",
          "log analysis",
          "detection automation"
        ],
        "requirementsCount": "6 requirements"
      },
      {
        "levelKey": "advanced-plus",
        "order": 4,
        "title": "SaaS Admin Dashboard Security Audit Pipeline",
        "summary": "Product teams adding features to admin dashboards routinely overlook insecure code patterns and vulnerable third-party dependencies before release. Build a local SaaS Admin Dashboard demonstration paired with automated static analysis, dependency auditing, committed scan outputs and a prioritized triage report.",
        "skills": [
          "Python",
          "Node.js + Express (locally developed demo app)",
          "static analysis",
          "dependency audit",
          "triage report"
        ],
        "requirementsCount": "7 requirements"
      },
      {
        "levelKey": "expert",
        "order": 5,
        "title": "Payments Merchant Portal Threat Model & Hardening",
        "summary": "Payment teams releasing merchant dashboards without structured threat modeling leave payout changes, webhook handlers and API keys exposed to architectural attacks. Build a local Payments Merchant Portal service accompanied by a data-flow diagram, STRIDE threat model table and implemented secure-design mitigations.",
        "skills": [
          "Python",
          "Node.js + Express (locally developed service)",
          "log analysis",
          "static analysis",
          "dependency audit",
          "threat model (DFD + STRIDE)",
          "mitigation fixes"
        ],
        "requirementsCount": "8 requirements"
      },
      {
        "levelKey": "capstone",
        "order": 6,
        "title": "Cloud File-Sharing Portal Security Assessment",
        "summary": "Organizations deploying internal file-sharing portals risk path traversal, broken share permissions and leaked tokens unless every security layer is verified systematically. Build a local Cloud File-Sharing Portal alongside a complete security assessment combining threat modeling, static and dependency audits, remediation fixes, automated regression tests and a final report.",
        "skills": [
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
        "requirementsCount": "9 requirements"
      }
    ]
  },
  "mobile-development": {
    "15": [
      {
        "levelKey": "beginner",
        "order": 1,
        "title": "Fitness & Wellness Daily Tracker",
        "summary": "Individuals who want to monitor their daily fitness and wellness activities need a simple way to record and review their progress. Students build a single-screen mobile tracker that lets users record daily activity details, view their saved entries and track basic wellness progress using local application state.",
        "skills": [
          "React Native + Expo or Flutter",
          "local state"
        ],
        "requirementsCount": "4 requirements"
      },
      {
        "levelKey": "intermediate",
        "order": 2,
        "title": "Delivery Tracker Mobile Application",
        "summary": "Delivery customers and delivery coordinators need a convenient way to check shipment progress and estimated arrival information. Students build a multi-screen delivery tracking application with navigation between delivery listings and details, retrieving delivery information from a free public API.",
        "skills": [
          "React Native + Expo or Flutter",
          "local state",
          "multiple screens with navigation",
          "API data"
        ],
        "requirementsCount": "5 requirements"
      }
    ],
    "30": [
      {
        "levelKey": "beginner",
        "order": 1,
        "title": "Field Service Appointment Scheduler",
        "summary": "Field service coordinators need a simple way to organize upcoming service visits. The student builds a single-screen Field Service Scheduler that manages service appointment records using local application state.",
        "skills": [
          "React Native + Expo or Flutter",
          "local state"
        ],
        "requirementsCount": "4 requirements"
      },
      {
        "levelKey": "intermediate",
        "order": 2,
        "title": "Team Messaging Application",
        "summary": "Teams need a simple way to exchange updates and coordinate their daily work. The student builds a multi-screen Team Messaging application with conversation navigation and message data retrieved from a free public API.",
        "skills": [
          "React Native + Expo or Flutter",
          "local state",
          "multiple screens with navigation",
          "API data"
        ],
        "requirementsCount": "5 requirements"
      }
    ],
    "45": [
      {
        "levelKey": "beginner",
        "order": 1,
        "title": "Delivery Tracker Single-Screen Mobile App",
        "summary": "Independent couriers need a quick mobile log to capture delivery drops and review total completed packages during a shift. Build a single-screen mobile Delivery Tracker application that records delivery entries in local state and displays live summary counts.",
        "skills": [
          "React Native + Expo or Flutter",
          "local state"
        ],
        "requirementsCount": "4 requirements"
      },
      {
        "levelKey": "intermediate",
        "order": 2,
        "title": "Field Service Scheduler Mobile App",
        "summary": "Field technicians need a mobile schedule viewer to browse assigned service jobs and inspect site details while moving between customer locations. Build a multi-screen Field Service Scheduler mobile application with screen navigation and job listings retrieved from a free public API.",
        "skills": [
          "React Native + Expo or Flutter",
          "local state",
          "multiple screens with navigation",
          "API data"
        ],
        "requirementsCount": "5 requirements"
      },
      {
        "levelKey": "advanced",
        "order": 3,
        "title": "Team Messaging Mobile App with Storage",
        "summary": "Distributed project teams need a mobile messaging client that remembers signed-in sessions, organizes channel conversations and preserves message history across app restarts. Build a multi-screen Team Messaging mobile application featuring login flow, centralized state management and local persistence.",
        "skills": [
          "React Native + Expo or Flutter",
          "local state",
          "multiple screens with navigation",
          "API data",
          "local storage",
          "state management",
          "login flow"
        ],
        "requirementsCount": "6 requirements"
      }
    ],
    "60": [
      {
        "levelKey": "beginner",
        "order": 1,
        "title": "Team Messaging Single-Screen Mobile App",
        "summary": "Small project teams need a quick mobile scratchpad to post, categorize and clear short status messages without setting up external accounts. Build a single-screen Team Messaging mobile app that manages message records entirely in local component state.",
        "skills": [
          "React Native + Expo",
          "local state"
        ],
        "requirementsCount": "4 requirements"
      },
      {
        "levelKey": "intermediate",
        "order": 2,
        "title": "Healthcare Appointments Multi-Screen Mobile App",
        "summary": "Patients scheduling routine checkups need a mobile experience to browse available clinics, inspect practitioner schedules and review appointment details across multiple screens. Build a multi-screen Healthcare Appointments mobile app connected to a free public API with full navigation.",
        "skills": [
          "React Native + Expo",
          "local state",
          "multiple screens with navigation",
          "API data"
        ],
        "requirementsCount": "5 requirements"
      },
      {
        "levelKey": "advanced",
        "order": 3,
        "title": "Expense Reporting Authenticated Mobile App",
        "summary": "Field employees submitting travel receipts need a mobile app that keeps their session active, manages expense records consistently and retains entries across restarts. Build an Expense Reporting mobile app with a login flow, centralized state management and local device storage.",
        "skills": [
          "React Native + Expo",
          "local state",
          "multiple screens with navigation",
          "API data",
          "local storage",
          "state management",
          "login flow"
        ],
        "requirementsCount": "6 requirements"
      }
    ],
    "90": [
      {
        "levelKey": "beginner",
        "order": 1,
        "title": "Healthcare Appointments Single-Screen App",
        "summary": "Patients visiting small clinics often forget upcoming appointment times when tracking bookings across text messages and paper cards. Build a single-screen Healthcare Appointments mobile app managing appointment items in local component state with no backend or multi-screen routing.",
        "skills": [
          "React Native + Expo",
          "local state"
        ],
        "requirementsCount": "4 requirements"
      },
      {
        "levelKey": "intermediate",
        "order": 2,
        "title": "Expense Reporting Multi-Screen Mobile App",
        "summary": "Travelling employees need a quick mobile workflow to browse submitted expenses, inspect category summaries and review details on the move. Build a multi-screen Expense Reporting mobile app with navigation and data fetched from a free public API or documented local mock endpoint.",
        "skills": [
          "React Native + Expo",
          "multi-screen navigation",
          "API data fetching"
        ],
        "requirementsCount": "5 requirements"
      },
      {
        "levelKey": "advanced",
        "order": 3,
        "title": "Fitness & Wellness Tracker Mobile App",
        "summary": "Health-conscious users lose workout history when mobile apps drop sessions on restart or fail to separate logged-in profiles. Build a Fitness & Wellness Tracker mobile app with a login flow, centralized state management, multi-screen navigation and persistent local storage.",
        "skills": [
          "React Native + Expo",
          "local state",
          "multi-screen navigation",
          "API data fetching",
          "local storage",
          "state management",
          "login flow"
        ],
        "requirementsCount": "6 requirements"
      },
      {
        "levelKey": "advanced-plus",
        "order": 4,
        "title": "Offline-Ready Delivery Tracker Mobile App",
        "summary": "Couriers operating in low-signal neighborhoods cannot afford lost proof-of-delivery updates when mobile connections drop mid-route. Build a Delivery Tracker mobile app featuring local storage, login flow, an offline action queue with retry logic, network-status detection and camera or location capture.",
        "skills": [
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
        "requirementsCount": "7 requirements"
      }
    ],
    "180": [
      {
        "levelKey": "beginner",
        "order": 1,
        "title": "Expense Reporting Single-Screen App",
        "summary": "Employees tracking small out-of-pocket expenses on the go often forget receipts and totals before submitting reimbursement claims. Build a single-screen mobile Expense Reporting app using local component state that lets users add, view, edit and delete individual expense records without any backend or external storage.",
        "skills": [
          "React Native + Expo",
          "local state"
        ],
        "requirementsCount": "4 requirements"
      },
      {
        "levelKey": "intermediate",
        "order": 2,
        "title": "Fitness and Wellness Multi-Screen Tracker",
        "summary": "Everyday fitness enthusiasts lose track of workouts and hydration goals when exercises and reference tips live in separate places. Build a multi-screen mobile Fitness & Wellness Tracker with screen navigation, workout logging and live wellness reference data fetched from one free public API.",
        "skills": [
          "React Native + Expo",
          "local state",
          "multiple screens with navigation",
          "API data"
        ],
        "requirementsCount": "5 requirements"
      },
      {
        "levelKey": "advanced",
        "order": 3,
        "title": "Delivery Tracker Mobile App",
        "summary": "Couriers and recipients need mobile apps that remember login state, fetch delivery data, persist stop updates locally and stay organized across multiple views. Build a mobile Delivery Tracker featuring login, public API fetching, centralized state, local storage and multi-screen stop tracking.",
        "skills": [
          "React Native + Expo",
          "multiple screens with navigation",
          "API data",
          "local storage",
          "local state",
          "state management",
          "login flow"
        ],
        "requirementsCount": "6 requirements"
      },
      {
        "levelKey": "advanced-plus",
        "order": 4,
        "title": "Field Service Offline-First Scheduler",
        "summary": "Field technicians repairing equipment inside basements and remote sites lose job updates whenever mobile connectivity drops mid-visit. Build a mobile Field Service Scheduler with login, persistent local storage, network-status detection, an offline action queue with retry logic and a camera or location capture feature.",
        "skills": [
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
        "requirementsCount": "7 requirements"
      },
      {
        "levelKey": "expert",
        "order": 5,
        "title": "Real-Time Team Messaging Mobile App",
        "summary": "Distributed project teams rely on responsive messaging apps that protect auth tokens, deliver live messages and notify members immediately when channels update. Build a mobile Team Messaging app featuring secure token storage, offline queueing, real-time channel updates and local notification alerts.",
        "skills": [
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
        "requirementsCount": "8 requirements"
      },
      {
        "levelKey": "capstone",
        "order": 6,
        "title": "Healthcare Appointments Full Mobile Platform",
        "summary": "Patients scheduling clinic visits expect reliable mobile apps with secure sign-in, offline access to booked visits, timely reminders and verified backend integration. Build a complete Healthcare Appointments mobile platform connected to a local companion backend with tests, notifications, real-time status updates and release build configuration.",
        "skills": [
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
        "requirementsCount": "9 requirements"
      }
    ]
  },
  "devops": {
    "15": [
      {
        "levelKey": "beginner",
        "order": 1,
        "title": "Inventory Service Containerization",
        "summary": "Small business inventory teams need a consistent way to package and run a basic inventory application across development environments. Students build a simple Inventory Service application that displays a predefined set of synthetic inventory items and package it as a containerized application.",
        "skills": [
          "Docker"
        ],
        "requirementsCount": "4 requirements"
      },
      {
        "levelKey": "intermediate",
        "order": 2,
        "title": "Invoice Service CI Pipeline",
        "summary": "Development teams maintaining invoice services need an automated process to check application changes before integrating them into the project. Students build an Invoice Service application and configure a continuous integration pipeline that performs linting, automated tests and application build checks whenever code changes are submitted.",
        "skills": [
          "Docker",
          "Docker Compose",
          "GitHub Actions",
          "linting",
          "automated testing",
          "application build"
        ],
        "requirementsCount": "5 requirements"
      }
    ],
    "30": [
      {
        "levelKey": "beginner",
        "order": 1,
        "title": "Learning Platform Containerization",
        "summary": "Developers need a consistent way to package learning platform applications for local use. The student creates a learning platform application independently and containerizes it with configuration that defines its runtime environment, dependencies and startup instructions.",
        "skills": [
          "Docker"
        ],
        "requirementsCount": "4 requirements"
      },
      {
        "levelKey": "intermediate",
        "order": 2,
        "title": "Ticketing Service CI Pipeline",
        "summary": "Development teams need a repeatable process to check application changes before integrating them into a ticketing service. The student develops an independent ticketing service application and creates a continuous integration pipeline that runs linting, tests and build stages whenever code changes are pushed or a pull request is opened.",
        "skills": [
          "Docker",
          "Docker Compose",
          "GitHub Actions",
          "CI pipeline (lint, test, build)"
        ],
        "requirementsCount": "5 requirements"
      }
    ],
    "45": [
      {
        "levelKey": "beginner",
        "order": 1,
        "title": "Invoice Service Containerized Application",
        "summary": "Finance engineering teams need repeatable local environments so an invoice service runs identically on every developer laptop. Build a small synthetic Invoice Service application and package it inside a container image with documented build and run instructions.",
        "skills": [
          "Docker"
        ],
        "requirementsCount": "4 requirements"
      },
      {
        "levelKey": "intermediate",
        "order": 2,
        "title": "Learning Platform Automated CI Pipeline",
        "summary": "Development teams maintaining learning platforms need automated checks on every commit to prevent broken code and style regressions from merging. Build a synthetic Learning Platform service, define local container orchestration and configure a continuous integration pipeline covering linting, testing and build stages.",
        "skills": [
          "Docker",
          "Docker Compose",
          "GitHub Actions pipeline (lint, test, build)"
        ],
        "requirementsCount": "5 requirements"
      },
      {
        "levelKey": "advanced",
        "order": 3,
        "title": "Ticketing Service Local Infrastructure Automation",
        "summary": "Platform teams supporting event ticketing services need reproducible infrastructure definitions instead of manual container setup commands. Build a synthetic Ticketing Service with CI validation and define local container infrastructure using infrastructure-as-code plus an automated local deployment script.",
        "skills": [
          "Docker",
          "Docker Compose",
          "GitHub Actions pipeline (lint, test, build)",
          "Terraform (Docker provider) on local Docker",
          "automated deploy"
        ],
        "requirementsCount": "6 requirements"
      }
    ],
    "60": [
      {
        "levelKey": "beginner",
        "order": 1,
        "title": "Ticketing Service Containerized Local Application",
        "summary": "Event engineering teams need repeatable local runtime environments so a ticketing service behaves identically across every developer laptop. Build a small synthetic Ticketing Service application and package it inside a container image with documented build and run instructions.",
        "skills": [
          "Docker"
        ],
        "requirementsCount": "4 requirements"
      },
      {
        "levelKey": "intermediate",
        "order": 2,
        "title": "Store Service Automated CI Pipeline",
        "summary": "E-commerce development teams need automated checks on every commit to prevent broken code and container configuration regressions from merging. Build a synthetic Store Service, define local container orchestration and configure a continuous integration pipeline covering linting, testing and build stages.",
        "skills": [
          "Docker",
          "Docker Compose",
          "GitHub Actions pipeline (lint, test, build)"
        ],
        "requirementsCount": "5 requirements"
      },
      {
        "levelKey": "advanced",
        "order": 3,
        "title": "Booking Service Local IaC Deployment",
        "summary": "Platform engineering teams managing booking services need declarative local infrastructure definitions so containers, networks and volumes can be provisioned repeatably without manual steps. Build a synthetic Booking Service deployed through local infrastructure-as-code definitions and an automated deployment script.",
        "skills": [
          "Docker",
          "Docker Compose",
          "GitHub Actions pipeline (lint, test, build)",
          "Terraform (Docker provider) on local Docker",
          "automated deploy"
        ],
        "requirementsCount": "6 requirements"
      }
    ],
    "90": [
      {
        "levelKey": "beginner",
        "order": 1,
        "title": "Containerized Online Store Service",
        "summary": "Developers shipping an online store service frequently encounter inconsistent runtime versions across laptops and testing environments. Containerize a student-built Store Service locally with a reproducible container image configuration, health endpoint and documented run commands without any cloud account.",
        "skills": [
          "Docker"
        ],
        "requirementsCount": "4 requirements"
      },
      {
        "levelKey": "intermediate",
        "order": 2,
        "title": "Automated CI Pipeline for Booking Service",
        "summary": "Teams maintaining a booking API risk broken releases when code formatting, unit tests and container builds are checked only on individual laptops. Create a containerized Booking Service orchestrated locally with an automated continuous integration pipeline covering lint, test and build stages.",
        "skills": [
          "Docker",
          "Docker Compose",
          "GitHub Actions",
          "linting",
          "automated testing",
          "application build"
        ],
        "requirementsCount": "5 requirements"
      },
      {
        "levelKey": "advanced",
        "order": 3,
        "title": "Local IaC Inventory Service Deployment",
        "summary": "Manual container commands lead to configuration drift across networks, storage volumes and environment variables for an inventory service. Build a containerized Inventory Service managed with local infrastructure-as-code definitions, a CI pipeline and an automated local deploy script requiring no cloud account.",
        "skills": [
          "Docker",
          "Docker Compose",
          "GitHub Actions",
          "Terraform (local container provider)",
          "automated deploy"
        ],
        "requirementsCount": "6 requirements"
      },
      {
        "levelKey": "advanced-plus",
        "order": 4,
        "title": "Secure CI/CD & IaC Invoice Service",
        "summary": "Invoice services handling sensitive financial records cannot risk leaked secrets, misconfigured environments or unpatched container vulnerabilities reaching deployment. Build a locally deployed Invoice Service with infrastructure-as-code, environment-specific configurations, secrets handling and automated container image vulnerability scanning in CI.",
        "skills": [
          "Docker",
          "Docker Compose",
          "GitHub Actions",
          "Terraform (local container provider)",
          "secrets handling",
          "environment-specific configs",
          "image vulnerability scan in CI"
        ],
        "requirementsCount": "7 requirements"
      }
    ],
    "180": [
      {
        "levelKey": "beginner",
        "order": 1,
        "title": "Containerized Appointment Booking Service",
        "summary": "Developers handing off a booking service often hit mismatched runtime versions and missing dependency errors on teammate laptops. Build a minimal synthetic Appointment Booking web service and containerize it locally so anyone can build, configure and run the service reproducibly without cloud accounts.",
        "skills": [
          "Docker"
        ],
        "requirementsCount": "4 requirements"
      },
      {
        "levelKey": "intermediate",
        "order": 2,
        "title": "Inventory Service Compose and CI Pipeline",
        "summary": "Teams maintaining containerized inventory services risk shipping broken builds when linting, testing and image compilation happen only on individual laptops. Build a local multi-container Inventory Service setup paired with an automated continuous integration workflow validating lint, tests and container builds.",
        "skills": [
          "Docker",
          "Docker Compose",
          "GitHub Actions pipeline (lint, test, build)"
        ],
        "requirementsCount": "5 requirements"
      },
      {
        "levelKey": "advanced",
        "order": 3,
        "title": "Invoice Service Local Infrastructure as Code",
        "summary": "Manual container setup commands drift across developer machines and make recreating local invoice service environments error-prone. Build a local Invoice Service deployment combining container orchestration, CI verification and declarative Infrastructure as Code provisioning local container networks, volumes and services without cloud credentials.",
        "skills": [
          "Docker",
          "Docker Compose",
          "GitHub Actions pipeline (lint, test, build)",
          "Terraform (Docker provider on local Docker)",
          "automated deploy"
        ],
        "requirementsCount": "6 requirements"
      },
      {
        "levelKey": "advanced-plus",
        "order": 4,
        "title": "Learning Platform Secure Local Delivery Pipeline",
        "summary": "Platforms moving from local dev to staging risk leaking credentials, mixing environment settings and deploying images with known high-severity vulnerabilities. Build a local Learning Platform delivery pipeline combining IaC, environment-specific configurations, secrets handling patterns and automated container image vulnerability scanning in CI.",
        "skills": [
          "Docker",
          "Docker Compose",
          "GitHub Actions pipeline (lint, test, build)",
          "Terraform (Docker provider on local Docker)",
          "automated deploy",
          "secrets handling",
          "environment-specific configs",
          "image vulnerability scan in CI"
        ],
        "requirementsCount": "7 requirements"
      },
      {
        "levelKey": "expert",
        "order": 5,
        "title": "Ticketing Service Zero-Downtime Local Deploy",
        "summary": "High-traffic ticketing services drop active requests when deployments stop old containers before new versions pass health checks. Build a local Ticketing Service delivery setup combining IaC, secrets handling, CI vulnerability scanning and a blue-green or rolling deployment script featuring health verification and automatic rollback.",
        "skills": [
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
        "requirementsCount": "8 requirements"
      },
      {
        "levelKey": "capstone",
        "order": 6,
        "title": "Online Store Full Local DevOps Platform",
        "summary": "Production-ready storefronts depend on cohesive pipelines uniting reproducible builds, security scanning, declarative infrastructure, safe rollbacks and live observability. Build a complete local DevOps platform for a synthetic Online Store Service integrating full CI/CD, local IaC, secrets handling, zero-downtime deploy with rollback and a local monitoring stack.",
        "skills": [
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
        "requirementsCount": "9 requirements"
      }
    ]
  }
};

export function getProgramProjects(
  slug: string,
  planDays: number
): ProgramProject[] | null {
  const byField = PROGRAM_PROJECTS[slug as FieldSlug];
  if (!byField) return null;
  const list = byField[planDays as PlanDays];
  if (!list || list.length === 0) return null;
  return list;
}
