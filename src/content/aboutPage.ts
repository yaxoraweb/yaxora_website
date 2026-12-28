export const ABOUT_META = {
  title: "About YAXORA — Mission, Principles & Story",
  description:
    "YAXORA offers project-based virtual internships so students finish with real work they can point to and a certificate that reflects it.",
} as const;

export const ABOUT_HERO_COPY = {
  badge: "About YAXORA",
  headingPrefix: "Built for students who want to ",
  headingAccent: "show",
  headingSuffix: " what they can do.",
  subtext:
    "YAXORA offers project-based virtual internships, so you finish with work you can point to and a certificate that reflects it.",
  ctaLabel: "Explore internships",
  ctaHref: "/internships",
  deckCards: [
    { num: "01", title: "Work first.", note: "Projects before certificates", bg: "bg-[#FFE4D8]", border: "border-[#FF9B78]/45" },
    { num: "02", title: "Clear feedback.", note: "Know what works & what to fix", bg: "bg-[#D3E1FF]", border: "border-[#5468C4]/30" },
    { num: "03", title: "Real proof.", note: "Publicly verifiable online", bg: "bg-[#FFFFFF]", border: "border-[#E4DED7]" },
  ],
} as const;

export const ABOUT_STORY_COPY = {
  missionEyebrow: "Our mission",
  missionStatement:
    "Put the work first — so every student finishes with something they built, honest feedback they can use, and proof they can stand behind.",
  storyEyebrow: "Why we started",
  storyHeading: "A certificate should mean you built something.",
  storyLines: [
    "Many students finish coursework with plenty of theory, but very little work to show for it.",
    "Most virtual internships don't close that gap. You sign up, wait, and receive a certificate that says little about your ability.",
    "We started YAXORA to flip that order: build a project, submit it, get feedback, and earn your certificate for what you made.",
  ],
} as const;

export const ABOUT_ECOSYSTEM_COPY = {
  eyebrow: "What we do",
  heading: "Learn by building.",
  internships: {
    badge: "Live now",
    title: "Virtual internships",
    description:
      "Pick from eight fields, work through project tasks at your own pace within your duration, and submit on GitHub. Your project is reviewed with AI so you see where it can improve.",
    ctaLabel: "Explore internships",
    ctaHref: "/internships",
  },
  academy: {
    badge: "Opening soon",
    title: "YAXORA Academy",
    description:
      "Live online courses taught in batches over 45 days, at ₹4,999. Real sessions with a teacher — not pre-recorded videos. Tell us what you want us to teach.",
    ctaLabel: "Join the waitlist",
    ctaHref: "/academy?join=1",
  },
  audiences: [
    {
      label: "College students",
      text: "Build projects you can put on your resume and talk about in interviews.",
    },
    {
      label: "School students",
      text: "Try a field through hands-on work before you choose what to study.",
    },
    {
      label: "Self-learners",
      text: "Turn what you've learned on your own into finished, reviewed work.",
    },
  ],
} as const;

export const ABOUT_PRINCIPLES_COPY = {
  eyebrow: "Our principles",
  heading: "What you can hold us to.",
  values: [
    {
      num: "01",
      tag: "Principle",
      title: "Work first",
      text: "The project is the point, and the certificate follows it.",
      bg: "bg-[#FFFFFF]",
      accent: "text-[#FF7448]",
      badgeBg: "bg-[#FFE4D8] text-[#C94A22]",
    },
    {
      num: "02",
      tag: "Principle",
      title: "Useful feedback",
      text: "You should know what you did well and what to fix.",
      bg: "bg-[#F4F7FF]",
      accent: "text-[#5468C4]",
      badgeBg: "bg-[#D3E1FF] text-[#39428F]",
    },
    {
      num: "03",
      tag: "Principle",
      title: "Fair access",
      text: "Cost shouldn't stop a student from starting.",
      bg: "bg-[#FFF5EE]",
      accent: "text-[#FF7448]",
      badgeBg: "bg-[#FFE4D8] text-[#C94A22]",
    },
    {
      num: "04",
      tag: "Principle",
      title: "Honesty",
      text: "We say what we offer today and what is still coming.",
      bg: "bg-[#FFFFFF]",
      accent: "text-[#5468C4]",
      badgeBg: "bg-[#D3E1FF] text-[#39428F]",
    },
  ],
  promises: [
    {
      title: "No fee to join",
      text: "You pay only when you get your certificate, with plans starting at ₹199.",
    },
    {
      title: "No certificate without the work",
      text: "Every certificate follows a submitted project.",
    },
    {
      title: "No job guarantees",
      text: "We help you build proof of your skills, and we won't promise a placement.",
    },
    {
      title: "Certificates you can check",
      text: "Anyone can verify a YAXORA certificate online.",
    },
  ],
} as const;

export const ABOUT_ROADMAP_CTA_COPY = {
  eyebrow: "Where we're heading",
  heading: "Internships are the start.",
  subtext:
    "We want YAXORA to grow into a student ecosystem where you learn, build, gain experience, and grow in one place — added when each part is ready.",
  stages: [
    { tag: "Now", label: "Internships", active: true },
    { tag: "Next", label: "Academy", active: false },
    { tag: "Later", label: "Community", active: false },
  ],
  closingHeading: "Your first project starts here.",
  closingSubtext: "Choose a field and start building. Joining is free.",
  ctaLabel: "Explore internships",
  ctaHref: "/internships",
} as const;
