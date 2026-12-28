export type InternshipCategoryKey = "build" | "data-ai" | "secure-operate";

export type FieldIconKey =
  | "full-stack"
  | "web-dev"
  | "data-science"
  | "ai-ml"
  | "agentic-ai"
  | "cybersecurity"
  | "mobile-dev"
  | "devops";

export interface InternshipField {
  number: string;
  name: string;
  slug: string;
  category: InternshipCategoryKey;
  description: string;
  focusAreas: [string, string, string, string];
  iconKey: FieldIconKey;
  /** Optional custom PNG path (e.g. "/images/fields/full-stack.png") */
  iconSrc?: string;
}

export const INTERNSHIP_FIELDS_COPY = {
  eyebrow: "INTERNSHIP FIELDS",
  headingPrefix:
    "Choose a field that matches your goals and build a project that proves your ",
  headingPill: "skills",
  intro:
    "Every internship is fully online and runs from 15 to 180 days. Choose your field and duration, then work through projects from Beginner to Capstone level, each assessed against clear requirements.",
  ctaLabel: "Browse all internships",
  ctaHref: "/internships",
} as const;

export const INTERNSHIP_FIELDS: InternshipField[] = [
  {
    number: "01",
    name: "Full Stack Development",
    slug: "full-stack-development",
    category: "build",
    description:
      "Build complete applications from start to finish: the interface people see, the server logic behind it and the database that stores the data. You will design, connect and deliver a working product.",
    focusAreas: ["Front end", "Back end", "Databases", "APIs"],
    iconKey: "full-stack",
  },
  {
    number: "02",
    name: "Web Development",
    slug: "web-development",
    category: "build",
    description:
      "Design and build fast, responsive websites with clean structure and polished interfaces. You will focus on how a site looks, behaves and performs across screens and devices.",
    focusAreas: [
      "Responsive design",
      "Accessibility",
      "Performance",
      "Interactivity",
    ],
    iconKey: "web-dev",
  },
  {
    number: "03",
    name: "Data Science & Analytics",
    slug: "data-science-analytics",
    category: "data-ai",
    description:
      "Collect, clean and analyse data of your own, then turn the numbers into clear findings. You will practise asking the right questions and communicating what the data shows.",
    focusAreas: ["Data cleaning", "Analysis", "Visualisation", "Insights"],
    iconKey: "data-science",
  },
  {
    number: "04",
    name: "AI & Machine Learning",
    slug: "ai-machine-learning",
    category: "data-ai",
    description:
      "Build and evaluate machine learning models that learn from data. You will prepare your data, train and test models, and explain how well they perform and why.",
    focusAreas: [
      "Data preparation",
      "Model training",
      "Evaluation",
      "Experimentation",
    ],
    iconKey: "ai-ml",
  },
  {
    number: "05",
    name: "Agentic AI",
    slug: "agentic-ai",
    category: "data-ai",
    description:
      "Build AI agents that plan steps, use tools and complete tasks on their own. You will design how an agent reasons, takes action and recovers when something goes wrong.",
    focusAreas: ["Agent design", "Tool use", "Workflows", "Reliability"],
    iconKey: "agentic-ai",
  },
  {
    number: "06",
    name: "Cybersecurity",
    slug: "cybersecurity",
    category: "secure-operate",
    description:
      "Learn to build more secure systems by understanding how they fail. You will find weaknesses in systems you build, apply protections and document how you fixed them.",
    focusAreas: [
      "Secure coding",
      "Vulnerabilities",
      "Authentication",
      "Threat thinking",
    ],
    iconKey: "cybersecurity",
  },
  {
    number: "07",
    name: "Mobile App Development",
    slug: "mobile-development",
    category: "build",
    description:
      "Design and build mobile applications with real features and clean structure. You will plan screens, manage data and deliver an app that works smoothly on a device.",
    focusAreas: [
      "App screens",
      "Navigation",
      "Data handling",
      "User experience",
    ],
    iconKey: "mobile-dev",
  },
  {
    number: "08",
    name: "DevOps",
    slug: "devops",
    category: "secure-operate",
    description:
      "Automate how software moves from code to a running product. You will set up building, testing and deployment workflows and keep the result reliable.",
    focusAreas: ["Automation", "CI/CD", "Containers", "Monitoring"],
    iconKey: "devops",
  },
];
