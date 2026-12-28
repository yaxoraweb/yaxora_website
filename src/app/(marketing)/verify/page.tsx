import React, { Suspense } from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/marketing/navbar";
import { Footer } from "@/components/marketing/footer";
import { VerifyEntryClient } from "@/components/verify/verify-entry-client";

export const metadata: Metadata = {
  title: "Verify a Certificate | YAXORA",
  description:
    "Check that a YAXORA virtual internship certificate is genuine by entering its certificate ID or scanning its QR code.",
  alternates: {
    canonical: "/verify",
  },
};

export default function VerifyPage() {
  return (
    <div className="relative flex min-h-screen flex-col bg-[#FFF9F6]">
      <Navbar />

      <main className="flex flex-1 flex-col">
        <Suspense fallback={<div className="min-h-[70vh] bg-[#FFF9F6]" />}>
          <VerifyEntryClient />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}
