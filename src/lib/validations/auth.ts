import { z } from "zod";

export const signInSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address."),
  password: z.string().min(8, "Password must be at least 8 characters."),
});

export type SignInInput = z.infer<typeof signInSchema>;

export const signUpSchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(2, "Please enter your full name (for certificates).")
      .max(100, "Name must be under 100 characters."),
    email: z.string().trim().email("Please enter a valid email address."),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters.")
      .max(72, "Password must be 72 characters or fewer."),
    confirmPassword: z.string().min(1, "Please confirm your password."),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

export type SignUpInput = z.infer<typeof signUpSchema>;

export const STUDENT_CATEGORIES = [
  "School Student",
  "College Student",
  "Other",
] as const;

export const studentProfileSchema = z
  .object({
    country: z.string().trim().min(2, "Please select your country."),
    studentCategory: z.enum(STUDENT_CATEGORIES, {
      error: "Please select your student category.",
    }),
    educationLevel: z
      .string()
      .trim()
      .min(1, "Please select or enter your current education level."),
    fieldOfStudy: z.string().trim().optional().or(z.literal("")),
    institutionName: z.string().trim().max(120).optional().or(z.literal("")),
    phoneNumber: z
      .string()
      .trim()
      .optional()
      .or(z.literal(""))
      .refine(
        (val) => !val || /^[+\d\s()-]{7,20}$/.test(val),
        "Please enter a valid phone number."
      ),
    isUnder18: z.boolean(),
    parentalConsent: z.boolean(),
  })
  .refine(
    (data) =>
      data.studentCategory !== "College Student" ||
      (data.fieldOfStudy && data.fieldOfStudy.trim().length >= 2),
    {
      message: "Please enter your field of study.",
      path: ["fieldOfStudy"],
    }
  )
  .refine((data) => !data.isUnder18 || data.parentalConsent, {
    message:
      "Parental or guardian consent confirmation is required for students under 18.",
    path: ["parentalConsent"],
  });

export type StudentProfileInput = z.infer<typeof studentProfileSchema>;
