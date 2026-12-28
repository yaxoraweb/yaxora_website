export const REGISTER_PAGE_COPY = {
  metaTitle: "Register for your internship | YAXORA",
  pageTitle: "Confirm your internship",
  pageSubtitle:
    "Review your choice, pick a start date and you're in. No payment is taken today.",
  steps: {
    internship: {
      number: "01",
      title: "Your internship",
      changeField: "Change field",
      changeDuration: "Change duration",
      selectFieldLabel: "Field",
      selectFieldPlaceholder: "Choose a field",
      selectDurationLabel: "Duration",
      selectDurationPlaceholder: "Choose a duration",
    },
    startDate: {
      number: "02",
      title: "When do you want to start?",
      helper: "Choose a start date within the next 14 days.",
      runningWindow: (days: number, start: string, end: string) =>
        `Your ${days}-day internship runs from ${start} to ${end}. Your certificate becomes available after ${end}, once all your projects are passed.`,
      expiredError:
        "That start date is no longer available. Please choose another.",
    },
    details: {
      number: "03",
      title: "Your details",
      footerNote: "These come from your account.",
      mockPreviewNote:
        "Preview mode (Supabase not configured) — using sample student details.",
    },
    signedOut: {
      number: "03",
      title: "Sign in or create an account to continue",
      cta: "Continue",
    },
    referral: {
      number: "04",
      toggleLabel: "Have a referral code?",
      label: "Referral code",
      helper:
        "Optional. This credits the person who referred you. It does not change your price.",
      applyCta: "Apply",
      removeCta: "Remove",
      appliedMessage: (label: string) => `Code applied: ${label}`,
      invalidMessage: "We couldn't find this code. Check it or remove it.",
    },
    confirm: {
      number: "05",
      title: "Confirm",
      consentPrefix: "I agree to the ",
      termsLabel: "Terms & Conditions",
      consentMiddle: " and ",
      privacyLabel: "Privacy Policy",
      consentSuffix: ".",
      submitCta: "Confirm and start internship",
      submittingCta: "Confirming...",
      errorBanner: "Something went wrong. Please try again.",
      reasons: {
        signedOut: "Sign in to continue",
        missingSelection: "Choose a field and duration to continue",
        missingStartDate: "Choose a start date to continue",
        missingConsent: "Accept the terms to continue",
        invalidReferral: "Check your referral code to continue",
      },
    },
  },
  summary: {
    title: "Your internship",
    rows: {
      field: "Field",
      duration: "Duration",
      levels: "Levels",
      projects: "Projects",
      starts: "Starts",
      ends: "Ends",
      referralCode: "Referral code",
    },
    chooseDateFallback: "Choose a date",
    feeNote: (fee: string) =>
      `No upfront fee. You pay ${fee} only after you pass. Payment does not guarantee a certificate.`,
  },
  blocked: {
    message:
      "You already have an active internship. You can register for another once you've passed all its projects.",
    cta: "Go to dashboard",
  },
  success: {
    title: "You're registered",
    subtitle: (start: string, end: string) =>
      `Your internship starts on ${start} and runs to ${end}.`,
    cta: "Go to dashboard",
  },
} as const;
