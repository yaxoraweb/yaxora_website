import { INTERNSHIP_TIERS, type InternshipTier } from "@/content/tiers";

export interface InternshipPlan {
  id: string;
  days: number;
  tier: string;
  priceInr: number;
  projects: number;
  paceDays: number;
  levelsCovered: InternshipTier[];
}

interface RawPlan {
  id: string;
  days: number;
  tier: string;
  priceInr: number;
  projects: number;
  paceDays: number;
}

const RAW_PLANS: RawPlan[] = [
  {
    id: "15-beginner",
    days: 15,
    tier: "Beginner",
    priceInr: 199,
    projects: 2,
    paceDays: 7,
  },
  {
    id: "30-intermediate",
    days: 30,
    tier: "Intermediate",
    priceInr: 399,
    projects: 2,
    paceDays: 15,
  },
  {
    id: "45-advanced",
    days: 45,
    tier: "Advanced",
    priceInr: 599,
    projects: 3,
    paceDays: 15,
  },
  {
    id: "60-advanced-plus",
    days: 60,
    tier: "Advanced+",
    priceInr: 799,
    projects: 3,
    paceDays: 20,
  },
  {
    id: "90-expert",
    days: 90,
    tier: "Expert",
    priceInr: 1199,
    projects: 4,
    paceDays: 22,
  },
  {
    id: "180-capstone",
    days: 180,
    tier: "Capstone",
    priceInr: 1999,
    projects: 6,
    paceDays: 30,
  },
];

export const INTERNSHIP_PLANS: InternshipPlan[] = RAW_PLANS.map((plan) => ({
  ...plan,
  levelsCovered: INTERNSHIP_TIERS.slice(0, plan.projects),
}));

export function formatInr(amount: number): string {
  return `₹${new Intl.NumberFormat("en-IN").format(amount)}`;
}
