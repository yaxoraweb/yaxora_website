"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

const WHY_YAXORA_POINTS = [
  {
    number: "01",
    title: "A brief, not a tutorial",
    description:
      "Understand what needs to be built, then create your own solution. No starter code, no templates to copy.",
  },
  {
    number: "02",
    title: "Requirement-based assessment",
    description:
      "Your submission is reviewed against individual requirements, with feedback on what is met and what needs improvement.",
  },
  {
    number: "03",
    title: "A path that grows with you",
    description:
      "Projects run from Beginner to Capstone, so you can move up as your skills develop.",
  },
  {
    number: "04",
    title: "Work you can demonstrate",
    description:
      "Your project stays in your own public GitHub repository, backed by a certificate with a unique ID that anyone can verify.",
  },
];

export function WhyYaxoraSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="why-yaxora"
      className="relative scroll-mt-24 bg-[#FFF9F6] py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column — Eyebrow, Heading & Illustration */}
          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#5468C4] sm:text-base">
              Why YAXORA
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.875rem,1.4rem+1.6vw,2.875rem)] font-medium leading-[1.1] tracking-[-0.03em] text-[#222222]">
              Experience that comes from doing.
            </h2>

            <div className="mt-6 overflow-hidden rounded-3xl">
              <Image
                src="/images/why-yaxora-students.jpg"
                alt="Students collaborating and building projects with YAXORA"
                width={1024}
                height={683}
                className="h-auto w-full max-w-[440px] rounded-3xl object-contain mix-blend-multiply"
                priority={false}
              />
            </div>
          </motion.div>

          {/* Right Column — Clean White Card with the 4 Pillars */}
          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.48,
              delay: 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:col-span-7"
          >
            <div className="rounded-[2rem] border border-[#E4DED7] bg-white p-6 shadow-[0_20px_50px_-18px_rgba(34,34,34,0.08)] sm:p-9 lg:p-10">
              <div className="divide-y divide-[#E4DED7]/80">
                {WHY_YAXORA_POINTS.map((point, index) => (
                  <div
                    key={point.number}
                    className={
                      index === 0
                        ? "pb-5 sm:pb-6"
                        : index === WHY_YAXORA_POINTS.length - 1
                          ? "pt-5 sm:pt-6"
                          : "py-5 sm:py-6"
                    }
                  >
                    <div className="flex items-start gap-4">
                      <span className="mt-0.5 shrink-0 font-mono text-base font-semibold text-[#5468C4] sm:text-lg">
                        {point.number}
                      </span>
                      <div>
                        <h3 className="font-display text-[clamp(1.125rem,1.05rem+0.3vw,1.35rem)] font-semibold leading-[1.25] tracking-[-0.02em] text-[#222222]">
                          {point.title}
                        </h3>
                        <p className="mt-1.5 text-[15px] leading-[1.6] text-[#6B655F] sm:text-base">
                          {point.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
