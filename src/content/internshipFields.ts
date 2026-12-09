import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  Bot,
  BrainCircuit,
  Globe,
  Layers,
  ShieldCheck,
  Smartphone,
  Terminal,
} from "lucide-react";

export interface InternshipField {
  number: string;
  name: string;
  slug: string;
  description: string;
  icon: LucideIcon;
}

export const INTERNSHIP_FIELDS_COPY = {
  eyebrow: "INTERNSHIP FIELDS",
  headingPrefix: "Choose a field and start ",
  headingPill: "building",
  intro: "Fully online, from 15 to 180 days. Beginner to Capstone.",
  ctaLabel: "Browse all internships",
  ctaHref: "/internships",
} as const;

export const INTERNSHIP_FIELDS: InternshipField[] = [
  {
    number: "01",
    name: "Full Stack Development",
    slug: "full-stack-development",
    description:
      "Build complete applications across the front end, back end and database.",
    icon: Layers,
  },
  {
    number: "02",
    name: "Web Development",
    slug: "web-development",
    description:
      "Craft fast, responsive websites and polished front-end experiences.",
    icon: Globe,
  },
  {
    number: "03",
    name: "Data Science & Analytics",
    slug: "data-science-analytics",
    description:
      "Turn raw data into analysis, insight and clear findings.",
    icon: BarChart3,
  },
  {
    number: "04",
    name: "AI & Machine Learning",
    slug: "ai-machine-learning",
    description: "Build and evaluate models that learn from data.",
    icon: BrainCircuit,
  },
  {
    number: "05",
    name: "Agentic AI",
    slug: "agentic-ai",
    description: "Build AI agents that plan, use tools and complete tasks.",
    icon: Bot,
  },
  {
    number: "06",
    name: "Cybersecurity",
    slug: "cybersecurity",
    description:
      "Build secure systems and learn to find and fix vulnerabilities.",
    icon: ShieldCheck,
  },
  {
    number: "07",
    name: "Mobile Development",
    slug: "mobile-development",
    description: "Design and build mobile applications with real features.",
    icon: Smartphone,
  },
  {
    number: "08",
    name: "DevOps",
    slug: "devops",
    description: "Automate how software is built, tested, deployed and run.",
    icon: Terminal,
  },
];
