import React from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/marketing/navbar";
import { Footer } from "@/components/marketing/footer";
import { VerifyResultClient } from "@/components/verify/verify-result-client";

export const metadata: Metadata = {
  title: "Certificate Verification Result | YAXORA",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function VerifyResultPage({
  params,
}: {
  params: Promise<{ certificateId: string }>;
}) {
  const { certificateId } = await params;

  return (
    <div className="relative flex min-h-screen flex-col bg-[#FFF9F6]">
      <Navbar />

      <main className="flex flex-1 flex-col">
        <VerifyResultClient rawId={certificateId} />
      </main>

      <Footer />
    </div>
  );
}
