import { academyStatus } from "@/content/academyPreview";
import { INTERNSHIP_PLANS, formatInr } from "@/content/plans";

export interface FaqAnswerPart {
  text: string;
  href?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answerParts: FaqAnswerPart[];
  plainAnswer: string;
}

const sortedByPrice = [...INTERNSHIP_PLANS].sort(
  (a, b) => a.priceInr - b.priceInr
);
const sortedByDays = [...INTERNSHIP_PLANS].sort((a, b) => a.days - b.days);

const lowestPrice = formatInr(sortedByPrice[0].priceInr);
const highestPrice = formatInr(sortedByPrice[sortedByPrice.length - 1].priceInr);
const shortestDuration = sortedByDays[0].days;
const longestDuration = sortedByDays[sortedByDays.length - 1].days;

const isAcademyLive = (academyStatus as string) === "live";

const academyAnswerParts: FaqAnswerPart[] = isAcademyLive
  ? [
      {
        text: "Academy offers 45-day online courses taught live, batch-wise, at ₹4,999 per course — real sessions with a teacher, not pre-recorded videos. ",
      },
      { text: "Explore what is available now", href: "/academy" },
      { text: "." },
    ]
  : [
      {
        text: "Academy is our upcoming learning platform featuring 45-day online courses taught live, batch-wise, at ₹4,999 per course — not pre-recorded videos. Courses are not final yet. It is opening soon, and you can ",
      },
      { text: "join the waitlist", href: "/academy?join=1" },
      { text: " to help decide what we teach first." },
    ];

const academyPlainAnswer = isAcademyLive
  ? "Academy offers 45-day online courses taught live, batch-wise, at ₹4,999 per course — real sessions with a teacher, not pre-recorded videos. Explore what is available now."
  : "Academy is our upcoming learning platform featuring 45-day online courses taught live, batch-wise, at ₹4,999 per course — not pre-recorded videos. Courses are not final yet. It is opening soon, and you can join the waitlist to help decide what we teach first.";

export const FAQ_SECTION_COPY = {
  heading: "Frequently Asked Questions",
  caption:
    "Not sure which field fits you? Explore the internships and start with a project.",
  ctaLabel: "Explore Internships",
  ctaHref: "/internships",
} as const;

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "what-is-yaxora",
    question: "What is YAXORA?",
    answerParts: [
      {
        text: "YAXORA is a student ecosystem for learning by doing. It starts with project-based virtual internships, with Academy opening soon and a broader ecosystem for learning, building and growth to follow.",
      },
    ],
    plainAnswer:
      "YAXORA is a student ecosystem for learning by doing. It starts with project-based virtual internships, with Academy opening soon and a broader ecosystem for learning, building and growth to follow.",
  },
  {
    id: "who-can-join",
    question: "Who can join YAXORA?",
    answerParts: [
      {
        text: "Students across India, whether you are in school or college. Each internship page lists the background and experience level it suits.",
      },
    ],
    plainAnswer:
      "Students across India, whether you are in school or college. Each internship page lists the background and experience level it suits.",
  },
  {
    id: "prior-experience",
    question: "Do I need prior experience?",
    answerParts: [
      {
        text: "Not necessarily. Projects start at Beginner level and increase in difficulty up to Capstone, so you can begin where you are. There is no starter code, so you build your own solution. Check the project tier and requirements before applying.",
      },
    ],
    plainAnswer:
      "Not necessarily. Projects start at Beginner level and increase in difficulty up to Capstone, so you can begin where you are. There is no starter code, so you build your own solution. Check the project tier and requirements before applying.",
  },
  {
    id: "pay-to-join",
    question: "Do I have to pay to join?",
    answerParts: [
      {
        text: "No. There is no upfront fee to join or to complete your project. You pay only after you pass, to receive your certificate. Payment does not guarantee a certificate: issuance depends on meeting the completion requirements.",
      },
    ],
    plainAnswer:
      "No. There is no upfront fee to join or to complete your project. You pay only after you pass, to receive your certificate. Payment does not guarantee a certificate: issuance depends on meeting the completion requirements.",
  },
  {
    id: "certificate-cost",
    question: "How much does the certificate cost?",
    answerParts: [
      {
        text: `The certificate fee depends on the internship duration you choose, from ${lowestPrice} for the ${shortestDuration}-day program to ${highestPrice} for the ${longestDuration}-day program. You can see every plan under `,
      },
      { text: "Duration & tiers", href: "/internships#internshipstructure" },
      { text: " on the Internships page." },
    ],
    plainAnswer: `The certificate fee depends on the internship duration you choose, from ${lowestPrice} for the ${shortestDuration}-day program to ${highestPrice} for the ${longestDuration}-day program. You can see every plan under Duration & tiers on the Internships page.`,
  },
  {
    id: "assessment-and-resubmission",
    question: "How is my project assessed, and what if I don't pass?",
    answerParts: [
      {
        text: "Your repository is assessed against the project's defined requirements, and you see whether each one was met, with feedback on what to improve. If you don't pass, you can improve your work and resubmit, subject to the program's submission policy.",
      },
    ],
    plainAnswer:
      "Your repository is assessed against the project's defined requirements, and you see whether each one was met, with feedback on what to improve. If you don't pass, you can improve your work and resubmit, subject to the program's submission policy.",
  },
  {
    id: "what-is-academy",
    question: "What is YAXORA Academy?",
    answerParts: academyAnswerParts,
    plainAnswer: academyPlainAnswer,
  },
  {
    id: "verify-certificate",
    question: "How can my certificate be verified?",
    answerParts: [
      {
        text: "Every certificate has a unique ID that anyone can check on our ",
      },
      { text: "public certificate verification page", href: "/verify" },
      { text: "." },
    ],
    plainAnswer:
      "Every certificate has a unique ID that anyone can check on our public certificate verification page.",
  },
];
