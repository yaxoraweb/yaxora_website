"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertCircle,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Loader2,
  LogOut,
  ShieldAlert,
} from "lucide-react";
import { YaxoraLogo } from "@/components/yaxora-logo";
import { isUnder18Ist } from "@/lib/auth/age";
import { applySelectionToTarget } from "@/lib/auth/redirect";
import { getTodayIst } from "@/lib/dates";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import {
  STUDENT_CATEGORIES,
  adultOnboardingSchema,
  dobSchema,
  type AdultOnboardingInput,
  type DobInput,
} from "@/lib/validations/auth";
import { cn } from "@/lib/utils";

const EDUCATION_LEVELS: Record<
  (typeof STUDENT_CATEGORIES)[number],
  string[]
> = {
  "School Student": [
    "Class 6–8",
    "Class 9",
    "Class 10",
    "Class 11",
    "Class 12",
  ],
  "College Student": [
    "Diploma",
    "Undergraduate (B.Tech / B.Sc / B.Com / B.A / BBA)",
    "Postgraduate (M.Tech / M.Sc / MCA / MBA)",
    "PhD / Research",
  ],
  Other: ["Independent / Self-taught Learner", "Recent Graduate", "Other"],
};

const COUNTRIES = [
  "India",
  "United Arab Emirates",
  "Singapore",
  "United Kingdom",
  "United States",
  "Other",
];

type OnboardingStep = "dob" | "under_18" | "adult_profile";

interface ProfileSetupFormProps {
  userEmail?: string;
  userName?: string;
  nextPath?: string;
  domain?: string | null;
  plan?: string | null;
  initialStep?: OnboardingStep;
  initialDob?: string | null;
}

export function ProfileSetupForm({
  userEmail,
  userName,
  nextPath = "/dashboard",
  domain = null,
  plan = null,
  initialStep = "dob",
  initialDob = null,
}: ProfileSetupFormProps) {
  const router = useRouter();
  const [step, setStep] = useState<OnboardingStep>(initialStep);
  const [savedDob, setSavedDob] = useState<string | null>(initialDob);
  const [serverError, setServerError] = useState<string | null>(null);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [savedCode, setSavedCode] = useState<string | null>(null);
  const supabaseReady = isSupabaseConfigured();
  const maxDob = getTodayIst();

  const dobForm = useForm<DobInput>({
    resolver: zodResolver(dobSchema),
    defaultValues: {
      dateOfBirth: initialDob ?? "",
      confirmDob: false,
    },
  });

  const adultForm = useForm<AdultOnboardingInput>({
    resolver: zodResolver(adultOnboardingSchema),
    defaultValues: {
      certificateName: userName ?? "",
      country: "India",
      studentCategory: "College Student",
      educationLevel: "",
      fieldOfStudy: "",
      institutionName: "",
      phoneNumber: "",
      githubUsername: "",
      acceptTerms: false,
      acceptPrivacy: false,
    },
  });

  const studentCategory = useWatch({
    control: adultForm.control,
    name: "studentCategory",
  });
  const educationOptions = EDUCATION_LEVELS[studentCategory] ?? [];

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      const supabase = createClient();
      await supabase.auth.signOut();
    } finally {
      router.push("/login");
      router.refresh();
    }
  };

  const handleCategoryChange = (
    category: (typeof STUDENT_CATEGORIES)[number]
  ) => {
    adultForm.setValue("studentCategory", category, { shouldValidate: true });
    adultForm.setValue("educationLevel", "", { shouldValidate: false });
    if (category !== "College Student") {
      adultForm.setValue("fieldOfStudy", "", { shouldValidate: false });
    }
  };

  const onDobSubmit = async (values: DobInput) => {
    setServerError(null);
    if (!supabaseReady) {
      setServerError(
        "Supabase is not configured yet. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to .env.local."
      );
      return;
    }

    try {
      const supabase = createClient();
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user) {
        setServerError("Your session has expired. Please sign in again.");
        return;
      }

      // Save date_of_birth & verify age on the server (deletes account + signs out if under 18)
      const response = await fetch("/api/onboarding/save-dob", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = (await response.json().catch(() => null)) as
        | { ok?: boolean; underage?: boolean; dateOfBirth?: string; error?: string }
        | null;

      if (data?.underage) {
        await supabase.auth.signOut().catch(() => {});
        setSavedDob(values.dateOfBirth);
        setStep("under_18");
        router.refresh();
        return;
      }

      if (!response.ok || !data?.ok) {
        setServerError(
          data?.error || "Unable to save your date of birth right now."
        );
        return;
      }

      setSavedDob(data.dateOfBirth ?? values.dateOfBirth);
      setStep("adult_profile");
      router.refresh();
    } catch (err) {
      setServerError(
        err instanceof Error
          ? err.message
          : "Unable to save your date of birth right now."
      );
    }
  };

  const onAdultSubmit = async (values: AdultOnboardingInput) => {
    setServerError(null);
    try {
      const response = await fetch("/api/onboarding/complete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = (await response.json().catch(() => null)) as
        | { ok?: boolean; studentCode?: string; error?: string }
        | null;

      if (!response.ok || !data?.ok) {
        setServerError(
          data?.error || "Unable to complete your profile right now."
        );
        return;
      }

      setSavedCode(data.studentCode ?? "");
      const dest = applySelectionToTarget(nextPath, { domain, plan });
      window.setTimeout(() => {
        router.push(dest);
        router.refresh();
      }, 900);
    } catch (err) {
      setServerError(
        err instanceof Error
          ? err.message
          : "Unable to complete your profile right now."
      );
    }
  };

  if (savedCode !== null) {
    return (
      <div className="w-full max-w-[480px] rounded-3xl border border-[#E4DED7] bg-white p-8 text-center shadow-[0_24px_60px_-16px_rgba(34,34,34,0.10)]">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#5A8A6B]/15 text-[#5A8A6B]">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h1 className="mt-5 font-display text-2xl font-medium tracking-[-0.03em] text-[#222222]">
          You&apos;re all set
        </h1>
        {savedCode && (
          <p className="mt-3 inline-block rounded-full bg-[#E8EFFF] px-3.5 py-1 font-mono text-xs font-medium text-[#39428F]">
            Student ID: {savedCode}
          </p>
        )}
        <p className="mt-3 text-sm text-[#6B655F]">
          Taking you to your next step...
        </p>
      </div>
    );
  }

  // Under-18 gate: account deleted server-side & signed out (18+ only launch)
  if (step === "under_18") {
    return (
      <div className="w-full max-w-[480px] rounded-3xl border border-[#E4DED7] bg-white p-7 shadow-[0_24px_60px_-16px_rgba(34,34,34,0.10)] sm:p-9">
        <div className="mb-6 flex items-center justify-between">
          <Link href="/" aria-label="YAXORA Home">
            <YaxoraLogo className="h-5" />
          </Link>
        </div>

        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFE4D8] text-[#E85C30]">
          <ShieldAlert className="h-6 w-6" aria-hidden="true" />
        </div>

        <h1 className="mt-5 font-display text-[clamp(1.5rem,1.2rem+1.4vw,1.9rem)] font-medium leading-[1.15] tracking-[-0.03em] text-[#222222]">
          YAXORA is currently available to users 18 and older
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#6B655F]">
          You must be 18 or older to use YAXORA. We&apos;ve signed you out and
          deleted this account and its data.
        </p>

        <div className="mt-5 rounded-2xl border border-[#E4DED7] bg-[#FFF9F6] p-4 text-xs leading-relaxed text-[#6B655F]">
          Questions? Contact us at{" "}
          <a
            href="mailto:support@yaxora.in"
            className="font-medium text-[#5468C4] hover:underline"
          >
            support@yaxora.in
          </a>
          .
        </div>

        <Link
          href="/"
          className="mt-6 flex min-h-[44px] w-full items-center justify-center rounded-full border border-[#E4DED7] bg-white px-5 py-2.5 text-sm font-medium text-[#222222] transition-colors hover:bg-[#F6F1EC]"
        >
          Back to Home
        </Link>
      </div>
    );
  }

  // Step 1: Date of Birth ONLY (with explicit irreversibility confirmation)
  if (step === "dob") {
    return (
      <div className="w-full max-w-[480px]">
        <div className="mb-6 flex items-center justify-between">
          <Link href="/" aria-label="YAXORA Home">
            <YaxoraLogo className="h-5" />
          </Link>
          {userEmail && (
            <span className="truncate text-xs text-[#6B655F]">{userEmail}</span>
          )}
        </div>

        <div className="rounded-3xl border border-[#E4DED7] bg-white p-6 shadow-[0_24px_60px_-16px_rgba(34,34,34,0.10)] sm:p-8">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#E8EFFF] px-3 py-1">
            <Calendar className="h-3.5 w-3.5 text-[#5468C4]" aria-hidden="true" />
            <span className="text-xs font-medium text-[#39428F]">
              Step 2 of 3 · Verify Your Age
            </span>
          </div>

          <h1 className="mt-4 font-display text-[clamp(1.75rem,1.3rem+1.8vw,2.1rem)] font-medium leading-[1.1] tracking-[-0.03em] text-[#222222]">
            What&apos;s your date of birth?
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#6B655F]">
            You must be 18 or older to use YAXORA. We check your age before
            collecting any other profile details.
          </p>

          {serverError && (
            <div
              role="alert"
              className="mt-4 flex items-start gap-2.5 rounded-2xl border border-[#B23A2E]/25 bg-[#B23A2E]/8 px-3.5 py-3 text-xs leading-relaxed text-[#B23A2E]"
            >
              <AlertCircle
                className="mt-0.5 h-4 w-4 shrink-0"
                aria-hidden="true"
              />
              <span>{serverError}</span>
            </div>
          )}

          <form
            onSubmit={dobForm.handleSubmit(onDobSubmit)}
            className="mt-5 space-y-4"
            noValidate
          >
            <div>
              <label
                htmlFor="dob-input"
                className="block text-xs font-medium text-[#222222]"
              >
                Date of Birth
              </label>
              <input
                id="dob-input"
                type="date"
                min="1920-01-01"
                max={maxDob}
                {...dobForm.register("dateOfBirth")}
                className="mt-1.5 w-full rounded-xl border border-[#E4DED7] bg-[#FFF9F6] px-3.5 py-2.5 text-sm text-[#222222] focus:border-[#FF7448] focus:bg-white focus:outline-none"
              />
              {dobForm.formState.errors.dateOfBirth && (
                <p className="mt-1 text-xs text-[#B23A2E]">
                  {dobForm.formState.errors.dateOfBirth.message}
                </p>
              )}
            </div>

            <label className="flex cursor-pointer items-start gap-2.5 rounded-2xl border border-[#E4DED7] bg-[#FFF9F6] p-3.5 text-xs leading-relaxed text-[#6B655F]">
              <input
                type="checkbox"
                {...dobForm.register("confirmDob")}
                className="mt-0.5 h-4 w-4 rounded border-[#E4DED7] accent-[#FF7448]"
              />
              <span>
                I confirm this date of birth is accurate. I understand it{" "}
                <span className="font-medium text-[#222222]">
                  cannot be changed later
                </span>
                .
              </span>
            </label>
            {dobForm.formState.errors.confirmDob && (
              <p className="text-xs text-[#B23A2E]">
                {dobForm.formState.errors.confirmDob.message}
              </p>
            )}

            <button
              type="submit"
              disabled={dobForm.formState.isSubmitting}
              className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#FF7448] px-6 py-3 text-sm font-medium text-[#222222] shadow-[0_10px_24px_-8px_rgba(255,116,72,0.55)] transition-colors hover:bg-[#E85C30] hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
            >
              {dobForm.formState.isSubmitting ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <>
                  <span>Confirm &amp; Continue</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </>
              )}
            </button>
          </form>

          <button
            type="button"
            onClick={handleLogout}
            disabled={isLoggingOut}
            className="mt-4 w-full text-center text-xs font-medium text-[#6B655F] hover:text-[#222222]"
          >
            Not your account? Log out
          </button>
        </div>
      </div>
    );
  }

  // Step 2 (18+): Full profile + GitHub username + Terms & Privacy acceptance
  return (
    <div className="w-full max-w-[540px]">
      <div className="mb-6 flex items-center justify-between">
        <Link href="/" aria-label="YAXORA Home">
          <YaxoraLogo className="h-5" />
        </Link>
        {userEmail && (
          <span className="truncate text-xs text-[#6B655F]">{userEmail}</span>
        )}
      </div>

      <div className="rounded-3xl border border-[#E4DED7] bg-white p-6 shadow-[0_24px_60px_-16px_rgba(34,34,34,0.10)] sm:p-8">
        <div className="inline-flex items-center gap-2 rounded-full bg-[#FFE4D8] px-3 py-1">
          <span className="h-1.5 w-1.5 rounded-full bg-[#FF7448]" aria-hidden="true" />
          <span className="text-xs font-medium text-[#E85C30]">
            Step 3 of 3 · Student Profile
          </span>
        </div>

        <h1 className="mt-4 font-display text-[clamp(1.75rem,1.3rem+1.8vw,2.1rem)] font-medium leading-[1.1] tracking-[-0.03em] text-[#222222]">
          Complete your profile
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[#6B655F]">
          Confirm your certificate name, education details, and GitHub username
          to finish setting up your account.
        </p>

        {serverError && (
          <div
            role="alert"
            className="mt-4 flex items-start gap-2.5 rounded-2xl border border-[#B23A2E]/25 bg-[#B23A2E]/8 px-3.5 py-3 text-xs leading-relaxed text-[#B23A2E]"
          >
            <AlertCircle
              className="mt-0.5 h-4 w-4 shrink-0"
              aria-hidden="true"
            />
            <span>{serverError}</span>
          </div>
        )}

        <form
          onSubmit={adultForm.handleSubmit(onAdultSubmit)}
          className="mt-5 space-y-4"
          noValidate
        >
          <div>
            <label
              htmlFor="certificate-name"
              className="block text-xs font-medium text-[#222222]"
            >
              Certificate Name{" "}
              <span className="font-normal text-[#6B655F]">
                (printed exactly as entered)
              </span>
            </label>
            <input
              id="certificate-name"
              type="text"
              placeholder="Ananya Rao"
              {...adultForm.register("certificateName")}
              className="mt-1.5 w-full rounded-xl border border-[#E4DED7] bg-[#FFF9F6] px-3.5 py-2.5 text-sm text-[#222222] focus:border-[#FF7448] focus:bg-white focus:outline-none"
            />
            {adultForm.formState.errors.certificateName && (
              <p className="mt-1 text-xs text-[#B23A2E]">
                {adultForm.formState.errors.certificateName.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="github-username"
              className="block text-xs font-medium text-[#222222]"
            >
              GitHub Username
            </label>
            <input
              id="github-username"
              type="text"
              placeholder="ananyarao-dev"
              {...adultForm.register("githubUsername")}
              className="mt-1.5 w-full rounded-xl border border-[#E4DED7] bg-[#FFF9F6] px-3.5 py-2.5 font-mono text-sm text-[#222222] focus:border-[#FF7448] focus:bg-white focus:outline-none"
            />
            {adultForm.formState.errors.githubUsername && (
              <p className="mt-1 text-xs text-[#B23A2E]">
                {adultForm.formState.errors.githubUsername.message}
              </p>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="country"
                className="block text-xs font-medium text-[#222222]"
              >
                Country
              </label>
              <select
                id="country"
                {...adultForm.register("country")}
                className="mt-1.5 w-full rounded-xl border border-[#E4DED7] bg-[#FFF9F6] px-3.5 py-2.5 text-sm text-[#222222] focus:border-[#FF7448] focus:bg-white focus:outline-none"
              >
                {COUNTRIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                htmlFor="phone"
                className="block text-xs font-medium text-[#222222]"
              >
                Phone{" "}
                <span className="font-normal text-[#6B655F]">(optional)</span>
              </label>
              <input
                id="phone"
                type="tel"
                placeholder="+91 98765 43210"
                {...adultForm.register("phoneNumber")}
                className="mt-1.5 w-full rounded-xl border border-[#E4DED7] bg-[#FFF9F6] px-3.5 py-2.5 text-sm text-[#222222] focus:border-[#FF7448] focus:bg-white focus:outline-none"
              />
              {adultForm.formState.errors.phoneNumber && (
                <p className="mt-1 text-xs text-[#B23A2E]">
                  {adultForm.formState.errors.phoneNumber.message}
                </p>
              )}
            </div>
          </div>

          <div>
            <span className="block text-xs font-medium text-[#222222]">
              Student Category
            </span>
            <div className="mt-1.5 grid grid-cols-3 gap-2">
              {STUDENT_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleCategoryChange(category)}
                  className={cn(
                    "rounded-xl border px-3 py-2 text-xs font-medium transition-all",
                    studentCategory === category
                      ? "border-[#FF7448] bg-[#FFE4D8] text-[#222222]"
                      : "border-[#E4DED7] bg-[#FFF9F6] text-[#6B655F] hover:text-[#222222]"
                  )}
                >
                  {category.replace(" Student", "")}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label
              htmlFor="education-level"
              className="block text-xs font-medium text-[#222222]"
            >
              Education Level
            </label>
            <select
              id="education-level"
              {...adultForm.register("educationLevel")}
              className="mt-1.5 w-full rounded-xl border border-[#E4DED7] bg-[#FFF9F6] px-3.5 py-2.5 text-sm text-[#222222] focus:border-[#FF7448] focus:bg-white focus:outline-none"
            >
              <option value="">Select education level</option>
              {educationOptions.map((lvl) => (
                <option key={lvl} value={lvl}>
                  {lvl}
                </option>
              ))}
            </select>
            {adultForm.formState.errors.educationLevel && (
              <p className="mt-1 text-xs text-[#B23A2E]">
                {adultForm.formState.errors.educationLevel.message}
              </p>
            )}
          </div>

          {studentCategory === "College Student" && (
            <div>
              <label
                htmlFor="field-of-study"
                className="block text-xs font-medium text-[#222222]"
              >
                Field of Study
              </label>
              <input
                id="field-of-study"
                type="text"
                placeholder="Computer Science, Data Science, etc."
                {...adultForm.register("fieldOfStudy")}
                className="mt-1.5 w-full rounded-xl border border-[#E4DED7] bg-[#FFF9F6] px-3.5 py-2.5 text-sm text-[#222222] focus:border-[#FF7448] focus:bg-white focus:outline-none"
              />
              {adultForm.formState.errors.fieldOfStudy && (
                <p className="mt-1 text-xs text-[#B23A2E]">
                  {adultForm.formState.errors.fieldOfStudy.message}
                </p>
              )}
            </div>
          )}

          <div>
            <label
              htmlFor="institution"
              className="block text-xs font-medium text-[#222222]"
            >
              Institution Name{" "}
              <span className="font-normal text-[#6B655F]">(optional)</span>
            </label>
            <input
              id="institution"
              type="text"
              placeholder="College or school name"
              {...adultForm.register("institutionName")}
              className="mt-1.5 w-full rounded-xl border border-[#E4DED7] bg-[#FFF9F6] px-3.5 py-2.5 text-sm text-[#222222] focus:border-[#FF7448] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="space-y-2.5 rounded-2xl border border-[#E4DED7] bg-[#FFF9F6] p-4">
            <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-[#6B655F]">
              <input
                type="checkbox"
                {...adultForm.register("acceptTerms")}
                className="mt-0.5 h-4 w-4 rounded border-[#E4DED7] accent-[#FF7448]"
              />
              <span>
                I agree to the{" "}
                <Link
                  href="/terms"
                  className="font-medium text-[#5468C4] hover:underline"
                >
                  Terms of Service
                </Link>{" "}
                (v2026-12-v1).
              </span>
            </label>
            {adultForm.formState.errors.acceptTerms && (
              <p className="text-xs text-[#B23A2E]">
                {adultForm.formState.errors.acceptTerms.message}
              </p>
            )}

            <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-[#6B655F]">
              <input
                type="checkbox"
                {...adultForm.register("acceptPrivacy")}
                className="mt-0.5 h-4 w-4 rounded border-[#E4DED7] accent-[#FF7448]"
              />
              <span>
                I agree to the{" "}
                <Link
                  href="/privacy"
                  className="font-medium text-[#5468C4] hover:underline"
                >
                  Privacy Policy
                </Link>{" "}
                (v2026-12-v1).
              </span>
            </label>
            {adultForm.formState.errors.acceptPrivacy && (
              <p className="text-xs text-[#B23A2E]">
                {adultForm.formState.errors.acceptPrivacy.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={adultForm.formState.isSubmitting}
            className="mt-2 flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#FF7448] px-6 py-3 text-sm font-medium text-[#222222] shadow-[0_10px_24px_-8px_rgba(255,116,72,0.55)] transition-colors hover:bg-[#E85C30] hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
          >
            {adultForm.formState.isSubmitting ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : (
              <>
                <span>Complete Profile</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
