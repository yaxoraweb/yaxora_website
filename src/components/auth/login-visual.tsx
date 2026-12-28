"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";

const ORBIT_PROPS = {
  cx: 428,
  cy: 462,
  rx: 370,
  ry: 146,
  pathLength: 1000,
  fill: "none",
} as const;

export function LoginVisual() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const stageRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 160, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 160, damping: 20 });

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [7, -7]);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (prefersReducedMotion || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function handleMouseLeave() {
    setHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  }

  return (
    <div className="flex w-full flex-col items-center justify-center">
      <div
        ref={stageRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={handleMouseLeave}
        style={{ perspective: 1100 }}
        className="relative w-full max-w-[560px] cursor-pointer select-none xl:max-w-[600px]"
      >
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : {
                  rotateX,
                  rotateY,
                  transformStyle: "preserve-3d",
                }
          }
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  y: hovered ? -6 : 0,
                  scale: hovered ? 1.025 : 1,
                }
          }
          transition={{ type: "spring", stiffness: 220, damping: 22 }}
          className="relative"
        >
          <Image
            src="/images/login-blueprint-3d.png"
            alt="3D illustration of a student workspace badge, coral and white padlock, folder window, and key emerging from fine blue blueprint lines"
            width={859}
            height={674}
            priority
            className="block h-auto w-full drop-shadow-[0_22px_36px_rgba(84,104,196,0.14)]"
          />

          {/* Orbiting blue & coral streaks aligned to floor ring, masked behind objects */}
          <svg
            viewBox="0 0 859 674"
            preserveAspectRatio="xMidYMid meet"
            aria-hidden="true"
            className="yaxora-orbit-layer pointer-events-none absolute inset-0 h-full w-full"
          >
            <defs>
              <filter
                id="yaxora-login-orbit-soften"
                x="-5%"
                y="-5%"
                width="110%"
                height="110%"
              >
                <feGaussianBlur stdDeviation="2" />
              </filter>
              <mask id="yaxora-login-occlusion-mask">
                <rect width="859" height="674" fill="white" />
                <g fill="black" filter="url(#yaxora-login-orbit-soften)">
                  {/* Student workspace pass badge */}
                  <path d="M248 75 L478 135 L368 532 L152 465 Z" />
                  {/* Padlock body */}
                  <path d="M380 175 L620 205 L638 455 L555 505 L375 455 Z" />
                  {/* Floating coral key */}
                  <path d="M605 405 L725 258 L762 295 L748 352 L642 425 Z" />
                </g>
              </mask>
            </defs>

            <g mask="url(#yaxora-login-occlusion-mask)">
              <ellipse
                {...ORBIT_PROPS}
                stroke="#5468C4"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeDasharray="80 920"
                className="yaxora-orbit-streak"
              />
              <ellipse
                {...ORBIT_PROPS}
                stroke="#5468C4"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeDasharray="0.1 999.9"
                className="yaxora-orbit-dot"
              />
              <ellipse
                {...ORBIT_PROPS}
                stroke="#FF7448"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeDasharray="80 920"
                style={{ animationDelay: "-10s" }}
                className="yaxora-orbit-streak"
              />
              <ellipse
                {...ORBIT_PROPS}
                stroke="#FF7448"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeDasharray="0.1 999.9"
                style={{ animationDelay: "-10s" }}
                className="yaxora-orbit-dot"
              />
            </g>
          </svg>
        </motion.div>
      </div>
    </div>
  );
}
