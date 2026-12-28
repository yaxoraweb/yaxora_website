"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, Loader2 } from "lucide-react";
import {
  CONTACT_CONTENT,
  socialLinks,
  supportEmail,
} from "@/content/contact";
import { submitContactMessage } from "@/lib/contact";

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter at least 2 characters."),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .email("Please enter a valid email address."),
  subject: z
    .string()
    .trim()
    .min(3, "Please enter at least 3 characters."),
  message: z
    .string()
    .trim()
    .min(10, "Please enter at least 10 characters.")
    .max(2000, "Message must be 2000 characters or fewer."),
  // Visually hidden honeypot field
  website: z.string().optional(),
});

type ContactFormValues = z.infer<typeof contactSchema>;
type SubmitStatus = "idle" | "submitting" | "success" | "error";

export function ContactSection() {
  const prefersReducedMotion = useReducedMotion();
  const [status, setStatus] = useState<SubmitStatus>("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    mode: "onBlur",
    reValidateMode: "onChange",
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
      website: "",
    },
  });

  const visibleEmail = supportEmail.trim();
  const visibleSocialLinks = socialLinks.filter(
    (item) => item.label.trim().length > 0 && item.url.trim().length > 0
  );
  const hasDirectContact =
    visibleEmail.length > 0 || visibleSocialLinks.length > 0;

  async function onSubmit(data: ContactFormValues) {
    // Anti-spam honeypot: silently pretend success without submitting
    if (data.website && data.website.trim().length > 0) {
      setStatus("success");
      return;
    }

    setStatus("submitting");
    try {
      await submitContactMessage({
        name: data.name,
        email: data.email,
        subject: data.subject,
        message: data.message,
      });
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  function handleResetToIdle() {
    reset();
    setStatus("idle");
  }

  const inputBaseClass =
    "w-full rounded-[14px] border bg-[#FFFFFF] px-4 text-[16px] font-normal text-[#222222] transition-colors focus:outline-none focus:ring-2 focus:ring-[#5468C4] focus:border-[#5468C4]";

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-[92px] bg-[#FFF9F6] py-16 lg:py-24"
    >
      <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.55, ease: [0.22, 1, 0.36, 1] }
          }
          className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12"
        >
          {/* Left Column (5/12) */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5468C4]">
              {CONTACT_CONTENT.eyebrow}
            </p>
            <h2
              id="contact-heading"
              className="mt-3 font-sans text-[clamp(30px,4vw,46px)] font-medium leading-[1.1] tracking-[-0.03em] text-[#222222]"
            >
              {CONTACT_CONTENT.heading}
            </h2>
            <p className="mt-4 max-w-[440px] text-[18px] font-normal leading-[1.6] text-[#6B655F]">
              {CONTACT_CONTENT.text}
            </p>

            {hasDirectContact && (
              <div className="mt-8 space-y-3">
                {visibleEmail.length > 0 && (
                  <div>
                    <a
                      href={`mailto:${visibleEmail}`}
                      className="inline-flex min-h-[44px] items-center text-[16px] font-medium text-[#222222] underline-offset-4 transition-colors hover:text-[#FF7448] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5468C4]"
                    >
                      {visibleEmail}
                    </a>
                  </div>
                )}

                {visibleSocialLinks.length > 0 && (
                  <ul className="flex flex-wrap gap-4">
                    {visibleSocialLinks.map((item) => (
                      <li key={item.url}>
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] items-center text-[16px] font-medium text-[#222222] underline-offset-4 transition-colors hover:text-[#FF7448] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5468C4]"
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          {/* Right Column (7/12) */}
          <div className="lg:col-span-7">
            <div className="rounded-[28px] border border-[#E4DED7] bg-[#FFFFFF] p-6 shadow-[0_8px_30px_rgba(34,34,34,0.04)] lg:p-10">
              {status === "success" ? (
                <div
                  role="status"
                  className="flex flex-col items-start py-6 sm:py-8"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#E8F3EC] text-[#5A8A6B]">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <p className="mt-5 text-[20px] font-medium leading-[1.4] text-[#222222]">
                    {CONTACT_CONTENT.successMessage}
                  </p>
                  <button
                    type="button"
                    onClick={handleResetToIdle}
                    className="mt-6 inline-flex min-h-[44px] items-center text-[15px] font-medium text-[#FF7448] underline-offset-4 transition-colors hover:text-[#E85C30] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5468C4]"
                  >
                    {CONTACT_CONTENT.sendAnotherLabel}
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit(onSubmit)}
                  noValidate
                  className="space-y-5"
                >
                  {/* Visually hidden honeypot field */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
                  >
                    <label htmlFor="contact-website">Website</label>
                    <input
                      id="contact-website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      {...register("website")}
                    />
                  </div>

                  {/* Name & Email */}
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-2 block text-[14px] font-medium text-[#222222]"
                      >
                        {CONTACT_CONTENT.fields.name.label}
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        autoComplete="name"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={
                          errors.name ? "contact-name-error" : undefined
                        }
                        className={`${inputBaseClass} h-[52px] ${
                          errors.name ? "border-[#B23A2E]" : "border-[#E4DED7]"
                        }`}
                        {...register("name")}
                      />
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          className="mt-1.5 text-[14px] text-[#B23A2E]"
                        >
                          {errors.name.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-2 block text-[14px] font-medium text-[#222222]"
                      >
                        {CONTACT_CONTENT.fields.email.label}
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        autoComplete="email"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={
                          errors.email ? "contact-email-error" : undefined
                        }
                        className={`${inputBaseClass} h-[52px] ${
                          errors.email ? "border-[#B23A2E]" : "border-[#E4DED7]"
                        }`}
                        {...register("email")}
                      />
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          className="mt-1.5 text-[14px] text-[#B23A2E]"
                        >
                          {errors.email.message}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Subject */}
                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="mb-2 block text-[14px] font-medium text-[#222222]"
                    >
                      {CONTACT_CONTENT.fields.subject.label}
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={
                        errors.subject ? "contact-subject-error" : undefined
                      }
                      className={`${inputBaseClass} h-[52px] ${
                        errors.subject ? "border-[#B23A2E]" : "border-[#E4DED7]"
                      }`}
                      {...register("subject")}
                    />
                    {errors.subject && (
                      <p
                        id="contact-subject-error"
                        className="mt-1.5 text-[14px] text-[#B23A2E]"
                      >
                        {errors.subject.message}
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-2 block text-[14px] font-medium text-[#222222]"
                    >
                      {CONTACT_CONTENT.fields.message.label}
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? "contact-message-error" : undefined
                      }
                      className={`${inputBaseClass} min-h-[140px] resize-y py-3.5 leading-[1.6] ${
                        errors.message ? "border-[#B23A2E]" : "border-[#E4DED7]"
                      }`}
                      {...register("message")}
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        className="mt-1.5 text-[14px] text-[#B23A2E]"
                      >
                        {errors.message.message}
                      </p>
                    )}
                  </div>

                  {/* Error banner above submit button */}
                  {status === "error" && (
                    <p
                      role="alert"
                      className="rounded-[12px] border border-[#B23A2E]/30 bg-[#B23A2E]/5 px-4 py-3 text-[14px] text-[#B23A2E]"
                    >
                      {CONTACT_CONTENT.errorMessage}
                    </p>
                  )}

                  {/* Submit button */}
                  <div className="pt-1">
                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#FF7448] px-7 py-3 text-[15px] font-medium text-white transition-colors hover:bg-[#E85C30] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5468C4] disabled:cursor-not-allowed disabled:opacity-75 sm:w-auto"
                    >
                      {status === "submitting" && (
                        <Loader2
                          className="h-4 w-4 animate-spin motion-reduce:animate-none"
                          aria-hidden="true"
                        />
                      )}
                      <span>
                        {status === "submitting"
                          ? CONTACT_CONTENT.submittingLabel
                          : CONTACT_CONTENT.submitLabel}
                      </span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
