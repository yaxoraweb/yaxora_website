export type HowItWorksDiagramKey =
  | "explore"
  | "build"
  | "submit"
  | "assess"
  | "certify";

export interface HowItWorksStep {
  number: string;
  stepLabel: string;
  title: string;
  text: string;
  diagramKey: HowItWorksDiagramKey;
  bgColor: string;
  textColor: string;
  restAngle: number;
  restY: number;
}

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    number: "01",
    stepLabel: "Step #1",
    title: "Explore & choose",
    text: "Choose a field that interests you, select your internship duration, and confirm your program.",
    diagramKey: "explore",
    bgColor: "#FFE4D8",
    textColor: "#222222",
    restAngle: -4,
    restY: 14,
  },
  {
    number: "02",
    stepLabel: "Step #2",
    title: "Build independently",
    text: "Clone your starter repository and build your project at your own pace within your program duration.",
    diagramKey: "build",
    bgColor: "#FFFFFF",
    textColor: "#222222",
    restAngle: 2.5,
    restY: 0,
  },
  {
    number: "03",
    stepLabel: "Step #3",
    title: "Submit on GitHub",
    text: "Push your completed project to your public GitHub repository and submit its URL for assessment.",
    diagramKey: "submit",
    bgColor: "#5468C4",
    textColor: "#FFFFFF",
    restAngle: -1.5,
    restY: 10,
  },
  {
    number: "04",
    stepLabel: "Step #4",
    title: "Get assessed & improve",
    text: "Your repository is reviewed against each requirement with clear feedback. Improve and resubmit if needed.",
    diagramKey: "assess",
    bgColor: "#39428F",
    textColor: "#FFFFFF",
    restAngle: 2,
    restY: -4,
  },
  {
    number: "05",
    stepLabel: "Step #5",
    title: "Get certified",
    text: "Pass your projects, complete your duration, and pay the certificate fee to receive your verifiable certificate.",
    diagramKey: "certify",
    bgColor: "#FF7448",
    textColor: "#222222",
    restAngle: -3,
    restY: 12,
  },
];
