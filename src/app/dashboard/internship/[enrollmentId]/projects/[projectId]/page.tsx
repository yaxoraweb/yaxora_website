"use client";

import React, { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  Hourglass,
  Lock,
  Send,
} from "lucide-react";
import { formatDisplayDate } from "@/lib/dates";
import { useDashboard } from "@/components/dashboard/dashboard-provider";
import { ProjectStatusPill } from "@/components/dashboard/status-badge";
import {
  DashboardErrorPanel,
  DashboardLoadingSkeleton,
} from "@/components/dashboard/dashboard-feedback";
import { cn } from "@/lib/utils";

type ProjectTab = "brief" | "submission" | "evaluation";

function ProjectDetailContent() {
  const params = useParams<{ enrollmentId: string; projectId: string }>();
  const searchParams = useSearchParams();
  const initialTabParam = searchParams.get("tab");
  const initialTab: ProjectTab =
    initialTabParam === "submission" || initialTabParam === "evaluation"
      ? initialTabParam
      : "brief";

  const [tab, setTab] = useState<ProjectTab>(initialTab);
  const [repoUrl, setRepoUrl] = useState("");
  const [notes, setNotes] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedBanner, setSubmittedBanner] = useState(false);
  const [submittedSha, setSubmittedSha] = useState<string | null>(null);

  const {
    isLoading,
    errorMessage,
    retryLoad,
    enrollment,
    derived,
  } = useDashboard();

  const derivedProject = useMemo(() => {
    if (!derived.projects.length) return null;
    return (
      derived.projects.find((dp) => dp.project.id === params.projectId) ??
      derived.activeProject ??
      derived.projects[0]
    );
  }, [derived.projects, derived.activeProject, params.projectId]);

  if (isLoading) return <DashboardLoadingSkeleton />;
  if (errorMessage) {
    return <DashboardErrorPanel message={errorMessage} onRetry={retryLoad} />;
  }

  if (!enrollment || !derivedProject) {
    return (
      <div className="space-y-4">
        <Link
          href="/dashboard/internship"
          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#5468C4] hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to build sheet</span>
        </Link>
        <div className="rounded-[14px] border border-[#E4DED7] bg-white p-8">
          <h1 className="text-[22px] font-semibold text-[#222222]">
            Project not found
          </h1>
          <p className="mt-2 text-[14px] text-[#6B655F]">
            This project is not part of the currently selected enrollment.
          </p>
        </div>
      </div>
    );
  }

  const { project, derivedStatus, canSubmit, latestSubmission, latestEvaluation } =
    derivedProject;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = repoUrl.trim();
    if (!/^https:\/\/(?:www\.)?github\.com\/[^/\s]+\/[^/\s]+/i.test(trimmed)) {
      setFormError("Enter a valid public GitHub repository URL (https://github.com/user/repo).");
      return;
    }

    setFormError(null);
    setSubmittedBanner(false);
    setIsSubmitting(true);

    try {
      const idempotencyKey =
        typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
          ? crypto.randomUUID()
          : `${Date.now()}-${Math.random().toString(36).slice(2, 12)}`;

      const res = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          enrollmentProjectId: project.id,
          repoUrl: trimmed,
          notes: notes.trim() || undefined,
          idempotencyKey,
        }),
      });

      const data = (await res.json().catch(() => null)) as {
        ok?: boolean;
        commitSha?: string;
        error?: string;
      } | null;

      if (!res.ok || !data?.ok) {
        setFormError(data?.error || "Unable to submit your repository right now.");
        return;
      }

      setSubmittedSha(data.commitSha ? data.commitSha.slice(0, 7) : null);
      setSubmittedBanner(true);
      setRepoUrl("");
      setNotes("");
      retryLoad();
    } catch {
      setFormError("Network error while submitting your repository. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  const tabs: { key: ProjectTab; label: string }[] = [
    { key: "brief", label: "Brief" },
    { key: "submission", label: "Submission" },
    { key: "evaluation", label: "Evaluation" },
  ];

  return (
    <div className="space-y-7">
      <Link
        href="/dashboard/internship"
        className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#5468C4] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5468C4]"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Back to build sheet</span>
      </Link>

      {/* Calm Document Header */}
      <header className="space-y-3 border-b border-[#E4DED7] pb-6">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="text-sm font-bold uppercase tracking-[0.14em] text-[#5468C4] sm:text-base">
            Project 0{project.order} · {project.themeCode}
          </span>
          <span className="font-mono text-[12px] text-[#6B655F]">
            {project.code}
          </span>
          <ProjectStatusPill status={derivedStatus} />
        </div>
        <h1 className="text-[30px] leading-[1.14] font-semibold tracking-[-0.03em] text-[#222222] sm:text-[40px]">
          {project.title}{" "}
          <span className="font-accent font-normal italic text-[#FF7448]">
            brief.
          </span>
        </h1>
        <p className="text-[14px] text-[#6B655F]">
          {project.tierName} tier · {enrollment.domainName} · Final submission
          window closes{" "}
          {derived.timeline
            ? `${formatDisplayDate(derived.timeline.finalSubmissionDate)}, 23:59 IST`
            : formatDisplayDate(enrollment.endDate)}
        </p>
      </header>

      {/* Tabs */}
      <div
        role="tablist"
        aria-label="Project sections"
        className="flex gap-1 border-b border-[#E4DED7]"
      >
        {tabs.map((t) => {
          const active = tab === t.key;
          return (
            <button
              key={t.key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(t.key)}
              className={cn(
                "-mb-px border-b-2 px-4 py-2.5 text-[14px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5468C4]",
                active
                  ? "border-[#FF7448] text-[#222222]"
                  : "border-transparent text-[#6B655F] hover:text-[#222222]"
              )}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      {/* BRIEF TAB */}
      {tab === "brief" && (
        <article className="space-y-8 rounded-[16px] border border-[#E4DED7] bg-white p-6 sm:p-9">
          <section className="space-y-2">
            <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5468C4]">
              Overview
            </h2>
            <p className="max-w-[68ch] text-[15.5px] leading-[1.7] text-[#222222]">
              {project.overview}
            </p>
          </section>

          <section className="space-y-2 border-t border-[#E4DED7] pt-6">
            <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5468C4]">
              Starter repository
            </h2>
            <a
              href={project.starterRepoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-[10px] border border-[#E4DED7] bg-[#FFF9F6] px-4 py-2.5 font-mono text-[13px] text-[#5468C4] transition-colors hover:border-[#5468C4]"
            >
              <span>{project.starterRepoUrl}</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </a>
          </section>

          <section className="space-y-3 border-t border-[#E4DED7] pt-6">
            <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5468C4]">
              Cumulative stack up to {project.tierName} (Tier {project.tierOrder})
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.cumulativeStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-[#5468C4]/30 bg-[#D3E1FF]/45 px-3 py-1 text-[12.5px] font-medium text-[#222222]"
                >
                  {tech}
                </span>
              ))}
            </div>
            {project.alternatives.length > 0 && (
              <p className="pt-1 text-[13px] text-[#6B655F]">
                Alternatives allowed: {project.alternatives.join(" · ")}
              </p>
            )}
          </section>

          <section className="space-y-4 border-t border-[#E4DED7] pt-6">
            <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5468C4]">
              Mandatory requirements
            </h2>
            <ol className="space-y-4">
              {project.requirements.map((req) => (
                <li
                  key={req.id}
                  className="rounded-[12px] border border-[#E4DED7] bg-[#FFF9F6] p-4"
                >
                  <p className="font-mono text-[11px] font-semibold text-[#5468C4]">
                    {req.id}
                  </p>
                  <p className="mt-1 text-[14.5px] leading-relaxed text-[#222222]">
                    {req.text}
                  </p>
                  <p className="mt-1.5 text-[12.5px] text-[#6B655F]">
                    Evidence checked: {req.evidence}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          <section className="space-y-2 border-t border-[#E4DED7] pt-6">
            <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5468C4]">
              Deliverables
            </h2>
            <ul className="list-disc space-y-1.5 pl-5 text-[14.5px] text-[#222222]">
              {project.deliverables.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        </article>
      )}

      {/* SUBMISSION TAB */}
      {tab === "submission" && (
        <section className="space-y-6 rounded-[16px] border border-[#E4DED7] bg-white p-6 sm:p-9">
          {submittedBanner && (
            <div
              role="status"
              className="flex items-start gap-2.5 rounded-[12px] border border-[#5A8A6B]/45 bg-[#5A8A6B]/12 p-4 text-[14px] text-[#222222]"
            >
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-[#5A8A6B]"
                aria-hidden="true"
              />
              <span>
                Submission received and queued for evaluation
                {submittedSha ? ` (pinned commit ${submittedSha})` : ""}. You
                will see results in the Evaluation tab once checked.
              </span>
            </div>
          )}

          {latestSubmission && (
            <div className="rounded-[12px] border border-[#E4DED7] bg-[#FFF9F6] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5468C4]">
                  Latest submission · Attempt {latestSubmission.attempt}
                </p>
                <span className="font-mono text-[11.5px] text-[#6B655F]">
                  {formatDisplayDate(latestSubmission.submittedAtIst)} ·{" "}
                  {latestSubmission.submittedTimeLabel}
                </span>
              </div>
              <a
                href={latestSubmission.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex items-center gap-1.5 font-mono text-[13px] text-[#5468C4] underline underline-offset-4"
              >
                <span>{latestSubmission.repoUrl}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              {latestSubmission.notes && (
                <p className="mt-2 text-[13.5px] text-[#6B655F]">
                  {latestSubmission.notes}
                </p>
              )}
            </div>
          )}

          {canSubmit ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="repo-url"
                  className="block text-[13.5px] font-medium text-[#222222]"
                >
                  Public GitHub repository URL
                </label>
                <input
                  id="repo-url"
                  type="url"
                  required
                  value={repoUrl}
                  onChange={(e) => setRepoUrl(e.target.value)}
                  placeholder="https://github.com/username/project-repo"
                  className="mt-1.5 w-full rounded-[10px] border border-[#E4DED7] bg-[#FFF9F6] px-3.5 py-2.5 font-mono text-[13.5px] text-[#222222] placeholder:text-[#6B655F]/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5468C4]"
                />
                {formError && (
                  <p role="alert" className="mt-1.5 text-[12.5px] text-[#B23A2E]">
                    {formError}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="submission-notes"
                  className="block text-[13.5px] font-medium text-[#222222]"
                >
                  Notes for reviewer (optional)
                </label>
                <textarea
                  id="submission-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Mention any alternative stack you chose or where setup docs live."
                  className="mt-1.5 w-full rounded-[10px] border border-[#E4DED7] bg-[#FFF9F6] px-3.5 py-2.5 text-[14px] text-[#222222] placeholder:text-[#6B655F]/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5468C4]"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center gap-2 rounded-full bg-[#FF7448] px-6 py-3 text-[14px] font-semibold text-[#222222] transition-colors hover:bg-[#E85C30] hover:text-white disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#222222]"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>{isSubmitting ? "Verifying & submitting..." : "Submit repository"}</span>
              </button>
            </form>
          ) : (
            <div className="flex items-start gap-3 rounded-[12px] border border-dashed border-[#C9C1B8] bg-[#FFF9F6] p-5">
              {derivedStatus === "under_evaluation" ? (
                <Hourglass
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#5468C4]"
                  aria-hidden="true"
                />
              ) : derivedStatus === "passed" ? (
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#5A8A6B]"
                  aria-hidden="true"
                />
              ) : (
                <Lock
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#6B655F]"
                  aria-hidden="true"
                />
              )}
              <div>
                <p className="text-[14.5px] font-semibold text-[#222222]">
                  {derivedStatus === "passed"
                    ? "Project already passed"
                    : derivedStatus === "under_evaluation"
                    ? "Evaluation in progress"
                    : "Submissions are currently closed"}
                </p>
                <p className="mt-1 text-[13.5px] text-[#6B655F]">
                  {derivedProject.unlockReason}
                </p>
              </div>
            </div>
          )}
        </section>
      )}

      {/* EVALUATION TAB */}
      {tab === "evaluation" && (
        <section className="space-y-5 rounded-[16px] border border-[#E4DED7] bg-white p-6 sm:p-9">
          {!latestEvaluation ? (
            <div className="flex items-start gap-3 rounded-[12px] border border-dashed border-[#C9C1B8] bg-[#FFF9F6] p-5">
              <Hourglass
                className="mt-0.5 h-5 w-5 shrink-0 text-[#5468C4]"
                aria-hidden="true"
              />
              <div>
                <p className="text-[15px] font-semibold text-[#222222]">
                  No evaluation yet
                </p>
                <p className="mt-1 text-[13.5px] text-[#6B655F]">
                  {derivedStatus === "under_evaluation"
                    ? "Your latest submission is being checked against every requirement."
                    : "Submit your public GitHub repository to receive requirement-by-requirement feedback."}
                </p>
              </div>
            </div>
          ) : (
            <>
              <div
                className={cn(
                  "rounded-[12px] border p-4",
                  latestEvaluation.verdict === "passed"
                    ? "border-[#5468C4] bg-[#D3E1FF]/45"
                    : "border-[#D9A441]/60 bg-[#D9A441]/14"
                )}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#222222]">
                    {latestEvaluation.verdict === "passed" ? (
                      <>
                        <CheckCircle2
                          className="h-4 w-4 text-[#5468C4]"
                          aria-hidden="true"
                        />
                        <span>Passed · Attempt {latestEvaluation.attempt}</span>
                      </>
                    ) : (
                      <>
                        <AlertTriangle
                          className="h-4 w-4 text-[#8A6214]"
                          aria-hidden="true"
                        />
                        <span>
                          Needs changes · Attempt {latestEvaluation.attempt}
                        </span>
                      </>
                    )}
                  </span>
                  <span className="font-mono text-[11.5px] text-[#6B655F]">
                    {formatDisplayDate(latestEvaluation.evaluatedAtIst)}
                  </span>
                </div>
                <p className="mt-2 text-[14px] text-[#222222]">
                  {latestEvaluation.summary}
                </p>
              </div>

              <div className="space-y-3">
                {latestEvaluation.requirements.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-[12px] border border-[#E4DED7] bg-[#FFF9F6] p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-semibold text-[#5468C4]">
                        {item.id}
                      </span>
                      <span
                        className={cn(
                          "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-medium",
                          item.met
                            ? "border-[#5A8A6B]/45 bg-[#5A8A6B]/14 text-[#222222]"
                            : "border-[#D9A441]/60 bg-[#D9A441]/16 text-[#222222]"
                        )}
                      >
                        {item.met ? (
                          <>
                            <CheckCircle2
                              className="h-3 w-3 text-[#5A8A6B]"
                              aria-hidden="true"
                            />
                            <span>Met</span>
                          </>
                        ) : (
                          <>
                            <AlertTriangle
                              className="h-3 w-3 text-[#8A6214]"
                              aria-hidden="true"
                            />
                            <span>Needs update</span>
                          </>
                        )}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[14px] text-[#222222]">
                      {item.label}
                    </p>
                    <p className="mt-1.5 text-[13px] text-[#6B655F]">
                      {item.feedback}
                    </p>
                  </div>
                ))}
              </div>
            </>
          )}
        </section>
      )}
    </div>
  );
}

export default function ProjectDetailPage() {
  return (
    <Suspense fallback={<DashboardLoadingSkeleton />}>
      <ProjectDetailContent />
    </Suspense>
  );
}
