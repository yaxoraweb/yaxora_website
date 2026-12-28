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
    15: [
      {
        levelKey: "beginner",
        order: 1,
        title: "Inventory Management System",
        summary:
          "Small businesses often struggle to track their product stock and maintain accurate inventory records. Build a full-stack Inventory Management System that allows users to add, view, update and delete product records through a web interface connected to a REST API and database.",
        skills: ["React", "Node.js + Express", "SQLite", "REST API"],
      },
      {
        levelKey: "intermediate",
        order: 2,
        title: "Invoice and Expense Management System",
        summary:
          "Small businesses and independent professionals often struggle to manage invoices, track expenses and keep financial records organised across different transactions. Build a full-stack Invoice and Expense Management System that allows registered users to create accounts, securely log in, manage their own invoices and record expenses, with all records stored separately for each user.",
        skills: [
          "React",
          "Node.js + Express",
          "SQLite",
          "REST API",
          "Authentication",
        ],
      },
    ],
    30: [
      {
        levelKey: "beginner",
        order: 1,
        title: "Learning Management Course Manager",
        summary:
          "Training coordinators and learning administrators need a simple way to manage course information. Build a Learning Management application that provides a course management interface, REST API and database persistence for creating, viewing, updating and deleting course records.",
        skills: ["React", "Node.js + Express", "SQLite", "REST API"],
      },
      {
        levelKey: "intermediate",
        order: 2,
        title: "Event Ticketing User Portal",
        summary:
          "Event attendees need a secure way to manage their ticket information without accessing other users' records. Build an Event Ticketing application with account registration, login and a personal ticket dashboard where each authenticated user can create and view their own event ticket records.",
        skills: [
          "React",
          "Node.js + Express",
          "SQLite",
          "REST API",
          "Authentication",
        ],
      },
    ],
  },
  "web-development": {
    15: [
      {
        levelKey: "beginner",
        order: 1,
        title: "SaaS Product Marketing Website",
        summary:
          "Small businesses and independent professionals need a clear way to understand SaaS products before choosing a subscription. Build a responsive SaaS product website that presents the product, its features, pricing plans and support information through a single marketing page.",
        skills: ["HTML", "CSS (responsive layout)", "JavaScript"],
      },
      {
        levelKey: "intermediate",
        order: 2,
        title: "Real Estate Property Listings Website",
        summary:
          "Property seekers and real estate agents need an interactive way to explore available properties and compare their details. Build a real estate listings website that retrieves property data from a free public API and lets visitors browse property cards, view property details and filter listings by location and property type.",
        skills: ["HTML", "CSS (responsive layout)", "JavaScript", "Public API"],
      },
    ],
    30: [
      {
        levelKey: "beginner",
        order: 1,
        title: "Online Course Catalogue Website",
        summary:
          "Students and professionals exploring learning opportunities need a clear way to browse available online courses. Build a responsive Online Course Catalogue website following a defined design specification, presenting course information through an organized page layout that adapts to different screen sizes.",
        skills: ["HTML", "CSS (responsive layout)", "JavaScript"],
      },
      {
        levelKey: "intermediate",
        order: 2,
        title: "Travel Guide Explorer Website",
        summary:
          "Travellers planning trips need a convenient way to discover destinations and explore travel information. Build an interactive Travel Guide website that retrieves destination information from a free public API and presents it through searchable destination listings and detailed information views.",
        skills: ["HTML", "CSS (responsive layout)", "JavaScript", "Public API"],
      },
    ],
  },
  "data-science-analytics": {
    15: [
      {
        levelKey: "beginner",
        order: 1,
        title: "Banking Loan Portfolio Data Analysis",
        summary:
          "Banking analysts need to understand the quality and composition of loan portfolios to support informed lending decisions. Build a data analysis project that prepares a banking loan portfolio dataset and produces descriptive statistics summarising its records and financial characteristics.",
        skills: ["Python", "pandas", "Jupyter"],
      },
      {
        levelKey: "intermediate",
        order: 2,
        title: "Retail Sales and Inventory Analysis",
        summary:
          "Retail business analysts need to understand sales patterns and inventory performance to support stock planning and business decisions. Build an exploratory data analysis project that examines a retail sales and inventory dataset, presents visual insights, and documents findings about sales activity and stock levels.",
        skills: ["Python", "pandas", "Jupyter", "matplotlib"],
      },
    ],
    30: [
      {
        levelKey: "beginner",
        order: 1,
        title: "Logistics Delivery Data Quality & Statistics",
        summary:
          "Logistics analysts need to identify data quality issues and understand basic delivery performance from operational records. Build a data analysis project that prepares a public logistics dataset by handling missing values or duplicate rows and produces descriptive statistics summarizing delivery performance.",
        skills: ["Python", "pandas", "Jupyter"],
      },
      {
        levelKey: "intermediate",
        order: 2,
        title: "E-commerce Customer Behaviour Analysis",
        summary:
          "E-commerce business analysts need to understand customer purchasing patterns and shopping behaviour to support business decisions. Build an exploratory data analysis project that examines a public e-commerce dataset, creates visual summaries of customer behaviour and presents written insights based on the findings.",
        skills: ["Python", "pandas", "Jupyter", "matplotlib"],
      },
    ],
  },
  "ai-machine-learning": {
    15: [
      {
        levelKey: "beginner",
        order: 1,
        title: "Customer Churn Prediction Model",
        summary:
          "Customer retention analysts need to identify customers who may discontinue a service. Build a basic machine learning model using customer churn data and produce a report showing the model's evaluation metrics.",
        skills: ["Python", "scikit-learn", "Jupyter"],
      },
      {
        levelKey: "intermediate",
        order: 2,
        title: "Loan Default Prediction Model",
        summary:
          "Lending risk analysts need to identify borrowers who may fail to repay their loans. Build a machine learning project that applies feature engineering and compares multiple classification models to predict loan default.",
        skills: [
          "Python",
          "scikit-learn",
          "Jupyter",
          "Feature Engineering",
        ],
      },
    ],
    30: [
      {
        levelKey: "beginner",
        order: 1,
        title: "Marketing Campaign Response Prediction Model",
        summary:
          "Marketing analysts need to identify which customers are likely to respond to promotional campaigns. Build a basic classification model using a public marketing campaign dataset and report its predictive performance through evaluation metrics.",
        skills: ["Python", "pandas", "scikit-learn", "Jupyter"],
      },
      {
        levelKey: "intermediate",
        order: 2,
        title: "Purchase Conversion Prediction Model",
        summary:
          "Marketing analysts need to predict which potential customers are likely to complete a purchase. Build a classification project that engineers useful features from a public purchase-conversion dataset, trains multiple models and compares their predictive performance.",
        skills: [
          "Python",
          "pandas",
          "scikit-learn",
          "Jupyter",
          "Feature Engineering",
        ],
      },
    ],
  },
  "agentic-ai": {
    15: [
      {
        levelKey: "beginner",
        order: 1,
        title: "Customer Support Triage Agent",
        summary:
          "Customer support teams need to classify incoming customer messages and direct them to the correct support category. Build a customer support triage agent that uses an LLM to generate structured JSON responses and validates every response against a predefined schema.",
        skills: ["Python", "Ollama", "Pydantic", "Structured JSON"],
      },
      {
        levelKey: "intermediate",
        order: 2,
        title: "Finance Operations Assistant Agent",
        summary:
          "Finance operations teams need support with routine invoice calculations and employee expense-policy queries. Build a finance operations assistant agent that uses an LLM to select and call two defined tools: an invoice total calculator and an expense policy lookup, then presents the returned information in its response.",
        skills: ["Python", "Ollama", "Pydantic", "Tool Calling"],
      },
    ],
    30: [
      {
        levelKey: "beginner",
        order: 1,
        title: "HR Policy Assistant",
        summary:
          "HR employees often spend time searching lengthy workplace policies to answer routine staff questions. Build an AI-powered HR Policy Assistant that accepts a question and produces a structured answer validated against a defined response schema, using HR policy information created with synthetic content.",
        skills: ["Python", "Ollama", "Pydantic", "Structured JSON"],
      },
      {
        levelKey: "intermediate",
        order: 2,
        title: "Sales Operations Assistant",
        summary:
          "Sales operations teams spend time retrieving order information and preparing basic sales summaries. Build an AI-powered Sales Operations Assistant that uses tool calling to look up individual order details and calculate sales summaries from synthetic business records.",
        skills: ["Python", "Ollama", "Pydantic", "Tool Calling"],
      },
    ],
  },
  cybersecurity: {
    15: [
      {
        levelKey: "beginner",
        order: 1,
        title: "Online Retail Password Security Auditor",
        summary:
          "Online retail security teams need to identify weak account passwords before they create security risks. Build a local password auditing script that checks synthetic retail account records against defined password-strength rules and produces an audit report without exposing the passwords.",
        skills: ["Python", "Linux CLI"],
      },
      {
        levelKey: "intermediate",
        order: 2,
        title: "Internet Banking Portal Security Remediation",
        summary:
          "Internet banking development teams need to identify and fix application vulnerabilities before deploying services that handle sensitive account information. Build a locally developed vulnerable banking portal, identify three specified security flaws, and create a corrected version that preserves the same account features while implementing visible security fixes.",
        skills: ["Python", "Linux CLI", "Node.js + Express"],
      },
    ],
    30: [
      {
        levelKey: "beginner",
        order: 1,
        title: "SaaS Admin Dashboard Password Auditor",
        summary:
          "SaaS administrators need to identify weak passwords in administrator accounts to reduce the risk of unauthorized access. Build a local password-audit script that checks synthetic admin account records against defined password security rules and produces an audit report.",
        skills: ["Python", "Linux CLI"],
      },
      {
        levelKey: "intermediate",
        order: 2,
        title: "Payments Merchant Portal Security Remediation",
        summary:
          "Payment operations teams need to protect merchant portals from vulnerabilities that could expose transaction information or allow unauthorized actions. Build a locally developed, intentionally vulnerable merchant portal and a corrected version, demonstrating how security flaws are identified and remediated.",
        skills: ["Python", "Linux CLI", "Node.js + Express"],
      },
    ],
  },
  "mobile-development": {
    15: [
      {
        levelKey: "beginner",
        order: 1,
        title: "Fitness & Wellness Daily Tracker",
        summary:
          "Individuals who want to monitor their daily fitness and wellness activities need a simple way to record and review their progress. Build a single-screen mobile tracker that lets users record daily activity details, view their saved entries and track basic wellness progress using local application state.",
        skills: ["React Native + Expo or Flutter", "Local State"],
      },
      {
        levelKey: "intermediate",
        order: 2,
        title: "Delivery Tracker Mobile Application",
        summary:
          "Delivery customers and delivery coordinators need a convenient way to check shipment progress and estimated arrival information. Build a multi-screen delivery tracking application with navigation between delivery listings and details, retrieving delivery information from a free public API.",
        skills: [
          "React Native + Expo or Flutter",
          "Navigation",
          "Public API",
        ],
      },
    ],
    30: [
      {
        levelKey: "beginner",
        order: 1,
        title: "Field Service Appointment Scheduler",
        summary:
          "Field service coordinators need a simple way to organize upcoming service visits. Build a single-screen Field Service Scheduler that manages service appointment records using local application state.",
        skills: ["React Native + Expo or Flutter", "Local State"],
      },
      {
        levelKey: "intermediate",
        order: 2,
        title: "Team Messaging Application",
        summary:
          "Teams need a simple way to exchange updates and coordinate their daily work. Build a multi-screen Team Messaging application with conversation navigation and message data retrieved from a free public API.",
        skills: [
          "React Native + Expo or Flutter",
          "Navigation",
          "Public API",
        ],
      },
    ],
  },
  devops: {
    15: [
      {
        levelKey: "beginner",
        order: 1,
        title: "Inventory Service Containerization",
        summary:
          "Small business inventory teams need a consistent way to package and run a basic inventory application across development environments. Build a simple Inventory Service application that displays a predefined set of synthetic inventory items and package it as a containerized application.",
        skills: ["Docker"],
      },
      {
        levelKey: "intermediate",
        order: 2,
        title: "Invoice Service CI Pipeline",
        summary:
          "Development teams maintaining invoice services need an automated process to check application changes before integrating them into the project. Build an Invoice Service application and configure a continuous integration pipeline that performs linting, automated tests and application build checks whenever code changes are submitted.",
        skills: ["Docker", "Docker Compose", "GitHub Actions"],
      },
    ],
    30: [
      {
        levelKey: "beginner",
        order: 1,
        title: "Learning Platform Containerization",
        summary:
          "Developers need a consistent way to package learning platform applications for local use. Create a learning platform application independently and containerize it with configuration that defines its runtime environment, dependencies and startup instructions.",
        skills: ["Docker"],
      },
      {
        levelKey: "intermediate",
        order: 2,
        title: "Ticketing Service CI Pipeline",
        summary:
          "Development teams need a repeatable process to check application changes before integrating them into a ticketing service. Develop an independent ticketing service application and create a continuous integration pipeline that runs linting, tests and build stages whenever code changes are pushed or a pull request is opened.",
        skills: ["Docker", "Docker Compose", "GitHub Actions"],
      },
    ],
  },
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
