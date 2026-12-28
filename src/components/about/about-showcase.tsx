"use client";

import React, { useRef } from "react";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowDown, ArrowRight, Check } from "lucide-react";
import {
  ABOUT_ECOSYSTEM_COPY,
  ABOUT_HERO_COPY,
  ABOUT_PRINCIPLES_COPY,
  ABOUT_ROADMAP_CTA_COPY,
  ABOUT_STORY_COPY,
} from "@/content/aboutPage";

function StoryLine({
  text,
  index,
  progress,
  reduced,
}: {
  text: string;
  index: number;
  progress: MotionValue<number>;
  reduced: boolean;
}) {
  const start = index * 0.24;
  const end = start + 0.3;
  const opacity = useTransform(progress, [start, end], [0.2, 1]);
  const y = useTransform(progress, [start, end], [16, 0]);

  return (
    <motion.p
      style={reduced ? undefined : { opacity, y }}
      className="font-sans text-[clamp(22px,2.5vw,32px)] font-normal leading-[1.38] tracking-[-0.025em] text-[#222222]"
    >
      {text}
    </motion.p>
  );
}

export function AboutShowcase() {
  const prefersReducedMotion = Boolean(useReducedMotion());

  const pageRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const storyRef = useRef<HTMLElement>(null);
  const workRef = useRef<HTMLElement>(null);
  const roadmapRef = useRef<HTMLElement>(null);

  // 1. Page-wide progress line
  const { scrollYProgress: pageProgress } = useScroll({
    target: pageRef,
    offset: ["start start", "end end"],
  });
  const smoothPage = useSpring(pageProgress, { stiffness: 120, damping: 28 });

  // 2. Hero card fan-out parallax
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const card0Y = useTransform(heroProgress, [0, 1], [0, -45]);
  const card1Y = useTransform(heroProgress, [0, 1], [0, -15]);
  const card2Y = useTransform(heroProgress, [0, 1], [0, 22]);
  const card0Rot = useTransform(heroProgress, [0, 1], [-4, -9]);
  const card2Rot = useTransform(heroProgress, [0, 1], [3, 8]);
  const heroTitleY = useTransform(heroProgress, [0, 1], [0, -32]);

  // 3. Story & mission illumination
  const { scrollYProgress: storyProgress } = useScroll({
    target: storyRef,
    offset: ["start 82%", "end 45%"],
  });
  const smoothStory = useSpring(storyProgress, { stiffness: 110, damping: 26 });
  const storyLineScaleY = useTransform(smoothStory, [0, 1], [0, 1]);

  // 4. Ecosystem gentle synchronized lift (straight aligned baseline)
  const { scrollYProgress: workProgress } = useScroll({
    target: workRef,
    offset: ["start end", "end start"],
  });
  const internshipY = useTransform(workProgress, [0, 1], [18, -18]);
  const academyY = useTransform(workProgress, [0, 1], [18, -18]);

  // 5. Roadmap ascending step-card scroll choreography
  const { scrollYProgress: roadmapProgress } = useScroll({
    target: roadmapRef,
    offset: ["start 88%", "end 70%"],
  });
  const smoothRoadmap = useSpring(roadmapProgress, { stiffness: 110, damping: 24 });
  const bgWordX = useTransform(smoothRoadmap, [0, 1], ["-5%", "5%"]);

  const step0X = useTransform(smoothRoadmap, [0, 0.55], [-24, 0]);
  const step0Y = useTransform(smoothRoadmap, [0, 0.55], [34, 0]);
  const step0Scale = useTransform(smoothRoadmap, [0, 0.55], [0.94, 1]);
  const step0Opacity = useTransform(smoothRoadmap, [0, 0.4], [0.35, 1]);

  const step1Y = useTransform(smoothRoadmap, [0.15, 0.65], [44, 0]);
  const step1Rotate = useTransform(smoothRoadmap, [0.15, 0.65], [2, 0]);
  const step1Scale = useTransform(smoothRoadmap, [0.15, 0.65], [0.93, 1]);
  const step1Opacity = useTransform(smoothRoadmap, [0.15, 0.5], [0.3, 1]);

  const step2X = useTransform(smoothRoadmap, [0.3, 0.78], [24, 0]);
  const step2Y = useTransform(smoothRoadmap, [0.3, 0.78], [54, 0]);
  const step2Rotate = useTransform(smoothRoadmap, [0.3, 0.78], [-2, 0]);
  const step2Scale = useTransform(smoothRoadmap, [0.3, 0.78], [0.92, 1]);
  const step2Opacity = useTransform(smoothRoadmap, [0.3, 0.62], [0.25, 1]);

  const roadmapCardStyles = [
    { x: step0X, y: step0Y, scale: step0Scale, opacity: step0Opacity },
    { y: step1Y, rotate: step1Rotate, scale: step1Scale, opacity: step1Opacity },
    { x: step2X, y: step2Y, rotate: step2Rotate, scale: step2Scale, opacity: step2Opacity },
  ];

  const roadmapCardThemes = [
    {
      card: "border-[#FF9B78]/45 bg-[#FFE4D8]/85",
      badge: "bg-[#FF7448] text-white",
      desc: "Live virtual internships across 8 fields.",
    },
    {
      card: "border-[#5468C4]/30 bg-[#D3E1FF]/85",
      badge: "bg-[#39428F] text-white",
      desc: "45-day live online batch courses.",
    },
    {
      card: "border-dashed border-[#5468C4]/40 bg-white/95",
      badge: "bg-[#F6F1EC] text-[#5468C4]",
      desc: "A shared space to learn and build together.",
    },
  ];

  const cardTransforms = [
    { y: card0Y, rotate: card0Rot },
    { y: card1Y, rotate: 0 },
    { y: card2Y, rotate: card2Rot },
  ];

  return (
    <div ref={pageRef} className="relative bg-[#FFF9F6]">
      {/* Thin continuous scroll progress ribbon at top edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px]"
      >
        <motion.div
          style={{
            scaleX: prefersReducedMotion ? 1 : smoothPage,
            transformOrigin: "left",
          }}
          className="h-full bg-[#FF7448]"
        />
      </div>

      {/* ================================================================= */}
      {/* 1. LIGHT PARALLAX SPLIT HERO                                      */}
      {/* ================================================================= */}
      <section
        ref={heroRef}
        className="bg-yaxora-grid relative overflow-hidden pt-14 pb-20 sm:pt-20 sm:pb-24 lg:flex lg:min-h-[calc(100svh-84px)] lg:items-center lg:py-16"
      >
        {/* Soft blush & periwinkle washes */}
        <motion.div
          aria-hidden="true"
          animate={
            prefersReducedMotion
              ? undefined
              : { x: [0, 26, -12, 0], y: [0, -18, 12, 0] }
          }
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -top-24 right-[8%] h-[420px] w-[420px] rounded-full bg-[#FF7448]/14 blur-[110px]"
        />
        <motion.div
          aria-hidden="true"
          animate={
            prefersReducedMotion
              ? undefined
              : { x: [0, -22, 16, 0], y: [0, 18, -14, 0] }
          }
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute bottom-0 left-[4%] h-[420px] w-[420px] rounded-full bg-[#5468C4]/14 blur-[115px]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#FFF9F6] to-transparent"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1320px] px-4 sm:px-6">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy */}
            <motion.div
              style={prefersReducedMotion ? undefined : { y: heroTitleY }}
              className="lg:col-span-7"
            >
              <motion.span
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="inline-flex items-center gap-2 rounded-full border border-[#E4DED7] bg-white/90 px-4 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#5468C4] shadow-xs"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF7448]" />
                {ABOUT_HERO_COPY.badge}
              </motion.span>

              <motion.h1
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.52,
                  delay: 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-6 font-sans text-[clamp(40px,5.6vw,72px)] font-medium leading-[1.02] tracking-[-0.042em] text-[#222222]"
              >
                {ABOUT_HERO_COPY.headingPrefix}
                <span className="font-accent italic font-normal text-[#FF7448]">
                  {ABOUT_HERO_COPY.headingAccent}
                </span>
                {ABOUT_HERO_COPY.headingSuffix}
              </motion.h1>

              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.48,
                  delay: 0.14,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-6 max-w-[48ch] text-[17.5px] leading-[1.6] text-[#6B655F] sm:text-[19px]"
              >
                {ABOUT_HERO_COPY.subtext}
              </motion.p>

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.45,
                  delay: 0.22,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-9 flex flex-wrap items-center gap-6"
              >
                <Link
                  href={ABOUT_HERO_COPY.ctaHref}
                  className="inline-flex min-h-[52px] items-center gap-2.5 rounded-full bg-[#FF7448] px-8 py-3 text-[15px] font-medium text-white shadow-[0_14px_34px_-10px_rgba(255,116,72,0.55)] transition-colors hover:bg-[#E85C30] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5468C4]"
                >
                  <span>{ABOUT_HERO_COPY.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <a
                  href="#our-mission"
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-[15px] font-medium text-[#222222] underline decoration-[#E4DED7] underline-offset-8 transition-colors hover:text-[#5468C4] hover:decoration-[#5468C4]"
                >
                  <span>Scroll to explore</span>
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </a>
              </motion.div>
            </motion.div>

            {/* Right: Parallax Fan-Out Manifesto Deck */}
            <div className="relative lg:col-span-5">
              <div className="space-y-4">
                {ABOUT_HERO_COPY.deckCards.map((card, idx) => (
                  <motion.div
                    key={card.num}
                    initial={prefersReducedMotion ? false : { opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    style={
                      prefersReducedMotion
                        ? undefined
                        : {
                            y: cardTransforms[idx].y,
                            rotate: cardTransforms[idx].rotate,
                          }
                    }
                    transition={{
                      duration: 0.55,
                      delay: 0.16 + idx * 0.1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`rounded-[26px] border p-6 shadow-[0_20px_50px_-28px_rgba(34,34,34,0.18)] ${card.bg} ${card.border}`}
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="font-sans text-[28px] font-medium leading-none tracking-[-0.03em] text-[#222222]">
                        {card.title}
                      </span>
                      <span className="font-mono text-[11px] font-semibold text-[#5468C4]">
                        {card.num}
                      </span>
                    </div>
                    <p className="mt-2 text-[14px] text-[#6B655F]">{card.note}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 2. MISSION & SCROLL-ILLUMINATED STORY                             */}
      {/* ================================================================= */}
      <section
        id="our-mission"
        ref={storyRef}
        aria-labelledby="about-mission-heading"
        className="scroll-mt-[92px] border-y border-[#E4DED7] bg-[#FFFFFF] py-20 sm:py-28"
      >
        <div className="mx-auto w-full max-w-[1120px] px-4 sm:px-6">
          {/* Mission Band */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-[32px] border border-[#FF9B78]/40 bg-[#FFF9F6] p-8 sm:p-12"
          >
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#C94A22] sm:text-base">
              {ABOUT_STORY_COPY.missionEyebrow}
            </p>
            <h2
              id="about-mission-heading"
              className="mt-4 font-sans text-[clamp(26px,3.6vw,44px)] font-medium leading-[1.15] tracking-[-0.032em] text-[#222222]"
            >
              {ABOUT_STORY_COPY.missionStatement}
            </h2>
          </motion.div>

          {/* Scroll-illuminated story with drawing left spine */}
          <div className="mt-16 grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#5468C4] sm:text-base">
                  {ABOUT_STORY_COPY.storyEyebrow}
                </p>
                <h3 className="mt-2 font-sans text-[clamp(26px,2.8vw,34px)] font-medium leading-[1.14] tracking-[-0.03em] text-[#222222]">
                  {ABOUT_STORY_COPY.storyHeading}
                </h3>
              </div>
            </div>

            <div className="relative pl-7 sm:pl-10 lg:col-span-8">
              <div
                aria-hidden="true"
                className="absolute top-1 bottom-1 left-0 w-[3px] rounded-full bg-[#E4DED7]"
              />
              <motion.div
                aria-hidden="true"
                style={{
                  scaleY: prefersReducedMotion ? 1 : storyLineScaleY,
                  transformOrigin: "top",
                }}
                className="absolute top-1 bottom-1 left-0 w-[3px] rounded-full bg-[#FF7448]"
              />
              <div className="space-y-8">
                {ABOUT_STORY_COPY.storyLines.map((line, idx) => (
                  <StoryLine
                    key={line}
                    text={line}
                    index={idx}
                    progress={smoothStory}
                    reduced={prefersReducedMotion}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 3. MODERN SHOWCASE: WHAT WE DO & WHO IT'S FOR                     */}
      {/* ================================================================= */}
      <section
        ref={workRef}
        aria-labelledby="about-work-heading"
        className="overflow-x-clip py-20 sm:py-28"
      >
        <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6">
          <div className="max-w-xl">
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#5468C4] sm:text-base">
              {ABOUT_ECOSYSTEM_COPY.eyebrow}
            </p>
            <h2
              id="about-work-heading"
              className="mt-3 font-sans text-[clamp(30px,3.8vw,48px)] font-medium leading-[1.06] tracking-[-0.035em] text-[#222222]"
            >
              {ABOUT_ECOSYSTEM_COPY.heading}
            </h2>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2 lg:items-stretch">
            {/* Virtual Internships — Modern Frosted Sheet */}
            <motion.article
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              whileHover={prefersReducedMotion ? undefined : { y: -6 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              style={prefersReducedMotion ? undefined : { y: internshipY }}
              className="group relative flex flex-col justify-between overflow-hidden rounded-[32px] border border-[#5468C4]/25 bg-[#D3E1FF] p-8 shadow-[0_24px_60px_-34px_rgba(57,66,143,0.22)] transition-shadow hover:shadow-[0_30px_65px_-30px_rgba(57,66,143,0.3)] sm:p-10"
            >
              {/* Expanding corner ring */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -bottom-16 h-56 w-56 rounded-full border border-[#39428F]/12 transition-transform duration-500 group-hover:scale-125"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-8 -bottom-8 h-36 w-36 rounded-full border border-[#39428F]/18 transition-transform duration-500 group-hover:scale-110"
              />

              <div className="relative z-10">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/90 px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#39428F] shadow-xs">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#5468C4]" />
                    {ABOUT_ECOSYSTEM_COPY.internships.badge}
                  </span>
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#39428F]/70">
                    01
                  </span>
                </div>

                {/* Abstract Feature Pills Bar */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {["8 fields", "GitHub submission", "AI review"].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#5468C4]/18 bg-white/75 px-3 py-1 font-mono text-[11px] text-[#222222] backdrop-blur-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="mt-6 font-sans text-[clamp(28px,3vw,36px)] font-medium leading-[1.1] tracking-[-0.03em] text-[#222222]">
                  {ABOUT_ECOSYSTEM_COPY.internships.title}
                </h3>
                <p className="mt-3 max-w-[46ch] text-[15.5px] leading-[1.6] text-[#222222]/80">
                  {ABOUT_ECOSYSTEM_COPY.internships.description}
                </p>
              </div>

              <div className="relative z-10 mt-9 border-t border-[#5468C4]/15 pt-6">
                <Link
                  href={ABOUT_ECOSYSTEM_COPY.internships.ctaHref}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#39428F] px-6 py-2.5 text-[14.5px] font-medium text-white transition-all hover:bg-[#5468C4] group-hover:gap-3"
                >
                  <span>{ABOUT_ECOSYSTEM_COPY.internships.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
              </div>
            </motion.article>

            {/* YAXORA Academy — Modern Frosted Sheet */}
            <motion.article
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              whileHover={prefersReducedMotion ? undefined : { y: -6 }}
              transition={{ duration: 0.45, delay: prefersReducedMotion ? 0 : 0.08, ease: [0.22, 1, 0.36, 1] }}
              style={prefersReducedMotion ? undefined : { y: academyY }}
              className="group relative flex flex-col justify-between overflow-hidden rounded-[32px] border border-[#FF9B78]/45 bg-[#FFE4D8] p-8 shadow-[0_24px_60px_-34px_rgba(232,92,48,0.2)] transition-shadow hover:shadow-[0_30px_65px_-30px_rgba(232,92,48,0.28)] sm:p-10"
            >
              {/* Expanding corner ring */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -bottom-16 h-56 w-56 rounded-full border border-[#FF7448]/14 transition-transform duration-500 group-hover:scale-125"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-8 -bottom-8 h-36 w-36 rounded-full border border-[#FF7448]/22 transition-transform duration-500 group-hover:scale-110"
              />

              <div className="relative z-10">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/90 px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#C94A22] shadow-xs">
                    <span className="relative flex h-2 w-2">
                      {!prefersReducedMotion && (
                        <motion.span
                          aria-hidden="true"
                          animate={{ scale: [1, 2], opacity: [0.7, 0] }}
                          transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
                          className="absolute inset-0 rounded-full bg-[#FF7448]"
                        />
                      )}
                      <span className="relative h-2 w-2 rounded-full bg-[#FF7448]" />
                    </span>
                    {ABOUT_ECOSYSTEM_COPY.academy.badge}
                  </span>
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#C94A22]/70">
                    02
                  </span>
                </div>

                {/* Abstract Feature Pills Bar */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {["45 days", "Live batch", "₹4,999"].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#FF9B78]/35 bg-white/75 px-3 py-1 font-mono text-[11px] text-[#222222] backdrop-blur-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="mt-6 font-sans text-[clamp(28px,3vw,36px)] font-medium leading-[1.1] tracking-[-0.03em] text-[#222222]">
                  {ABOUT_ECOSYSTEM_COPY.academy.title}
                </h3>
                <p className="mt-3 max-w-[46ch] text-[15.5px] leading-[1.6] text-[#222222]/80">
                  {ABOUT_ECOSYSTEM_COPY.academy.description}
                </p>
              </div>

              <div className="relative z-10 mt-9 border-t border-[#FF9B78]/25 pt-6">
                <Link
                  href={ABOUT_ECOSYSTEM_COPY.academy.ctaHref}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#FF7448] px-6 py-2.5 text-[14.5px] font-medium text-white shadow-[0_12px_26px_-8px_rgba(255,116,72,0.52)] transition-all hover:bg-[#E85C30] group-hover:gap-3"
                >
                  <span>{ABOUT_ECOSYSTEM_COPY.academy.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
              </div>
            </motion.article>
          </div>

          <div className="mt-14 grid gap-4 md:grid-cols-3">
            {ABOUT_ECOSYSTEM_COPY.audiences.map((item, idx) => (
              <motion.div
                key={item.label}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.45,
                  delay: prefersReducedMotion ? 0 : idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="rounded-[24px] border border-[#E4DED7] bg-[#FFFFFF] p-6"
              >
                <p className="font-sans text-[19px] font-medium tracking-[-0.02em] text-[#222222]">
                  {item.label}
                </p>
                <p className="mt-2 text-[14.5px] leading-[1.55] text-[#6B655F]">
                  {item.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 4. STICKY STACKING DECK: PRINCIPLES & PROMISES (ALL LIGHT)        */}
      {/* ================================================================= */}
      <section
        aria-labelledby="about-principles-heading"
        className="border-y border-[#E4DED7] bg-[#F6F1EC]/75 py-20 sm:py-28"
      >
        <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6">
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Sticky Left Heading + Promises Summary */}
            <div className="lg:sticky lg:top-28 lg:col-span-5">
              <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#5468C4] sm:text-base">
                {ABOUT_PRINCIPLES_COPY.eyebrow}
              </p>
              <h2
                id="about-principles-heading"
                className="mt-3 font-sans text-[clamp(30px,3.8vw,46px)] font-medium leading-[1.06] tracking-[-0.035em] text-[#222222]"
              >
                {ABOUT_PRINCIPLES_COPY.heading}
              </h2>

              <ul className="mt-8 space-y-3">
                {ABOUT_PRINCIPLES_COPY.promises.map((p) => (
                  <li
                    key={p.title}
                    className="flex items-start gap-3 rounded-[18px] border border-[#E4DED7] bg-white/85 px-4 py-3.5"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#5468C4] text-white">
                      <Check className="h-3 w-3 stroke-[3]" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[14.5px] font-semibold text-[#222222]">
                        {p.title}
                      </p>
                      <p className="mt-0.5 text-[13.5px] leading-[1.45] text-[#6B655F]">
                        {p.text}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: Smooth Sticky Stacking Principle Cards */}
            <div className="space-y-6 lg:col-span-7">
              {ABOUT_PRINCIPLES_COPY.values.map((val, idx) => (
                <div
                  key={val.num}
                  style={{ top: `${112 + idx * 18}px` }}
                  className={`sticky rounded-[30px] border border-[#E4DED7] p-8 shadow-[0_22px_50px_-30px_rgba(34,34,34,0.18)] sm:p-10 ${val.bg}`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span
                      className={`rounded-full px-3 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] ${val.badgeBg}`}
                    >
                      {val.tag}
                    </span>
                    <span className={`font-mono text-[13px] font-semibold ${val.accent}`}>
                      {val.num}
                    </span>
                  </div>
                  <h3 className="mt-8 font-sans text-[clamp(28px,3vw,38px)] font-medium leading-[1.1] tracking-[-0.03em] text-[#222222]">
                    {val.title}
                  </h3>
                  <p className="mt-3 max-w-[44ch] text-[16.5px] leading-[1.6] text-[#6B655F]">
                    {val.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 5. BRIGHT ROADMAP (ASCENDING SCROLL DECK) & CLEAN CLOSING CTA     */}
      {/* ================================================================= */}
      <section
        ref={roadmapRef}
        aria-labelledby="about-roadmap-heading"
        className="overflow-x-clip py-16 pb-24 sm:py-24 sm:pb-28"
      >
        <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6">
          <div className="relative overflow-hidden rounded-[36px] border border-[#E4DED7] bg-[#FFFFFF] p-8 shadow-[0_24px_60px_-34px_rgba(34,34,34,0.12)] sm:p-12 lg:p-16">
            {/* Subtle dot pattern */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-40"
              style={{
                backgroundImage:
                  "radial-gradient(rgba(84,104,196,0.22) 1px, transparent 1px)",
                backgroundSize: "24px 24px",
              }}
            />

            {/* Subtle drifting background typography positioned cleanly above cards */}
            <motion.p
              aria-hidden="true"
              style={prefersReducedMotion ? undefined : { x: bgWordX }}
              className="pointer-events-none absolute top-[210px] left-1/2 -translate-x-1/2 select-none whitespace-nowrap font-sans text-[clamp(64px,11vw,148px)] font-semibold leading-none tracking-[-0.05em] text-[#5468C4]/[0.11] md:top-[220px]"
            >
              BUILD · GROW · LEARN
            </motion.p>

            <div className="relative z-10">
              <div className="max-w-2xl">
                <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#5468C4] sm:text-base">
                  {ABOUT_ROADMAP_CTA_COPY.eyebrow}
                </p>
                <h2
                  id="about-roadmap-heading"
                  className="mt-3 font-sans text-[clamp(30px,4vw,48px)] font-medium leading-[1.06] tracking-[-0.035em] text-[#222222]"
                >
                  {ABOUT_ROADMAP_CTA_COPY.heading}
                </h2>
                <p className="mt-3 text-[16.5px] leading-[1.6] text-[#6B655F]">
                  {ABOUT_ROADMAP_CTA_COPY.subtext}
                </p>
              </div>

              {/* Straight-Aligned Scroll-Choreographed Step Cards */}
              <div className="mt-14 grid gap-5 sm:mt-16 md:grid-cols-3 md:items-stretch">
                {ABOUT_ROADMAP_CTA_COPY.stages.map((stage, idx) => {
                  const theme = roadmapCardThemes[idx];
                  return (
                    <motion.div
                      key={stage.tag}
                      style={
                        prefersReducedMotion
                          ? undefined
                          : roadmapCardStyles[idx]
                      }
                      className={`flex min-h-[180px] flex-col justify-between rounded-[28px] border p-7 shadow-[0_24px_54px_-30px_rgba(34,34,34,0.18)] backdrop-blur-sm ${theme.card}`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span
                          className={`rounded-full px-3 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] ${theme.badge}`}
                        >
                          {stage.tag}
                        </span>
                        <span className="font-mono text-[12px] font-medium text-[#6B655F]">
                          0{idx + 1}
                        </span>
                      </div>

                      <div className="mt-8">
                        <p className="font-sans text-[26px] font-medium leading-none tracking-[-0.03em] text-[#222222]">
                          {stage.label}
                        </p>
                        <p className="mt-2.5 text-[14px] leading-[1.5] text-[#222222]/75">
                          {theme.desc}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Divider + Closing CTA */}
              <div className="mt-14 flex flex-col items-start justify-between gap-8 border-t border-[#E4DED7] pt-10 lg:flex-row lg:items-end">
                <div>
                  <h3 className="font-sans text-[clamp(30px,4vw,48px)] font-medium leading-[1.06] tracking-[-0.035em] text-[#222222]">
                    {ABOUT_ROADMAP_CTA_COPY.closingHeading}
                  </h3>
                  <p className="mt-2.5 text-[16.5px] text-[#6B655F]">
                    {ABOUT_ROADMAP_CTA_COPY.closingSubtext}
                  </p>
                </div>

                <Link
                  href={ABOUT_ROADMAP_CTA_COPY.ctaHref}
                  className="inline-flex min-h-[54px] shrink-0 items-center gap-2.5 rounded-full bg-[#FF7448] px-8 py-3.5 text-[15.5px] font-medium text-white shadow-[0_14px_34px_-10px_rgba(255,116,72,0.55)] transition-colors hover:bg-[#E85C30] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5468C4]"
                >
                  <span>{ABOUT_ROADMAP_CTA_COPY.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
