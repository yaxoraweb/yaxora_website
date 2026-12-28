"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { ACADEMY_FAQ_COPY, ACADEMY_FAQ_ITEMS } from "@/content/academyPage";

export function AcademyFaqSection() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section
      id="faq"
      aria-labelledby="academy-faq-heading"
      className="scroll-mt-[92px] py-14 sm:py-20"
    >
      <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#5468C4]">
              {ACADEMY_FAQ_COPY.eyebrow}
            </p>
            <h2
              id="academy-faq-heading"
              className="mt-2 font-sans text-[clamp(26px,3.2vw,36px)] font-medium leading-[1.12] tracking-[-0.03em] text-[#222222]"
            >
              {ACADEMY_FAQ_COPY.heading}
            </h2>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-[#E4DED7] overflow-hidden rounded-[24px] border border-[#E4DED7] bg-[#FFFFFF]">
              {ACADEMY_FAQ_ITEMS.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div key={item.id}>
                    <h3>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`academy-faq-panel-${item.id}`}
                        onClick={() => setOpenId(isOpen ? null : item.id)}
                        className="flex min-h-[60px] w-full items-center justify-between gap-4 px-6 py-4 text-left font-sans text-[17px] font-medium text-[#222222] transition-colors hover:bg-[#FFF9F6]/70 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#5468C4]"
                      >
                        <span>{item.question}</span>
                        <ChevronDown
                          aria-hidden="true"
                          className={`h-5 w-5 shrink-0 text-[#6B655F] transition-transform ${
                            prefersReducedMotion ? "duration-0" : "duration-200"
                          } ${isOpen ? "rotate-180 text-[#FF7448]" : ""}`}
                        />
                      </button>
                    </h3>

                    <div
                      id={`academy-faq-panel-${item.id}`}
                      role="region"
                      aria-hidden={!isOpen}
                      style={{
                        display: "grid",
                        gridTemplateRows: isOpen ? "1fr" : "0fr",
                        transition: prefersReducedMotion
                          ? "none"
                          : "grid-template-rows 280ms cubic-bezier(0.22, 1, 0.36, 1)",
                      }}
                    >
                      <div className="overflow-hidden">
                        <p className="px-6 pb-5 text-[15.5px] leading-[1.6] text-[#6B655F]">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
