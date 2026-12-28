import React from "react";

const PILLARS = [
  {
    number: "01",
    title: "Live, not recorded.",
    text: "Show up to real online sessions with a teacher who explains as you learn.",
  },
  {
    number: "02",
    title: "Batch-wise, not alone.",
    text: "Move through the 45 days together with students taking the same course.",
  },
  {
    number: "03",
    title: "You help choose first.",
    text: "Courses are not final yet — your vote decides what we launch.",
  },
];

export function AcademyFactsSection() {
  return (
    <section
      aria-label="Core principles"
      className="border-y border-[#E4DED7] bg-[#FFFFFF] py-12 sm:py-16"
    >
      <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6">
        <div className="grid gap-8 md:grid-cols-3 md:gap-12">
          {PILLARS.map((pillar) => (
            <div key={pillar.number} className="space-y-2.5">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5468C4]">
                {pillar.number}
              </span>
              <h2 className="font-sans text-[22px] font-medium leading-[1.2] tracking-[-0.025em] text-[#222222]">
                {pillar.title}
              </h2>
              <p className="text-[15.5px] leading-[1.6] text-[#6B655F]">
                {pillar.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
