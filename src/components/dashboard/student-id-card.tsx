"use client";

import React, { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Check, Copy, ShieldCheck, Sparkles, User } from "lucide-react";
import { YaxoraLogo } from "@/components/yaxora-logo";
import { DitherVeil } from "@/components/dashboard/dither-veil";
import type { StudentProfile } from "@/lib/dashboard/types";

interface StudentIdCardProps {
  profile: StudentProfile;
  activeDomain?: string;
}

function GenderGlyph({ gender }: { gender: StudentProfile["gender"] }) {
  if (gender === "male") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-label="Male"
        className="h-4 w-4 text-[#D3E1FF]"
      >
        <circle cx="10" cy="14" r="5" />
        <path d="M19 5l-5.4 5.4" />
        <path d="M15 5h4v4" />
      </svg>
    );
  }
  if (gender === "female") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-label="Female"
        className="h-4 w-4 text-[#FFE4D8]"
      >
        <circle cx="12" cy="9" r="5" />
        <path d="M12 14v7" />
        <path d="M9 18h6" />
      </svg>
    );
  }
  return <User className="h-4 w-4 text-[#D3E1FF]" aria-hidden="true" />;
}

export function StudentIdCard({ profile, activeDomain }: StudentIdCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReduced = Boolean(useReducedMotion());
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });
  const [copied, setCopied] = useState(false);

  const regNo = profile.studentCode || "PENDING";
  const displayName = profile.certificateName || profile.fullName || "Student";
  const issueYear = regNo.startsWith("YXS-") ? `20${regNo.slice(4, 6)}` : "2026";
  const backdropSrc =
    profile.gender === "male"
      ? "/images/id-headshot-male-v3.png"
      : profile.gender === "female"
        ? "/images/id-headshot-female-v2.png"
        : "/images/id-card-backdrop.png";

  function handleMove(e: React.PointerEvent<HTMLDivElement>) {
    if (prefersReduced || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 9,
      ry: (px - 0.5) * 11,
      gx: px * 100,
      gy: py * 100,
    });
  }

  function handleLeave() {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
  }

  async function handleCopy() {
    if (!profile.studentCode) return;
    try {
      await navigator.clipboard.writeText(profile.studentCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  }

  return (
    <div className="space-y-3" style={{ perspective: "1200px" }}>
      <motion.div
        ref={cardRef}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        animate={
          prefersReduced ? undefined : { rotateX: tilt.rx, rotateY: tilt.ry }
        }
        transition={{ type: "spring", stiffness: 260, damping: 24, mass: 0.6 }}
        className="group relative flex aspect-[3/4] w-full max-w-[380px] flex-col overflow-hidden rounded-[24px] border border-[#120f17]/15 bg-[#f4f1ea] text-[#120f17] shadow-[0_32px_70px_-24px_rgba(18,15,23,0.32)]"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Top Accent Stripe */}
        <div
          aria-hidden="true"
          className="relative z-20 flex h-1.5 w-full shrink-0"
        >
          <div className="w-1/2 bg-[#FF7448]" />
          <div className="w-1/2 bg-[#39428F]" />
        </div>

        {/* Top Header */}
        <div className="relative z-20 flex items-center justify-between border-b border-[#E4DED7] bg-[#FFF9F6] px-5 py-3.5">
          <div>
            <YaxoraLogo className="h-[19px] text-[#222222]" />
            <p className="mt-0.5 font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#5468C4]">
              Student Identity
            </p>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full border border-[#D3E1FF] bg-[#E8EFFF] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#39428F]">
            <ShieldCheck className="h-3 w-3 text-[#FF7448]" aria-hidden="true" />
            <span>Verified</span>
          </span>
        </div>

        {/* Center Floyd-Steinberg DitherVeil Headshot Stage */}
        <div className="relative min-h-0 flex-1 overflow-hidden bg-[#f4f1ea]">
          <DitherVeil
            key={backdropSrc}
            src={backdropSrc}
            pixelSize={2}
            inkColor="#120f17"
            paperColor="#f4f1ea"
            rimColor="#FF7448"
            revealRadius={200}
            softness={0.6}
            linger={1}
            contrast={1.15}
            clickBurst
          />

          {/* Subtle gradient scrim at bottom so identity text pops cleanly */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#120f17]/88 via-[#120f17]/48 to-transparent"
          />

          {/* Specular pointer sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background: `radial-gradient(280px circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,116,72,0.16), transparent 60%)`,
            }}
          />

          {/* Gender Badge Chip */}
          <div className="absolute top-3 right-3 z-10 inline-flex items-center gap-1.5 rounded-full border border-[#FFF9F6]/20 bg-[#120f17]/75 px-2.5 py-1 text-[10.5px] font-medium text-[#FFF9F6] backdrop-blur-sm">
            <GenderGlyph gender={profile.gender} />
            <span className="capitalize">
              {profile.gender === "male"
                ? "Male"
                : profile.gender === "female"
                  ? "Female"
                  : "Intern"}
            </span>
          </div>

          {/* Student Name Overlay */}
          <div className="absolute inset-x-0 bottom-0 z-10 px-5 pb-3.5 text-[#FFF9F6]">
            <h2 className="text-[24px] leading-[1.08] font-semibold tracking-[-0.025em]">
              {displayName}
            </h2>
            <p className="mt-0.5 text-[12px] text-[#D3E1FF]">
              {profile.studentCategory || "YAXORA Member"}
              {profile.state ? ` · ${profile.state}` : " · India"}
            </p>
          </div>
        </div>

        {/* Bottom Unique Registration Number Bar */}
        <div className="relative z-20 flex items-center justify-between gap-3 border-t border-[#120f17]/15 bg-[#120f17] px-5 py-3.5 text-[#FFF9F6]">
          <div className="min-w-0">
            <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#D3E1FF]/70">
              Registration No.
            </p>
            <p className="mt-0.5 font-mono text-[16px] font-semibold tracking-[0.06em] text-[#FFF9F6]">
              {regNo}
            </p>
            <p className="mt-0.5 truncate font-mono text-[10px] text-[#FFF9F6]/60">
              {profile.githubUsername ? `github.com/${profile.githubUsername}` : "yaxora.in"}
              {" · "}EST. {issueYear}
            </p>
          </div>

          {profile.studentCode ? (
            <button
              type="button"
              onClick={handleCopy}
              aria-label="Copy registration number"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#FFF9F6]/20 bg-[#FFF9F6]/10 text-[#FFF9F6] transition-colors hover:border-[#FF7448] hover:bg-[#FF7448] hover:text-[#222222]"
            >
              {copied ? (
                <Check className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Copy className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          ) : (
            <Sparkles className="h-4 w-4 text-[#FF7448]" aria-hidden="true" />
          )}
        </div>
      </motion.div>

      <p className="max-w-[380px] text-[12px] text-[#6B655F]">
        Hover or click the portrait to reveal the dithered headshot. Select your
        gender on the left to switch the ID card portrait.
      </p>
    </div>
  );
}
