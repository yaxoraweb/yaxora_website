import React, { Suspense } from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/marketing/navbar";
import { Footer } from "@/components/marketing/footer";
import { InternshipsHero } from "@/components/internships/internships-hero";
import { InternshipsCatalogue } from "@/components/internships/internships-catalogue";
import { InternshipStructure } from "@/components/internships/internship-structure";
import { HowItWorksSection } from "@/components/internships/how-it-works-section";
import { INTERNSHIP_FIELDS } from "@/content/internshipFields";
import { INTERNSHIPS_PAGE_META } from "@/content/internshipsPage";

export const metadata: Metadata = {
  title: INTERNSHIPS_PAGE_META.title,
  description: INTERNSHIPS_PAGE_META.description,
  openGraph: {
    title: INTERNSHIPS_PAGE_META.title,
    description: INTERNSHIPS_PAGE_META.description,
    type: "website",
    locale: "en_IN",
    siteName: "YAXORA",
  },
};

export default function InternshipsPage() {
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "YAXORA Internship Fields",
    itemListElement: INTERNSHIP_FIELDS.map((field, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: field.name,
      url: `/internships/${field.slug}`,
    })),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Internships",
        item: "/internships",
      },
    ],
  };

  return (
    <div className="relative flex min-h-screen flex-col bg-[#FFF9F6]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <Navbar />

      <main className="flex flex-1 flex-col">
        <InternshipsHero />
        <Suspense fallback={<div className="min-h-[600px] bg-[#FFF9F6]" />}>
          <InternshipsCatalogue />
        </Suspense>
        <InternshipStructure />
        <HowItWorksSection />
      </main>

      <Footer />
    </div>
  );
}
