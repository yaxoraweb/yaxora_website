"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  AlertCircle,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Loader2,
  Tag,
} from "lucide-react";
import { INTERNSHIP_FIELDS } from "@/content/internshipFields";
import { INTERNSHIP_PLANS, formatInr } from "@/content/plans";
import type { PlanDays } from "@/content/programProjects";
import { REGISTER_PAGE_COPY } from "@/content/registerPage";
import {
  computeEndDate,
  formatDisplayDate,
  getStartDateOptions,
  type StartDateOption,
} from "@/lib/dates";
import {
  isValidReferralCodePattern,
  normalizeReferralCode,
  validateReferralCode,
} from "@/lib/referral";
import { confirmEnrollment, getEnrollmentStatus } from "@/lib/enrollment";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import { FieldPickerDialog } from "@/components/internships/field-picker-dialog";

const DRAFT_STORAGE_KEY = "yaxora:register:draft";
const DRAFT_TTL_MS = 60 * 60 * 1000; // 1 hour
const VALID_PLAN_DAYS: PlanDays[] = [15, 30, 45, 60, 90, 180];

interface RegisterDraft {
  startDate: string;
  referralCode: string;
  consentAccepted: boolean;
  idempotencyKey: string;
  savedAt: number;
}

interface StudentProfileSummary {
  fullName: string;
  email: string;
  studentCategory: string;
  institutionName?: string | null;
  isMockPreview: boolean;
}

type AuthPhase = "loading" | "signedout" | "signedin" | "blocked";
type ReferralStatus = "idle" | "checking" | "applied" | "invalid";

function getOrCreateIdempotencyKey(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `key-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function loadDraft(): RegisterDraft | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(DRAFT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as RegisterDraft;
    if (!parsed.savedAt || Date.now() - parsed.savedAt > DRAFT_TTL_MS) {
      window.sessionStorage.removeItem(DRAFT_STORAGE_KEY);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function saveDraft(draft: RegisterDraft) {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draft));
  } catch {
    // Ignore storage quota errors
  }
}

function clearDraft() {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.removeItem(DRAFT_STORAGE_KEY);
  } catch {
    // Ignore
  }
}

export function RegisterPageClient() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const router = useRouter();
  const searchParams = useSearchParams();

  const domainParam = searchParams.get("domain");
  const planParam = searchParams.get("plan");
  const refParam = searchParams.get("ref");
  const stateParam = searchParams.get("state");

  const selectedField = useMemo(
    () => INTERNSHIP_FIELDS.find((f) => f.slug === domainParam) ?? null,
    [domainParam]
  );

  const selectedPlan = useMemo(() => {
    if (!planParam) return null;
    const num = Number(planParam);
    if (!VALID_PLAN_DAYS.includes(num as PlanDays)) return null;
    return INTERNSHIP_PLANS.find((p) => p.days === num) ?? null;
  }, [planParam]);

  const [dateOptions, setDateOptions] = useState<StartDateOption[]>(() =>
    getStartDateOptions()
  );
  const [startDate, setStartDate] = useState<string>("");
  const [calendarMonthIdx, setCalendarMonthIdx] = useState<number>(0);
  const [dateExpiredMessage, setDateExpiredMessage] = useState<string | null>(
    null
  );

  const [referralExpanded, setReferralExpanded] = useState(false);
  const [referralInput, setReferralInput] = useState("");
  const [referralStatus, setReferralStatus] = useState<ReferralStatus>("idle");
  const [referralLabel, setReferralLabel] = useState<string | null>(null);

  const [consentAccepted, setConsentAccepted] = useState(false);
  const [idempotencyKey, setIdempotencyKey] = useState<string>(() =>
    getOrCreateIdempotencyKey()
  );
  const [draftHydrated, setDraftHydrated] = useState(false);

  const [authPhase, setAuthPhase] = useState<AuthPhase>("loading");
  const [profile, setProfile] = useState<StudentProfileSummary | null>(null);

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const [pickerOpen, setPickerOpen] = useState(false);
  const changeFieldBtnRef = useRef<HTMLButtonElement>(null);
  const dateChipRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const successHeadingRef = useRef<HTMLHeadingElement>(null);

  const runReferralValidation = useCallback(async (rawCode: string) => {
    const normalized = normalizeReferralCode(rawCode);
    setReferralInput(normalized);

    if (!normalized) {
      setReferralStatus("idle");
      setReferralLabel(null);
      return;
    }

    if (!isValidReferralCodePattern(normalized)) {
      setReferralStatus("invalid");
      setReferralLabel(null);
      return;
    }

    setReferralStatus("checking");
    const res = await validateReferralCode(normalized);
    if (res.valid) {
      setReferralStatus("applied");
      setReferralLabel(res.label ?? normalized);
    } else {
      setReferralStatus("invalid");
      setReferralLabel(null);
    }
  }, []);

  // Hydrate draft & handle initial ref param
  useEffect(() => {
    const draft = loadDraft();
    const currentDates = getStartDateOptions();
    setDateOptions(currentDates);

    if (draft) {
      if (
        draft.startDate &&
        currentDates.some((d) => d.date === draft.startDate)
      ) {
        setStartDate(draft.startDate);
      }
      if (draft.consentAccepted) {
        setConsentAccepted(true);
      }
      if (draft.idempotencyKey) {
        setIdempotencyKey(draft.idempotencyKey);
      }
    }

    const initialRef = refParam ?? draft?.referralCode ?? "";
    if (initialRef.trim().length > 0) {
      setReferralExpanded(true);
      runReferralValidation(initialRef);
    }

    setDraftHydrated(true);
  }, [refParam, runReferralValidation]);

  // Persist draft to sessionStorage
  useEffect(() => {
    if (!draftHydrated || submitted) return;
    saveDraft({
      startDate,
      referralCode: referralStatus === "applied" ? referralInput : "",
      consentAccepted,
      idempotencyKey,
      savedAt: Date.now(),
    });
  }, [
    draftHydrated,
    submitted,
    startDate,
    referralStatus,
    referralInput,
    consentAccepted,
    idempotencyKey,
  ]);

  // Recompute 14-day IST window on focus (in case page stays open past midnight IST)
  useEffect(() => {
    function handleWindowFocus() {
      const freshOptions = getStartDateOptions();
      setDateOptions(freshOptions);
      setStartDate((prev) => {
        if (prev && !freshOptions.some((opt) => opt.date === prev)) {
          setDateExpiredMessage(REGISTER_PAGE_COPY.steps.startDate.expiredError);
          return "";
        }
        return prev;
      });
    }

    window.addEventListener("focus", handleWindowFocus);
    return () => window.removeEventListener("focus", handleWindowFocus);
  }, []);

  // Current /register URL for login/onboarding ?next= redirects
  const currentRegisterUrl = useMemo(() => {
    const params = new URLSearchParams();
    if (domainParam) params.set("domain", domainParam);
    if (planParam) params.set("plan", planParam);
    if (refParam) params.set("ref", refParam);
    const qs = params.toString();
    return qs ? `/register?${qs}` : "/register";
  }, [domainParam, planParam, refParam]);

  // Resolve auth, onboarding, and enrollment status
  useEffect(() => {
    let active = true;
    const supabaseReady = isSupabaseConfigured();
    const allowOverride =
      process.env.NODE_ENV !== "production" || !supabaseReady;

    async function loadSessionAndStatus() {
      if (allowOverride && stateParam) {
        if (stateParam === "signedout") {
          if (active) {
            setProfile(null);
            setAuthPhase("signedout");
          }
          return;
        }
        if (stateParam === "blocked") {
          if (active) {
            setProfile({
              fullName: "Aarav Sharma",
              email: "aarav@example.com",
              studentCategory: "College Student",
              institutionName: "National Institute of Technology",
              isMockPreview: !supabaseReady,
            });
            setAuthPhase("blocked");
          }
          return;
        }
        if (stateParam === "signedin") {
          if (active) {
            setProfile({
              fullName: "Aarav Sharma",
              email: "aarav@example.com",
              studentCategory: "College Student",
              institutionName: "National Institute of Technology",
              isMockPreview: !supabaseReady,
            });
            setAuthPhase("signedin");
          }
          return;
        }
      }

      if (!supabaseReady) {
        const status = await getEnrollmentStatus();
        if (!active) return;
        setProfile({
          fullName: "Aarav Sharma",
          email: "aarav@example.com",
          studentCategory: "College Student",
          institutionName: "National Institute of Technology",
          isMockPreview: true,
        });
        setAuthPhase(status.hasActive ? "blocked" : "signedin");
        return;
      }

      try {
        const supabase = createClient();
        const {
          data: { user },
        } = await supabase.auth.getUser();

        if (!user) {
          if (active) {
            setProfile(null);
            setAuthPhase("signedout");
          }
          return;
        }

        const { data: profileRow } = await supabase
          .from("profiles")
          .select(
            "full_name, email, student_category, institution_name, profile_completed"
          )
          .eq("id", user.id)
          .maybeSingle();

        if (!profileRow?.profile_completed) {
          router.replace(`/onboarding?next=${encodeURIComponent(currentRegisterUrl)}`);
          return;
        }

        const status = await getEnrollmentStatus();
        if (!active) return;

        setProfile({
          fullName:
            profileRow.full_name ||
            (user.user_metadata?.full_name as string | undefined) ||
            "Student",
          email: profileRow.email || user.email || "",
          studentCategory: profileRow.student_category || "Student",
          institutionName: profileRow.institution_name,
          isMockPreview: false,
        });
        setAuthPhase(status.hasActive ? "blocked" : "signedin");
      } catch {
        if (active) {
          setProfile(null);
          setAuthPhase("signedout");
        }
      }
    }

    loadSessionAndStatus();
    return () => {
      active = false;
    };
  }, [stateParam, currentRegisterUrl, router]);

  function updateRegisterParams(nextDomain: string | null, nextPlan: number | null) {
    const params = new URLSearchParams(searchParams.toString());
    if (nextDomain) {
      params.set("domain", nextDomain);
    } else {
      params.delete("domain");
    }
    if (nextPlan) {
      params.set("plan", String(nextPlan));
    } else {
      params.delete("plan");
    }
    const qs = params.toString();
    router.replace(qs ? `/register?${qs}` : "/register", { scroll: false });
  }

  function handleDateKeyDown(
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      const next = (idx + 1) % dateOptions.length;
      setStartDate(dateOptions[next].date);
      setDateExpiredMessage(null);
      dateChipRefs.current[next]?.focus();
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      const prev = (idx - 1 + dateOptions.length) % dateOptions.length;
      setStartDate(dateOptions[prev].date);
      setDateExpiredMessage(null);
      dateChipRefs.current[prev]?.focus();
    }
  }

  const endDate = useMemo(() => {
    if (!startDate || !selectedPlan) return null;
    return computeEndDate(startDate, selectedPlan.days);
  }, [startDate, selectedPlan]);

  // Build calendar month views spanning all selectable dates (1 or 2 months)
  const calendarMonths = useMemo(() => {
    const optionMap = new Map(dateOptions.map((o, idx) => [o.date, { opt: o, idx }]));
    const monthKeys: string[] = [];
    for (const opt of dateOptions) {
      const ym = opt.date.slice(0, 7); // YYYY-MM
      if (!monthKeys.includes(ym)) monthKeys.push(ym);
    }

    const monthLabelFmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: "UTC",
      month: "long",
      year: "numeric",
    });

    return monthKeys.map((ym) => {
      const [y, m] = ym.split("-").map(Number);
      const firstOfMonth = new Date(Date.UTC(y, m - 1, 1));
      const daysInMonth = new Date(Date.UTC(y, m, 0)).getUTCDate();
      // Monday-first offset: Sun(0) -> 6, Mon(1) -> 0, ...
      const leadingBlanks = (firstOfMonth.getUTCDay() + 6) % 7;

      const cells: Array<{
        iso: string;
        day: number;
        option?: StartDateOption;
        optionIdx?: number;
      } | null> = Array.from({ length: leadingBlanks }, () => null);

      for (let d = 1; d <= daysInMonth; d++) {
        const iso = `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
        const hit = optionMap.get(iso);
        cells.push({
          iso,
          day: d,
          option: hit?.opt,
          optionIdx: hit?.idx,
        });
      }

      return {
        key: ym,
        label: monthLabelFmt.format(firstOfMonth),
        cells,
      };
    });
  }, [dateOptions]);

  const activeCalendarMonth =
    calendarMonths[Math.min(calendarMonthIdx, Math.max(0, calendarMonths.length - 1))] ??
    calendarMonths[0];

  const formattedStart = startDate ? formatDisplayDate(startDate) : null;
  const formattedEnd = endDate ? formatDisplayDate(endDate) : null;

  const isReferralReady =
    referralStatus === "idle" || referralStatus === "applied";

  const firstUnmetReason = useMemo(() => {
    if (authPhase === "signedout") {
      return REGISTER_PAGE_COPY.steps.confirm.reasons.signedOut;
    }
    if (!selectedField || !selectedPlan) {
      return REGISTER_PAGE_COPY.steps.confirm.reasons.missingSelection;
    }
    if (!startDate) {
      return REGISTER_PAGE_COPY.steps.confirm.reasons.missingStartDate;
    }
    if (!consentAccepted) {
      return REGISTER_PAGE_COPY.steps.confirm.reasons.missingConsent;
    }
    if (!isReferralReady) {
      return REGISTER_PAGE_COPY.steps.confirm.reasons.invalidReferral;
    }
    return null;
  }, [
    authPhase,
    selectedField,
    selectedPlan,
    startDate,
    consentAccepted,
    isReferralReady,
  ]);

  const canConfirm =
    authPhase === "signedin" &&
    Boolean(selectedField) &&
    Boolean(selectedPlan) &&
    Boolean(startDate) &&
    consentAccepted &&
    isReferralReady &&
    !submitting;

  async function handleConfirm() {
    if (!canConfirm || !selectedField || !selectedPlan) return;
    setSubmitting(true);
    setSubmitError(null);

    try {
      const res = await confirmEnrollment({
        fieldSlug: selectedField.slug,
        planDays: selectedPlan.days,
        startDate,
        referralCode:
          referralStatus === "applied" ? referralInput : undefined,
        consentAcceptedAt: new Date().toISOString(),
        idempotencyKey,
      });

      if (!res.ok) {
        setSubmitError(REGISTER_PAGE_COPY.steps.confirm.errorBanner);
        setSubmitting(false);
        return;
      }

      clearDraft();
      setSubmitted(true);
      setSubmitting(false);
    } catch {
      setSubmitError(REGISTER_PAGE_COPY.steps.confirm.errorBanner);
      setSubmitting(false);
    }
  }

  useEffect(() => {
    if (submitted) {
      successHeadingRef.current?.focus();
    }
  }, [submitted]);

  // Success State — Editorial Enrollment Pass Ticket
  if (submitted && selectedField && selectedPlan && formattedStart && formattedEnd) {
    const levelCount = selectedPlan.levelsCovered.length;
    const fee = formatInr(selectedPlan.priceInr);
    const nextSteps = [
      "Open your dashboard to view your schedule",
      "Set up the starter repository using the guide",
      "Build, submit for review & earn your certificate",
    ];

    return (
      <div className="bg-yaxora-grid yaxora-scroll flex flex-1 items-center justify-center overflow-y-auto px-4 py-8 sm:px-6 lg:h-full lg:py-6">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
          }
          className="relative grid w-full max-w-[1020px] overflow-hidden rounded-[32px] border border-[#E4DED7] bg-[#FFFFFF] shadow-[0_32px_80px_-28px_rgba(34,34,34,0.22)] lg:grid-cols-[1.08fr_0.92fr]"
        >
          {/* Decorative ticket notches on desktop split */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-3.5 left-[54%] z-20 hidden h-7 w-7 -translate-x-1/2 rounded-full border border-[#E4DED7] bg-[#FFF9F6] lg:block"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-3.5 left-[54%] z-20 hidden h-7 w-7 -translate-x-1/2 rounded-full border border-[#E4DED7] bg-[#FFF9F6] lg:block"
          />

          {/* LEFT SIDE — Light Editorial Animated Celebration Panel */}
          <div className="relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#FFF3EA] via-[#FFFFFF] to-[#ECF1FF] p-7 text-[#222222] sm:p-9 lg:p-10">
            {/* Subtle architectural dot pattern */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-55"
              style={{
                backgroundImage:
                  "radial-gradient(rgba(84, 104, 196, 0.22) 1px, transparent 1px)",
                backgroundSize: "22px 22px",
              }}
            />

            {/* Softly drifting ambient color orbs */}
            <motion.div
              aria-hidden="true"
              animate={
                prefersReducedMotion
                  ? undefined
                  : { x: [0, 22, -10, 0], y: [0, -18, 12, 0], scale: [1, 1.08, 0.96, 1] }
              }
              transition={{
                duration: 11,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="pointer-events-none absolute -top-20 -right-16 h-64 w-64 rounded-full bg-[#FF7448]/18 blur-[64px]"
            />
            <motion.div
              aria-hidden="true"
              animate={
                prefersReducedMotion
                  ? undefined
                  : { x: [0, -20, 14, 0], y: [0, 16, -12, 0], scale: [1, 0.94, 1.08, 1] }
              }
              transition={{
                duration: 13,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-[#5468C4]/18 blur-[68px]"
            />

            {/* Delicate rotating geometric ring motif */}
            <motion.svg
              aria-hidden="true"
              viewBox="0 0 220 220"
              fill="none"
              animate={prefersReducedMotion ? undefined : { rotate: 360 }}
              transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
              className="pointer-events-none absolute -top-12 -right-12 h-56 w-56 text-[#5468C4]/15"
            >
              <circle
                cx="110"
                cy="110"
                r="86"
                stroke="currentColor"
                strokeWidth="1"
                strokeDasharray="6 8"
              />
              <circle
                cx="110"
                cy="110"
                r="62"
                stroke="#FF7448"
                strokeOpacity="0.28"
                strokeWidth="1"
              />
              <circle cx="110" cy="24" r="3.5" fill="#FF7448" fillOpacity="0.45" />
              <circle cx="172" cy="110" r="3" fill="#5468C4" fillOpacity="0.45" />
            </motion.svg>

            {/* Subtle floating accent marks */}
            <motion.span
              aria-hidden="true"
              animate={prefersReducedMotion ? undefined : { y: [0, -6, 0], opacity: [0.45, 0.85, 0.45] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute top-14 right-14 font-mono text-[14px] text-[#FF7448]"
            >
              +
            </motion.span>
            <motion.span
              aria-hidden="true"
              animate={prefersReducedMotion ? undefined : { y: [0, 5, 0], opacity: [0.35, 0.75, 0.35] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
              className="pointer-events-none absolute bottom-24 right-10 h-2.5 w-2.5 rounded-full border border-[#5468C4]/50"
            />

            <div className="relative z-10">
              {/* Animated confirmed badge with gentle ripple */}
              <div className="relative inline-flex items-center gap-2 rounded-full border border-[#5A8A6B]/25 bg-white/85 px-3.5 py-1.5 shadow-[0_6px_20px_-10px_rgba(90,138,107,0.35)] backdrop-blur-md">
                <span className="relative flex h-4 w-4 items-center justify-center">
                  {!prefersReducedMotion && (
                    <motion.span
                      aria-hidden="true"
                      animate={{ scale: [1, 1.9], opacity: [0.5, 0] }}
                      transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }}
                      className="absolute inset-0 rounded-full bg-[#5A8A6B]"
                    />
                  )}
                  <motion.span
                    initial={prefersReducedMotion ? false : { scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 420, damping: 20, delay: 0.12 }
                    }
                    className="relative flex h-4 w-4 items-center justify-center rounded-full bg-[#5A8A6B] text-white"
                  >
                    <Check className="h-2.5 w-2.5 stroke-[3]" aria-hidden="true" />
                  </motion.span>
                </span>
                <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#355A42]">
                  Confirmed · Enrolled
                </span>
              </div>

              <motion.h1
                ref={successHeadingRef}
                tabIndex={-1}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.45,
                  delay: 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-6 font-sans text-[clamp(34px,4.4vw,48px)] font-medium leading-[1.04] tracking-[-0.035em] text-[#222222] outline-none"
              >
                {REGISTER_PAGE_COPY.success.title}
                <span className="text-[#FF7448]">.</span>
              </motion.h1>

              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.45,
                  delay: 0.16,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-3 max-w-[38ch] text-[15.5px] leading-[1.6] text-[#5E5852]"
              >
                Your{" "}
                <span className="font-medium text-[#222222]">
                  {selectedField.name}
                </span>{" "}
                spot is locked in. Everything you need is waiting in your dashboard.
              </motion.p>

              {/* Animated Visual Journey Timeline */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.5,
                  delay: 0.24,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-8 rounded-[20px] border border-[#E4DED7]/90 bg-white/80 p-4 shadow-[0_12px_32px_-20px_rgba(34,34,34,0.18)] backdrop-blur-md sm:p-5"
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#6B655F]">
                      Starts
                    </p>
                    <p className="mt-1 text-[14px] font-semibold text-[#222222] sm:text-[15px]">
                      {formattedStart}
                    </p>
                  </div>

                  <div className="flex flex-1 flex-col items-center px-2">
                    <span className="rounded-full bg-[#FFE4D8] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-[#C94A22]">
                      {selectedPlan.days} days
                    </span>
                    <div className="relative mt-2.5 flex w-full items-center">
                      <span className="relative z-10 h-2.5 w-2.5 rounded-full bg-[#FF7448] ring-4 ring-[#FF7448]/18" />
                      <div className="relative h-[2px] flex-1 overflow-hidden bg-[#E4DED7]">
                        <motion.span
                          initial={prefersReducedMotion ? false : { scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{
                            duration: prefersReducedMotion ? 0 : 0.9,
                            delay: 0.38,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          style={{ transformOrigin: "left" }}
                          className="absolute inset-0 bg-gradient-to-r from-[#FF7448] to-[#5468C4]"
                        />
                      </div>
                      <span className="relative z-10 h-2.5 w-2.5 rounded-full border-2 border-[#5468C4] bg-white" />
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#6B655F]">
                      Ends
                    </p>
                    <p className="mt-1 text-[14px] font-semibold text-[#222222] sm:text-[15px]">
                      {formattedEnd}
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Bottom pills */}
            <div className="relative z-10 mt-8 flex flex-wrap items-center gap-2 pt-2">
              <span className="rounded-full border border-[#E4DED7] bg-white/80 px-3 py-1 font-mono text-[10.5px] font-medium uppercase tracking-[0.08em] text-[#222222] backdrop-blur-sm">
                0 upfront · {fee} after pass
              </span>
              {referralStatus === "applied" && referralInput && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#5A8A6B]/30 bg-[#E8F3EC]/85 px-3 py-1 font-mono text-[10.5px] font-medium uppercase tracking-[0.08em] text-[#355A42]">
                  <Tag className="h-3 w-3" aria-hidden="true" />
                  {referralInput}
                </span>
              )}
            </div>
          </div>

          {/* RIGHT SIDE — Crisp White Pass Stub */}
          <div className="flex flex-col justify-between border-t border-dashed border-[#E4DED7] bg-[#FFFFFF] p-7 sm:p-9 lg:border-t-0 lg:border-l lg:p-8">
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center rounded-full border border-[#222222]/15 bg-[#F6F1EC] px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-[#222222]">
                  Enrollment Pass
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#6B655F]">
                  Track {selectedField.number}
                </span>
              </div>

              <h2 className="mt-3 font-sans text-[24px] font-medium leading-[1.15] tracking-[-0.025em] text-[#222222]">
                {selectedField.name}
              </h2>

              {/* Tight 2x2 Architectural Grid */}
              <div className="mt-5 grid grid-cols-2 divide-y divide-[#E4DED7] overflow-hidden rounded-[18px] border border-[#E4DED7] bg-[#FFF9F6]/60">
                <div className="px-4 py-3">
                  <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#6B655F]">
                    {REGISTER_PAGE_COPY.summary.rows.duration}
                  </p>
                  <p className="mt-0.5 text-[14px] font-semibold tabular-nums text-[#222222]">
                    {selectedPlan.days} days
                  </p>
                </div>
                <div className="border-l border-[#E4DED7] px-4 py-3">
                  <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#6B655F]">
                    {REGISTER_PAGE_COPY.summary.rows.projects}
                  </p>
                  <p className="mt-0.5 text-[14px] font-semibold tabular-nums text-[#222222]">
                    {selectedPlan.projects} projects
                  </p>
                </div>
                <div className="px-4 py-3">
                  <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#6B655F]">
                    {REGISTER_PAGE_COPY.summary.rows.levels}
                  </p>
                  <p className="mt-0.5 text-[14px] font-medium text-[#222222]">
                    Levels 1–{levelCount}
                  </p>
                </div>
                <div className="border-l border-[#E4DED7] px-4 py-3">
                  <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#6B655F]">
                    Pace
                  </p>
                  <p className="mt-0.5 text-[14px] font-medium tabular-nums text-[#222222]">
                    ~{selectedPlan.paceDays}d each
                  </p>
                </div>
              </div>

              {/* What happens next */}
              <div className="mt-6">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#5468C4]">
                  What happens next
                </p>
                <ol className="mt-3 space-y-2.5">
                  {nextSteps.map((step, idx) => (
                    <li
                      key={step}
                      className="flex items-start gap-3 text-[13.5px] leading-[1.45] text-[#222222]"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#F6F1EC] font-mono text-[10px] font-semibold text-[#222222]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="mt-7 space-y-2.5">
              <Link
                href="/dashboard"
                className="group flex min-h-[52px] w-full items-center justify-between rounded-2xl bg-[#FF7448] px-5 py-3 text-[15px] font-medium text-white shadow-[0_14px_30px_-10px_rgba(255,116,72,0.55)] transition-colors hover:bg-[#E85C30] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5468C4]"
              >
                <span>{REGISTER_PAGE_COPY.success.cta}</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/18 transition-transform group-hover:translate-x-0.5">
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>

              <p className="text-center text-[11.5px] leading-[1.45] text-[#6B655F]">
                {REGISTER_PAGE_COPY.summary.feeNote(fee)}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  // Loading Skeleton
  if (authPhase === "loading") {
    return (
      <div className="bg-yaxora-grid flex-1 py-10 lg:py-14">
        <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6">
          <div className="h-10 w-72 animate-pulse rounded-xl bg-[#E4DED7]/60" />
          <div className="mt-3 h-6 w-96 max-w-full animate-pulse rounded-xl bg-[#E4DED7]/50" />
          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <div className="h-44 animate-pulse rounded-[24px] bg-[#FFFFFF] border border-[#E4DED7]" />
              <div className="h-56 animate-pulse rounded-[24px] bg-[#FFFFFF] border border-[#E4DED7]" />
            </div>
            <div className="lg:col-span-5">
              <div className="h-72 animate-pulse rounded-[28px] bg-[#FFFFFF] border border-[#E4DED7]" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  const levelCount = selectedPlan ? selectedPlan.levelsCovered.length : null;
  const formattedFee = selectedPlan ? formatInr(selectedPlan.priceInr) : null;

  const SummaryCard = (
    <div className="flex max-h-full flex-col overflow-hidden rounded-[28px] border border-[#E4DED7] bg-[#FFFFFF] shadow-[0_24px_60px_-24px_rgba(34,34,34,0.14)]">
      <div className="yaxora-scroll flex-1 overflow-y-auto">
        {/* Panel Section 1: Identity & Fee */}
        <div className="border-b border-[#E4DED7] px-6 pt-5 pb-4">
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center rounded-full border border-[#222222]/20 bg-[#FFFFFF] px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-[#222222]">
              {REGISTER_PAGE_COPY.summary.title}
            </span>

            {formattedFee && (
              <span className="rounded-full bg-[#FFE4D8] px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.06em] text-[#222222]">
                Pay after pass
              </span>
            )}
          </div>

          <h2 className="mt-3 font-sans text-[26px] font-medium leading-[1.12] tracking-[-0.03em] text-[#222222]">
            {selectedField ? selectedField.name : "Choose your field"}
          </h2>

          {formattedFee ? (
            <div className="mt-2.5 flex items-baseline gap-2">
              <span className="font-sans text-[24px] font-semibold leading-none tracking-[-0.03em] tabular-nums text-[#222222]">
                {formattedFee}
              </span>
              <span className="text-[12.5px] text-[#6B655F]">cert. fee</span>
            </div>
          ) : (
            <p className="mt-2 text-[13.5px] text-[#6B655F]">
              Select a duration to see fee details.
            </p>
          )}
        </div>

        {/* Panel Section 2: Compact Snapshot Grid */}
        <div className="border-b border-[#E4DED7] bg-[#FFF9F6]/55 px-6 py-3.5">
          <div className="grid grid-cols-2 gap-x-4 gap-y-2.5">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#6B655F]">
                {REGISTER_PAGE_COPY.summary.rows.duration}
              </p>
              <p className="text-[13.5px] font-semibold tabular-nums text-[#222222]">
                {selectedPlan ? `${selectedPlan.days} days` : "—"}
              </p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#6B655F]">
                {REGISTER_PAGE_COPY.summary.rows.projects}
              </p>
              <p className="text-[13.5px] font-semibold tabular-nums text-[#222222]">
                {selectedPlan ? `${selectedPlan.projects} projects` : "—"}
              </p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#6B655F]">
                {REGISTER_PAGE_COPY.summary.rows.levels}
              </p>
              <p className="text-[13.5px] font-medium text-[#222222]">
                {levelCount ? `Levels 1–${levelCount}` : "—"}
              </p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#6B655F]">
                Pace
              </p>
              <p className="text-[13.5px] font-medium tabular-nums text-[#222222]">
                {selectedPlan ? `~${selectedPlan.paceDays}d each` : "—"}
              </p>
            </div>
          </div>
        </div>

        {/* Panel Section 3: Schedule & Notes */}
        <div className="px-6 py-4">
          <dl className="space-y-2.5 text-[13.5px]">
            <div className="flex items-baseline justify-between gap-4">
              <dt className="text-[#6B655F]">
                {REGISTER_PAGE_COPY.summary.rows.starts}
              </dt>
              <dd className="text-right font-medium text-[#222222]">
                {formattedStart ?? REGISTER_PAGE_COPY.summary.chooseDateFallback}
              </dd>
            </div>
            <div className="flex items-baseline justify-between gap-4">
              <dt className="text-[#6B655F]">
                {REGISTER_PAGE_COPY.summary.rows.ends}
              </dt>
              <dd className="text-right font-medium text-[#222222]">
                {formattedEnd ?? "—"}
              </dd>
            </div>
            {referralStatus === "applied" && referralInput && (
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-[#6B655F]">
                  {REGISTER_PAGE_COPY.summary.rows.referralCode}
                </dt>
                <dd className="font-mono text-[12.5px] font-semibold text-[#5A8A6B]">
                  {referralInput}
                </dd>
              </div>
            )}
          </dl>

          {formattedFee && (
            <p className="mt-3.5 rounded-[14px] bg-[#FFF9F6] px-3.5 py-2.5 text-[12.5px] leading-[1.45] text-[#6B655F]">
              {REGISTER_PAGE_COPY.summary.feeNote(formattedFee)}
            </p>
          )}
        </div>
      </div>

      {/* Pinned Desktop Footer CTA inside Summary Sheet */}
      {authPhase !== "blocked" && (
        <div className="hidden shrink-0 border-t border-[#E4DED7] bg-[#FFFFFF] px-5 py-3.5 sm:px-6 lg:block">
          <button
            type="button"
            disabled={!canConfirm}
            onClick={handleConfirm}
            className="group flex min-h-[52px] w-full items-center justify-between overflow-hidden rounded-2xl bg-[#FF7448] px-5 py-3 text-[15px] font-medium text-white shadow-[0_14px_30px_-10px_rgba(255,116,72,0.55)] transition-colors hover:bg-[#E85C30] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5468C4] disabled:cursor-not-allowed disabled:bg-[#E4DED7] disabled:text-[#6B655F] disabled:shadow-none"
          >
            <span className="inline-flex items-center gap-2">
              {submitting && (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              )}
              <span>
                {submitting
                  ? REGISTER_PAGE_COPY.steps.confirm.submittingCta
                  : REGISTER_PAGE_COPY.steps.confirm.submitCta}
              </span>
            </span>
            <span
              className={`flex h-7 w-7 items-center justify-center rounded-full transition-transform ${
                canConfirm
                  ? "bg-white/18 group-hover:translate-x-0.5"
                  : "bg-[#222222]/10"
              }`}
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </button>

          {firstUnmetReason && (
            <p className="mt-2 text-center text-[12px] leading-[1.4] text-[#6B655F]">
              {firstUnmetReason}
            </p>
          )}
        </div>
      )}
    </div>
  );

  return (
    <div className="bg-yaxora-grid relative flex-1 pt-6 pb-16 sm:pt-8 lg:flex lg:h-full lg:min-h-0 lg:flex-col lg:overflow-hidden lg:pt-5 lg:pb-5">
      <div className="mx-auto flex w-full max-w-[1360px] flex-1 flex-col px-4 sm:px-6 lg:min-h-0 lg:px-8">
        <div className="grid items-start gap-6 lg:min-h-0 lg:flex-1 lg:grid-cols-[minmax(0,1.22fr)_minmax(380px,0.78fr)] lg:items-stretch lg:gap-7 xl:gap-8">
          {/* Mobile Summary First */}
          <div className="lg:hidden">{SummaryCard}</div>

          {/* Left Column: Independent Scroll Container */}
          <div className="yaxora-scroll min-w-0 space-y-5 lg:h-full lg:overflow-y-auto lg:pr-2.5 lg:pb-10">
            <header className="rounded-[28px] border border-[#E4DED7] bg-[#FFFFFF] px-6 py-6 sm:px-8 sm:py-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#5468C4]">
                Registration
              </p>
              <h1 className="mt-2 font-sans text-[clamp(28px,3.6vw,42px)] font-medium leading-[1.08] tracking-[-0.03em] text-[#222222]">
                {REGISTER_PAGE_COPY.pageTitle}
              </h1>
              <p className="mt-2.5 text-[15.5px] leading-[1.6] text-[#6B655F]">
                {REGISTER_PAGE_COPY.pageSubtitle}
              </p>
            </header>

            {/* Step 1: Your internship */}
            <section className="rounded-[28px] border border-[#E4DED7] bg-[#FFFFFF] p-6 sm:p-7">
              <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-[#5468C4]">
                {REGISTER_PAGE_COPY.steps.internship.number}
              </p>
              <h2 className="mt-1.5 font-sans text-[22px] font-medium tracking-[-0.02em] text-[#222222]">
                {REGISTER_PAGE_COPY.steps.internship.title}
              </h2>

              {selectedField && selectedPlan ? (
                <div className="mt-4 space-y-4">
                  <div>
                    <p className="font-sans text-[18px] font-medium text-[#222222]">
                      {selectedField.name}
                    </p>
                    <p className="mt-1 text-[15px] text-[#6B655F]">
                      {selectedPlan.days}-day program · Levels 1–
                      {selectedPlan.levelsCovered.length} ·{" "}
                      {selectedPlan.projects} projects
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-1">
                    <button
                      ref={changeFieldBtnRef}
                      type="button"
                      onClick={() => setPickerOpen(true)}
                      className="inline-flex min-h-[44px] items-center text-[14px] font-medium text-[#5468C4] underline underline-offset-4 hover:text-[#39428F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5468C4]"
                    >
                      {REGISTER_PAGE_COPY.steps.internship.changeField}
                    </button>

                    <div className="flex items-center gap-2">
                      <label
                        htmlFor="register-inline-duration"
                        className="text-[14px] text-[#6B655F]"
                      >
                        {REGISTER_PAGE_COPY.steps.internship.changeDuration}:
                      </label>
                      <select
                        id="register-inline-duration"
                        value={selectedPlan.days}
                        onChange={(e) =>
                          updateRegisterParams(
                            selectedField.slug,
                            Number(e.target.value)
                          )
                        }
                        className="min-h-[44px] rounded-[12px] border border-[#E4DED7] bg-[#FFF9F6] px-3 text-[14px] font-medium text-[#222222] focus:outline-none focus:ring-2 focus:ring-[#5468C4]"
                      >
                        {INTERNSHIP_PLANS.map((p) => (
                          <option key={p.id} value={p.days}>
                            {p.days} days
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="register-select-field"
                      className="mb-1.5 block text-[14px] font-medium text-[#222222]"
                    >
                      {REGISTER_PAGE_COPY.steps.internship.selectFieldLabel}
                    </label>
                    <select
                      id="register-select-field"
                      value={selectedField?.slug ?? ""}
                      onChange={(e) =>
                        updateRegisterParams(
                          e.target.value || null,
                          selectedPlan?.days ?? null
                        )
                      }
                      className="h-[48px] w-full rounded-[14px] border border-[#E4DED7] bg-[#FFFFFF] px-3.5 text-[15px] text-[#222222] focus:outline-none focus:ring-2 focus:ring-[#5468C4]"
                    >
                      <option value="">
                        {
                          REGISTER_PAGE_COPY.steps.internship
                            .selectFieldPlaceholder
                        }
                      </option>
                      {INTERNSHIP_FIELDS.map((f) => (
                        <option key={f.slug} value={f.slug}>
                          {f.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="register-select-duration"
                      className="mb-1.5 block text-[14px] font-medium text-[#222222]"
                    >
                      {REGISTER_PAGE_COPY.steps.internship.selectDurationLabel}
                    </label>
                    <select
                      id="register-select-duration"
                      value={selectedPlan?.days ?? ""}
                      onChange={(e) =>
                        updateRegisterParams(
                          selectedField?.slug ?? null,
                          e.target.value ? Number(e.target.value) : null
                        )
                      }
                      className="h-[48px] w-full rounded-[14px] border border-[#E4DED7] bg-[#FFFFFF] px-3.5 text-[15px] text-[#222222] focus:outline-none focus:ring-2 focus:ring-[#5468C4]"
                    >
                      <option value="">
                        {
                          REGISTER_PAGE_COPY.steps.internship
                            .selectDurationPlaceholder
                        }
                      </option>
                      {INTERNSHIP_PLANS.map((p) => (
                        <option key={p.id} value={p.days}>
                          {p.days} days ({formatInr(p.priceInr)})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              )}
            </section>

            {authPhase === "blocked" ? (
              <section className="rounded-[24px] border border-[#E4DED7] bg-[#FFFFFF] p-6 sm:p-7">
                <p className="text-[16px] leading-[1.6] text-[#222222]">
                  {REGISTER_PAGE_COPY.blocked.message}
                </p>
                <div className="mt-5">
                  <Link
                    href="/dashboard"
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#FF7448] px-6 py-2.5 text-[15px] font-medium text-white transition-colors hover:bg-[#E85C30] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5468C4]"
                  >
                    <span>{REGISTER_PAGE_COPY.blocked.cta}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </section>
            ) : (
              <>
                {/* Step 2: Start Date */}
                <section className="rounded-[24px] border border-[#E4DED7] bg-[#FFFFFF] p-6 sm:p-7">
                  <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-[#5468C4]">
                    {REGISTER_PAGE_COPY.steps.startDate.number}
                  </p>
                  <h2
                    id="start-date-heading"
                    className="mt-1.5 font-sans text-[22px] font-medium tracking-[-0.02em] text-[#222222]"
                  >
                    {REGISTER_PAGE_COPY.steps.startDate.title}
                  </h2>
                  <p className="mt-1.5 text-[15px] text-[#6B655F]">
                    {REGISTER_PAGE_COPY.steps.startDate.helper}
                  </p>

                  {dateExpiredMessage && (
                    <p
                      role="alert"
                      className="mt-3 rounded-[12px] border border-[#B23A2E]/30 bg-[#B23A2E]/5 px-3.5 py-2.5 text-[14px] text-[#B23A2E]"
                    >
                      {dateExpiredMessage}
                    </p>
                  )}

                  {activeCalendarMonth && (
                    <div className="mt-5 rounded-[22px] border border-[#E4DED7] bg-[#FFF9F6]/55 p-4 sm:p-5">
                      {/* Calendar header */}
                      <div className="mb-4 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                          <h3 className="font-sans text-[16px] font-semibold tracking-[-0.02em] text-[#222222]">
                            {activeCalendarMonth.label}
                          </h3>
                          <span className="hidden items-center gap-1.5 rounded-full bg-[#D3E1FF]/70 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.06em] text-[#39428F] sm:inline-flex">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#5468C4]" />
                            Next 14 days
                          </span>
                        </div>

                        {calendarMonths.length > 1 && (
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              aria-label="Previous month"
                              disabled={calendarMonthIdx === 0}
                              onClick={() =>
                                setCalendarMonthIdx((i) => Math.max(0, i - 1))
                              }
                              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#E4DED7] bg-[#FFFFFF] text-[#222222] transition-colors hover:border-[#222222]/40 disabled:cursor-not-allowed disabled:opacity-35"
                            >
                              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                            </button>
                            <button
                              type="button"
                              aria-label="Next month"
                              disabled={calendarMonthIdx >= calendarMonths.length - 1}
                              onClick={() =>
                                setCalendarMonthIdx((i) =>
                                  Math.min(calendarMonths.length - 1, i + 1)
                                )
                              }
                              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#E4DED7] bg-[#FFFFFF] text-[#222222] transition-colors hover:border-[#222222]/40 disabled:cursor-not-allowed disabled:opacity-35"
                            >
                              <ChevronRight className="h-4 w-4" aria-hidden="true" />
                            </button>
                          </div>
                        )}
                      </div>

                      {/* Weekday labels */}
                      <div
                        className="mb-2 grid grid-cols-7 text-center font-mono text-[10.5px] font-medium uppercase tracking-[0.08em] text-[#6B655F]"
                        aria-hidden="true"
                      >
                        {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((wd) => (
                          <span key={wd} className="py-1">
                            {wd}
                          </span>
                        ))}
                      </div>

                      {/* Month day grid */}
                      <div
                        role="radiogroup"
                        aria-labelledby="start-date-heading"
                        className="grid grid-cols-7 gap-1.5 sm:gap-2"
                      >
                        {activeCalendarMonth.cells.map((cell, cellIdx) => {
                          if (!cell) {
                            return <div key={`blank-${cellIdx}`} aria-hidden="true" />;
                          }

                          if (!cell.option || cell.optionIdx === undefined) {
                            return (
                              <span
                                key={cell.iso}
                                aria-hidden="true"
                                className="flex h-10 items-center justify-center rounded-[12px] text-[13.5px] tabular-nums text-[#CFC7BE] sm:h-11"
                              >
                                {cell.day}
                              </span>
                            );
                          }

                          const opt = cell.option;
                          const idx = cell.optionIdx;
                          const isSelected = startDate === opt.date;
                          const isToday = opt.tag === "Today";
                          const isTabTarget = startDate ? isSelected : idx === 0;

                          return (
                            <button
                              key={cell.iso}
                              ref={(el) => {
                                dateChipRefs.current[idx] = el;
                              }}
                              type="button"
                              role="radio"
                              aria-checked={isSelected}
                              aria-label={`${opt.weekday}, ${opt.dayNumber} ${opt.month}${
                                opt.tag ? ` (${opt.tag})` : ""
                              }`}
                              tabIndex={isTabTarget ? 0 : -1}
                              onClick={() => {
                                setStartDate(opt.date);
                                setDateExpiredMessage(null);
                              }}
                              onKeyDown={(e) => handleDateKeyDown(e, idx)}
                              className={`relative flex h-10 flex-col items-center justify-center rounded-[12px] border text-[13.5px] font-semibold tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5468C4] sm:h-11 ${
                                isSelected
                                  ? "border-[#222222] bg-[#222222] text-white shadow-[0_8px_18px_-8px_rgba(34,34,34,0.55)]"
                                  : "border-[#5468C4]/25 bg-[#D3E1FF]/70 text-[#222222] hover:border-[#5468C4] hover:bg-[#D3E1FF]"
                              }`}
                            >
                              <span className="leading-none">{cell.day}</span>
                              {isToday && (
                                <span
                                  className={`mt-1 h-1 w-1 rounded-full ${
                                    isSelected ? "bg-[#FF9B78]" : "bg-[#FF7448]"
                                  }`}
                                  aria-hidden="true"
                                />
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {/* Subtle legend */}
                      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#E4DED7]/80 pt-3 text-[11.5px] text-[#6B655F]">
                        <div className="flex items-center gap-4">
                          <span className="inline-flex items-center gap-1.5">
                            <span className="h-2.5 w-2.5 rounded-[4px] border border-[#5468C4]/30 bg-[#D3E1FF]/80" />
                            Selectable
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#FF7448]" />
                            Today
                          </span>
                        </div>
                        {calendarMonths.length > 1 && (
                          <span className="font-mono text-[10.5px] text-[#6B655F]">
                            {calendarMonthIdx + 1} / {calendarMonths.length} months
                          </span>
                        )}
                      </div>
                    </div>
                  )}

                  <AnimatePresence mode="wait">
                    {selectedPlan && formattedStart && formattedEnd && (
                      <motion.p
                        key="running-window"
                        initial={
                          prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }
                        }
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{
                          duration: prefersReducedMotion ? 0 : 0.18,
                        }}
                        aria-live="polite"
                        className="mt-4 rounded-[14px] bg-[#E8EFFF] px-4 py-3 text-[14px] leading-[1.55] text-[#39428F]"
                      >
                        {REGISTER_PAGE_COPY.steps.startDate.runningWindow(
                          selectedPlan.days,
                          formattedStart,
                          formattedEnd
                        )}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </section>

                {/* Step 3: Your details (signed in) OR Sign-in card (signed out) */}
                {authPhase === "signedout" ? (
                  <section className="rounded-[24px] border border-[#E4DED7] bg-[#FFFFFF] p-6 sm:p-7">
                    <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-[#5468C4]">
                      {REGISTER_PAGE_COPY.steps.signedOut.number}
                    </p>
                    <h2 className="mt-1.5 font-sans text-[22px] font-medium tracking-[-0.02em] text-[#222222]">
                      {REGISTER_PAGE_COPY.steps.signedOut.title}
                    </h2>
                    <div className="mt-5">
                      <Link
                        href={`/login?next=${encodeURIComponent(currentRegisterUrl)}`}
                        className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#222222] px-6 py-2.5 text-[15px] font-medium text-white transition-colors hover:bg-[#3a3a3a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5468C4]"
                      >
                        <span>{REGISTER_PAGE_COPY.steps.signedOut.cta}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </section>
                ) : (
                  profile && (
                    <section className="rounded-[24px] border border-[#E4DED7] bg-[#FFFFFF] p-6 sm:p-7">
                      <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-[#5468C4]">
                        {REGISTER_PAGE_COPY.steps.details.number}
                      </p>
                      <h2 className="mt-1.5 font-sans text-[22px] font-medium tracking-[-0.02em] text-[#222222]">
                        {REGISTER_PAGE_COPY.steps.details.title}
                      </h2>

                      {profile.isMockPreview && (
                        <p className="mt-2 rounded-[10px] bg-[#D3E1FF]/45 px-3 py-1.5 text-[13px] text-[#39428F]">
                          {REGISTER_PAGE_COPY.steps.details.mockPreviewNote}
                        </p>
                      )}

                      <dl className="mt-4 grid gap-3 text-[15px] sm:grid-cols-2">
                        <div>
                          <dt className="text-[13px] text-[#6B655F]">
                            Full name
                          </dt>
                          <dd className="mt-0.5 font-medium text-[#222222]">
                            {profile.fullName}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[13px] text-[#6B655F]">Email</dt>
                          <dd className="mt-0.5 font-medium text-[#222222]">
                            {profile.email}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[13px] text-[#6B655F]">
                            Student category
                          </dt>
                          <dd className="mt-0.5 font-medium text-[#222222]">
                            {profile.studentCategory}
                          </dd>
                        </div>
                        {profile.institutionName && (
                          <div>
                            <dt className="text-[13px] text-[#6B655F]">
                              Institution
                            </dt>
                            <dd className="mt-0.5 font-medium text-[#222222]">
                              {profile.institutionName}
                            </dd>
                          </div>
                        )}
                      </dl>

                      <p className="mt-4 text-[13px] text-[#6B655F]">
                        {REGISTER_PAGE_COPY.steps.details.footerNote}
                      </p>
                    </section>
                  )
                )}

                {/* Step 4: Referral or partner code */}
                <section className="rounded-[24px] border border-[#E4DED7] bg-[#FFFFFF] p-6 sm:p-7">
                  <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-[#5468C4]">
                    {REGISTER_PAGE_COPY.steps.referral.number}
                  </p>

                  {!referralExpanded ? (
                    <button
                      type="button"
                      onClick={() => setReferralExpanded(true)}
                      className="mt-2 inline-flex min-h-[44px] items-center gap-2 text-[16px] font-medium text-[#5468C4] underline-offset-4 hover:text-[#39428F] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5468C4]"
                    >
                      <Tag className="h-4 w-4" aria-hidden="true" />
                      <span>
                        {REGISTER_PAGE_COPY.steps.referral.toggleLabel}
                      </span>
                    </button>
                  ) : (
                    <div
                      style={{
                        display: "grid",
                        gridTemplateRows: "1fr",
                        transition: prefersReducedMotion
                          ? "none"
                          : "grid-template-rows 300ms ease",
                      }}
                      className="mt-2"
                    >
                      <div className="p-0.5">
                        <label
                          htmlFor="register-referral-input"
                          className="block font-sans text-[18px] font-medium text-[#222222]"
                        >
                          {REGISTER_PAGE_COPY.steps.referral.label}
                        </label>
                        <p className="mt-1 text-[14px] text-[#6B655F]">
                          {REGISTER_PAGE_COPY.steps.referral.helper}
                        </p>

                        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                          <input
                            id="register-referral-input"
                            type="text"
                            value={referralInput}
                            readOnly={referralStatus === "applied"}
                            disabled={referralStatus === "checking"}
                            onChange={(e) => {
                              setReferralInput(
                                normalizeReferralCode(e.target.value)
                              );
                              if (referralStatus === "invalid") {
                                setReferralStatus("idle");
                              }
                            }}
                            placeholder="e.g. PARTNER-DEMO"
                            className={`h-[48px] flex-1 rounded-[14px] border px-4 font-mono text-[15px] uppercase text-[#222222] transition-colors focus:outline-none focus:border-[#5468C4] focus:ring-2 focus:ring-inset focus:ring-[#5468C4]/30 ${
                              referralStatus === "applied"
                                ? "border-[#5A8A6B] bg-[#E8F3EC]/40"
                                : referralStatus === "invalid"
                                  ? "border-[#B23A2E] bg-[#FFFFFF]"
                                  : "border-[#E4DED7] bg-[#FFFFFF]"
                            }`}
                          />

                          {referralStatus === "applied" ? (
                            <button
                              type="button"
                              onClick={() => {
                                setReferralInput("");
                                setReferralStatus("idle");
                                setReferralLabel(null);
                              }}
                              className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-[#E4DED7] bg-[#FFFFFF] px-5 text-[14px] font-medium text-[#222222] transition-colors hover:border-[#B23A2E] hover:text-[#B23A2E]"
                            >
                              {REGISTER_PAGE_COPY.steps.referral.removeCta}
                            </button>
                          ) : (
                            <button
                              type="button"
                              disabled={
                                referralStatus === "checking" ||
                                referralInput.trim().length === 0
                              }
                              onClick={() =>
                                runReferralValidation(referralInput)
                              }
                              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#222222] px-6 text-[14px] font-medium text-white transition-colors hover:bg-[#3a3a3a] disabled:cursor-not-allowed disabled:opacity-50"
                            >
                              {referralStatus === "checking" && (
                                <Loader2
                                  className="h-4 w-4 animate-spin"
                                  aria-hidden="true"
                                />
                              )}
                              <span>
                                {REGISTER_PAGE_COPY.steps.referral.applyCta}
                              </span>
                            </button>
                          )}
                        </div>

                        <div aria-live="polite" className="mt-2.5">
                          {referralStatus === "applied" && referralLabel && (
                            <p className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#5A8A6B]">
                              <Check
                                className="h-4 w-4"
                                aria-hidden="true"
                              />
                              <span>
                                {REGISTER_PAGE_COPY.steps.referral.appliedMessage(
                                  referralLabel
                                )}
                              </span>
                            </p>
                          )}
                          {referralStatus === "invalid" && (
                            <p className="text-[14px] text-[#B23A2E]">
                              {REGISTER_PAGE_COPY.steps.referral.invalidMessage}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </section>

                {/* Step 5: Confirm */}
                <section className="rounded-[24px] border border-[#E4DED7] bg-[#FFFFFF] p-6 sm:p-7">
                  <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-[#5468C4]">
                    {REGISTER_PAGE_COPY.steps.confirm.number}
                  </p>
                  <h2 className="mt-1.5 font-sans text-[22px] font-medium tracking-[-0.02em] text-[#222222]">
                    {REGISTER_PAGE_COPY.steps.confirm.title}
                  </h2>

                  {/* TODO: guardian consent for under-18 students, pending a legal decision. Do not build. */}
                  <label className="mt-4 flex min-h-[44px] cursor-pointer items-start gap-3">
                    <input
                      type="checkbox"
                      checked={consentAccepted}
                      onChange={(e) => setConsentAccepted(e.target.checked)}
                      className="mt-1 h-4 w-4 shrink-0 rounded border-[#E4DED7] accent-[#FF7448]"
                    />
                    <span className="text-[15px] leading-[1.55] text-[#222222]">
                      {REGISTER_PAGE_COPY.steps.confirm.consentPrefix}
                      <a
                        href="/terms"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline underline-offset-4 hover:text-[#FF7448]"
                      >
                        {REGISTER_PAGE_COPY.steps.confirm.termsLabel}
                      </a>
                      {REGISTER_PAGE_COPY.steps.confirm.consentMiddle}
                      <a
                        href="/privacy"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline underline-offset-4 hover:text-[#FF7448]"
                      >
                        {REGISTER_PAGE_COPY.steps.confirm.privacyLabel}
                      </a>
                      {REGISTER_PAGE_COPY.steps.confirm.consentSuffix}
                    </span>
                  </label>

                  {submitError && (
                    <div
                      role="alert"
                      className="mt-4 flex items-center gap-2 rounded-[12px] border border-[#B23A2E]/30 bg-[#B23A2E]/5 px-4 py-3 text-[14px] text-[#B23A2E]"
                    >
                      <AlertCircle
                        className="h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <div className="mt-6 lg:hidden">
                    <button
                      type="button"
                      disabled={!canConfirm}
                      onClick={handleConfirm}
                      className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl bg-[#FF7448] px-7 py-3 text-[15px] font-medium text-white shadow-[0_12px_28px_-8px_rgba(255,116,72,0.5)] transition-colors hover:bg-[#E85C30] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5468C4] disabled:cursor-not-allowed disabled:bg-[#E4DED7] disabled:text-[#6B655F] disabled:shadow-none sm:w-auto"
                    >
                      {submitting && (
                        <Loader2
                          className="h-4 w-4 animate-spin"
                          aria-hidden="true"
                        />
                      )}
                      <span>
                        {submitting
                          ? REGISTER_PAGE_COPY.steps.confirm.submittingCta
                          : REGISTER_PAGE_COPY.steps.confirm.submitCta}
                      </span>
                    </button>

                    {firstUnmetReason && (
                      <p className="mt-2.5 text-[14px] text-[#6B655F]">
                        {firstUnmetReason}
                      </p>
                    )}
                  </div>
                </section>
              </>
            )}
          </div>

          {/* Right Column: Static Confirmation Sheet (Desktop >=1024px) */}
          <aside className="hidden lg:flex lg:h-full lg:min-h-0 lg:flex-col">
            {SummaryCard}
          </aside>
        </div>
      </div>

      <FieldPickerDialog
        open={pickerOpen}
        onOpenChange={setPickerOpen}
        plan={selectedPlan ? (selectedPlan.days as PlanDays) : null}
        returnFocusRef={changeFieldBtnRef}
        replaceHistory
        buildHref={(slug, plan) => {
          const params = new URLSearchParams(searchParams.toString());
          params.set("domain", slug);
          if (plan) params.set("plan", String(plan));
          return `/register?${params.toString()}`;
        }}
      />
    </div>
  );
}
