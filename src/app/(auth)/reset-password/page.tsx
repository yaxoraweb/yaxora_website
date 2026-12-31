import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { LoginVisual } from "@/components/auth/login-visual";
import { ResetPasswordForm } from "@/components/auth/reset-password-form";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Reset Password | YAXORA",
  description: "Choose a new password for your YAXORA student account.",
  robots: { index: false, follow: false },
};

export default async function ResetPasswordPage() {
  const hasSupabaseEnv = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );

  if (hasSupabaseEnv) {
    const supabase = await createServerSupabaseClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      redirect("/login?error=auth_callback_failed&mode=forgot");
    }
  }

  return (
    <main className="bg-yaxora-grid relative flex min-h-screen items-center justify-center px-4 py-10 sm:px-6 lg:py-12">
      <div className="mx-auto grid w-full max-w-[1200px] items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="flex justify-center lg:col-span-6 lg:justify-start">
          <ResetPasswordForm />
        </div>
        <div className="hidden lg:col-span-6 lg:flex lg:justify-center">
          <LoginVisual />
        </div>
      </div>
    </main>
  );
}
