"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  Loader2,
  MailCheck,
} from "lucide-react";
import { YaxoraLogo } from "@/components/yaxora-logo";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import {
  signInSchema,
  signUpSchema,
  type SignInInput,
  type SignUpInput,
} from "@/lib/validations/auth";
import { cn } from "@/lib/utils";

type AuthMode = "signin" | "signup";

interface AuthFormProps {
  initialError?: string | null;
  nextPath?: string;
}

function GoogleIcon() {
  return (
    <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  );
}

export function AuthForm({ initialError, nextPath = "/onboarding" }: AuthFormProps) {
  const router = useRouter();
  const [mode, setMode] = useState<AuthMode>("signin");
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState<string | null>(
    initialError ?? null
  );
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [verificationEmail, setVerificationEmail] = useState<string | null>(
    null
  );

  const supabaseReady = isSupabaseConfigured();

  const signInForm = useForm<SignInInput>({
    resolver: zodResolver(signInSchema),
    defaultValues: { email: "", password: "" },
  });

  const signUpForm = useForm<SignUpInput>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const handleModeSwitch = (nextMode: AuthMode) => {
    setMode(nextMode);
    setServerError(null);
    setVerificationEmail(null);
  };

  const handleGoogleSignIn = async () => {
    setServerError(null);
    if (!supabaseReady) {
      setServerError(
        "Supabase is not configured yet. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to .env.local."
      );
      return;
    }

    try {
      setIsGoogleLoading(true);
      const supabase = createClient();
      const redirectTo = `${window.location.origin}/auth/callback?next=${encodeURIComponent(
        nextPath
      )}`;
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo },
      });
      if (error) {
        setServerError(error.message);
        setIsGoogleLoading(false);
      }
    } catch (err) {
      setServerError(
        err instanceof Error ? err.message : "Could not start Google sign-in."
      );
      setIsGoogleLoading(false);
    }
  };

  const onSignInSubmit = async (values: SignInInput) => {
    setServerError(null);
    if (!supabaseReady) {
      setServerError(
        "Supabase is not configured yet. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to .env.local."
      );
      return;
    }

    try {
      const supabase = createClient();
      const { data, error } = await supabase.auth.signInWithPassword({
        email: values.email,
        password: values.password,
      });

      if (error) {
        setServerError(error.message);
        return;
      }

      if (data.user) {
        const { data: profile } = await supabase
          .from("profiles")
          .select("profile_completed")
          .eq("id", data.user.id)
          .maybeSingle();

        if (profile?.profile_completed) {
          router.push(nextPath === "/onboarding" ? "/" : nextPath);
        } else {
          router.push(
            nextPath !== "/onboarding"
              ? `/onboarding?next=${encodeURIComponent(nextPath)}`
              : "/onboarding"
          );
        }
        router.refresh();
      }
    } catch (err) {
      setServerError(
        err instanceof Error ? err.message : "Unable to sign in right now."
      );
    }
  };

  const onSignUpSubmit = async (values: SignUpInput) => {
    setServerError(null);
    if (!supabaseReady) {
      setServerError(
        "Supabase is not configured yet. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to .env.local."
      );
      return;
    }

    try {
      const supabase = createClient();
      const emailRedirectTo = `${window.location.origin}/auth/callback?next=${encodeURIComponent(
        nextPath
      )}`;

      const { data, error } = await supabase.auth.signUp({
        email: values.email,
        password: values.password,
        options: {
          emailRedirectTo,
          data: {
            full_name: values.fullName,
          },
        },
      });

      if (error) {
        setServerError(error.message);
        return;
      }

      // If email confirmation is enabled (recommended), session is null until verified
      if (!data.session) {
        setVerificationEmail(values.email);
        return;
      }

      router.push("/onboarding");
      router.refresh();
    } catch (err) {
      setServerError(
        err instanceof Error ? err.message : "Unable to create account right now."
      );
    }
  };

  if (verificationEmail) {
    return (
      <div className="w-full max-w-[440px] rounded-3xl border border-[#E4DED7] bg-white p-7 shadow-[0_24px_60px_-16px_rgba(34,34,34,0.10)] sm:p-9">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D3E1FF] text-[#5468C4]">
          <MailCheck className="h-6 w-6" aria-hidden="true" />
        </div>
        <h1 className="mt-5 font-display text-[clamp(1.875rem,1.35rem+2.2vw,2.25rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[#222222]">
          Verify your email
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#6B655F]">
          We&apos;ve sent a verification link to{" "}
          <span className="font-medium text-[#222222]">{verificationEmail}</span>.
          Open the link to confirm your email address and complete your student
          profile.
        </p>

        <div className="mt-6 rounded-2xl border border-[#E4DED7] bg-[#FFF9F6] p-4 text-xs leading-relaxed text-[#6B655F]">
          Didn&apos;t receive it? Check your spam folder or try signing in once
          verified.
        </div>

        <button
          type="button"
          onClick={() => handleModeSwitch("signin")}
          className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center rounded-full border border-[#E4DED7] bg-white px-5 py-2.5 text-sm font-medium text-[#222222] transition-colors hover:bg-[#F6F1EC]"
        >
          Back to Sign In
        </button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[460px]">
      <div className="mb-6 flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#6B655F] transition-colors hover:text-[#222222]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to home</span>
        </Link>
        <Link href="/" aria-label="YAXORA Home">
          <YaxoraLogo className="h-5" />
        </Link>
      </div>

      <div className="rounded-3xl border border-[#E4DED7] bg-white p-6 shadow-[0_24px_60px_-16px_rgba(34,34,34,0.10)] sm:p-8">
        {/* Step Indicator */}
        <div className="inline-flex items-center gap-2 rounded-full bg-[#FFE4D8] px-3 py-1">
          <span className="h-1.5 w-1.5 rounded-full bg-[#FF7448]" aria-hidden="true" />
          <span className="text-xs font-medium text-[#E85C30]">
            Step 1 of 3 · Account Access
          </span>
        </div>

        <h1 className="mt-4 font-display text-[clamp(1.875rem,1.35rem+2.2vw,2.25rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[#222222]">
          {mode === "signin" ? "Welcome back" : "Create your account"}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[#6B655F]">
          {mode === "signin"
            ? "Sign in with your email or Google account to continue."
            : "Start with your name and email. You'll complete your student profile next."}
        </p>

        {/* Mode Tabs */}
        <div
          role="tablist"
          aria-label="Authentication mode"
          className="mt-6 grid grid-cols-2 rounded-full border border-[#E4DED7] bg-[#F6F1EC] p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === "signin"}
            onClick={() => handleModeSwitch("signin")}
            className={cn(
              "rounded-full py-2 text-sm font-medium transition-all",
              mode === "signin"
                ? "bg-white text-[#222222] shadow-sm"
                : "text-[#6B655F] hover:text-[#222222]"
            )}
          >
            Sign In
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "signup"}
            onClick={() => handleModeSwitch("signup")}
            className={cn(
              "rounded-full py-2 text-sm font-medium transition-all",
              mode === "signup"
                ? "bg-white text-[#222222] shadow-sm"
                : "text-[#6B655F] hover:text-[#222222]"
            )}
          >
            Create Account
          </button>
        </div>

        {/* Google Sign-In */}
        <button
          type="button"
          onClick={handleGoogleSignIn}
          disabled={isGoogleLoading}
          className="mt-5 flex min-h-[46px] w-full items-center justify-center gap-2.5 rounded-full border border-[#E4DED7] bg-white px-5 py-2.5 text-sm font-medium text-[#222222] shadow-xs transition-colors hover:bg-[#F6F1EC] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isGoogleLoading ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <GoogleIcon />
          )}
          <span>Continue with Google</span>
        </button>

        <div className="my-5 flex items-center gap-3">
          <div className="h-px flex-1 bg-[#E4DED7]" />
          <span className="text-xs font-medium uppercase tracking-wider text-[#6B655F]">
            or with email
          </span>
          <div className="h-px flex-1 bg-[#E4DED7]" />
        </div>

        {serverError && (
          <div
            role="alert"
            className="mb-4 flex items-start gap-2.5 rounded-2xl border border-[#B23A2E]/25 bg-[#B23A2E]/8 px-3.5 py-3 text-xs leading-relaxed text-[#B23A2E]"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{serverError}</span>
          </div>
        )}

        {mode === "signin" ? (
          <form
            onSubmit={signInForm.handleSubmit(onSignInSubmit)}
            className="space-y-4"
            noValidate
          >
            <div>
              <label
                htmlFor="signin-email"
                className="block text-xs font-medium text-[#222222]"
              >
                Email Address
              </label>
              <input
                id="signin-email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                {...signInForm.register("email")}
                className="mt-1.5 w-full rounded-xl border border-[#E4DED7] bg-[#FFF9F6] px-3.5 py-2.5 text-sm text-[#222222] placeholder:text-[#6B655F]/60 focus:border-[#FF7448] focus:bg-white focus:outline-none"
              />
              {signInForm.formState.errors.email && (
                <p className="mt-1 text-xs text-[#B23A2E]">
                  {signInForm.formState.errors.email.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="signin-password"
                className="block text-xs font-medium text-[#222222]"
              >
                Password
              </label>
              <div className="relative mt-1.5">
                <input
                  id="signin-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  {...signInForm.register("password")}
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
              {signInForm.formState.errors.password && (
                <p className="mt-1 text-xs text-[#B23A2E]">
                  {signInForm.formState.errors.password.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={signInForm.formState.isSubmitting}
              className="mt-2 flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#FF7448] px-6 py-3 text-sm font-medium text-white shadow-[0_10px_24px_-8px_rgba(255,116,72,0.55)] transition-colors hover:bg-[#E85C30] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {signInForm.formState.isSubmitting ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <>
                  <span>Sign In</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </>
              )}
            </button>
          </form>
        ) : (
          <form
            onSubmit={signUpForm.handleSubmit(onSignUpSubmit)}
            className="space-y-4"
            noValidate
          >
            <div>
              <label
                htmlFor="signup-name"
                className="block text-xs font-medium text-[#222222]"
              >
                Full Name{" "}
                <span className="font-normal text-[#6B655F]">
                  (used for your certificates)
                </span>
              </label>
              <input
                id="signup-name"
                type="text"
                autoComplete="name"
                placeholder="Aarav Sharma"
                {...signUpForm.register("fullName")}
                className="mt-1.5 w-full rounded-xl border border-[#E4DED7] bg-[#FFF9F6] px-3.5 py-2.5 text-sm text-[#222222] placeholder:text-[#6B655F]/60 focus:border-[#FF7448] focus:bg-white focus:outline-none"
              />
              {signUpForm.formState.errors.fullName && (
                <p className="mt-1 text-xs text-[#B23A2E]">
                  {signUpForm.formState.errors.fullName.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="signup-email"
                className="block text-xs font-medium text-[#222222]"
              >
                Email Address
              </label>
              <input
                id="signup-email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                {...signUpForm.register("email")}
                className="mt-1.5 w-full rounded-xl border border-[#E4DED7] bg-[#FFF9F6] px-3.5 py-2.5 text-sm text-[#222222] placeholder:text-[#6B655F]/60 focus:border-[#FF7448] focus:bg-white focus:outline-none"
              />
              {signUpForm.formState.errors.email && (
                <p className="mt-1 text-xs text-[#B23A2E]">
                  {signUpForm.formState.errors.email.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="signup-password"
                className="block text-xs font-medium text-[#222222]"
              >
                Password
              </label>
              <div className="relative mt-1.5">
                <input
                  id="signup-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="At least 8 characters"
                  {...signUpForm.register("password")}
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
              {signUpForm.formState.errors.password && (
                <p className="mt-1 text-xs text-[#B23A2E]">
                  {signUpForm.formState.errors.password.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="signup-confirm-password"
                className="block text-xs font-medium text-[#222222]"
              >
                Confirm Password
              </label>
              <input
                id="signup-confirm-password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                placeholder="Re-enter your password"
                {...signUpForm.register("confirmPassword")}
                className="mt-1.5 w-full rounded-xl border border-[#E4DED7] bg-[#FFF9F6] px-3.5 py-2.5 text-sm text-[#222222] placeholder:text-[#6B655F]/60 focus:border-[#FF7448] focus:bg-white focus:outline-none"
              />
              {signUpForm.formState.errors.confirmPassword && (
                <p className="mt-1 text-xs text-[#B23A2E]">
                  {signUpForm.formState.errors.confirmPassword.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={signUpForm.formState.isSubmitting}
              className="mt-2 flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#FF7448] px-6 py-3 text-sm font-medium text-white shadow-[0_10px_24px_-8px_rgba(255,116,72,0.55)] transition-colors hover:bg-[#E85C30] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {signUpForm.formState.isSubmitting ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <>
                  <span>Create Account</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
