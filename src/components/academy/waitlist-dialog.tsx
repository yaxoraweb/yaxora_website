"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  Info,
  Loader2,
  X,
} from "lucide-react";
import {
  ACADEMY_COURSE_OPTIONS,
  ACADEMY_MAX_COURSES,
  OTHER_COURSE_LABEL,
  OTHER_COURSE_VALUE,
  WAITLIST_DIALOG_COPY,
} from "@/content/academyPage";
import {
  academyWaitlistSchema,
  type AcademyWaitlistInput,
} from "@/lib/validations/waitlist";
import { submitAcademyWaitlist } from "@/lib/waitlist";

const COURSE_OPTIONS = [
  ...ACADEMY_COURSE_OPTIONS.map((c) => ({ value: c.value, label: c.label })),
  { value: OTHER_COURSE_VALUE, label: OTHER_COURSE_LABEL },
];

function getCourseLabel(value: string): string {
  if (value === OTHER_COURSE_VALUE) return OTHER_COURSE_LABEL;
  return ACADEMY_COURSE_OPTIONS.find((c) => c.value === value)?.label ?? value;
}

export interface WaitlistDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialCourses: string[];
  initialPriceOpinion?: "" | "yes" | "maybe" | "too_high";
  initialPreferredTime?: "" | "weekday_evenings" | "weekends" | "either";
  initialGoal?: string;
  returnFocusRef?: React.RefObject<HTMLElement | null>;
}

export function WaitlistDialog({
  open,
  onOpenChange,
  initialCourses,
  initialPriceOpinion = "",
  initialPreferredTime = "",
  initialGoal = "",
  returnFocusRef,
}: WaitlistDialogProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);
  const [isMobile, setIsMobile] = useState(false);

  const [step, setStep] = useState<1 | 2>(1);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [submitState, setSubmitState] = useState<
    "idle" | "success" | "preview" | "error"
  >("idle");
  const [serverMessage, setServerMessage] = useState<string | null>(null);
  const [savedCourses, setSavedCourses] = useState<string[]>([]);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    trigger,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AcademyWaitlistInput>({
    resolver: zodResolver(academyWaitlistSchema),
    mode: "onBlur",
    defaultValues: {
      name: "",
      email: "",
      studentCategory: undefined,
      courses: initialCourses,
      otherCourse: "",
      priceOpinion: "",
      preferredTime: "",
      goal: "",
      website: "",
    },
  });

  const watchedCourses = watch("courses") ?? [];
  const watchedStudentCategory = watch("studentCategory");
  const watchedPreferredTime = watch("preferredTime");
  const watchedGoal = watch("goal") ?? "";
  const hasOther = watchedCourses.includes(OTHER_COURSE_VALUE);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    setIsMobile(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Sync prefilled courses & opinion when opening (if not already submitted)
  useEffect(() => {
    if (open && submitState !== "success") {
      setValue("courses", initialCourses, { shouldValidate: false });
      if (initialPriceOpinion) {
        setValue("priceOpinion", initialPriceOpinion, { shouldValidate: false });
      }
      if (initialPreferredTime) {
        setValue("preferredTime", initialPreferredTime, { shouldValidate: false });
      }
      if (initialGoal) {
        setValue("goal", initialGoal, { shouldValidate: false });
      }
      setStep(1);
      setDirection(1);
      if (submitState === "error") {
        setSubmitState("idle");
        setServerMessage(null);
      }
    }
  }, [
    open,
    initialCourses,
    initialPriceOpinion,
    initialPreferredTime,
    initialGoal,
    setValue,
    submitState,
  ]);

  // Scroll lock, focus trap, Escape, return focus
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
            'a[href], button:not([disabled]), input:not([disabled]):not([tabindex="-1"]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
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

  function toggleCourse(slug: string) {
    const exists = watchedCourses.includes(slug);
    if (exists) {
      const next = watchedCourses.filter((c) => c !== slug);
      setValue("courses", next, { shouldValidate: true });
      if (slug === OTHER_COURSE_VALUE) {
        setValue("otherCourse", "", { shouldValidate: false });
      }
      return;
    }
    if (watchedCourses.length >= ACADEMY_MAX_COURSES) return;
    setValue("courses", [...watchedCourses, slug], { shouldValidate: true });
  }

  async function handleNextStep() {
    const valid = await trigger(["name", "email", "studentCategory"]);
    if (!valid) return;
    setDirection(1);
    setStep(2);
  }

  function handlePrevStep() {
    setDirection(-1);
    setStep(1);
  }

  async function onSubmit(values: AcademyWaitlistInput) {
    setSubmitState("idle");
    setServerMessage(null);

    const result = await submitAcademyWaitlist(values);

    if (result.status === "success") {
      setSavedCourses(result.courses);
      setSubmitState("success");
      reset({
        name: "",
        email: "",
        studentCategory: undefined,
        courses: [],
        otherCourse: "",
        priceOpinion: "",
        preferredTime: "",
        goal: "",
        website: "",
      });
      return;
    }

    if (result.status === "preview") {
      setSubmitState("preview");
      setServerMessage(result.message);
      return;
    }

    setSubmitState("error");
    setServerMessage(result.message || WAITLIST_DIALOG_COPY.errorFallback);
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
              duration: prefersReducedMotion ? 0.12 : 0.25,
              ease: [0.4, 0, 0.2, 1],
            }}
            onClick={() => onOpenChange(false)}
            className="fixed inset-0 bg-[#222222]/45 backdrop-blur-[2px]"
          />

          {/* Dialog / Bottom Sheet */}
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="waitlist-dialog-title"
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
              duration: prefersReducedMotion ? 0.12 : 0.35,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative z-10 mx-2 mb-2 flex max-h-[90svh] w-full flex-col overflow-hidden rounded-[28px] border border-[#E4DED7] bg-[#FFFFFF] shadow-[0_28px_72px_-18px_rgba(34,34,34,0.28)] md:mx-0 md:mb-0 md:max-w-[600px]"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#E4DED7] px-6 py-5 sm:px-7">
              <div>
                <h2
                  id="waitlist-dialog-title"
                  className="font-sans text-[22px] font-medium leading-[1.2] tracking-[-0.02em] text-[#222222]"
                >
                  {submitState === "success"
                    ? WAITLIST_DIALOG_COPY.success.title
                    : WAITLIST_DIALOG_COPY.title}
                </h2>
                {submitState !== "success" && (
                  <p className="mt-1 text-[14px] text-[#6B655F]">
                    {WAITLIST_DIALOG_COPY.subtitle}
                  </p>
                )}
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => onOpenChange(false)}
                aria-label={WAITLIST_DIALOG_COPY.closeLabel}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E4DED7] bg-[#FFF9F6] text-[#222222] transition-colors hover:border-[#FF7448] hover:text-[#FF7448] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5468C4]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div className="yaxora-scroll flex-1 overflow-y-auto px-6 py-5 sm:px-7">
              {submitState === "success" ? (
                <div className="py-4 text-center">
                  <motion.div
                    initial={prefersReducedMotion ? false : { scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 420, damping: 20 }
                    }
                    className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#E8F3EC] text-[#5A8A6B]"
                  >
                    <Check className="h-7 w-7 stroke-[2.5]" aria-hidden="true" />
                  </motion.div>

                  <p className="mx-auto mt-4 max-w-[36ch] text-[15.5px] leading-[1.6] text-[#6B655F]">
                    {WAITLIST_DIALOG_COPY.success.subtitle}
                  </p>

                  {savedCourses.length > 0 && (
                    <div className="mt-6">
                      <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#5468C4]">
                        {WAITLIST_DIALOG_COPY.success.coursesLabel}
                      </p>
                      <div className="mt-3 flex flex-wrap justify-center gap-2">
                        {savedCourses.map((slug) => (
                          <span
                            key={slug}
                            className="rounded-full border border-[#E4DED7] bg-[#FFF9F6] px-3.5 py-1.5 text-[13.5px] font-medium text-[#222222]"
                          >
                            {getCourseLabel(slug)}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="mt-8">
                    <Link
                      href={WAITLIST_DIALOG_COPY.success.ctaHref}
                      onClick={() => onOpenChange(false)}
                      className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#FF7448] px-7 py-3 text-[15px] font-medium text-white shadow-[0_12px_28px_-8px_rgba(255,116,72,0.5)] transition-colors hover:bg-[#E85C30] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5468C4]"
                    >
                      <span>{WAITLIST_DIALOG_COPY.success.cta}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              ) : (
                <form
                  id="academy-waitlist-form"
                  onSubmit={handleSubmit(onSubmit)}
                  noValidate
                >
                  {/* Visually hidden honeypot */}
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="waitlist-website">Website</label>
                    <input
                      id="waitlist-website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      {...register("website")}
                    />
                  </div>

                  {/* Step Indicator */}
                  <div className="mb-5 flex items-center gap-3">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.08em] ${
                        step === 1
                          ? "bg-[#222222] text-white"
                          : "bg-[#F6F1EC] text-[#6B655F]"
                      }`}
                    >
                      01 · {WAITLIST_DIALOG_COPY.stepLabels.aboutYou}
                    </span>
                    <span className="h-px w-4 bg-[#E4DED7]" aria-hidden="true" />
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.08em] ${
                        step === 2
                          ? "bg-[#222222] text-white"
                          : "bg-[#F6F1EC] text-[#6B655F]"
                      }`}
                    >
                      02 · {WAITLIST_DIALOG_COPY.stepLabels.yourOpinion}
                    </span>
                  </div>

                  <AnimatePresence mode="wait" initial={false}>
                    {step === 1 ? (
                      <motion.div
                        key="step-1"
                        initial={
                          prefersReducedMotion
                            ? { opacity: 1 }
                            : { opacity: 0, x: direction * -18 }
                        }
                        animate={{ opacity: 1, x: 0 }}
                        exit={
                          prefersReducedMotion
                            ? { opacity: 0 }
                            : { opacity: 0, x: -18 }
                        }
                        transition={{
                          duration: prefersReducedMotion ? 0 : 0.22,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="space-y-4"
                      >
                        {/* Name */}
                        <div>
                          <label
                            htmlFor="waitlist-name"
                            className="mb-1.5 block text-[14px] font-medium text-[#222222]"
                          >
                            {WAITLIST_DIALOG_COPY.fields.name.label}
                          </label>
                          <input
                            id="waitlist-name"
                            type="text"
                            autoComplete="name"
                            placeholder={WAITLIST_DIALOG_COPY.fields.name.placeholder}
                            {...register("name")}
                            className={`h-[46px] w-full rounded-[14px] border bg-[#FFFFFF] px-4 text-[15px] text-[#222222] transition-colors focus:border-[#5468C4] focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#5468C4]/25 ${
                              errors.name ? "border-[#B23A2E]" : "border-[#E4DED7]"
                            }`}
                          />
                          {errors.name && (
                            <p className="mt-1.5 text-[13px] text-[#B23A2E]">
                              {errors.name.message}
                            </p>
                          )}
                        </div>

                        {/* Email */}
                        <div>
                          <label
                            htmlFor="waitlist-email"
                            className="mb-1.5 block text-[14px] font-medium text-[#222222]"
                          >
                            {WAITLIST_DIALOG_COPY.fields.email.label}
                          </label>
                          <input
                            id="waitlist-email"
                            type="email"
                            autoComplete="email"
                            placeholder={WAITLIST_DIALOG_COPY.fields.email.placeholder}
                            {...register("email")}
                            className={`h-[46px] w-full rounded-[14px] border bg-[#FFFFFF] px-4 text-[15px] text-[#222222] transition-colors focus:border-[#5468C4] focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#5468C4]/25 ${
                              errors.email ? "border-[#B23A2E]" : "border-[#E4DED7]"
                            }`}
                          />
                          {errors.email && (
                            <p className="mt-1.5 text-[13px] text-[#B23A2E]">
                              {errors.email.message}
                            </p>
                          )}
                        </div>

                        {/* I am a */}
                        <fieldset>
                          <legend className="mb-2 block text-[14px] font-medium text-[#222222]">
                            {WAITLIST_DIALOG_COPY.fields.studentCategory.label}
                          </legend>
                          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                            {WAITLIST_DIALOG_COPY.fields.studentCategory.options.map(
                              (opt) => {
                                const isSelected =
                                  watchedStudentCategory === opt.value;
                                return (
                                  <button
                                    key={opt.value}
                                    type="button"
                                    aria-pressed={isSelected}
                                    onClick={() =>
                                      setValue("studentCategory", opt.value, {
                                        shouldValidate: true,
                                      })
                                    }
                                    className={`min-h-[44px] rounded-[14px] border px-3 py-2 text-[14px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5468C4] ${
                                      isSelected
                                        ? "border-[#222222] bg-[#222222] text-white"
                                        : "border-[#E4DED7] bg-[#FFF9F6]/60 text-[#222222] hover:border-[#5468C4]"
                                    }`}
                                  >
                                    {opt.label}
                                  </button>
                                );
                              }
                            )}
                          </div>
                          {errors.studentCategory && (
                            <p className="mt-1.5 text-[13px] text-[#B23A2E]">
                              {errors.studentCategory.message}
                            </p>
                          )}
                        </fieldset>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="step-2"
                        initial={
                          prefersReducedMotion
                            ? { opacity: 1 }
                            : { opacity: 0, x: 18 }
                        }
                        animate={{ opacity: 1, x: 0 }}
                        exit={
                          prefersReducedMotion
                            ? { opacity: 0 }
                            : { opacity: 0, x: 18 }
                        }
                        transition={{
                          duration: prefersReducedMotion ? 0 : 0.22,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="space-y-5"
                      >
                        {/* Courses chips */}
                        <fieldset>
                          <legend className="mb-1 block text-[14px] font-medium text-[#222222]">
                            {WAITLIST_DIALOG_COPY.fields.courses.label}
                          </legend>
                          <p className="mb-2.5 text-[13px] text-[#6B655F]">
                            {WAITLIST_DIALOG_COPY.fields.courses.helper}
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {COURSE_OPTIONS.map((opt) => {
                              const isSelected = watchedCourses.includes(opt.value);
                              const isDisabled =
                                watchedCourses.length >= ACADEMY_MAX_COURSES &&
                                !isSelected;

                              return (
                                <button
                                  key={opt.value}
                                  type="button"
                                  aria-pressed={isSelected}
                                  disabled={isDisabled}
                                  onClick={() => toggleCourse(opt.value)}
                                  className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[13px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5468C4] ${
                                    isSelected
                                      ? "border-[#222222] bg-[#222222] text-white"
                                      : isDisabled
                                        ? "cursor-not-allowed border-[#E4DED7] bg-[#F6F1EC]/60 text-[#6B655F]/55"
                                        : "border-[#E4DED7] bg-[#FFF9F6]/60 text-[#222222] hover:border-[#5468C4]"
                                  }`}
                                >
                                  {isSelected && (
                                    <Check
                                      className="h-3 w-3 stroke-[3] text-[#FF9B78]"
                                      aria-hidden="true"
                                    />
                                  )}
                                  <span>{opt.label}</span>
                                </button>
                              );
                            })}
                          </div>
                          {errors.courses && (
                            <p className="mt-1.5 text-[13px] text-[#B23A2E]">
                              {errors.courses.message}
                            </p>
                          )}
                        </fieldset>

                        {/* Conditional other course input */}
                        {hasOther && (
                          <div>
                            <label
                              htmlFor="waitlist-other-course"
                              className="mb-1.5 block text-[14px] font-medium text-[#222222]"
                            >
                              {WAITLIST_DIALOG_COPY.fields.otherCourse.label}
                            </label>
                            <input
                              id="waitlist-other-course"
                              type="text"
                              maxLength={100}
                              placeholder={
                                WAITLIST_DIALOG_COPY.fields.otherCourse.placeholder
                              }
                              {...register("otherCourse")}
                              className={`h-[44px] w-full rounded-[14px] border bg-[#FFFFFF] px-4 text-[14.5px] text-[#222222] transition-colors focus:border-[#5468C4] focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#5468C4]/25 ${
                                errors.otherCourse
                                  ? "border-[#B23A2E]"
                                  : "border-[#E4DED7]"
                              }`}
                            />
                            {errors.otherCourse && (
                              <p className="mt-1.5 text-[13px] text-[#B23A2E]">
                                {errors.otherCourse.message}
                              </p>
                            )}
                          </div>
                        )}

                        {/* Preferred time (optional) */}
                        <fieldset>
                          <div className="mb-2 flex items-baseline justify-between gap-2">
                            <legend className="text-[14px] font-medium text-[#222222]">
                              {WAITLIST_DIALOG_COPY.fields.preferredTime.label}
                            </legend>
                            <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.08em] text-[#6B655F]">
                              {WAITLIST_DIALOG_COPY.fields.preferredTime.optional}
                            </span>
                          </div>
                          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                            {WAITLIST_DIALOG_COPY.fields.preferredTime.options.map(
                              (opt) => {
                                const isSelected =
                                  watchedPreferredTime === opt.value;
                                return (
                                  <button
                                    key={opt.value}
                                    type="button"
                                    aria-pressed={isSelected}
                                    onClick={() =>
                                      setValue(
                                        "preferredTime",
                                        isSelected ? "" : opt.value
                                      )
                                    }
                                    className={`min-h-[42px] rounded-[12px] border px-3 py-2 text-[13.5px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5468C4] ${
                                      isSelected
                                        ? "border-[#5468C4] bg-[#D3E1FF] text-[#222222]"
                                        : "border-[#E4DED7] bg-[#FFF9F6]/60 text-[#222222] hover:border-[#5468C4]"
                                    }`}
                                  >
                                    {opt.label}
                                  </button>
                                );
                              }
                            )}
                          </div>
                        </fieldset>

                        {/* Goal textarea (optional) */}
                        <div>
                          <div className="mb-1.5 flex items-baseline justify-between gap-2">
                            <label
                              htmlFor="waitlist-goal"
                              className="text-[14px] font-medium text-[#222222]"
                            >
                              {WAITLIST_DIALOG_COPY.fields.goal.label}
                            </label>
                            <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.08em] text-[#6B655F]">
                              {watchedGoal.length}/500
                            </span>
                          </div>
                          <textarea
                            id="waitlist-goal"
                            rows={3}
                            maxLength={500}
                            placeholder={WAITLIST_DIALOG_COPY.fields.goal.placeholder}
                            {...register("goal")}
                            className={`w-full rounded-[14px] border bg-[#FFFFFF] px-4 py-3 text-[14.5px] leading-[1.5] text-[#222222] transition-colors focus:border-[#5468C4] focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#5468C4]/25 ${
                              errors.goal ? "border-[#B23A2E]" : "border-[#E4DED7]"
                            }`}
                          />
                          {errors.goal && (
                            <p className="mt-1 text-[13px] text-[#B23A2E]">
                              {errors.goal.message}
                            </p>
                          )}
                        </div>

                        {/* Preview / Error Banners */}
                        {submitState === "preview" && serverMessage && (
                          <div
                            role="status"
                            className="flex items-start gap-2.5 rounded-[14px] border border-[#5468C4]/30 bg-[#E8EFFF] px-4 py-3 text-[14px] text-[#39428F]"
                          >
                            <Info
                              className="mt-0.5 h-4 w-4 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{serverMessage}</span>
                          </div>
                        )}

                        {submitState === "error" && serverMessage && (
                          <div
                            role="alert"
                            className="flex items-start gap-2.5 rounded-[14px] border border-[#B23A2E]/30 bg-[#B23A2E]/6 px-4 py-3 text-[14px] text-[#B23A2E]"
                          >
                            <AlertCircle
                              className="mt-0.5 h-4 w-4 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{serverMessage}</span>
                          </div>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </form>
              )}
            </div>

            {/* Footer Controls */}
            {submitState !== "success" && (
              <div className="border-t border-[#E4DED7] bg-[#FFF9F6]/70 px-6 py-4 sm:px-7">
                {step === 1 ? (
                  <button
                    type="button"
                    onClick={handleNextStep}
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#222222] px-6 py-3 text-[15px] font-medium text-white transition-colors hover:bg-[#3a3a3a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5468C4]"
                  >
                    <span>{WAITLIST_DIALOG_COPY.nextCta}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                ) : (
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={handlePrevStep}
                        className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-full border border-[#E4DED7] bg-[#FFFFFF] px-5 py-3 text-[14.5px] font-medium text-[#222222] transition-colors hover:border-[#222222]/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5468C4]"
                      >
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                        <span>{WAITLIST_DIALOG_COPY.backCta}</span>
                      </button>

                      <button
                        type="submit"
                        form="academy-waitlist-form"
                        disabled={isSubmitting}
                        className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full bg-[#FF7448] px-6 py-3 text-[15px] font-medium text-white shadow-[0_12px_28px_-8px_rgba(255,116,72,0.5)] transition-colors hover:bg-[#E85C30] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5468C4] disabled:cursor-not-allowed disabled:opacity-70"
                      >
                        {isSubmitting && (
                          <Loader2
                            className="h-4 w-4 animate-spin"
                            aria-hidden="true"
                          />
                        )}
                        <span>
                          {isSubmitting
                            ? WAITLIST_DIALOG_COPY.submittingCta
                            : WAITLIST_DIALOG_COPY.submitCta}
                        </span>
                      </button>
                    </div>

                    <p className="text-center text-[12px] leading-[1.45] text-[#6B655F]">
                      {WAITLIST_DIALOG_COPY.privacyPrefix}
                      <Link
                        href={WAITLIST_DIALOG_COPY.privacyLinkHref}
                        className="underline underline-offset-4 hover:text-[#FF7448]"
                      >
                        {WAITLIST_DIALOG_COPY.privacyLinkLabel}
                      </Link>
                      {WAITLIST_DIALOG_COPY.privacySuffix}
                    </p>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
