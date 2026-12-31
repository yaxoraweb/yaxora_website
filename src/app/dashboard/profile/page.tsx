"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, CheckCircle2, Loader2, LogOut, Save } from "lucide-react";
import { useDashboard } from "@/components/dashboard/dashboard-provider";
import { StudentIdCard } from "@/components/dashboard/student-id-card";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

const INDIAN_STATES = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Delhi",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Puducherry",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Other UT",
];

const CATEGORIES = ["School Student", "College Student", "Other"] as const;

const GENDERS = [
  { value: "male", label: "Male" },
  { value: "female", label: "Female" },
  { value: "prefer_not_to_say", label: "Prefer not to say" },
] as const;

export default function DashboardProfilePage() {
  const router = useRouter();
  const { profile, enrollment, retryLoad } = useDashboard();

  const [certificateName, setCertificateName] = useState(profile.certificateName);
  const [email, setEmail] = useState(profile.email);
  const [dateOfBirth, setDateOfBirth] = useState(profile.dateOfBirth);
  const [phone, setPhone] = useState(profile.phone);
  const [state, setState] = useState(profile.state);
  const [gender, setGender] = useState<"" | "male" | "female" | "prefer_not_to_say">(
    profile.gender
  );
  const [studentCategory, setStudentCategory] = useState(
    profile.studentCategory || "College Student"
  );
  const [educationLevel, setEducationLevel] = useState(profile.educationLevel);
  const [fieldOfStudy, setFieldOfStudy] = useState(profile.fieldOfStudy);
  const [college, setCollege] = useState(profile.college);
  const [graduationYear, setGraduationYear] = useState(profile.graduationYear);
  const [githubProfileUrl, setGithubProfileUrl] = useState(
    profile.githubProfileUrl ||
    (profile.githubUsername ? `https://github.com/${profile.githubUsername}` : "")
  );
  const [linkedinUrl, setLinkedinUrl] = useState(profile.linkedinUrl);

  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [savedNote, setSavedNote] = useState("Saved to database");
  const [error, setError] = useState<string | null>(null);
  const [signingOut, setSigningOut] = useState(false);

  async function handleSignOut() {
    setError(null);
    setSigningOut(true);
    try {
      const supabase = createClient();
      await supabase.auth.signOut();
      router.push("/login");
      router.refresh();
    } catch {
      setError("Unable to sign out right now. Please try again.");
      setSigningOut(false);
    }
  }

  const extractedGhUser = (() => {
    const m = githubProfileUrl.trim().match(/^https:\/\/(?:www\.)?github\.com\/([A-Za-z0-9-]+)\/?$/i);
    return m ? m[1] : profile.githubUsername;
  })();

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSaved(false);
    setSaving(true);

    try {
      const res = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          certificateName,
          email,
          dateOfBirth: dateOfBirth || undefined,
          phone,
          state,
          gender: gender || undefined,
          studentCategory,
          educationLevel,
          fieldOfStudy,
          college,
          graduationYear,
          githubProfileUrl,
          linkedinUrl,
        }),
      });

      const data = (await res.json().catch(() => null)) as {
        ok?: boolean;
        emailChangePending?: boolean;
        error?: string;
      } | null;

      if (!res.ok || !data?.ok) {
        setError(data?.error || "Unable to save your details right now.");
        return;
      }

      setSavedNote(
        data.emailChangePending
          ? "Saved! Check your new email to confirm the email change."
          : "Saved to database"
      );
      setSaved(true);
      retryLoad();
      window.setTimeout(() => setSaved(false), 3500);
    } catch {
      setError("Network error while saving your profile. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#5468C4] sm:text-base">
          Profile &amp; ID Card
        </p>
        <h1 className="text-[32px] leading-[1.12] font-semibold tracking-[-0.03em] text-[#222222] sm:text-[40px]">
          Student{" "}
          <span className="font-accent font-normal italic text-[#FF7448]">
            identity.
          </span>
        </h1>
        <p className="max-w-[58ch] text-[15px] text-[#6B655F]">
          Keep your personal details accurate for certificates and view your
          official YAXORA Student ID Card.
        </p>
      </header>

      <div className="grid items-start gap-8 lg:grid-cols-12">
        {/* Left: Editable Personal Details Form */}
        <section className="rounded-[20px] border border-[#E4DED7] bg-white p-6 sm:p-8 lg:col-span-7">
          {error && (
            <div
              role="alert"
              className="mb-5 flex items-start gap-2.5 rounded-2xl border border-[#B23A2E]/25 bg-[#B23A2E]/8 px-3.5 py-3 text-xs leading-relaxed text-[#B23A2E]"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSave} className="space-y-5">
            <div>
              <label
                htmlFor="certificate-name"
                className="block text-[13px] font-medium text-[#222222]"
              >
                Full name (printed on ID card &amp; certificates)
              </label>
              <input
                id="certificate-name"
                type="text"
                required
                maxLength={100}
                value={certificateName}
                onChange={(e) => setCertificateName(e.target.value)}
                className="mt-1.5 w-full rounded-[12px] border border-[#E4DED7] bg-[#FFF9F6] px-3.5 py-2.5 text-[14.5px] text-[#222222] focus:border-[#FF7448] focus:bg-white focus:outline-none"
              />
            </div>

            {/* Gender Selector */}
            <div>
              <span className="block text-[13px] font-medium text-[#222222]">
                Gender
              </span>
              <div className="mt-1.5 grid grid-cols-3 gap-2">
                {GENDERS.map((g) => (
                  <button
                    key={g.value}
                    type="button"
                    onClick={() => setGender(g.value)}
                    className={cn(
                      "rounded-[12px] border px-3 py-2 text-[12.5px] font-medium transition-all",
                      gender === g.value
                        ? "border-[#FF7448] bg-[#FFE4D8] text-[#222222]"
                        : "border-[#E4DED7] bg-[#FFF9F6] text-[#6B655F] hover:text-[#222222]"
                    )}
                  >
                    {g.label}
                  </button>
                ))}
              </div>
            </div>

            {/* GitHub Profile URL (Mandatory) */}
            <div>
              <label
                htmlFor="github-url"
                className="block text-[13px] font-medium text-[#222222]"
              >
                GitHub Profile URL <span className="text-[#B23A2E]">*</span>
              </label>
              <input
                id="github-url"
                type="url"
                required
                placeholder="https://github.com/your-username"
                value={githubProfileUrl}
                onChange={(e) => setGithubProfileUrl(e.target.value)}
                className="mt-1.5 w-full rounded-[12px] border border-[#E4DED7] bg-[#FFF9F6] px-3.5 py-2.5 font-mono text-[13.5px] text-[#222222] focus:border-[#FF7448] focus:bg-white focus:outline-none"
              />
            </div>

            {/* LinkedIn Profile URL (Optional) */}
            <div>
              <label
                htmlFor="linkedin-url"
                className="block text-[13px] font-medium text-[#222222]"
              >
                LinkedIn Profile URL{" "}
                <span className="font-normal text-[#6B655F]">(optional)</span>
              </label>
              <input
                id="linkedin-url"
                type="url"
                placeholder="https://www.linkedin.com/in/your-profile"
                value={linkedinUrl}
                onChange={(e) => setLinkedinUrl(e.target.value)}
                className="mt-1.5 w-full rounded-[12px] border border-[#E4DED7] bg-[#FFF9F6] px-3.5 py-2.5 font-mono text-[13.5px] text-[#222222] focus:border-[#FF7448] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="phone"
                  className="block text-[13px] font-medium text-[#222222]"
                >
                  Phone number
                </label>
                <input
                  id="phone"
                  type="tel"
                  placeholder="+91 98765 43210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="mt-1.5 w-full rounded-[12px] border border-[#E4DED7] bg-[#FFF9F6] px-3.5 py-2.5 text-[14.5px] text-[#222222] focus:border-[#FF7448] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="state"
                  className="block text-[13px] font-medium text-[#222222]"
                >
                  State <span className="font-normal text-[#6B655F]">(India)</span>
                </label>
                <select
                  id="state"
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  className="mt-1.5 w-full rounded-[12px] border border-[#E4DED7] bg-[#FFF9F6] px-3.5 py-2.5 text-[14.5px] text-[#222222] focus:border-[#FF7448] focus:bg-white focus:outline-none"
                >
                  <option value="">Select state</option>
                  {INDIAN_STATES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="category"
                  className="block text-[13px] font-medium text-[#222222]"
                >
                  Category
                </label>
                <select
                  id="category"
                  value={studentCategory}
                  onChange={(e) => setStudentCategory(e.target.value)}
                  className="mt-1.5 w-full rounded-[12px] border border-[#E4DED7] bg-[#FFF9F6] px-3.5 py-2.5 text-[14.5px] text-[#222222] focus:border-[#FF7448] focus:bg-white focus:outline-none"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="grad-year"
                  className="block text-[13px] font-medium text-[#222222]"
                >
                  Graduation year
                </label>
                <input
                  id="grad-year"
                  type="text"
                  maxLength={4}
                  placeholder="2027"
                  value={graduationYear}
                  onChange={(e) => setGraduationYear(e.target.value)}
                  className="mt-1.5 w-full rounded-[12px] border border-[#E4DED7] bg-[#FFF9F6] px-3.5 py-2.5 font-mono text-[14.5px] text-[#222222] focus:border-[#FF7448] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="education-level"
                  className="block text-[13px] font-medium text-[#222222]"
                >
                  Education level
                </label>
                <input
                  id="education-level"
                  type="text"
                  placeholder="Undergraduate (B.Tech)"
                  value={educationLevel}
                  onChange={(e) => setEducationLevel(e.target.value)}
                  className="mt-1.5 w-full rounded-[12px] border border-[#E4DED7] bg-[#FFF9F6] px-3.5 py-2.5 text-[14.5px] text-[#222222] focus:border-[#FF7448] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="field-of-study"
                  className="block text-[13px] font-medium text-[#222222]"
                >
                  Field of study
                </label>
                <input
                  id="field-of-study"
                  type="text"
                  placeholder="Computer Science"
                  value={fieldOfStudy}
                  onChange={(e) => setFieldOfStudy(e.target.value)}
                  className="mt-1.5 w-full rounded-[12px] border border-[#E4DED7] bg-[#FFF9F6] px-3.5 py-2.5 text-[14.5px] text-[#222222] focus:border-[#FF7448] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="college"
                className="block text-[13px] font-medium text-[#222222]"
              >
                Institution / College
              </label>
              <input
                id="college"
                type="text"
                placeholder="College or university name"
                value={college}
                onChange={(e) => setCollege(e.target.value)}
                className="mt-1.5 w-full rounded-[12px] border border-[#E4DED7] bg-[#FFF9F6] px-3.5 py-2.5 text-[14.5px] text-[#222222] focus:border-[#FF7448] focus:bg-white focus:outline-none"
              />
            </div>

            {/* Email & Date of Birth Entries (editable) */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="profile-email"
                  className="block text-[13px] font-medium text-[#222222]"
                >
                  Email address
                </label>
                <input
                  id="profile-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1.5 w-full rounded-[12px] border border-[#E4DED7] bg-[#FFF9F6] px-3.5 py-2.5 text-[14px] text-[#222222] focus:border-[#FF7448] focus:bg-white focus:outline-none"
                />
                <p className="mt-1 text-[11.5px] text-[#6B655F]">
                  Changing email sends a quick verification link to the new address.
                </p>
              </div>

              <div>
                <label
                  htmlFor="profile-dob"
                  className="block text-[13px] font-medium text-[#222222]"
                >
                  Date of birth
                </label>
                <input
                  id="profile-dob"
                  type="date"
                  min="1920-01-01"
                  value={dateOfBirth}
                  onChange={(e) => setDateOfBirth(e.target.value)}
                  className="mt-1.5 w-full rounded-[12px] border border-[#E4DED7] bg-[#FFF9F6] px-3.5 py-2.5 font-mono text-[14px] text-[#222222] focus:border-[#FF7448] focus:bg-white focus:outline-none"
                />
                <p className="mt-1 text-[11.5px] text-[#6B655F]">
                  Must be 18 or older.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-full bg-[#FF7448] px-6 py-2.5 text-[14px] font-semibold text-[#222222] transition-colors hover:bg-[#E85C30] hover:text-white disabled:opacity-60"
              >
                <Save className="h-4 w-4" aria-hidden="true" />
                <span>{saving ? "Saving..." : "Save changes"}</span>
              </button>
              {saved && (
                <span
                  role="status"
                  className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#5A8A6B]"
                >
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  <span>{savedNote}</span>
                </span>
              )}
            </div>
          </form>

          {/* Read-only permanent ID metadata */}
          <dl className="mt-8 grid gap-4 border-t border-[#E4DED7] pt-6 sm:grid-cols-2">
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#6B655F]">
                Country
              </dt>
              <dd className="mt-1 text-[13.5px] font-medium text-[#222222]">
                India
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#6B655F]">
                Reg. No. (locked)
              </dt>
              <dd className="mt-1 font-mono text-[13.5px] font-medium text-[#39428F]">
                {profile.studentCode || "—"}
              </dd>
            </div>
          </dl>

          {/* Session / Log Out */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#E4DED7] pt-6">
            <div>
              <p className="text-[13.5px] font-medium text-[#222222]">
                Sign out of YAXORA
              </p>
              <p className="mt-0.5 text-[12px] text-[#6B655F]">
                End your current session on this device.
              </p>
            </div>
            <button
              type="button"
              onClick={handleSignOut}
              disabled={signingOut}
              className="inline-flex items-center gap-2 rounded-full border border-[#B23A2E]/30 bg-white px-5 py-2 text-[13.5px] font-medium text-[#B23A2E] transition-colors hover:bg-[#B23A2E] hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
            >
              {signingOut ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <LogOut className="h-4 w-4" aria-hidden="true" />
              )}
              <span>{signingOut ? "Signing out..." : "Log out"}</span>
            </button>
          </div>
        </section>

        {/* Right: High-Design Animated Student ID Card */}
        <aside className="flex justify-center lg:sticky lg:top-8 lg:col-span-5 lg:justify-end">
          <StudentIdCard
            profile={{
              ...profile,
              certificateName,
              college,
              gender,
              state,
              githubUsername: extractedGhUser,
              githubProfileUrl,
              linkedinUrl,
              studentCategory,
            }}
            activeDomain={enrollment?.domainName}
          />
        </aside>
      </div>
    </div>
  );
}
