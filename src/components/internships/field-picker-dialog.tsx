"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  Brain,
  Code2,
  Globe,
  Infinity as InfinityIcon,
  LineChart,
  Shield,
  Smartphone,
  X,
} from "lucide-react";
import {
  INTERNSHIP_FIELDS,
  type FieldIconKey,
} from "@/content/internshipFields";
import { INTERNSHIP_PLANS, formatInr } from "@/content/plans";
import type { PlanDays } from "@/content/programProjects";
import { FIELD_PICKER_COPY } from "@/content/fieldPicker";

function FieldPickerIcon({ iconKey }: { iconKey: FieldIconKey }) {
  const cls = "h-4 w-4 shrink-0";
  switch (iconKey) {
    case "full-stack":
      return <Code2 className={cls} aria-hidden="true" />;
    case "web-dev":
      return <Globe className={cls} aria-hidden="true" />;
    case "data-science":
      return <LineChart className={cls} aria-hidden="true" />;
    case "ai-ml":
      return <Brain className={cls} aria-hidden="true" />;
    case "agentic-ai":
      return <Bot className={cls} aria-hidden="true" />;
    case "cybersecurity":
      return <Shield className={cls} aria-hidden="true" />;
    case "mobile-dev":
      return <Smartphone className={cls} aria-hidden="true" />;
    case "devops":
      return <InfinityIcon className={cls} aria-hidden="true" />;
  }
}

function getFirstSentence(text: string): string {
  const idx = text.indexOf(".");
  return idx === -1 ? text : text.slice(0, idx + 1);
}

export interface FieldPickerDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  plan: PlanDays | null;
  returnFocusRef?: React.RefObject<HTMLElement | null>;
  referralCode?: string | null;
  /** Optional override for destination base path (defaults to /internships/[slug]) */
  buildHref?: (slug: string, plan: PlanDays | null) => string;
  /** Replace current history entry instead of pushing a new one */
  replaceHistory?: boolean;
}

export function FieldPickerDialog({
  open,
  onOpenChange,
  plan,
  returnFocusRef,
  referralCode,
  buildHref,
  replaceHistory = false,
}: FieldPickerDialogProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    setIsMobile(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Lock body scroll & manage focus trap + return focus
  useEffect(() => {
    if (!open) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        returnFocusRef?.current?.focus();
      }
      return;
    }

    wasOpenRef.current = true;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 20);

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        onOpenChange(false);
        return;
      }

      if (e.key === "Tab" && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey) {
          if (
            document.activeElement === first ||
            !dialogRef.current.contains(document.activeElement)
          ) {
            e.preventDefault();
            last.focus();
          }
        } else if (
          document.activeElement === last ||
          !dialogRef.current.contains(document.activeElement)
        ) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onOpenChange, returnFocusRef]);

  const planObj =
    plan !== null ? INTERNSHIP_PLANS.find((p) => p.days === plan) ?? null : null;

  const title = planObj
    ? FIELD_PICKER_COPY.titleWithPlan(planObj.days)
    : FIELD_PICKER_COPY.titleNoPlan;

  const summaryText = planObj
    ? FIELD_PICKER_COPY.summaryLine(
        planObj.projects,
        planObj.levelsCovered[0]?.name ?? "Beginner",
        planObj.levelsCovered[planObj.levelsCovered.length - 1]?.name ??
          "Beginner",
        formatInr(planObj.priceInr)
      )
    : null;

  function resolveHref(slug: string): string {
    if (buildHref) return buildHref(slug, plan);
    const params = new URLSearchParams();
    if (plan !== null) params.set("plan", String(plan));
    if (referralCode) params.set("ref", referralCode);
    const qs = params.toString();
    return qs ? `/internships/${slug}?${qs}` : `/internships/${slug}`;
  }

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-end justify-center md:items-center md:p-4">
          {/* Backdrop */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0.15 : 0.3,
              ease: [0.4, 0, 0.2, 1],
            }}
            onClick={() => onOpenChange(false)}
            className="fixed inset-0 bg-[#222222]/40 backdrop-blur-[2px]"
          />

          {/* Dialog / Bottom Sheet */}
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="field-picker-dialog-title"
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : isMobile
                  ? { opacity: 0, y: "100%" }
                  : { opacity: 0, y: 16, scale: 0.98 }
            }
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 1, y: 0, scale: 1 }
            }
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : isMobile
                  ? { opacity: 0, y: "100%" }
                  : { opacity: 0, y: 12, scale: 0.98 }
            }
            transition={{
              duration: prefersReducedMotion ? 0.15 : 0.5,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative z-10 mx-2 mb-2 flex max-h-[85svh] w-full flex-col overflow-hidden rounded-[28px] border border-[#E4DED7] bg-[#FFFFFF] shadow-[0_28px_72px_-18px_rgba(34,34,34,0.25)] md:mx-0 md:mb-0 md:max-w-[680px]"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#E4DED7] px-6 py-5 sm:px-7">
              <div>
                <h2
                  id="field-picker-dialog-title"
                  className="font-sans text-[22px] font-medium leading-[1.2] tracking-[-0.02em] text-[#222222] sm:text-[24px]"
                >
                  {title}
                </h2>
                {summaryText && (
                  <p className="mt-1.5 text-[14px] leading-[1.5] text-[#6B655F]">
                    {summaryText}
                  </p>
                )}
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => onOpenChange(false)}
                aria-label={FIELD_PICKER_COPY.closeLabel}
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#E4DED7] bg-[#FFF9F6] text-[#222222] transition-colors hover:border-[#FF7448] hover:text-[#FF7448] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5468C4]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Body: 8 fields */}
            <div className="overflow-y-auto px-6 py-5 sm:px-7">
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {INTERNSHIP_FIELDS.map((field, idx) => (
                  <motion.div
                    key={field.slug}
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, y: 10 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0.15 }
                        : {
                            duration: 0.35,
                            delay: 0.15 + idx * 0.05,
                            ease: [0.22, 1, 0.36, 1],
                          }
                    }
                  >
                    <Link
                      href={resolveHref(field.slug)}
                      replace={replaceHistory}
                      onClick={() => onOpenChange(false)}
                      className="group flex h-full min-h-[44px] items-start justify-between gap-3 rounded-[18px] border border-[#E4DED7] bg-[#FFF9F6]/60 p-4 transition-colors hover:border-[#FF7448] hover:bg-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5468C4]"
                    >
                      <div className="flex min-w-0 items-start gap-3">
                        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#D3E1FF] text-[#39428F]">
                          <FieldPickerIcon iconKey={field.iconKey} />
                        </span>
                        <div className="min-w-0">
                          <p className="font-sans text-[15px] font-medium text-[#222222] group-hover:text-[#FF7448]">
                            {field.name}
                          </p>
                          <p className="mt-1 line-clamp-2 text-[13px] leading-[1.45] text-[#6B655F]">
                            {getFirstSentence(field.description)}
                          </p>
                        </div>
                      </div>
                      <ArrowRight
                        className="mt-1 h-4 w-4 shrink-0 text-[#6B655F] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#FF7448]"
                        aria-hidden="true"
                      />
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Footer */}
            <div className="border-t border-[#E4DED7] bg-[#F6F1EC]/60 px-6 py-3.5 sm:px-7">
              <p className="text-[13px] text-[#6B655F]">
                {FIELD_PICKER_COPY.footerNote}
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
