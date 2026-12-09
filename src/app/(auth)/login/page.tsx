import type { Metadata } from "next";
import { AuthForm } from "@/components/auth/auth-form";

export const metadata: Metadata = {
  title: "Sign In | YAXORA",
  description:
    "Sign in or create your YAXORA student account using email or Google.",
};

const ERROR_MESSAGES: Record<string, string> = {
  missing_code: "Authentication could not be completed. Please try again.",
  auth_callback_failed:
    "Sign-in verification failed or expired. Please try again.",
  auth_unavailable:
    "Authentication service is not configured yet. Please check your environment settings.",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; next?: string }>;
}) {
  const params = await searchParams;
  const initialError = params.error
    ? ERROR_MESSAGES[params.error] ?? "Unable to sign in. Please try again."
    : null;
  const nextPath =
    params.next && params.next.startsWith("/") ? params.next : "/onboarding";

  return (
    <main className="bg-yaxora-grid flex min-h-screen items-center justify-center px-4 py-12 sm:px-6">
      <AuthForm initialError={initialError} nextPath={nextPath} />
    </main>
  );
}
