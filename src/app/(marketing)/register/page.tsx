import React, { Suspense } from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/marketing/navbar";
import { Footer } from "@/components/marketing/footer";
import { REGISTER_PAGE_COPY } from "@/content/registerPage";
import { RegisterPageClient } from "@/components/internships/register-page-client";

export const metadata: Metadata = {
  title: REGISTER_PAGE_COPY.metaTitle,
  robots: {
    index: false,
    follow: false,
  },
};

export default function RegisterPage() {
  return (
    <div className="relative flex min-h-screen flex-col bg-[#FFF9F6] lg:h-dvh lg:overflow-hidden">
      <Navbar />

      <main className="flex flex-1 flex-col lg:min-h-0 lg:overflow-hidden">
        <Suspense fallback={<div className="min-h-[70vh] bg-[#FFF9F6]" />}>
          <RegisterPageClient />
        </Suspense>
      </main>

      <div className="lg:hidden">
        <Footer />
      </div>
    </div>
  );
}
