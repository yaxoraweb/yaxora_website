export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterConnectItem {
  label: string;
  href: string;
}

export const FOOTER_CTA = {
  heading: "Build the project. Keep the proof.",
  supportingLine: "Your next step is practical experience you can demonstrate.",
  ctaLabel: "Explore Internships",
  ctaHref: "/internships",
} as const;

export const FOOTER_NAVIGATION_LINKS: FooterLink[] = [
  { label: "Home", href: "/" },
  { label: "Internships", href: "/internships" },
  { label: "Academy", href: "/academy" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/#faq" },
  { label: "Verify Certificate", href: "/verify" },
];

export const FOOTER_POLICY_LINKS: FooterLink[] = [
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Refund Policy", href: "/refund-policy" },
  { label: "Contact & Grievance", href: "/grievance" },
  { label: "Digital Delivery", href: "/digital-delivery" },
];

// TODO: Replace placeholder Instagram URL and support email with official links when finalized.
export const FOOTER_CONNECT_LINKS: FooterConnectItem[] = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "Mail", href: "mailto:support@yaxora.in" },
];

export const FOOTER_TAGLINE = {
  headline: "A student ecosystem for learning by doing.",
  description:
    "Project-based virtual internships today. A broader ecosystem for learning, building, and growth tomorrow.",
} as const;

export const FOOTER_COPYRIGHT = "© YAXORA. All rights reserved.";
