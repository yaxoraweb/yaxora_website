"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  CheckCircle2,
  FolderGit2,
  GitBranch,
  Layers,
  ShieldCheck,
} from "lucide-react";
import { INTERNSHIP_FIELDS } from "@/content/internshipFields";
import { INTERNSHIP_TIERS } from "@/content/tiers";
import { INTERNSHIP_PLANS } from "@/content/plans";

const sortedDays = [...INTERNSHIP_PLANS]
  .map((p) => p.days)
  .sort((a, b) => a - b);
const minDays = sortedDays[0];
const maxDays = sortedDays[sortedDays.length - 1];

export function InternshipsHero() {
  const prefersReducedMotion = Boolean(useReducedMotion());

  return (
    <section
      aria-labelledby="internships-hero-heading"
      className="bg-yaxora-grid relative flex min-h-[calc(100svh-84px)] items-center overflow-hidden py-10 lg:py-14"
    >
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-20 bg-gradient-to-b from-transparent via-[#FFF9F6]/75 to-[#FFF9F6]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1320px] px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
            }
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E4DED7] bg-[#FFFFFF] px-3.5 py-1.5 text-[13px] font-medium text-[#222222] shadow-[0_2px_10px_rgba(34,34,34,0.03)]">
              <span
                className="h-2 w-2 rounded-full bg-[#FF7448]"
                aria-hidden="true"
              />
              <span>Project-based virtual internships</span>
            </div>

            <h1
              id="internships-hero-heading"
              className="mt-5 font-sans text-[clamp(38px,4.8vw,66px)] font-medium leading-[1.05] tracking-[-0.035em] text-[#222222]"
            >
              Pick a field.
              <br />
              Build real{" "}
              <span
                className="font-accent italic font-normal text-[#FF7448] text-[1.08em]"
                style={{ letterSpacing: "-0.01em" }}
              >
                projects.
              </span>
            </h1>

            <p className="mt-4 max-w-[540px] text-[17px] font-normal leading-[1.6] text-[#6B655F] sm:text-[19px]">
              Fully online virtual internships for students across India. Choose
              your field and duration, build your own solution, and earn a
              verifiable certificate after passing.
            </p>
          </motion.div>

          {/* Right Column: Modern Program Snapshot Card */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }
            }
            className="lg:col-span-5"
          >
            <div className="rounded-[28px] border border-[#E4DED7] bg-[#FFFFFF] p-6 shadow-[0_14px_40px_rgba(34,34,34,0.06)] sm:p-7">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6B655F]">
                  Program Overview
                </span>
                <span className="inline-flex items-center rounded-full bg-[#FFE4D8] px-3 py-1 text-[12px] font-medium text-[#222222]">
                  Pay after passing
                </span>
              </div>

              {/* 3 Computed Metrics */}
              <div className="mt-5 grid grid-cols-3 gap-3">
                <div className="rounded-[18px] bg-[#FFF9F6] border border-[#E4DED7]/70 p-4">
                  <p className="font-sans text-[28px] font-semibold leading-none tracking-[-0.03em] text-[#222222]">
                    {INTERNSHIP_FIELDS.length}
                  </p>
                  <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-[#6B655F]">
                    Fields
                  </p>
                </div>

                <div className="rounded-[18px] bg-[#D3E1FF]/60 border border-[#5468C4]/15 p-4">
                  <p className="font-sans text-[28px] font-semibold leading-none tracking-[-0.03em] text-[#39428F]">
                    {INTERNSHIP_TIERS.length}
                  </p>
                  <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-[#39428F]/80">
                    Levels
                  </p>
                </div>

                <div className="rounded-[18px] bg-[#F6F1EC] border border-[#E4DED7]/70 p-4">
                  <p className="font-sans text-[24px] font-semibold leading-none tracking-[-0.03em] text-[#222222] sm:text-[26px]">
                    {minDays}–{maxDays}
                  </p>
                  <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-[#6B655F]">
                    Days
                  </p>
                </div>
              </div>

              {/* Key Characteristics */}
              <ul className="mt-5 space-y-2.5 border-t border-[#E4DED7] pt-5 text-[14px] text-[#222222]">
                <li className="flex items-center gap-2.5">
                  <FolderGit2
                    className="h-4 w-4 shrink-0 text-[#FF7448]"
                    aria-hidden="true"
                  />
                  <span>Starter repository provided with setup guide</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <GitBranch
                    className="h-4 w-4 shrink-0 text-[#5468C4]"
                    aria-hidden="true"
                  />
                  <span>Public GitHub repository submission</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-[#5A8A6B]"
                    aria-hidden="true"
                  />
                  <span>Requirement-by-requirement assessment &amp; feedback</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Layers
                    className="h-4 w-4 shrink-0 text-[#FF7448]"
                    aria-hidden="true"
                  />
                  <span>Beginner to Capstone progression</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <ShieldCheck
                    className="h-4 w-4 shrink-0 text-[#5468C4]"
                    aria-hidden="true"
                  />
                  <span>Unique ID &amp; public certificate verification</span>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
