"use client";

import React, { useState } from "react";
import { CheckCircle2, Save } from "lucide-react";
import { useDashboard } from "@/components/dashboard/dashboard-provider";

export default function DashboardProfilePage() {
  const { profile, updateProfileCertificateName } = useDashboard();
  const [certName, setCertName] = useState(profile.certificateName);
  const [saved, setSaved] = useState(false);

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!certName.trim()) return;
    updateProfileCertificateName(certName);
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2600);
  }

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#5468C4] sm:text-base">
          Profile
        </p>
        <h1 className="text-[32px] leading-[1.12] font-semibold tracking-[-0.03em] text-[#222222] sm:text-[42px]">
          Student{" "}
          <span className="font-accent font-normal italic text-[#FF7448]">
            details.
          </span>
        </h1>
        <p className="max-w-[58ch] text-[15px] text-[#6B655F]">
          Confirm how your name appears on issued certificates. Changes here
          update the frontend preview immediately.
        </p>
      </header>

      <section className="rounded-[16px] border border-[#E4DED7] bg-white p-6 sm:p-8">
        <form onSubmit={handleSave} className="max-w-[540px] space-y-5">
          <div>
            <label
              htmlFor="certificate-name"
              className="block text-[13.5px] font-medium text-[#222222]"
            >
              Name on certificate
            </label>
            <input
              id="certificate-name"
              type="text"
              required
              maxLength={80}
              value={certName}
              onChange={(e) => setCertName(e.target.value)}
              className="mt-1.5 w-full rounded-[10px] border border-[#E4DED7] bg-[#FFF9F6] px-3.5 py-2.5 text-[14.5px] text-[#222222] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5468C4]"
            />
            <p className="mt-1.5 text-[12.5px] text-[#6B655F]">
              Double-check spelling—this is printed on your verifiable
              certificate.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-[#FF7448] px-5 py-2.5 text-[14px] font-semibold text-[#222222] transition-colors hover:bg-[#E85C30] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#222222]"
            >
              <Save className="h-4 w-4" aria-hidden="true" />
              <span>Save certificate name</span>
            </button>
            {saved && (
              <span
                role="status"
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#5A8A6B]"
              >
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>Saved in preview</span>
              </span>
            )}
          </div>
        </form>

        <dl className="mt-8 grid gap-4 border-t border-[#E4DED7] pt-6 sm:grid-cols-2">
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#6B655F]">
              Full name
            </dt>
            <dd className="mt-1 text-[14.5px] text-[#222222]">
              {profile.fullName}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#6B655F]">
              Email
            </dt>
            <dd className="mt-1 text-[14.5px] text-[#222222]">{profile.email}</dd>
          </div>
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#6B655F]">
              College
            </dt>
            <dd className="mt-1 text-[14.5px] text-[#222222]">
              {profile.college}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#6B655F]">
              GitHub handle
            </dt>
            <dd className="mt-1 font-mono text-[13.5px] text-[#5468C4]">
              @{profile.githubUsername}
            </dd>
          </div>
        </dl>
      </section>
    </div>
  );
}
