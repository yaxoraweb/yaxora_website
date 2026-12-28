"use server";

import { OTHER_COURSE_VALUE } from "@/content/academyPage";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import {
  academyWaitlistSchema,
  type AcademyWaitlistInput,
} from "@/lib/validations/waitlist";

export type WaitlistActionResult =
  | {
      status: "success";
      courses: string[];
    }
  | {
      status: "preview";
      message: string;
    }
  | {
      status: "error";
      message: string;
      fieldErrors?: Record<string, string>;
    };

function isSupabaseEnvConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}

export async function submitAcademyWaitlist(
  rawInput: AcademyWaitlistInput
): Promise<WaitlistActionResult> {
  // Honeypot check: silently return success if a bot filled it
  if (rawInput && typeof rawInput.website === "string" && rawInput.website.length > 0) {
    return {
      status: "success",
      courses: Array.isArray(rawInput.courses) ? rawInput.courses.slice(0, 3) : [],
    };
  }

  const parsed = academyWaitlistSchema.safeParse(rawInput);

  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (typeof key === "string" && !fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return {
      status: "error",
      message: "Please review the highlighted fields and try again.",
      fieldErrors,
    };
  }

  const data = parsed.data;

  // Never show a fake success when Supabase is not configured
  if (!isSupabaseEnvConfigured()) {
    return {
      status: "preview",
      message: "Preview mode: nothing was saved",
    };
  }

  const includesOther = data.courses.includes(OTHER_COURSE_VALUE);

  try {
    const supabase = await createServerSupabaseClient();
    const { error } = await supabase.from("academy_waitlist").insert({
      name: data.name,
      email: data.email.toLowerCase(),
      student_category: data.studentCategory,
      courses: data.courses,
      other_course: includesOther ? data.otherCourse || null : null,
      price_opinion: data.priceOpinion ? data.priceOpinion : null,
      preferred_time: data.preferredTime ? data.preferredTime : null,
      goal: data.goal ? data.goal : null,
    });

    // Unique violation (repeat email) shows the same success screen
    if (error) {
      if (error.code === "23505") {
        return {
          status: "success",
          courses: data.courses,
        };
      }
      return {
        status: "error",
        message:
          "We couldn't save your response right now. Please try again in a moment.",
      };
    }

    return {
      status: "success",
      courses: data.courses,
    };
  } catch {
    return {
      status: "error",
      message:
        "We couldn't save your response right now. Please try again in a moment.",
    };
  }
}
