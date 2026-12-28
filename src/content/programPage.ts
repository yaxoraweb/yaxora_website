export const PROGRAM_PAGE_COPY = {
  breadcrumbParent: "Internships",
  durationSectionTitle: "Choose your duration",
  durationSectionHelper:
    "Pick the program length that fits your time. You can change it any time before you register.",
  summaryLabels: {
    projects: "Projects",
    levels: "Levels",
    pace: "Pace",
    certificateFee: "Certificate fee",
  },
  paceValue: (paceDays: number) => `About ${paceDays} days per project`,
  feeSummaryValue: (fee: string) => `${fee}, payable only after you pass`,
  startWindowNote:
    "Starts on the date you choose when you register, within the next 14 days.",
  projectsSectionTitle: "What you'll build",
  projectsSectionSubtext: (count: number, levelsRange: string) =>
    `${count} projects across ${levelsRange}. Full requirements are released after you register.`,
  projectPaceBadge: (paceDays: number) => `About ${paceDays} days`,
  projectsPlaceholder: "Project details for this plan are coming soon.",
  includesTitle: "Every internship includes",
  includesItems: [
    "A starter repository with a setup guide",
    "Assessment against clear requirements, with feedback on each",
    "Resubmission to improve your work",
    "A certificate with a unique ID, publicly verifiable",
    "No upfront fee. You pay for your certificate only after you pass.",
  ],
  stickyCardTitle: "Your internship",
  stickyProgramLabel: (days: number) => `${days}-day program`,
  stickyProjectsLevels: (projects: number, levelCount: number) =>
    `${projects} projects · Levels 1–${levelCount}`,
  stickyFeeNote: (fee: string) =>
    `No upfront fee. Pay ${fee} only after you pass.`,
  registerCta: "Register for this internship",
  changeFieldCta: "Change field",
  mobileFeeNote: (fee: string) => `${fee} after you pass`,
  blockedMessage:
    "You already have an active internship. You can register for another once you've passed all its projects.",
  goToDashboardCta: "Go to dashboard",
} as const;
