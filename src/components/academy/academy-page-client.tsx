"use client";

import React, { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ACADEMY_MAX_COURSES } from "@/content/academyPage";
import { isValidCourseSlug } from "@/lib/validations/waitlist";
import { AcademyHero } from "@/components/academy/academy-hero";
import { AcademyFactsSection } from "@/components/academy/academy-facts-section";
import { AcademyPathSection } from "@/components/academy/academy-path-section";
import { AcademyVoteSection } from "@/components/academy/academy-vote-section";
import { AcademyOpinionSection } from "@/components/academy/academy-opinion-section";
import { AcademyFaqSection } from "@/components/academy/academy-faq-section";
import { AcademyClosingCta } from "@/components/academy/academy-closing-cta";
import { WaitlistDialog } from "@/components/academy/waitlist-dialog";

export function AcademyPageClient() {
  const searchParams = useSearchParams();
  const [selectedCourses, setSelectedCourses] = useState<string[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const initializedRef = useRef(false);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  // Handle ?interest={slug} and ?join=1 on initial load
  useEffect(() => {
    if (initializedRef.current) return;
    initializedRef.current = true;

    const interestParam = searchParams.get("interest");
    const joinParam = searchParams.get("join");

    if (interestParam && isValidCourseSlug(interestParam)) {
      setSelectedCourses([interestParam]);
    }

    if (joinParam === "1") {
      setDialogOpen(true);
    }
  }, [searchParams]);

  function handleOpenWaitlist() {
    if (document.activeElement instanceof HTMLElement) {
      returnFocusRef.current = document.activeElement;
    }
    setDialogOpen(true);
  }

  function handleToggleCourse(slug: string) {
    setSelectedCourses((prev) => {
      if (prev.includes(slug)) {
        return prev.filter((item) => item !== slug);
      }
      if (prev.length >= ACADEMY_MAX_COURSES) return prev;
      return [...prev, slug];
    });
  }

  return (
    <>
      <AcademyHero onOpenWaitlist={handleOpenWaitlist} />
      <AcademyFactsSection />
      <AcademyPathSection />
      <AcademyVoteSection
        selectedCourses={selectedCourses}
        onToggleCourse={handleToggleCourse}
        onOpenWaitlist={handleOpenWaitlist}
      />
      <AcademyOpinionSection onContinueToWaitlist={handleOpenWaitlist} />
      <AcademyFaqSection />
      <AcademyClosingCta onOpenWaitlist={handleOpenWaitlist} />

      <WaitlistDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        initialCourses={selectedCourses}
        returnFocusRef={returnFocusRef}
      />
    </>
  );
}
