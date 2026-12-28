"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { HeroOrbit } from "@/components/marketing/hero-orbit";

function HeroBlueprintVisual({ reduced }: { reduced: boolean }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 160, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 160, damping: 20 });

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [8, -8]);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (reduced || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  }

  function handleMouseEnter() {
    setHovered(true);
  }

  function handleMouseLeave() {
    setHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  }

  return (
    <div
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: 1100 }}
      className="relative mx-auto w-full max-w-[580px] cursor-pointer select-none py-4 lg:ml-auto lg:max-w-[620px]"
    >
      {/* Shared hover wrapper: image + HeroOrbit never drift apart */}
      <motion.div
        style={
          reduced
            ? undefined
            : {
              rotateX,
              rotateY,
              transformStyle: "preserve-3d",
            }
        }
        animate={
          reduced
            ? undefined
            : {
              y: hovered ? -8 : 0,
              scale: hovered ? 1.03 : 1,
            }
        }
        transition={{ type: "spring", stiffness: 220, damping: 20 }}
        className="relative"
      >
        <Image
          src="/images/hero-blueprint-3d.png"
          alt="3D illustration of a periwinkle laptop, coral project notebooks, and rolled certificate with ribbon seal emerging from fine blue architectural blueprint wireframe lines"
          width={886}
          height={674}
          priority
          className="block h-auto w-full drop-shadow-[0_22px_36px_rgba(84,104,196,0.16)]"
        />
        <HeroOrbit />
      </motion.div>
    </div>
  );
}

export function HeroSection() {
  const prefersReducedMotion = Boolean(useReducedMotion());

  const fadeUp = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
        initial: { opacity: 0, y: 18 },
        animate: { opacity: 1, y: 0 },
        transition: {
          duration: 0.48,
          delay,
          ease: [0.22, 1, 0.36, 1] as const,
        },
      };

  return (
    <section className="relative pt-2 pb-10 sm:pt-4 sm:pb-12 lg:pt-4 lg:pb-12">
      <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-8">
          {/* Left Column — Hero Copy & Primary CTAs */}
          <div className="lg:col-span-6">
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

          {/* Right Column — Transparent 3D Blueprint-to-Reality Visual */}
          <motion.div {...fadeUp(0.18)} className="relative lg:col-span-6">
            <HeroBlueprintVisual reduced={prefersReducedMotion} />
          </motion.div>
        </div>

        {/* Clean Scroll to Explore cue */}
        <motion.div
          {...fadeUp(0.32)}
          className="mt-6 flex justify-center sm:mt-8"
        >
          <a
            href="#why-yaxora"
            className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.12em] text-[#6B655F] transition-colors hover:text-[#222222] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF7448]"
          >
            <span>Scroll to explore</span>
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
