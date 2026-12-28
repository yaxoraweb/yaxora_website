import type { LucideIcon } from "lucide-react";
import { BookOpen, Compass, Presentation, UserRound } from "lucide-react";

export type AcademyStatus = "soon" | "live";

export const academyStatus: AcademyStatus = "soon";

export interface AcademyPreviewCard {
  key: string;
  icon: LucideIcon;
  title: string;
  description: string;
  soonCta: string;
  liveCta: string;
  bgClass: string;
  textClass: string;
  mutedTextClass: string;
  iconBorderClass: string;
  ctaClass: string;
}

export const ACADEMY_OPENING_COPY = {
  badgeSoon: "Opening soon",
  badgeLive: "Now open",
  eyebrow: "YAXORA ACADEMY",
  heading: "Learn the skill first. Then prove it with a real project.",
  subtext:
    "YAXORA Academy brings structured learning to the same place where you build and prove your work.",
  hint: "Scroll to explore",
} as const;

export const ACADEMY_PREVIEW_CARDS: AcademyPreviewCard[] = [
  {
    key: "courses",
    icon: BookOpen,
    title: "Structured courses",
    description:
      "45-day live online courses taught step by step, designed to prepare you for real project work.",
    soonCta: "Join the waitlist",
    liveCta: "Explore courses",
    bgClass: "bg-[#FFE4D8]",
    textClass: "text-[#222222]",
    mutedTextClass: "text-[#222222]/85",
    iconBorderClass: "border-[#222222]/40",
    ctaClass:
      "bg-[#FF7448] text-white hover:bg-[#E85C30] focus-visible:outline-[#222222]",
  },
  {
    key: "live-batch-sessions",
    icon: UserRound,
    title: "Live batch sessions",
    description:
      "Learn live online with a teacher in batch-wise sessions — real classes, not pre-recorded videos.",
    soonCta: "Join the waitlist",
    liveCta: "Explore live batch sessions",
    bgClass: "bg-[#D3E1FF]",
    textClass: "text-[#222222]",
    mutedTextClass: "text-[#222222]/85",
    iconBorderClass: "border-[#222222]/40",
    ctaClass:
      "bg-[#FF7448] text-white hover:bg-[#E85C30] focus-visible:outline-[#222222]",
  },
  {
    key: "workshops",
    icon: Presentation,
    title: "Focused workshops",
    description:
      "Short, practical sessions on a single skill or topic, so you can learn something useful and apply it quickly.",
    soonCta: "Join the waitlist",
    liveCta: "Explore workshops",
    bgClass: "bg-[#5468C4]",
    textClass: "text-white",
    mutedTextClass: "text-white/90",
    iconBorderClass: "border-white/40",
    ctaClass:
      "bg-white text-[#222222] hover:bg-[#F6F1EC] focus-visible:outline-white",
  },
  {
    key: "batch-mentoring",
    icon: Compass,
    title: "Batch mentoring",
    description:
      "Learn and practise alongside your batch with live guidance from a teacher as you build your project.",
    soonCta: "Join the waitlist",
    liveCta: "Explore batch mentoring",
    bgClass: "bg-[#39428F]",
    textClass: "text-white",
    mutedTextClass: "text-white/90",
    iconBorderClass: "border-white/40",
    ctaClass:
      "bg-white text-[#222222] hover:bg-[#F6F1EC] focus-visible:outline-white",
  },
];
