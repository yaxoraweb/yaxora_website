"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, LayoutGrid, Menu, User, X } from "lucide-react";
import { YaxoraLogo } from "@/components/yaxora-logo";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

interface NavDropdownItem {
  label: string;
  description: string;
  href: string;
  badge?: string;
}

interface NavGroup {
  id: string;
  label: string;
  items: NavDropdownItem[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    id: "internships",
    label: "Internships",
    items: [
      {
        label: "Explore internships",
        description: "Project-based virtual internships across domains.",
        href: "/internships#exploreinternship",
      },
      {
        label: "Duration & tiers",
        description: "15 to 180 day programs, Beginner to Capstone.",
        href: "/internships#internshipstructure",
      },
      {
        label: "How it works",
        description: "From choosing a brief to earning a verifiable certificate.",
        href: "/internships#howitworks",
      },
    ],
  },
  {
    id: "ecosystem",
    label: "Ecosystem",
    items: [
      {
        label: "YAXORA Academy",
        description: "Structured learning to complement project building.",
        href: "/academy",
        badge: "Soon",
      },
      {
        label: "About YAXORA",
        description: "Our mission and principles.",
        href: "/about",
      },
    ],
  },
  {
    id: "support",
    label: "Support",
    items: [
      {
        label: "FAQ",
        description: "Answers on eligibility, evaluation, and fees.",
        href: "/#faq",
      },
      {
        label: "Contact us",
        description: "Reach out with questions about programs or submissions.",
        href: "/#contact",
      },
    ],
  },
];

export function Navbar() {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isSupabaseConfigured()) return;

    const supabase = createClient();
    supabase.auth.getSession().then(({ data }) => {
      setIsLoggedIn(Boolean(data.session?.user));
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsLoggedIn(Boolean(session?.user));
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    }

    function handleClickOutside(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const toggleDropdown = (id: string) => {
    setOpenDropdown((prev) => (prev === id ? null : id));
  };

  const authHref = isLoggedIn ? "/dashboard/profile" : "/login";
  const authLabel = isLoggedIn ? "Profile" : "Sign In";

  return (
    <header className="sticky top-0 z-50 w-full px-4 pt-3 sm:px-6 sm:pt-4">
      <nav
        ref={navRef}
        aria-label="Primary navigation"
        className="relative mx-auto max-w-[1320px]"
      >
        <div className="flex items-center justify-between rounded-full border border-[#E4DED7]/90 bg-white/95 px-4 py-2.5 shadow-[0_12px_36px_-12px_rgba(34,34,34,0.09)] backdrop-blur-md sm:px-7 sm:py-3">
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex shrink-0 items-center rounded-full px-1.5 py-1 transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF7448]"
            aria-label="YAXORA Home"
          >
            <YaxoraLogo className="h-[24px] sm:h-[28px]" />
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden items-center gap-1 lg:flex">
            {NAV_GROUPS.map((group) => {
              const isOpen = openDropdown === group.id;
              return (
                <div key={group.id} className="relative">
                  <button
                    type="button"
                    onClick={() => toggleDropdown(group.id)}
                    aria-expanded={isOpen}
                    aria-controls={`nav-menu-${group.id}`}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF7448]",
                      isOpen
                        ? "bg-[#F6F1EC] text-[#222222]"
                        : "text-[#222222] hover:bg-[#F6F1EC]/70 hover:text-[#FF7448]"
                    )}
                  >
                    <span>{group.label}</span>
                    <ChevronDown
                      className={cn(
                        "h-3.5 w-3.5 text-[#6B655F] transition-transform duration-200",
                        isOpen && "rotate-180 text-[#FF7448]"
                      )}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        id={`nav-menu-${group.id}`}
                        initial={
                          prefersReducedMotion
                            ? { opacity: 1 }
                            : { opacity: 0, y: 8, scale: 0.98 }
                        }
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={
                          prefersReducedMotion
                            ? { opacity: 0 }
                            : { opacity: 0, y: 6, scale: 0.98 }
                        }
                        transition={{ duration: 0.16, ease: "easeOut" }}
                        className="absolute left-1/2 top-full mt-3 w-72 -translate-x-1/2 rounded-2xl border border-[#E4DED7] bg-white p-2 shadow-[0_20px_48px_-12px_rgba(34,34,34,0.14)]"
                      >
                        {group.items.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setOpenDropdown(null)}
                            className="group flex flex-col gap-0.5 rounded-xl px-3.5 py-2.5 transition-colors hover:bg-[#FFF9F6] focus-visible:outline-2 focus-visible:outline-[#FF7448]"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-sm font-medium text-[#222222] transition-colors group-hover:text-[#FF7448]">
                                {item.label}
                              </span>
                              {item.badge && (
                                <span className="rounded-full bg-[#FFE4D8] px-2 py-0.5 text-[11px] font-medium text-[#E85C30]">
                                  {item.badge}
                                </span>
                              )}
                            </div>
                            <span className="text-xs leading-relaxed text-[#6B655F]">
                              {item.description}
                            </span>
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/dashboard"
              title="Open dashboard"
              aria-label="Open dashboard"
              className="group relative inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#FFE4D8] text-[#222222] transition-colors hover:bg-[#FF7448] hover:text-[#222222] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF7448]"
            >
              <LayoutGrid
                className="h-[18px] w-[18px] transition-transform duration-200 group-hover:scale-105"
                aria-hidden="true"
              />
              <span
                role="tooltip"
                className="pointer-events-none absolute top-full right-0 mt-2.5 whitespace-nowrap rounded-lg border border-[#E4DED7] bg-white px-2.5 py-1 text-xs font-medium text-[#222222] opacity-0 shadow-md transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
              >
                Dashboard
              </span>
            </Link>

            <Link
              href="/verify"
              title="Verify a certificate"
              aria-label="Verify a certificate"
              className="group relative inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#E8EFFF] text-[#5468C4] transition-colors hover:bg-[#D3E1FF] hover:text-[#39428F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5468C4]"
            >
              {/* Custom YAXORA rosette ribbon seal emblem */}
              <svg
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="h-[23px] w-[23px] transition-transform duration-300 group-hover:scale-105"
              >
                {/* Ribbon tails */}
                <path
                  d="M8.6 14.9L7.4 21.4L12 19.3L16.6 21.4L15.4 14.9"
                  stroke="currentColor"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Scalloped seal rosette */}
                <path
                  d="M12 2.4l1.65 1.2 2-.2.95 1.85 1.85.95-.2 2 1.2 1.65-1.2 1.65.2 2-1.85.95-.95 1.85-2-.2L12 17.3l-1.65-1.2-2 .2-.95-1.85-1.85-.95.2-2L4.55 9.85l1.2-1.65-.2-2 1.85-.95.95-1.85 2 .2L12 2.4z"
                  fill="#D3E1FF"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
                {/* Crisp coral check */}
                <path
                  d="M9.3 9.9L11.2 11.8L14.8 8.0"
                  stroke="#FF7448"
                  strokeWidth="1.95"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span
                role="tooltip"
                className="pointer-events-none absolute top-full right-0 mt-2.5 whitespace-nowrap rounded-lg border border-[#E4DED7] bg-white px-2.5 py-1 text-xs font-medium text-[#222222] opacity-0 shadow-md transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
              >
                Verify a certificate
              </span>
            </Link>

            {isLoggedIn ? (
              <Link
                href="/dashboard/profile"
                title="Profile & Student ID"
                aria-label="Open profile and student ID card"
                className="group relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E4DED7] bg-[#FFF9F6] text-[#222222] transition-colors hover:border-[#222222] hover:bg-[#222222] hover:text-[#FFF9F6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#222222]"
              >
                <User
                  className="h-[18px] w-[18px] transition-transform duration-200 group-hover:scale-105"
                  aria-hidden="true"
                />
                <span
                  role="tooltip"
                  className="pointer-events-none absolute top-full right-0 mt-2.5 whitespace-nowrap rounded-lg border border-[#E4DED7] bg-white px-2.5 py-1 text-xs font-medium text-[#222222] opacity-0 shadow-md transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                >
                  Profile
                </span>
              </Link>
            ) : (
              <Link
                href="/login"
                className="hidden rounded-full px-4 py-2 text-sm font-medium text-[#222222] transition-colors hover:bg-[#F6F1EC] hover:text-[#FF7448] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF7448] sm:inline-flex"
              >
                Sign In
              </Link>
            )}

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-menu"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E4DED7] bg-[#FFF9F6] text-[#222222] transition-colors hover:bg-[#F6F1EC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF7448] lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-nav-menu"
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: -8, scale: 0.99 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: -6, scale: 0.99 }
              }
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="mt-3 rounded-3xl border border-[#E4DED7] bg-white p-4 shadow-[0_24px_48px_-14px_rgba(34,34,34,0.14)] lg:hidden"
            >
              <div className="space-y-4">
                {NAV_GROUPS.map((group) => (
                  <div key={group.id} className="space-y-1.5">
                    <p className="px-3 text-xs font-semibold uppercase tracking-wider text-[#6B655F]">
                      {group.label}
                    </p>
                    <div className="space-y-1">
                      {group.items.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          className="flex min-h-[44px] items-center justify-between rounded-xl px-3 py-2 text-sm font-medium text-[#222222] transition-colors hover:bg-[#FFF9F6] hover:text-[#FF7448]"
                        >
                          <span>{item.label}</span>
                          {item.badge && (
                            <span className="rounded-full bg-[#FFE4D8] px-2 py-0.5 text-[11px] font-medium text-[#E85C30]">
                              {item.badge}
                            </span>
                          )}
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}

                <div className="space-y-2 border-t border-[#E4DED7] pt-3">
                  {!isLoggedIn && (
                    <Link
                      href="/dashboard"
                      onClick={() => setMobileOpen(false)}
                      className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[#E4DED7] bg-[#FFF9F6] px-5 py-2.5 text-sm font-medium text-[#222222] transition-colors hover:border-[#FF7448]"
                    >
                      <LayoutGrid className="h-4 w-4 text-[#FF7448]" aria-hidden="true" />
                      <span>Dashboard</span>
                    </Link>
                  )}
                  <Link
                    href={authHref}
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[44px] w-full items-center justify-center rounded-full bg-[#FF7448] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#E85C30]"
                  >
                    {authLabel}
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
