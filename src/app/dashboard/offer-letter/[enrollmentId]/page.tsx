import React from "react";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { YaxoraLogo } from "@/components/yaxora-logo";
import { formatDisplayDate } from "@/lib/dates";
import { formatInr } from "@/content/plans";
import { OFFER_LETTER_DISCLAIMER } from "@/lib/enrollment/access";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export default async function OfferLetterPage({
  params,
}: {
  params: Promise<{ enrollmentId: string }>;
}) {
  const { enrollmentId } = await params;
  const supabase = await createServerSupabaseClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect(`/login?next=${encodeURIComponent(`/dashboard/offer-letter/${enrollmentId}`)}`);
  }

  // Strictly student-owned via both RLS and explicit user_id filter
  const { data: enrollment } = await supabase
    .from("enrollments")
    .select(`
      id,
      reference_code,
      offer_letter_ref,
      start_date,
      end_date,
      final_submission_date,
      duration_days_snapshot,
      price_inr_snapshot,
      confirmed_at,
      enrolled_at,
      internship_domains ( name ),
      internship_plans ( project_count, internship_tiers ( name ) )
    `)
    .eq("id", enrollmentId)
    .eq("user_id", user.id)
    .maybeSingle();

  if (!enrollment) {
    notFound();
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("certificate_name, full_name, student_code")
    .eq("id", user.id)
    .maybeSingle();

  const domainObj = Array.isArray(enrollment.internship_domains)
    ? enrollment.internship_domains[0]
    : enrollment.internship_domains;
  const planObj = Array.isArray(enrollment.internship_plans)
    ? enrollment.internship_plans[0]
    : enrollment.internship_plans;
  const tierObj = planObj?.internship_tiers
    ? Array.isArray(planObj.internship_tiers)
      ? planObj.internship_tiers[0]
      : planObj.internship_tiers
    : null;

  const studentName = profile?.certificate_name || profile?.full_name || "Student";
  const issuedDateIso = (enrollment.confirmed_at || enrollment.enrolled_at).slice(0, 10);

  return (
    <div className="mx-auto max-w-[820px] space-y-5 pb-12">
      <div className="flex items-center justify-between print:hidden">
        <Link
          href="/dashboard/internship"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#6B655F] hover:text-[#222222]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Internship</span>
        </Link>
      </div>

      <article className="overflow-hidden rounded-2xl border border-[#E4DED7] bg-white shadow-[0_20px_50px_-24px_rgba(34,34,34,0.12)] print:rounded-none print:border-0 print:shadow-none">
        <div className="flex h-2 w-full">
          <div className="w-1/2 bg-[#FF7448]" />
          <div className="w-1/2 bg-[#5468C4]" />
        </div>

        <header className="flex flex-col justify-between gap-4 border-b border-[#E4DED7] bg-[#FFF9F6] px-6 py-7 sm:flex-row sm:items-start sm:px-10">
          <div>
            <YaxoraLogo className="h-7" />
            <p className="mt-2 text-xs text-[#6B655F]">
              Practical experience. Built by you.
            </p>
          </div>
          <div className="font-mono text-xs leading-relaxed text-[#6B655F] sm:text-right">
            <span className="inline-block rounded-full border border-[#D3E1FF] bg-[#E8EFFF] px-3 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#39428F]">
              Offer Letter
            </span>
            <p className="mt-2">
              Ref: <strong className="text-[#222222]">{enrollment.offer_letter_ref}</strong>
            </p>
            <p>
              Enrollment: <strong className="text-[#222222]">{enrollment.reference_code}</strong>
            </p>
            <p>Issued: {formatDisplayDate(issuedDateIso)}</p>
          </div>
        </header>

        <div className="space-y-6 px-6 py-8 sm:px-10 sm:py-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#5468C4]">
              Virtual Internship Enrollment
            </p>
            <h1 className="mt-2 font-display text-3xl font-semibold tracking-[-0.025em] text-[#222222]">
              Virtual Internship Offer Letter
            </h1>
          </div>

          <p className="text-sm font-semibold text-[#222222]">
            Dear {studentName}
            {profile?.student_code ? (
              <span className="ml-2 font-mono text-xs font-normal text-[#6B655F]">
                ({profile.student_code})
              </span>
            ) : null}
            ,
          </p>

          <p className="text-sm leading-relaxed text-[#6B655F]">
            We are pleased to confirm your enrollment in the{" "}
            <strong className="text-[#222222]">YAXORA Virtual Internship Program</strong> in{" "}
            <strong className="text-[#222222]">{domainObj?.name}</strong> (
            {enrollment.duration_days_snapshot} days
            {tierObj?.name ? ` · ${tierObj.name} tier` : ""}).
          </p>

          <div className="overflow-hidden rounded-xl border border-[#E4DED7] bg-[#FFF9F6]">
            <div className="border-b border-[#E4DED7] bg-[#F6F1EC] px-5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#39428F]">
              Program Summary
            </div>
            <dl className="divide-y divide-[#E4DED7] text-sm">
              <div className="grid grid-cols-1 gap-1 px-5 py-3 sm:grid-cols-3">
                <dt className="text-[#6B655F]">Domain</dt>
                <dd className="font-semibold text-[#222222] sm:col-span-2">
                  {domainObj?.name}
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 px-5 py-3 sm:grid-cols-3">
                <dt className="text-[#6B655F]">Duration &amp; Tier</dt>
                <dd className="font-semibold text-[#222222] sm:col-span-2">
                  {enrollment.duration_days_snapshot} Days
                  {tierObj?.name ? ` · ${tierObj.name}` : ""}
                  {planObj?.project_count ? ` (${planObj.project_count} Projects)` : ""}
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 px-5 py-3 sm:grid-cols-3">
                <dt className="text-[#6B655F]">Start Date (IST)</dt>
                <dd className="font-semibold text-[#222222] sm:col-span-2">
                  {formatDisplayDate(enrollment.start_date)}
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 px-5 py-3 sm:grid-cols-3">
                <dt className="text-[#6B655F]">End Date (IST)</dt>
                <dd className="font-semibold text-[#222222] sm:col-span-2">
                  {formatDisplayDate(enrollment.end_date)}
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 px-5 py-3 sm:grid-cols-3">
                <dt className="text-[#6B655F]">Final Submission (Grace)</dt>
                <dd className="font-semibold text-[#222222] sm:col-span-2">
                  {formatDisplayDate(enrollment.final_submission_date)} (23:59 IST)
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 px-5 py-3 sm:grid-cols-3">
                <dt className="text-[#6B655F]">Certificate Fee</dt>
                <dd className="font-semibold text-[#222222] sm:col-span-2">
                  ₹0 upfront · {formatInr(enrollment.price_inr_snapshot)} only after passing all projects
                </dd>
              </div>
            </dl>
          </div>

          <div className="rounded-xl border border-[#D3E1FF] bg-[#E8EFFF] p-4 text-xs leading-relaxed text-[#39428F]">
            <strong className="font-semibold">Important Notice:</strong>{" "}
            {OFFER_LETTER_DISCLAIMER}
          </div>

          <div className="flex flex-col justify-between gap-4 border-t border-[#E4DED7] pt-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-semibold text-[#222222]">
                Program Operations · YAXORA
              </p>
              <p className="font-mono text-xs text-[#6B655F]">
                yaxora.in · support@yaxora.in
              </p>
            </div>
            <p className="font-mono text-[11px] text-[#6B655F]">
              Electronically issued · {enrollment.offer_letter_ref}
            </p>
          </div>
        </div>
      </article>
    </div>
  );
}
