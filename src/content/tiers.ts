export interface InternshipTier {
  order: number;
  name: string;
  description: string;
  conceptsCombined: string;
  requirementsCount: string;
}

export const INTERNSHIP_TIERS: InternshipTier[] = [
  {
    order: 1,
    name: "Beginner",
    description:
      "Core concepts and a single, well-defined project. No prior experience needed.",
    conceptsCombined: "1 core concept",
    requirementsCount: "3–4",
  },
  {
    order: 2,
    name: "Intermediate",
    description:
      "Combine several concepts into a more complete project with more requirements.",
    conceptsCombined: "2–3 concepts",
    requirementsCount: "4–6",
  },
  {
    order: 3,
    name: "Advanced",
    description:
      "Design decisions, edge cases and quality matter. Expect independent problem-solving.",
    conceptsCombined: "3–4 concepts + integration",
    requirementsCount: "6–8",
  },
  {
    order: 4,
    name: "Advanced+",
    description:
      "Larger scope, more demanding requirements and higher quality standards.",
    conceptsCombined: "3–4 concepts + edge cases",
    requirementsCount: "6–8",
  },
  {
    order: 5,
    name: "Expert",
    description:
      "Complex, multi-part projects that need real architectural thinking.",
    conceptsCombined: "4+ concepts + architecture",
    requirementsCount: "7–9",
  },
  {
    order: 6,
    name: "Capstone",
    description:
      "Your most demanding project. Bring everything together into one portfolio-grade piece.",
    conceptsCombined: "4+ concepts, full integration",
    requirementsCount: "8–10",
  },
];
