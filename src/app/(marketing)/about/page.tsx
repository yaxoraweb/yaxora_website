import React from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/marketing/navbar";
import { Footer } from "@/components/marketing/footer";
import { ABOUT_META } from "@/content/aboutPage";
import { AboutShowcase } from "@/components/about/about-showcase";

export const metadata: Metadata = {
  title: ABOUT_META.title,
  description: ABOUT_META.description,
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: ABOUT_META.title,
    description: ABOUT_META.description,
    type: "website",
    locale: "en_IN",
    siteName: "YAXORA",
  },
};

export default function AboutPage() {
  return (
    <div className="relative flex min-h-screen flex-col bg-[#FFF9F6]">
      <Navbar />

      <main className="flex flex-1 flex-col">
        <AboutShowcase />
      </main>

      <Footer />
    </div>
  );
}
