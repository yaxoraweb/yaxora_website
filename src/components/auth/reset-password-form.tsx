"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
} from "lucide-react";
import { YaxoraLogo } from "@/components/yaxora-logo";
import { createClient } from "@/lib/supabase/client";
import {
  resetPasswordSchema,
  type ResetPasswordInput,
} from "@/lib/validations/auth";

export function ResetPasswordForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [updated, setUpdated] = useState(false);

  const form = useForm<ResetPasswordInput>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { password: "", confirmPassword: "" },
  });

  const onSubmit = async (values: ResetPasswordInput) => {
    setServerError(null);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.updateUser({
        password: values.password,
      });

      if (error) {
        setServerError(error.message);
        return;
      }

      setUpdated(true);
      window.setTimeout(() => {
        router.push("/dashboard");
        router.refresh();
      }, 1200);
    } catch (err) {
      setServerError(
        err instanceof Error
          ? err.message
          : "Unable to update your password right now."
      );
    }
  };

  if (updated) {
    return (
      <div className="w-full max-w-[440px] rounded-3xl border border-[#E4DED7] bg-white p-8 text-center shadow-[0_24px_60px_-16px_rgba(34,34,34,0.10)]">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#5A8A6B]/15 text-[#5A8A6B]">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h1 className="mt-5 font-display text-2xl font-medium tracking-[-0.03em] text-[#222222]">
          Password updated
        </h1>
        <p className="mt-2 text-sm text-[#6B655F]">
          Redirecting you to your account...
        </p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[460px]">
      <div className="mb-6 flex items-center justify-between">
        <Link
          href="/login"
          className="text-sm font-medium text-[#6B655F] transition-colors hover:text-[#222222]"
        >
          Back to sign in
        </Link>
        <Link href="/" aria-label="YAXORA Home">
          <YaxoraLogo className="h-5" />
        </Link>
      </div>

      <div className="rounded-3xl border border-[#E4DED7] bg-white p-6 shadow-[0_24px_60px_-16px_rgba(34,34,34,0.10)] sm:p-8">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E8EFFF] text-[#5468C4]">
          <KeyRound className="h-5 w-5" aria-hidden="true" />
        </div>

        <h1 className="mt-4 font-display text-[clamp(1.75rem,1.3rem+1.8vw,2.1rem)] font-medium leading-[1.1] tracking-[-0.03em] text-[#222222]">
          Set a new password
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[#6B655F]">
          Choose a strong password of at least 8 characters for your YAXORA
          account.
        </p>

        {serverError && (
          <div
            role="alert"
            className="mt-4 flex items-start gap-2.5 rounded-2xl border border-[#B23A2E]/25 bg-[#B23A2E]/8 px-3.5 py-3 text-xs leading-relaxed text-[#B23A2E]"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{serverError}</span>
          </div>
        )}

        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="mt-5 space-y-4"
          noValidate
        >
          <div>
            <label
              htmlFor="reset-password"
              className="block text-xs font-medium text-[#222222]"
            >
              New Password
            </label>
            <div className="relative mt-1.5">
              <input
                id="reset-password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                placeholder="At least 8 characters"
                {...form.register("password")}
                className="w-full rounded-xl border border-[#E4DED7] bg-[#FFF9F6] px-3.5 py-2.5 pr-10 text-sm text-[#222222] placeholder:text-[#6B655F]/60 focus:border-[#FF7448] focus:bg-white focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B655F] hover:text-[#222222]"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Eye className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
            {form.formState.errors.password && (
              <p className="mt-1 text-xs text-[#B23A2E]">
                {form.formState.errors.password.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="reset-confirm-password"
              className="block text-xs font-medium text-[#222222]"
            >
              Confirm New Password
            </label>
            <input
              id="reset-confirm-password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="Re-enter your new password"
              {...form.register("confirmPassword")}
              className="mt-1.5 w-full rounded-xl border border-[#E4DED7] bg-[#FFF9F6] px-3.5 py-2.5 text-sm text-[#222222] placeholder:text-[#6B655F]/60 focus:border-[#FF7448] focus:bg-white focus:outline-none"
            />
            {form.formState.errors.confirmPassword && (
              <p className="mt-1 text-xs text-[#B23A2E]">
                {form.formState.errors.confirmPassword.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={form.formState.isSubmitting}
            className="mt-2 flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#FF7448] px-6 py-3 text-sm font-medium text-[#222222] shadow-[0_10px_24px_-8px_rgba(255,116,72,0.55)] transition-colors hover:bg-[#E85C30] hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
          >
            {form.formState.isSubmitting ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : (
              <>
                <span>Update Password</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
