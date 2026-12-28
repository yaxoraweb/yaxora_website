import React, { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/marketing/navbar";
import { Footer } from "@/components/marketing/footer";
import { INTERNSHIP_FIELDS } from "@/content/internshipFields";
import { ProgramPageClient } from "@/components/internships/program-page-client";

export function generateStaticParams() {
  return INTERNSHIP_FIELDS.map((field) => ({
    domain: field.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ domain: string }>;
}): Promise<Metadata> {
  const { domain } = await params;
  const field = INTERNSHIP_FIELDS.find((f) => f.slug === domain);
  if (!field) return {};

  const title = `${field.name} Virtual Internship for Students in India | YAXORA`;

  return {
    title,
    description: field.description,
    alternates: {
      canonical: `/internships/${field.slug}`,
    },
    openGraph: {
      title,
      description: field.description,
      type: "website",
      locale: "en_IN",
      siteName: "YAXORA",
    },
  };
}

export default async function DomainProgramPage({
  params,
}: {
  params: Promise<{ domain: string }>;
}) {
  const { domain } = await params;
  const field = INTERNSHIP_FIELDS.find((f) => f.slug === domain);

  if (!field) {
    notFound();
  }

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
      {
        "@type": "ListItem",
        position: 3,
        name: field.name,
        item: `/internships/${field.slug}`,
      },
    ],
  };

  return (
    <div className="relative flex min-h-screen flex-col bg-[#FFF9F6] lg:h-dvh lg:overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <Navbar />

      <main className="flex flex-1 flex-col lg:min-h-0 lg:overflow-hidden">
        <Suspense fallback={<div className="min-h-[70vh] bg-[#FFF9F6]" />}>
          <ProgramPageClient field={field} />
        </Suspense>
      </main>

      <div className="lg:hidden">
        <Footer />
      </div>
    </div>
  );
}
