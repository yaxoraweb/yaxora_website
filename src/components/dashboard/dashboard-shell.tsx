"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Award,
  Compass,
  HelpCircle,
  LayoutGrid,
  User,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { YaxoraLogo } from "@/components/yaxora-logo";
import { useDashboard } from "@/components/dashboard/dashboard-provider";

interface SidebarItem {
  href: string;
  label: string;
  icon: React.ElementType;
  exact: boolean;
  badge?: string;
  badgeTone?: "neutral" | "coral" | "blue" | "green";
}

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { profile, enrollment, derived } = useDashboard();

  function isActive(href: string, exact: boolean): boolean {
    if (exact) return pathname === href;
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  const projectBadge = enrollment
    ? `${derived.passedCount}/${derived.totalProjects}`
    : undefined;

  const certBadge = derived.canDownloadCertificate
    ? "Ready"
    : derived.paymentStatus === "due" || derived.paymentStatus === "failed"
    ? "Pay"
    : derived.paymentStatus === "paid"
    ? "Paid"
    : undefined;

  const certBadgeTone: SidebarItem["badgeTone"] =
    derived.canDownloadCertificate
      ? "green"
      : derived.paymentStatus === "due" || derived.paymentStatus === "failed"
      ? "coral"
      : "blue";

  // Real-time profile completion percentage based on actual filled DB fields
  const completionFields = [
    profile.certificateName,
    profile.gender,
    profile.githubProfileUrl || profile.githubUsername,
    profile.linkedinUrl,
    profile.phone,
    profile.state,
    profile.studentCategory,
    profile.educationLevel,
    profile.fieldOfStudy,
    profile.college,
    profile.graduationYear,
    profile.dateOfBirth,
  ];
  const filledCount = completionFields.filter(
    (v) => typeof v === "string" && v.trim().length > 0
  ).length;
  const profileCompletionPct = Math.round(
    (filledCount / completionFields.length) * 100
  );

  const startItems: SidebarItem[] = [
    {
      href: "/dashboard",
      label: "Overview",
      icon: LayoutGrid,
      exact: true,
    },
    {
      href: "/dashboard/profile",
      label: "Profile",
      icon: User,
      exact: false,
      badge: `${profileCompletionPct}%`,
      badgeTone: profileCompletionPct === 100 ? "green" : "neutral",
    },
  ];

  const programItems: SidebarItem[] = [
    {
      href: "/dashboard/internship",
      label: "Internship",
      icon: Compass,
      exact: false,
      badge: projectBadge,
      badgeTone: derived.allProjectsPassed ? "green" : "blue",
    },
    {
      href: "/dashboard/certificates",
      label: "Certificates",
      icon: Award,
      exact: false,
      badge: certBadge,
      badgeTone: certBadgeTone,
    },
    {
      href: "/dashboard/help",
      label: "Help",
      icon: HelpCircle,
      exact: false,
    },
  ];

  const mobileItems = [
    startItems[0],
    programItems[0],
    programItems[1],
    startItems[1],
    programItems[2],
  ];

  const initials = profile.fullName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");

  function renderNavBadge(badge?: string, tone?: SidebarItem["badgeTone"]) {
    if (!badge) return null;
    return (
      <span
        className={cn(
          "rounded-full px-2 py-0.5 font-mono text-[10.5px] font-semibold",
          tone === "coral" && "bg-[#FFE4D8] text-[#C9471E]",
          tone === "green" && "bg-[#5A8A6B]/16 text-[#2F6141]",
          tone === "blue" && "bg-[#D3E1FF] text-[#39428F]",
          (!tone || tone === "neutral") && "bg-[#E4DED7]/70 text-[#222222]"
        )}
      >
        {badge}
      </span>
    );
  }

  return (
    <div className="min-h-dvh bg-[#F8F5F1] text-[#222222] lg:h-dvh lg:overflow-hidden">
      <div className="flex min-h-dvh w-full lg:h-dvh">
        {/* Desktop Sidebar — rock-solid fixed column, never shifts horizontally */}
        <aside
          aria-label="Dashboard navigation"
          className="hidden w-[256px] shrink-0 flex-col border-r border-[#E4DED7] bg-white px-4 py-5 lg:flex lg:h-dvh"
        >
          {/* Brand Row */}
          <div className="flex items-center justify-between px-2 pb-5">
            <Link
              href="/"
              aria-label="Back to YAXORA home"
              className="inline-flex items-center gap-2 rounded-[8px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5468C4]"
            >
              <YaxoraLogo className="h-[21px]" />
            </Link>
            <span className="rounded-md border border-[#5468C4]/25 bg-[#E8EFFF] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-[#39428F]">
              Student
            </span>
          </div>

          {/* Grouped Nav */}
          <div className="flex-1 space-y-6 overflow-y-auto pt-2">
            <div>
              <p className="px-3 pb-2 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#6B655F]">
                Start
              </p>
              <nav className="space-y-1">
                {startItems.map(({ href, label, icon: Icon, exact, badge, badgeTone }) => {
                  const active = isActive(href, exact);
                  return (
                    <Link
                      key={href}
                      href={href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex items-center justify-between gap-2 rounded-[10px] px-3 py-2.5 text-[14px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5468C4]",
                        active
                          ? "bg-[#FFE4D8]/65 text-[#222222]"
                          : "text-[#6B655F] hover:bg-[#F6F1EC] hover:text-[#222222]"
                      )}
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon
                          className={cn(
                            "h-[17px] w-[17px] shrink-0",
                            active ? "text-[#E85C30]" : "text-[#6B655F]"
                          )}
                          aria-hidden="true"
                        />
                        <span>{label}</span>
                      </span>
                      {renderNavBadge(badge, badgeTone)}
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div>
              <p className="px-3 pb-2 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#6B655F]">
                Program
              </p>
              <nav className="space-y-1">
                {programItems.map(({ href, label, icon: Icon, exact, badge, badgeTone }) => {
                  const active = isActive(href, exact);
                  return (
                    <Link
                      key={href}
                      href={href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex items-center justify-between gap-2 rounded-[10px] px-3 py-2.5 text-[14px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5468C4]",
                        active
                          ? "bg-[#FFE4D8]/65 text-[#222222]"
                          : "text-[#6B655F] hover:bg-[#F6F1EC] hover:text-[#222222]"
                      )}
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon
                          className={cn(
                            "h-[17px] w-[17px] shrink-0",
                            active ? "text-[#E85C30]" : "text-[#6B655F]"
                          )}
                          aria-hidden="true"
                        />
                        <span>{label}</span>
                      </span>
                      {renderNavBadge(badge, badgeTone)}
                    </Link>
                  );
                })}
              </nav>
            </div>
          </div>

          {/* Bottom Verify Shortcut + Student Profile Tile */}
          <div className="mt-4 space-y-3 border-t border-[#E4DED7] pt-4">
            <Link
              href="/verify"
              className="flex items-center justify-between rounded-[10px] border border-[#E4DED7] bg-[#FFF9F6] px-3 py-2 text-[12.5px] font-medium text-[#222222] transition-colors hover:border-[#5468C4]/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5468C4]"
            >
              <span>Public Registry</span>
              <span className="font-mono text-[11px] text-[#5468C4]">
                /verify
              </span>
            </Link>

            <Link
              href="/dashboard/profile"
              className="flex items-center gap-2.5 rounded-[12px] border border-[#E4DED7] bg-[#F8F5F1] p-2.5 transition-colors hover:border-[#C9C1B8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5468C4]"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#D3E1FF] text-[12px] font-semibold text-[#39428F]">
                {initials || "ST"}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13px] font-semibold text-[#222222]">
                  {profile.fullName}
                </p>
                <p className="truncate text-[11.5px] text-[#6B655F]">
                  {profile.email}
                </p>
              </div>
            </Link>
          </div>
        </aside>

        {/* Main Content Canvas — independent scroll keeps sidebar 100% still */}
        <div className="yaxora-scroll flex min-w-0 flex-1 flex-col lg:h-dvh lg:overflow-y-auto">
          {/* Mobile Top Header */}
          <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[#E4DED7] bg-white/95 px-4 py-3 backdrop-blur-xs lg:hidden">
            <Link
              href="/"
              aria-label="Back to YAXORA home"
              className="inline-flex items-center rounded-[6px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5468C4]"
            >
              <YaxoraLogo className="h-[19px]" />
            </Link>
            <div className="flex items-center gap-2">
              <Link
                href="/verify"
                className="rounded-full border border-[#E4DED7] bg-[#FFF9F6] px-3 py-1 font-mono text-[11px] text-[#5468C4]"
              >
                /verify
              </Link>
            </div>
          </header>

          <main
            id="dashboard-main"
            className="mx-auto w-full max-w-[1120px] flex-1 px-4 pt-6 pb-28 sm:px-8 sm:pt-8 lg:pb-14"
          >
            {children}
          </main>
        </div>
      </div>

      {/* Mobile Bottom Navigation Bar */}
      <nav
        aria-label="Mobile dashboard navigation"
        className="fixed right-0 bottom-0 left-0 z-40 border-t border-[#E4DED7] bg-white/95 px-1 py-1.5 backdrop-blur-xs lg:hidden"
      >
        <div className="mx-auto grid max-w-[520px] grid-cols-5 gap-1">
          {mobileItems.map(({ href, label, icon: Icon, exact }) => {
            const active = isActive(href, exact);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-[10px] px-1 text-[10.5px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5468C4]",
                  active
                    ? "bg-[#FFE4D8]/70 text-[#222222]"
                    : "text-[#6B655F] hover:text-[#222222]"
                )}
              >
                <Icon
                  className={cn(
                    "h-4 w-4 shrink-0",
                    active ? "text-[#E85C30]" : "text-[#6B655F]"
                  )}
                  aria-hidden="true"
                />
                <span className="truncate">{label}</span>
              </Link>
            );
          })}
        </div>
      </nav>


    </div>
  );
}
