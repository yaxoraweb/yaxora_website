"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  FolderGit2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const ASSESSMENT_ITEMS = [
  {
    code: "Req 01",
    title: "Independent architecture & clean structure",
    status: "MET",
    highlight: false,
  },
  {
    code: "Req 02",
    title: "Core user workflow & input validation",
    status: "MET",
    highlight: false,
  },
  {
    code: "Req 03",
    title: "Requirement-level feedback & public proof",
    status: "VERIFIED",
    detail: "Reviewed from submitted repository files",
    highlight: true,
  },
];

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  const fadeUp = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.48, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section className="relative pt-8 pb-12 sm:pt-10 sm:pb-16 lg:pt-12 lg:pb-16">
      <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Column — Hero Copy & Primary CTAs */}
          <div className="lg:col-span-7">
            <motion.div {...fadeUp(0)}>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E4DED7] bg-white px-4 py-1.5 shadow-[0_4px_14px_-6px_rgba(34,34,34,0.08)]">
                <span
                  className="h-2 w-2 rounded-full bg-[#FF7448]"
                  aria-hidden="true"
                />
                <span className="text-xs font-medium tracking-wide text-[#222222] sm:text-[13px]">
                  Virtual internships for students in India
                </span>
              </div>
            </motion.div>

            <motion.h1
              {...fadeUp(0.08)}
              className="mt-5 font-display text-[clamp(2.5rem,1.5rem+3.6vw,4.5rem)] font-medium leading-[1.04] tracking-[-0.035em] text-[#222222] sm:mt-6"
            >
              Practical experience.{" "}
              <span className="block">
                Built by{" "}
                <span className="font-[family-name:var(--font-accent)] text-[1.08em] font-normal italic tracking-[-0.01em] text-[#FF7448]">
                  you.
                </span>
              </span>
            </motion.h1>

            <motion.p
              {...fadeUp(0.16)}
              className="mt-5 max-w-[540px] text-[clamp(1.0625rem,1rem+0.3vw,1.25rem)] leading-[1.6] tracking-normal text-[#6B655F]"
            >
              YAXORA is a student ecosystem that begins with project-based
              virtual internships. Build a real project, get assessed against
              clear requirements, and develop work you can demonstrate.
            </motion.p>

            <motion.div
              {...fadeUp(0.24)}
              className="mt-7 flex flex-wrap items-center gap-3.5 sm:mt-8 sm:gap-4"
            >
              <Link
                href="/internships"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#FF7448] px-6 py-3.5 text-[15px] font-medium leading-[1.2] tracking-normal text-white shadow-[0_12px_28px_-8px_rgba(255,116,72,0.55)] transition-all hover:bg-[#E85C30] hover:shadow-[0_14px_30px_-8px_rgba(232,92,48,0.6)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF7448] sm:px-7"
              >
                <span>Explore Internships</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href="/about"
                className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-[#E4DED7] bg-white px-6 py-3.5 text-[15px] font-medium leading-[1.2] tracking-normal text-[#222222] shadow-[0_4px_14px_-6px_rgba(34,34,34,0.08)] transition-colors hover:bg-[#F6F1EC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#222222] sm:px-7"
              >
                Learn About YAXORA
              </Link>
            </motion.div>
          </div>

          {/* Right Column — Product Artifact Preview */}
          <motion.div
            {...fadeUp(0.18)}
            className="relative lg:col-span-5"
          >
            {/* Subtle ambient glow behind card */}
            <div
              className="pointer-events-none absolute -inset-4 -z-10 rounded-[2.5rem] bg-[radial-gradient(circle_at_60%_40%,rgba(211,225,255,0.45),rgba(255,228,216,0.35)_55%,transparent_80%)] blur-2xl"
              aria-hidden="true"
            />

            <div className="relative mx-auto max-w-[500px] rounded-3xl border border-[#E4DED7] bg-white p-5 shadow-[0_24px_60px_-16px_rgba(34,34,34,0.10)] sm:p-7 lg:ml-auto">
              {/* Top Meta Row */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#FFE4D8] px-3 py-1">
                  <Sparkles
                    className="h-3.5 w-3.5 text-[#E85C30]"
                    aria-hidden="true"
                  />
                  <span className="text-xs font-medium text-[#E85C30]">
                    Independent Project Brief
                  </span>
                </div>

                <span className="rounded-full bg-[#D3E1FF] px-3 py-1 text-xs font-medium text-[#39428F]">
                  15–180 Days · Beginner to Capstone
                </span>
              </div>

              {/* GitHub Submission Pill */}
              <div className="mt-5 flex items-center justify-between gap-3 rounded-2xl border border-[#E4DED7]/80 bg-[#F6F1EC] px-4 py-3">
                <div className="flex min-w-0 items-center gap-2.5">
                  <FolderGit2
                    className="h-4 w-4 shrink-0 text-[#222222]"
                    aria-hidden="true"
                  />
                  <span className="truncate font-mono text-[14px] font-normal leading-[1.4] tracking-normal text-[#222222]">
                    github.com/student/yaxora-project
                  </span>
                </div>
                <span className="shrink-0 rounded-full bg-white px-2.5 py-0.5 text-[11px] font-medium text-[#6B655F] ring-1 ring-[#E4DED7]">
                  Public Repo
                </span>
              </div>

              {/* Requirement Assessment Rows */}
              <div className="mt-4 space-y-2.5">
                {ASSESSMENT_ITEMS.map((item) =>
                  item.highlight ? (
                    <div
                      key={item.code}
                      className="rounded-2xl border border-[#D3E1FF] bg-[#E8EFFF] p-3.5"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-2.5">
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#5468C4]"
                            aria-hidden="true"
                          />
                          <div>
                            <p className="text-xs font-semibold text-[#39428F]">
                              {item.code} · {item.title}
                            </p>
                            {item.detail && (
                              <p className="mt-0.5 text-xs text-[#5468C4]">
                                {item.detail}
                              </p>
                            )}
                          </div>
                        </div>
                        <span className="shrink-0 rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-semibold text-[#5468C4]">
                          {item.status}
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div
                      key={item.code}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-[#E4DED7]/75 bg-[#FFF9F6] px-3.5 py-3"
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <CheckCircle2
                          className="h-4 w-4 shrink-0 text-[#5A8A6B]"
                          aria-hidden="true"
                        />
                        <span className="truncate text-xs font-medium text-[#222222] sm:text-[13px]">
                          {item.code} · {item.title}
                        </span>
                      </div>
                      <span className="shrink-0 rounded-full bg-[#5A8A6B]/12 px-2.5 py-0.5 text-[11px] font-semibold text-[#5A8A6B]">
                        {item.status}
                      </span>
                    </div>
                  )
                )}
              </div>

              {/* Bottom Proof Strip */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#E4DED7] pt-4">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#D3E1FF] text-[#5468C4]">
                    <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#222222]">
                      Verifiable Certificate
                    </p>
                    <p className="text-[11px] text-[#6B655F]">
                      Payable only after passing
                    </p>
                  </div>
                </div>

                <span className="rounded-full bg-[#F6F1EC] px-3 py-1 text-[11px] font-medium text-[#6B655F]">
                  No starter templates
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
