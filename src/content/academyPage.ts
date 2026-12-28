import { formatInr } from "@/content/plans";

export const ACADEMY_DURATION_DAYS = 45;
export const ACADEMY_PRICE_INR = 4999;
export const ACADEMY_FORMATTED_PRICE = formatInr(ACADEMY_PRICE_INR);
export const ACADEMY_MAX_COURSES = 3;
export const OTHER_COURSE_VALUE = "something-else";
export const OTHER_COURSE_LABEL = "Something else";

export const ACADEMY_META = {
  title: "YAXORA Academy — Live 45-Day Batch Courses | Opening Soon",
  description:
    "45-day online courses taught live, batch-wise, at ₹4,999 per course. Courses are not final — join the free waitlist and help decide what we teach first.",
} as const;

export const ACADEMY_HERO_COPY = {
  badge: "Opening soon",
  headingPrefix: "Learn it ",
  headingAccent: "live.",
  headingSuffix: " Then prove it.",
  subtext:
    "45-day online courses taught live, in batches. Help us choose what we teach first.",
  primaryCta: "Join the waitlist",
  secondaryCta: "See how it works",
  classroomLiveLabel: "Live online",
  classroomTopicEyebrow: "Which should we teach?",
} as const;

export const ACADEMY_MARQUEE_ITEMS = [
  "Live online",
  "Batch-wise",
  "45 days",
  `${ACADEMY_FORMATTED_PRICE} per course`,
  "Not pre-recorded",
  "You help choose",
] as const;

export interface AcademyFactItem {
  key: string;
  number: string;
  label: string;
  value: string;
  bgClass: string;
  textClass: string;
  mutedClass: string;
  borderClass: string;
}

export const ACADEMY_FACTS_COPY = {
  eyebrow: "What we're launching",
  heading: "Built for live learning, together.",
  caption: "Real sessions with a teacher, not pre-recorded videos.",
} as const;

export const ACADEMY_FACTS: AcademyFactItem[] = [
  {
    key: "format",
    number: "01",
    label: "Format",
    value: "Live online",
    bgClass: "bg-[#FFE4D8]",
    textClass: "text-[#222222]",
    mutedClass: "text-[#222222]/65",
    borderClass: "border-[#FF9B78]/40",
  },
  {
    key: "delivery",
    number: "02",
    label: "Taught",
    value: "Batch-wise",
    bgClass: "bg-[#D3E1FF]",
    textClass: "text-[#222222]",
    mutedClass: "text-[#39428F]/75",
    borderClass: "border-[#5468C4]/25",
  },
  {
    key: "duration",
    number: "03",
    label: "Duration",
    value: `${ACADEMY_DURATION_DAYS} days`,
    bgClass: "bg-[#222222]",
    textClass: "text-white",
    mutedClass: "text-white/60",
    borderClass: "border-[#222222]",
  },
  {
    key: "price",
    number: "04",
    label: "Price",
    value: ACADEMY_FORMATTED_PRICE,
    bgClass: "bg-[#FFFFFF]",
    textClass: "text-[#222222]",
    mutedClass: "text-[#6B655F]",
    borderClass: "border-[#E4DED7]",
  },
];

export interface AcademyStage {
  number: string;
  title: string;
  description: string;
  accentBg: string;
  accentText: string;
}

export const ACADEMY_PATH_COPY = {
  eyebrow: "The 45-day line",
  heading: "From joining a batch to building a project.",
  startLabel: "Day 1",
  endLabel: `Day ${ACADEMY_DURATION_DAYS}`,
  endLinkPrefix: "Ready to prove it?",
  endLinkLabel: "Explore internships",
  endLinkHref: "/internships",
} as const;

export const ACADEMY_STAGES: AcademyStage[] = [
  {
    number: "01",
    title: "Join your batch",
    description: "Start together with students taking the same live course.",
    accentBg: "bg-[#FFE4D8]",
    accentText: "text-[#C94A22]",
  },
  {
    number: "02",
    title: "Learn live",
    description: "Attend live online sessions taught batch-wise by a teacher.",
    accentBg: "bg-[#D3E1FF]",
    accentText: "text-[#39428F]",
  },
  {
    number: "03",
    title: "Practise",
    description: "Apply what you learn as you move through the 45 days.",
    accentBg: "bg-[#E8EFFF]",
    accentText: "text-[#39428F]",
  },
  {
    number: "04",
    title: "Build a project",
    description: "Finish by putting your skills to work on a project.",
    accentBg: "bg-[#222222]",
    accentText: "text-white",
  },
];

export type AcademyCourseCategory =
  | "all"
  | "languages"
  | "web-app"
  | "data-ai"
  | "core-cs"
  | "cloud-security";

export interface AcademyCourseOption {
  value: string;
  label: string;
  category: Exclude<AcademyCourseCategory, "all">;
}

export const ACADEMY_COURSE_CATEGORIES: Array<{
  key: AcademyCourseCategory;
  label: string;
}> = [
  { key: "all", label: "All topics" },
  { key: "languages", label: "Languages" },
  { key: "web-app", label: "Web & App" },
  { key: "data-ai", label: "Data & AI" },
  { key: "core-cs", label: "Core CS" },
  { key: "cloud-security", label: "Cloud & Security" },
];

export const ACADEMY_COURSE_OPTIONS: AcademyCourseOption[] = [
  // Programming Languages
  { value: "python", label: "Python", category: "languages" },
  { value: "javascript", label: "JavaScript", category: "languages" },
  { value: "typescript", label: "TypeScript", category: "languages" },
  { value: "java", label: "Java", category: "languages" },
  { value: "cpp", label: "C++", category: "languages" },
  { value: "c-lang", label: "C", category: "languages" },
  { value: "go", label: "Go", category: "languages" },
  { value: "rust", label: "Rust", category: "languages" },
  { value: "sql", label: "SQL", category: "languages" },
  { value: "kotlin", label: "Kotlin", category: "languages" },

  // Web & App Development
  { value: "full-stack-development", label: "Full Stack Development", category: "web-app" },
  { value: "web-development", label: "Web Development", category: "web-app" },
  { value: "react-nextjs", label: "React & Next.js", category: "web-app" },
  { value: "nodejs-apis", label: "Node.js & APIs", category: "web-app" },
  { value: "mobile-development", label: "Mobile App Development", category: "web-app" },
  { value: "ui-ux-engineering", label: "UI/UX Engineering", category: "web-app" },

  // Data & AI
  { value: "data-science-analytics", label: "Data Science & Analytics", category: "data-ai" },
  { value: "ai-machine-learning", label: "AI & Machine Learning", category: "data-ai" },
  { value: "agentic-ai", label: "Agentic AI", category: "data-ai" },
  { value: "deep-learning", label: "Deep Learning", category: "data-ai" },
  { value: "data-engineering", label: "Data Engineering", category: "data-ai" },
  { value: "prompt-engineering", label: "Prompt Engineering", category: "data-ai" },

  // Core CS & Systems
  { value: "dsa", label: "Data Structures & Algorithms", category: "core-cs" },
  { value: "system-design", label: "System Design", category: "core-cs" },
  { value: "operating-systems", label: "Operating Systems", category: "core-cs" },
  { value: "computer-networks", label: "Computer Networks", category: "core-cs" },
  { value: "dbms", label: "DBMS", category: "core-cs" },
  { value: "git-open-source", label: "Git & Open Source", category: "core-cs" },

  // Cloud, Security & Tools
  { value: "cybersecurity", label: "Cybersecurity", category: "cloud-security" },
  { value: "devops", label: "DevOps", category: "cloud-security" },
  { value: "cloud-computing", label: "Cloud Computing", category: "cloud-security" },
  { value: "docker-kubernetes", label: "Docker & Kubernetes", category: "cloud-security" },
  { value: "linux-shell", label: "Linux & Shell", category: "cloud-security" },
  { value: "ethical-hacking", label: "Ethical Hacking", category: "cloud-security" },
];

export const ACADEMY_VOTE_COPY = {
  eyebrow: "Your opinion matters",
  heading: "What should we teach first?",
  helper: `Courses are not final yet. Filter by category and pick up to ${ACADEMY_MAX_COURSES} technical topics you want to see launched first.`,
  maxReachedNote: `Maximum ${ACADEMY_MAX_COURSES} selected`,
  stickyBarLabel: (count: number) => `${count} selected. Join the waitlist`,
  stickyBarCta: "Join the waitlist",
} as const;

export const ACADEMY_OPINION_COPY = {
  eyebrow: "Why live batch",
  heading: "One clear price. Real live learning.",
  subtext:
    "45 days of live online, batch-wise classes taught by a teacher — designed so you actually finish and build.",
  priceLabel: "Full 45-day course",
  pricePerDay: "Less than ₹112 a day",
  highlights: [
    "Live online sessions with a teacher",
    "Batch-wise learning — never alone",
    "Structured practice across 45 days",
    "Finish by building a real project",
  ],
  compareLeftLabel: "Pre-recorded",
  compareRightLabel: "YAXORA Academy",
  compareRows: [
    { label: "Delivery", left: "Recorded videos", right: "Live online sessions" },
    { label: "Format", left: "Learn completely alone", right: "Batch-wise together" },
    { label: "Duration", left: "Endless playlists", right: "Focused 45 days" },
    { label: "Outcome", left: "Watch passively", right: "Build a real project" },
    { label: "Topics", left: "Fixed catalog", right: "You help choose first" },
  ],
  cta: "Join the waitlist",
  ctaNote: "Free to join. No payment today.",
} as const;

export interface AcademyFaqItem {
  id: string;
  question: string;
  answer: string;
}

export const ACADEMY_FAQ_COPY = {
  eyebrow: "FAQ",
  heading: "Questions about Academy",
} as const;

export const ACADEMY_FAQ_ITEMS: AcademyFaqItem[] = [
  {
    id: "recorded-videos",
    question: "Are sessions recorded videos?",
    answer:
      "No. Sessions are live online classes taught batch-wise with a teacher — not pre-recorded videos.",
  },
  {
    id: "one-on-one",
    question: "Is it 1:1?",
    answer: "No. Academy courses are taught batch-wise, not 1:1.",
  },
  {
    id: "course-duration",
    question: "How long is a course?",
    answer: `Each course runs for ${ACADEMY_DURATION_DAYS} days.`,
  },
  {
    id: "course-cost",
    question: "What does it cost?",
    answer: `${ACADEMY_FORMATTED_PRICE} per course.`,
  },
  {
    id: "when-it-opens",
    question: "When does it open?",
    answer:
      "Academy is opening soon. There is no start date yet — join the waitlist and we will tell you when it opens.",
  },
  {
    id: "waitlist-cost",
    question: "Does joining the waitlist cost anything?",
    answer:
      "No. Joining the waitlist is free and does not commit you to buy anything.",
  },
];

export const ACADEMY_CLOSING_COPY = {
  eyebrow: "Opening soon",
  heading: "Help shape the first YAXORA Academy courses.",
  subtext:
    "45-day live batch courses at ₹4,999. Tell us what you want to learn first.",
  cta: "Join the waitlist",
} as const;

export const WAITLIST_DIALOG_COPY = {
  title: "Join the Academy waitlist",
  subtitle: "Free to join. No commitment to buy.",
  closeLabel: "Close waitlist form",
  stepLabels: {
    aboutYou: "About you",
    yourOpinion: "Your opinion",
  },
  fields: {
    name: {
      label: "Name",
      placeholder: "Your full name",
    },
    email: {
      label: "Email",
      placeholder: "you@example.com",
    },
    studentCategory: {
      label: "I am a",
      options: [
        { value: "school", label: "School student" },
        { value: "college", label: "College student" },
        { value: "other", label: "Other" },
      ],
    },
    courses: {
      label: `Courses you want (max ${ACADEMY_MAX_COURSES})`,
      helper: "Pick up to 3 topics.",
    },
    otherCourse: {
      label: "Another course or topic",
      placeholder: "Tell us what you want to learn",
    },
    priceOpinion: {
      label: `Is ${ACADEMY_FORMATTED_PRICE} for ${ACADEMY_DURATION_DAYS} days of live classes right for you?`,
      optional: "Optional",
      options: [
        { value: "yes", label: "Yes" },
        { value: "maybe", label: "Maybe" },
        { value: "too_high", label: "Too high" },
      ],
    },
    preferredTime: {
      label: "Best time for classes",
      optional: "Optional",
      options: [
        { value: "weekday_evenings", label: "Weekday evenings" },
        { value: "weekends", label: "Weekends" },
        { value: "either", label: "Either" },
      ],
    },
    goal: {
      label: "What do you most want from the course?",
      optional: "Optional",
      placeholder: "Share what would make this course most useful for you.",
    },
  },
  nextCta: "Continue",
  backCta: "Back",
  submitCta: "Join the waitlist",
  submittingCta: "Joining...",
  privacyPrefix:
    "We'll use this to plan Academy and tell you when it opens. See our ",
  privacyLinkLabel: "Privacy Policy",
  privacyLinkHref: "/privacy",
  privacySuffix: ".",
  previewBanner: "Preview mode: nothing was saved",
  errorFallback:
    "Something went wrong while saving your response. Please try again.",
  success: {
    title: "You're on the waitlist",
    subtitle: "We'll use your input to plan Academy and tell you when it opens.",
    coursesLabel: "Courses you picked",
    cta: "Explore internships",
    ctaHref: "/internships",
  },
} as const;
