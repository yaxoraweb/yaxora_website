export const FIELD_PICKER_COPY = {
  titleNoPlan: "Choose a field",
  titleWithPlan: (days: number) => `Choose a field for your ${days}-day plan`,
  summaryLine: (
    projects: number,
    firstLevel: string,
    lastLevel: string,
    fee: string
  ) =>
    `${projects} projects · ${firstLevel} to ${lastLevel} · ${fee} certificate fee, payable after you pass.`,
  footerNote: "You can change the duration on the next page.",
  closeLabel: "Close dialog",
} as const;
