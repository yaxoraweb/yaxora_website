import { z } from "zod";
import { validateDobIst } from "@/lib/auth/age";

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

export const forgotPasswordSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address."),
});

export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;

export const resetPasswordSchema = z
  .object({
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

export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;

export const dobSchema = z
  .object({
    dateOfBirth: z
      .string()
      .trim()
      .regex(/^\d{4}-\d{2}-\d{2}$/, "Please select a valid date of birth."),
    confirmDob: z.boolean(),
  })
  .superRefine((data, ctx) => {
    const check = validateDobIst(data.dateOfBirth);
    if (!check.valid) {
      ctx.addIssue({
        code: "custom",
        path: ["dateOfBirth"],
        message: check.reason,
      });
    }
    if (!data.confirmDob) {
      ctx.addIssue({
        code: "custom",
        path: ["confirmDob"],
        message:
          "Please confirm your date of birth. It cannot be changed later.",
      });
    }
  });

export type DobInput = z.infer<typeof dobSchema>;

export const STUDENT_CATEGORIES = [
  "School Student",
  "College Student",
  "Other",
] as const;

export const adultOnboardingSchema = z
  .object({
    certificateName: z
      .string()
      .trim()
      .min(2, "Please enter the name to print on your certificates.")
      .max(100, "Name must be under 100 characters."),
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
    githubUsername: z
      .string()
      .trim()
      .min(1, "Please enter your GitHub username.")
      .max(39, "GitHub username must be 39 characters or fewer.")
      .regex(
        /^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,37}[a-zA-Z0-9])?$/,
        "Please enter a valid GitHub username (letters, numbers, hyphens)."
      ),
    acceptTerms: z.boolean().refine((v) => v === true, {
      message: "You must accept the Terms of Service.",
    }),
    acceptPrivacy: z.boolean().refine((v) => v === true, {
      message: "You must accept the Privacy Policy.",
    }),
  })
  .refine(
    (data) =>
      data.studentCategory !== "College Student" ||
      (data.fieldOfStudy && data.fieldOfStudy.trim().length >= 2),
    {
      message: "Please enter your field of study.",
      path: ["fieldOfStudy"],
    }
  );

export type AdultOnboardingInput = z.infer<typeof adultOnboardingSchema>;
