"use client";

import React from "react";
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

function StudentsIllustration() {
  return (
    <svg
      viewBox="0 0 420 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Illustration of students building projects independently"
      className="mt-6 h-auto w-full max-w-[380px]"
    >
      {/* Subtle desk/ground line */}
      <path
        d="M24 236H396"
        stroke="#222222"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Left student (Periwinkle sweater) */}
      <path
        d="M54 236V176C54 156 70 144 92 144H114C134 144 148 158 148 178V236"
        fill="#D3E1FF"
        stroke="#222222"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle
        cx="102"
        cy="104"
        r="24"
        fill="#FFF9F6"
        stroke="#222222"
        strokeWidth="2"
      />
      {/* Hair */}
      <path
        d="M80 100C80 82 94 74 108 76C122 78 128 90 126 102C120 92 104 88 80 100Z"
        fill="#222222"
      />
      {/* Raised hand with peace/code gesture */}
      <path
        d="M58 176L40 132C37 124 44 118 51 122L68 146"
        fill="#D3E1FF"
        stroke="#222222"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Center student (Cream shirt + Coral accent badge) */}
      <path
        d="M150 236V154C150 136 164 124 184 124H218C238 124 252 136 252 154V236"
        fill="#FFFFFF"
        stroke="#222222"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle
        cx="201"
        cy="82"
        r="25"
        fill="#FFF9F6"
        stroke="#222222"
        strokeWidth="2"
      />
      <path
        d="M177 78C178 60 194 52 210 56C222 59 227 70 226 80C216 70 196 68 177 78Z"
        fill="#222222"
      />
      {/* Laptop in front of center student */}
      <rect
        x="164"
        y="178"
        width="74"
        height="48"
        rx="8"
        fill="#FFE4D8"
        stroke="#222222"
        strokeWidth="2"
      />
      <path
        d="M188 202L196 210L214 192"
        stroke="#FF7448"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Right student (Coral tint top) */}
      <path
        d="M256 236V168C256 150 270 138 290 138H318C338 138 352 152 352 172V236"
        fill="#FFE4D8"
        stroke="#222222"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle
        cx="304"
        cy="98"
        r="24"
        fill="#FFF9F6"
        stroke="#222222"
        strokeWidth="2"
      />
      <path
        d="M280 96C282 76 298 68 314 72C326 75 330 88 328 98C318 88 298 86 280 96Z"
        fill="#222222"
      />
      {/* Raised arm pointing up */}
      <path
        d="M348 168L364 116C366 108 358 103 352 108L334 144"
        fill="#FFE4D8"
        stroke="#222222"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Floating spark / GitHub branch motif */}
      <circle
        cx="304"
        cy="34"
        r="14"
        fill="#E8EFFF"
        stroke="#5468C4"
        strokeWidth="1.75"
      />
      <path
        d="M298 34L302 38L310 30"
        stroke="#5468C4"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M66 56L70 64L78 68L70 72L66 80L62 72L54 68L62 64L66 56Z"
        fill="#FF7448"
      />
    </svg>
  );
}

export function WhyYaxoraSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="why-yaxora"
      className="relative scroll-mt-24 pt-4 pb-14 sm:pt-6 sm:pb-16 lg:pt-8 lg:pb-20"
    >
      <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column — Eyebrow, Heading & Editorial Illustration */}
          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5468C4]">
              Why YAXORA
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.875rem,1.4rem+1.6vw,2.875rem)] font-medium leading-[1.1] tracking-[-0.03em] text-[#222222]">
              Experience that comes from{" "}
              <span className="font-[family-name:var(--font-accent)] text-[1.08em] font-normal italic tracking-[-0.01em] text-[#FF7448]">
                doing.
              </span>
            </h2>

            <StudentsIllustration />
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
                      <span className="mt-1 shrink-0 font-mono text-xs font-medium text-[#5468C4]">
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
