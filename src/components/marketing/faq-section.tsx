"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { FAQ_ITEMS, FAQ_SECTION_COPY } from "@/content/faq";
import { cn } from "@/lib/utils";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.plainAnswer,
      },
    })),
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="scroll-mt-[92px] bg-[#FFF9F6] py-8 sm:py-10 lg:py-12"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Inset Dark Panel: 8px margin on mobile, 16px on desktop */}
      <div className="mx-2 rounded-[32px] bg-[#222222] px-6 py-12 text-[#FFF9F6] lg:mx-4 lg:px-14 lg:py-20">
        <div className="mx-auto grid max-w-[1320px] gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Heading: first on mobile, top-right on desktop */}
          <div className="lg:col-span-7 lg:col-start-6 lg:row-start-1">
            <h2
              id="faq-heading"
              className="font-display text-[clamp(44px,7vw,104px)] font-medium leading-[0.95] tracking-[-0.04em] text-[#FFF9F6]"
            >
              {FAQ_SECTION_COPY.heading}
            </h2>
          </div>

          {/* Accordion: second on mobile, below heading on desktop */}
          <div className="lg:col-span-7 lg:col-start-6 lg:row-start-2">
            <div className="border-t border-[#FFF9F6]/18">
              {FAQ_ITEMS.map((item, index) => {
                const isOpen = openIndex === index;
                const buttonId = `faq-trigger-${item.id}`;
                const regionId = `faq-panel-${item.id}`;

                return (
                  <div
                    key={item.id}
                    className="border-b border-[#FFF9F6]/18"
                  >
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={regionId}
                      onClick={() => toggleItem(index)}
                      className="group flex w-full items-center justify-between gap-6 py-6 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#FF7448] sm:py-7"
                    >
                      <span className="font-display text-[clamp(18px,1.6vw,22px)] font-medium leading-[1.3] text-[#FFF9F6] transition-colors group-hover:text-[#FF9B78]">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={cn(
                          "h-5 w-5 shrink-0 text-[#FFF9F6]/70 transition-transform group-hover:text-[#FF9B78]",
                          !prefersReducedMotion && "duration-300",
                          isOpen && "rotate-180 text-[#FF9B78]"
                        )}
                        aria-hidden="true"
                      />
                    </button>

                    {/* Always in DOM; collapsed via CSS grid-rows */}
                    <div
                      id={regionId}
                      role="region"
                      aria-labelledby={buttonId}
                      aria-hidden={!isOpen}
                      inert={!isOpen}
                      className={cn(
                        "grid",
                        !prefersReducedMotion &&
                          "transition-[grid-template-rows] duration-300 ease-out",
                        isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      )}
                    >
                      <div className="overflow-hidden">
                        <p className="pb-7 pr-8 text-[17px] font-normal leading-[1.6] text-[#FFF9F6]/72">
                          {item.answerParts.map((part, pIdx) =>
                            part.href ? (
                              <Link
                                key={pIdx}
                                href={part.href}
                                tabIndex={isOpen ? 0 : -1}
                                className="underline decoration-[#FFF9F6]/50 underline-offset-4 transition-colors hover:text-[#FFF9F6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF7448]"
                              >
                                {part.text}
                              </Link>
                            ) : (
                              <React.Fragment key={pIdx}>
                                {part.text}
                              </React.Fragment>
                            )
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Left Visual Card + Caption + CTA: third on mobile, left column on desktop */}
          <div className="lg:col-span-5 lg:col-start-1 lg:row-start-1 lg:row-span-2">
            <div className="lg:sticky lg:top-24">
              <div className="overflow-hidden rounded-[24px] bg-[#FFF9F6] p-4 shadow-[0_24px_56px_-16px_rgba(0,0,0,0.35)] sm:p-5">
                <Image
                  src="/images/faq-students.png"
                  alt="Students collaborating with laptops and project guidance on YAXORA"
                  width={985}
                  height={606}
                  className="h-auto w-full object-contain"
                />
              </div>

              <p className="mt-6 max-w-sm text-sm leading-relaxed text-[#FFF9F6]/70">
                {FAQ_SECTION_COPY.caption}
              </p>

              <div className="mt-5">
                <Link
                  href={FAQ_SECTION_COPY.ctaHref}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#FF7448] px-7 py-3.5 text-[15px] font-medium leading-[1.2] text-white shadow-[0_12px_28px_-8px_rgba(255,116,72,0.55)] transition-colors hover:bg-[#E85C30] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF7448]"
                >
                  <span>{FAQ_SECTION_COPY.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
