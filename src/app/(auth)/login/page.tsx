import type { Metadata } from "next";
import { AuthForm } from "@/components/auth/auth-form";
import { LoginVisual } from "@/components/auth/login-visual";
import { sanitizeNextPath } from "@/lib/auth/redirect";

export const metadata: Metadata = {
  title: "Sign In | YAXORA",
  description:
    "Sign in or create your YAXORA student account using email or Google.",
};

const ERROR_MESSAGES: Record<string, string> = {
  missing_code: "Authentication could not be completed. Please try again.",
  google_cancelled: "Google sign-in was cancelled. You can try again anytime.",
  auth_callback_failed:
    "Sign-in verification failed or expired. Please try again.",
  auth_unavailable:
    "Authentication service is not configured yet. Please check your environment settings.",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{
    error?: string;
    next?: string;
    domain?: string;
    plan?: string;
    mode?: string;
  }>;
}) {
  const params = await searchParams;
  const initialError = params.error
    ? ERROR_MESSAGES[params.error] ?? "Unable to sign in. Please try again."
    : null;
  const nextPath = sanitizeNextPath(params.next, "/onboarding");
  const initialMode =
    params.mode === "signup"
      ? "signup"
      : params.mode === "forgot"
        ? "forgot"
        : "signin";

  return (
    <main className="bg-yaxora-grid relative flex min-h-screen items-center justify-center px-4 py-10 sm:px-6 lg:py-12">
      <div className="mx-auto grid w-full max-w-[1200px] items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Section: Login Form */}
        <div className="flex justify-center lg:col-span-6 lg:justify-start">
          <AuthForm
            initialError={initialError}
            nextPath={nextPath}
            domain={params.domain ?? null}
            plan={params.plan ?? null}
            initialMode={initialMode}
          />
        </div>

        {/* Right Section: 3D Blueprint Visual + Orbit Animation */}
        <div className="hidden lg:col-span-6 lg:flex lg:justify-center">
          <LoginVisual />
        </div>
      </div>
    </main>
  );
}
