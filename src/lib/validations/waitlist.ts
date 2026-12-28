import { z } from "zod";
import {
  ACADEMY_COURSE_OPTIONS,
  ACADEMY_MAX_COURSES,
  OTHER_COURSE_VALUE,
} from "@/content/academyPage";

const VALID_COURSE_SLUGS = new Set<string>([
  ...ACADEMY_COURSE_OPTIONS.map((c) => c.value),
  OTHER_COURSE_VALUE,
]);

export const STUDENT_CATEGORY_VALUES = ["school", "college", "other"] as const;
export const PRICE_OPINION_VALUES = ["yes", "maybe", "too_high"] as const;
export const PREFERRED_TIME_VALUES = [
  "weekday_evenings",
  "weekends",
  "either",
] as const;

export const academyWaitlistSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "Please enter your name.")
      .max(120, "Name must be 120 characters or fewer."),
    email: z
      .string()
      .trim()
      .toLowerCase()
      .min(5, "Please enter a valid email address.")
      .max(254, "Email must be 254 characters or fewer.")
      .email("Please enter a valid email address."),
    studentCategory: z.enum(STUDENT_CATEGORY_VALUES, {
      message: "Please select who you are.",
    }),
    courses: z
      .array(
        z.string().refine((val) => VALID_COURSE_SLUGS.has(val), {
          message: "Invalid course choice.",
        })
      )
      .min(1, "Please choose at least 1 course.")
      .max(
        ACADEMY_MAX_COURSES,
        `Please choose up to ${ACADEMY_MAX_COURSES} courses.`
      ),
    otherCourse: z
      .string()
      .trim()
      .max(100, "Please keep this under 100 characters.")
      .optional(),
    priceOpinion: z
      .union([z.enum(PRICE_OPINION_VALUES), z.literal("")])
      .optional(),
    preferredTime: z
      .union([z.enum(PREFERRED_TIME_VALUES), z.literal("")])
      .optional(),
    goal: z
      .string()
      .trim()
      .max(500, "Please keep this under 500 characters.")
      .optional(),
    website: z.string().max(0).optional(), // Honeypot
  })
  .superRefine((data, ctx) => {
    if (
      data.courses.includes(OTHER_COURSE_VALUE) &&
      (!data.otherCourse || data.otherCourse.trim().length === 0)
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["otherCourse"],
        message: "Please tell us which other course or topic you want.",
      });
    }
  });

export type AcademyWaitlistInput = z.infer<typeof academyWaitlistSchema>;

export function isValidCourseSlug(slug: string | null | undefined): boolean {
  if (!slug) return false;
  return VALID_COURSE_SLUGS.has(slug);
}
