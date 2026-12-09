"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Shield,
} from "lucide-react";
import { YaxoraLogo } from "@/components/yaxora-logo";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import {
  STUDENT_CATEGORIES,
  studentProfileSchema,
  type StudentProfileInput,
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

interface ProfileSetupFormProps {
  userEmail?: string;
  userName?: string;
  nextPath?: string;
}

export function ProfileSetupForm({
  userEmail,
  userName,
  nextPath = "/",
}: ProfileSetupFormProps) {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const supabaseReady = isSupabaseConfigured();

  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors, isSubmitting },
  } = useForm<StudentProfileInput>({
    resolver: zodResolver(studentProfileSchema),
    defaultValues: {
      country: "India",
      studentCategory: "College Student",
      educationLevel: "",
      fieldOfStudy: "",
      institutionName: "",
      phoneNumber: "",
      isUnder18: false,
      parentalConsent: false,
    },
  });

  const studentCategory = useWatch({ control, name: "studentCategory" });
  const isUnder18 = useWatch({ control, name: "isUnder18" });
  const educationOptions = EDUCATION_LEVELS[studentCategory] ?? [];

  const handleCategoryChange = (
    category: (typeof STUDENT_CATEGORIES)[number]
  ) => {
    setValue("studentCategory", category, { shouldValidate: true });
    setValue("educationLevel", "", { shouldValidate: false });
    if (category !== "College Student") {
      setValue("fieldOfStudy", "", { shouldValidate: false });
    }
    if (category === "School Student") {
      setValue("isUnder18", true);
    }
  };

  const onSubmit = async (values: StudentProfileInput) => {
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

      const { error } = await supabase
        .from("profiles")
        .upsert(
          {
            id: user.id,
            full_name:
              userName ||
              (user.user_metadata?.full_name as string | undefined) ||
              "",
            email: user.email ?? userEmail ?? "",
            country: values.country,
            student_category: values.studentCategory,
            education_level: values.educationLevel,
            field_of_study:
              values.studentCategory === "College Student"
                ? values.fieldOfStudy || null
                : null,
            institution_name: values.institutionName || null,
            phone_number: values.phoneNumber || null,
            is_under_18: values.isUnder18,
            parental_consent_confirmed: values.isUnder18
              ? values.parentalConsent
              : false,
            profile_completed: true,
            updated_at: new Date().toISOString(),
          },
          { onConflict: "id" }
        );

      if (error) {
        setServerError(error.message);
        return;
      }

      setSaved(true);
      router.push(nextPath.startsWith("/") ? nextPath : "/");
      router.refresh();
    } catch (err) {
      setServerError(
        err instanceof Error
          ? err.message
          : "Unable to save your profile right now."
      );
    }
  };

  if (saved) {
    return (
      <div className="w-full max-w-[480px] rounded-3xl border border-[#E4DED7] bg-white p-8 text-center shadow-[0_24px_60px_-16px_rgba(34,34,34,0.10)]">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#5A8A6B]/15 text-[#5A8A6B]">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h1 className="mt-4 font-display text-[clamp(1.875rem,1.35rem+2.2vw,2.25rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[#222222]">
          Profile saved
        </h1>
        <p className="mt-2 text-sm text-[#6B655F]">
          Redirecting you to continue...
        </p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[540px]">
      <div className="mb-6 flex items-center justify-between">
        <Link href="/" aria-label="YAXORA Home">
          <YaxoraLogo className="h-5" />
        </Link>
        {userEmail && (
          <span className="truncate rounded-full border border-[#E4DED7] bg-white px-3 py-1 text-xs text-[#6B655F]">
            {userEmail}
          </span>
        )}
      </div>

      <div className="rounded-3xl border border-[#E4DED7] bg-white p-6 shadow-[0_24px_60px_-16px_rgba(34,34,34,0.10)] sm:p-8">
        <div className="inline-flex items-center gap-2 rounded-full bg-[#D3E1FF] px-3 py-1">
          <span className="h-1.5 w-1.5 rounded-full bg-[#5468C4]" aria-hidden="true" />
          <span className="text-xs font-medium text-[#39428F]">
            Step 3 of 3 · Student Profile
          </span>
        </div>

        <h1 className="mt-4 font-display text-[clamp(1.875rem,1.35rem+2.2vw,2.25rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[#222222]">
          Complete your profile
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[#6B655F]">
          Tell us where you are in your learning journey. No resumes or ID cards
          required.
        </p>

        {serverError && (
          <div
            role="alert"
            className="mt-5 flex items-start gap-2.5 rounded-2xl border border-[#B23A2E]/25 bg-[#B23A2E]/8 px-3.5 py-3 text-xs leading-relaxed text-[#B23A2E]"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{serverError}</span>
          </div>
        )}

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="mt-6 space-y-5"
          noValidate
        >
          {/* Student Category */}
          <div>
            <label className="block text-xs font-medium text-[#222222]">
              Student Category <span className="text-[#FF7448]">*</span>
            </label>
            <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
              {STUDENT_CATEGORIES.map((category) => {
                const active = studentCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => handleCategoryChange(category)}
                    className={cn(
                      "rounded-xl border px-3 py-2.5 text-xs font-medium transition-all",
                      active
                        ? "border-[#5468C4] bg-[#E8EFFF] text-[#39428F]"
                        : "border-[#E4DED7] bg-[#FFF9F6] text-[#222222] hover:bg-[#F6F1EC]"
                    )}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
            {errors.studentCategory && (
              <p className="mt-1 text-xs text-[#B23A2E]">
                {errors.studentCategory.message}
              </p>
            )}
          </div>

          {/* Education Level + Country */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="educationLevel"
                className="block text-xs font-medium text-[#222222]"
              >
                Current Education Level <span className="text-[#FF7448]">*</span>
              </label>
              <select
                id="educationLevel"
                {...register("educationLevel")}
                className="mt-1.5 w-full rounded-xl border border-[#E4DED7] bg-[#FFF9F6] px-3.5 py-2.5 text-sm text-[#222222] focus:border-[#FF7448] focus:bg-white focus:outline-none"
              >
                <option value="">Select level</option>
                {educationOptions.map((level) => (
                  <option key={level} value={level}>
                    {level}
                  </option>
                ))}
              </select>
              {errors.educationLevel && (
                <p className="mt-1 text-xs text-[#B23A2E]">
                  {errors.educationLevel.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="country"
                className="block text-xs font-medium text-[#222222]"
              >
                Country <span className="text-[#FF7448]">*</span>
              </label>
              <select
                id="country"
                {...register("country")}
                className="mt-1.5 w-full rounded-xl border border-[#E4DED7] bg-[#FFF9F6] px-3.5 py-2.5 text-sm text-[#222222] focus:border-[#FF7448] focus:bg-white focus:outline-none"
              >
                {COUNTRIES.map((country) => (
                  <option key={country} value={country}>
                    {country}
                  </option>
                ))}
              </select>
              {errors.country && (
                <p className="mt-1 text-xs text-[#B23A2E]">
                  {errors.country.message}
                </p>
              )}
            </div>
          </div>

          {/* Conditional Field of Study (College Students only) */}
          {studentCategory === "College Student" && (
            <div>
              <label
                htmlFor="fieldOfStudy"
                className="block text-xs font-medium text-[#222222]"
              >
                Field of Study <span className="text-[#FF7448]">*</span>
              </label>
              <input
                id="fieldOfStudy"
                type="text"
                placeholder="e.g., Computer Science, Commerce, Electronics"
                {...register("fieldOfStudy")}
                className="mt-1.5 w-full rounded-xl border border-[#E4DED7] bg-[#FFF9F6] px-3.5 py-2.5 text-sm text-[#222222] placeholder:text-[#6B655F]/60 focus:border-[#FF7448] focus:bg-white focus:outline-none"
              />
              {errors.fieldOfStudy && (
                <p className="mt-1 text-xs text-[#B23A2E]">
                  {errors.fieldOfStudy.message}
                </p>
              )}
            </div>
          )}

          {/* Optional Institution + Optional Phone Number */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="institutionName"
                className="block text-xs font-medium text-[#222222]"
              >
                Institution Name{" "}
                <span className="font-normal text-[#6B655F]">(Optional)</span>
              </label>
              <input
                id="institutionName"
                type="text"
                placeholder="School or college name"
                {...register("institutionName")}
                className="mt-1.5 w-full rounded-xl border border-[#E4DED7] bg-[#FFF9F6] px-3.5 py-2.5 text-sm text-[#222222] placeholder:text-[#6B655F]/60 focus:border-[#FF7448] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="phoneNumber"
                className="block text-xs font-medium text-[#222222]"
              >
                Phone Number{" "}
                <span className="font-normal text-[#6B655F]">(Optional)</span>
              </label>
              <input
                id="phoneNumber"
                type="tel"
                autoComplete="tel"
                placeholder="+91 98765 43210"
                {...register("phoneNumber")}
                className="mt-1.5 w-full rounded-xl border border-[#E4DED7] bg-[#FFF9F6] px-3.5 py-2.5 text-sm text-[#222222] placeholder:text-[#6B655F]/60 focus:border-[#FF7448] focus:bg-white focus:outline-none"
              />
              {errors.phoneNumber && (
                <p className="mt-1 text-xs text-[#B23A2E]">
                  {errors.phoneNumber.message}
                </p>
              )}
            </div>
          </div>

          {/* Under-18 Parental Consent */}
          <div className="space-y-3 rounded-2xl border border-[#E4DED7] bg-[#FFF9F6] p-4">
            <label className="flex cursor-pointer items-start gap-2.5 text-xs text-[#222222]">
              <input
                type="checkbox"
                {...register("isUnder18")}
                className="mt-0.5 h-4 w-4 rounded border-[#E4DED7] accent-[#5468C4]"
              />
              <span>I am under 18 years of age</span>
            </label>

            {isUnder18 && (
              <div className="border-t border-[#E4DED7] pt-3">
                <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-[#222222]">
                  <input
                    type="checkbox"
                    {...register("parentalConsent")}
                    className="mt-0.5 h-4 w-4 rounded border-[#E4DED7] accent-[#5468C4]"
                  />
                  <span>
                    I confirm that my parent or legal guardian has reviewed and
                    consented to my participation on YAXORA.
                  </span>
                </label>
                {errors.parentalConsent && (
                  <p className="mt-1.5 text-xs text-[#B23A2E]">
                    {errors.parentalConsent.message}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Data transparency notice */}
          <div className="flex items-start gap-2.5 rounded-2xl bg-[#F6F1EC] px-3.5 py-3 text-[11px] leading-relaxed text-[#6B655F]">
            <Shield className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#5468C4]" aria-hidden="true" />
            <span>
              Your profile details are used only for account personalization,
              certificate issuance, and essential program communication. Your
              submitted GitHub projects remain your own work.
            </span>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#FF7448] px-6 py-3 text-sm font-medium text-white shadow-[0_10px_24px_-8px_rgba(255,116,72,0.55)] transition-colors hover:bg-[#E85C30] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : (
              <>
                <span>Save & Continue</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
