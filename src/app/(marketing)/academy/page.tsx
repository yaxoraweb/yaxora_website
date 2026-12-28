import React, { Suspense } from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/marketing/navbar";
import { Footer } from "@/components/marketing/footer";
import { ACADEMY_META } from "@/content/academyPage";
import { AcademyPageClient } from "@/components/academy/academy-page-client";

export const metadata: Metadata = {
  title: ACADEMY_META.title,
  description: ACADEMY_META.description,
  alternates: {
    canonical: "/academy",
  },
  openGraph: {
    title: ACADEMY_META.title,
    description: ACADEMY_META.description,
    type: "website",
    locale: "en_IN",
    siteName: "YAXORA",
  },
};

export default function AcademyPage() {
  return (
    <div className="relative flex min-h-screen flex-col bg-[#FFF9F6]">
      <Navbar />

      <main className="flex flex-1 flex-col">
        <Suspense fallback={<div className="min-h-[70vh] bg-[#FFF9F6]" />}>
          <AcademyPageClient />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}
