import React from "react";
import Link from "next/link";

const HELP_ITEMS = [
  {
    q: "How do projects unlock?",
    a: "Projects unlock sequentially, one at a time. Pass the current project against all mandatory requirements to unlock the next module on your build sheet.",
  },
  {
    q: "Can I hold two internships at once?",
    a: "No. You can hold one active internship at a time. Your slot frees as soon as all projects in your current internship pass (or if an internship closes incomplete after the grace period).",
  },
  {
    q: "What is the 3-day grace period?",
    a: "Submissions are accepted until your end date + 3 days (end of day, 23:59 IST). Any submission made in time still counts even if evaluation finishes afterward.",
  },
  {
    q: "When do I pay for my certificate?",
    a: "There is no upfront fee. Certificate payment opens only after all projects pass, and there is no deadline to pay.",
  },
  {
    q: "When does my certificate unlock for download?",
    a: "Your certificate unlocks automatically when two conditions are met: payment is confirmed AND your internship end date has arrived.",
  },
  {
    q: "Is sharing on LinkedIn required?",
    a: "No. The LinkedIn caption helper is completely optional and never blocks any project, payment, or certificate step.",
  },
] as const;

export default function DashboardHelpPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#5468C4] sm:text-base">
          Help
        </p>
        <h1 className="text-[32px] leading-[1.12] font-semibold tracking-[-0.03em] text-[#222222] sm:text-[42px]">
          Program{" "}
          <span className="font-accent font-normal italic text-[#FF7448]">
            rules.
          </span>
        </h1>
        <p className="max-w-[58ch] text-[15px] text-[#6B655F]">
          Plain answers on project unlocks, deadlines, grace windows, payments,
          and certificates.
        </p>
      </header>

      <div className="divide-y divide-[#E4DED7] rounded-[16px] border border-[#E4DED7] bg-white">
        {HELP_ITEMS.map((item) => (
          <section key={item.q} className="p-5 sm:p-6">
            <h2 className="text-[16px] font-semibold text-[#222222]">
              {item.q}
            </h2>
            <p className="mt-1.5 max-w-[68ch] text-[14.5px] leading-relaxed text-[#6B655F]">
              {item.a}
            </p>
          </section>
        ))}
      </div>

      <p className="text-[14px] text-[#6B655F]">
        Need to check a public certificate? Visit the{" "}
        <Link
          href="/verify"
          className="font-medium text-[#5468C4] underline underline-offset-4"
        >
          certificate registry
        </Link>
        .
      </p>
    </div>
  );
}
