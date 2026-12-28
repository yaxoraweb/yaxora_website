"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { YaxoraLogo } from "@/components/yaxora-logo";
import {
  FOOTER_CONNECT_LINKS,
  FOOTER_COPYRIGHT,
  FOOTER_NAVIGATION_LINKS,
  FOOTER_POLICY_LINKS,
  FOOTER_TAGLINE,
} from "@/content/footer";

export function Footer() {
  const prefersReducedMotion = useReducedMotion();
  const visibleConnectLinks = FOOTER_CONNECT_LINKS.filter(
    (item) => Boolean(item.href && item.label)
  );

  return (
    <footer className="relative overflow-hidden bg-[#F6F1EC] pt-16 text-[#222222] lg:pt-20">
      <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6">
        {/* Link Columns + Right Tagline Block */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:flex lg:flex-row lg:items-start lg:justify-between lg:gap-12">
          <nav aria-label="Footer navigation">
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#6B655F]">
              Navigation
            </p>
            <ul className="mt-4 space-y-1">
              {FOOTER_NAVIGATION_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-[44px] items-center text-[18px] font-medium leading-[1.9] text-[#222222] underline-offset-4 transition-colors hover:text-[#FF7448] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF7448] lg:min-h-0"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Policies">
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#6B655F]">
              Policies
            </p>
            <ul className="mt-4 space-y-1">
              {FOOTER_POLICY_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-[44px] items-center text-[18px] font-medium leading-[1.9] text-[#222222] underline-offset-4 transition-colors hover:text-[#FF7448] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF7448] lg:min-h-0"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {visibleConnectLinks.length > 0 && (
            <nav aria-label="Contact">
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#6B655F]">
                Contact
              </p>
              <ul className="mt-4 space-y-1">
                {visibleConnectLinks.map((item) => {
                  const isExternal = item.href.startsWith("http");
                  return (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noopener noreferrer" : undefined}
                        className="inline-flex min-h-[44px] items-center text-[18px] font-medium leading-[1.9] text-[#222222] underline-offset-4 transition-colors hover:text-[#FF7448] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF7448] lg:min-h-0"
                      >
                        {item.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          )}

          {/* Right-side ecosystem tagline block */}
          <div className="col-span-2 max-w-[320px] lg:ml-auto">
            <p className="text-[18px] font-medium leading-[1.4] text-[#222222]">
              {FOOTER_TAGLINE.headline}
            </p>
            <p className="mt-2.5 text-[15px] font-normal leading-[1.6] text-[#6B655F]">
              {FOOTER_TAGLINE.description}
            </p>
          </div>
        </div>

        {/* 4. Copyright Line */}
        <div className="mt-12 text-center text-[14px] font-normal text-[#6B655F] lg:text-right">
          <p>{FOOTER_COPYRIGHT}</p>
        </div>

        {/* 5. Giant Clipped Wordmark */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.65, ease: [0.22, 1, 0.36, 1] }
          }
          className="mt-8 sm:mt-10"
        >
          <span className="sr-only">YAXORA</span>
          <div aria-hidden="true" className="-mb-[5.5%] select-none">
            <YaxoraLogo className="h-auto w-full text-[#222222]" />
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
