"use client";

import React, { useEffect, useRef } from "react";

interface DitherVeilProps {
  src: string;
  pixelSize?: number;
  inkColor?: string;
  paperColor?: string;
  rimColor?: string;
  revealRadius?: number;
  softness?: number;
  contrast?: number;
  brightness?: number;
  linger?: number;
  clickBurst?: boolean;
  className?: string;
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace("#", "");
  const full =
    clean.length === 3
      ? clean
        .split("")
        .map((c) => c + c)
        .join("")
      : clean;
  const num = parseInt(full, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

/**
 * Zero-allocation 60fps Floyd-Steinberg duotone dither canvas with
 * frame-rate-independent smooth cursor reveal, silky linger decay,
 * and click-burst ripple. Respects prefers-reduced-motion.
 */
export function DitherVeil({
  src,
  pixelSize = 2,
  inkColor = "#120f17",
  paperColor = "#f4f1ea",
  rimColor = "#FF7448",
  revealRadius = 200,
  softness = 0.6,
  contrast = 1.15,
  brightness = 0,
  linger = 1,
  clickBurst = true,
  className = "",
}: DitherVeilProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let rafId = 0;
    let disposed = false;
    let lastTime = performance.now();

    // Reusable offscreen buffers (ZERO allocations inside render loop!)
    let ditheredCanvas: HTMLCanvasElement | null = null;
    let originalCanvas: HTMLCanvasElement | null = null;
    let revealBuffer: HTMLCanvasElement | null = null;
    let revealCtx: CanvasRenderingContext2D | null = null;

    const state = {
      targetX: 0,
      targetY: 0,
      x: 0,
      y: 0,
      active: false,
      radius: 0,
      burstRadius: 0,
      burstAlpha: 0,
      needsRender: true,
    };

    const img = new Image();
    img.crossOrigin = "anonymous";

    function buildBuffers() {
      if (!container || !canvas || !img.complete || img.naturalWidth === 0) return;
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cssW = Math.max(1, Math.floor(rect.width));
      const cssH = Math.max(1, Math.floor(rect.height));
      const w = Math.max(1, Math.floor(cssW * dpr));
      const h = Math.max(1, Math.floor(cssH * dpr));

      canvas.width = w;
      canvas.height = h;

      // 1. Cover-fit original full-color illustration buffer
      const orig = document.createElement("canvas");
      orig.width = w;
      orig.height = h;
      const octx = orig.getContext("2d");
      if (!octx) return;
      const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight);
      const dw = img.naturalWidth * scale;
      const dh = img.naturalHeight * scale;
      octx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
      originalCanvas = orig;

      // 2. Floyd-Steinberg duotone dither buffer
      const cell = Math.max(1, pixelSize * dpr);
      const smallW = Math.max(1, Math.floor(w / cell));
      const smallH = Math.max(1, Math.floor(h / cell));
      const small = document.createElement("canvas");
      small.width = smallW;
      small.height = smallH;
      const sctx = small.getContext("2d");
      if (!sctx) return;
      sctx.drawImage(orig, 0, 0, smallW, smallH);

      const imgData = sctx.getImageData(0, 0, smallW, smallH);
      const data = imgData.data;
      const lum = new Float32Array(smallW * smallH);

      for (let i = 0; i < smallW * smallH; i++) {
        const idx = i * 4;
        let v = (0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2]) / 255;
        v = (v - 0.5) * contrast + 0.5 + brightness;
        lum[i] = v < 0 ? 0 : v > 1 ? 1 : v;
      }

      const [ir, ig, ib] = hexToRgb(inkColor);
      const [pr, pg, pb] = hexToRgb(paperColor);

      for (let y = 0; y < smallH; y++) {
        const row = y * smallW;
        for (let x = 0; x < smallW; x++) {
          const i = row + x;
          const oldVal = lum[i];
          const newVal = oldVal >= 0.5 ? 1 : 0;
          const err = oldVal - newVal;

          if (x + 1 < smallW) lum[i + 1] += err * 0.4375;
          if (y + 1 < smallH) {
            const nextRow = i + smallW;
            if (x > 0) lum[nextRow - 1] += err * 0.1875;
            lum[nextRow] += err * 0.3125;
            if (x + 1 < smallW) lum[nextRow + 1] += err * 0.0625;
          }

          const o = i * 4;
          if (newVal === 0) {
            data[o] = ir;
            data[o + 1] = ig;
            data[o + 2] = ib;
          } else {
            data[o] = pr;
            data[o + 1] = pg;
            data[o + 2] = pb;
          }
          data[o + 3] = 255;
        }
      }

      sctx.putImageData(imgData, 0, 0);

      const dith = document.createElement("canvas");
      dith.width = w;
      dith.height = h;
      const dctx = dith.getContext("2d");
      if (!dctx) return;
      dctx.imageSmoothingEnabled = false;
      dctx.drawImage(small, 0, 0, w, h);
      ditheredCanvas = dith;

      // 3. Single reusable reveal mask canvas (zero allocations per frame!)
      const rev = document.createElement("canvas");
      rev.width = w;
      rev.height = h;
      revealBuffer = rev;
      revealCtx = rev.getContext("2d");

      state.targetX = w / 2;
      state.targetY = h / 2;
      state.x = w / 2;
      state.y = h / 2;
      state.needsRender = true;
      renderFrame();
    }

    function renderFrame() {
      if (disposed || !ctx || !canvas || !ditheredCanvas || !originalCanvas) return;
      const w = canvas.width;
      const h = canvas.height;
      const effR = Math.max(state.radius, state.burstRadius);

      ctx.drawImage(ditheredCanvas, 0, 0);

      if (effR > 1 && revealBuffer && revealCtx) {
        const innerR = Math.max(0, effR * (1 - Math.min(0.95, Math.max(0.05, softness))));
        revealCtx.globalCompositeOperation = "source-over";
        revealCtx.clearRect(0, 0, w, h);
        revealCtx.drawImage(originalCanvas, 0, 0);

        revealCtx.globalCompositeOperation = "destination-in";
        const grad = revealCtx.createRadialGradient(state.x, state.y, innerR, state.x, state.y, effR);
        grad.addColorStop(0, "rgba(0,0,0,1)");
        grad.addColorStop(1, "rgba(0,0,0,0)");
        revealCtx.fillStyle = grad;
        revealCtx.fillRect(0, 0, w, h);

        ctx.drawImage(revealBuffer, 0, 0);

        if (state.burstAlpha > 0.02) {
          ctx.save();
          ctx.beginPath();
          ctx.arc(state.x, state.y, effR * 0.9, 0, Math.PI * 2);
          ctx.strokeStyle = rimColor;
          ctx.globalAlpha = state.burstAlpha;
          ctx.lineWidth = 2;
          ctx.stroke();
          ctx.restore();
        }
      }
    }

    function tick(now: number) {
      if (disposed) return;
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetR = state.active ? revealRadius * dpr : 0;

      // Exponential frame-rate-independent smoothing (silky at 60Hz, 120Hz, 144Hz)
      const posFactor = 1 - Math.exp(-16 * dt);
      const openRate = state.active ? 10 : Math.max(1.2, 3.2 / Math.max(0.2, linger));
      const rFactor = 1 - Math.exp(-openRate * dt);

      const dx = state.targetX - state.x;
      const dy = state.targetY - state.y;
      if (Math.abs(dx) > 0.2 || Math.abs(dy) > 0.2) {
        state.x += dx * posFactor;
        state.y += dy * posFactor;
        state.needsRender = true;
      }

      const dr = targetR - state.radius;
      if (Math.abs(dr) > 0.4) {
        state.radius += dr * rFactor;
        state.needsRender = true;
      } else if (!state.active && state.radius > 0) {
        state.radius = 0;
        state.needsRender = true;
      }

      if (state.burstRadius > 1) {
        state.burstRadius *= Math.exp(-4.2 * dt);
        state.burstAlpha *= Math.exp(-5.0 * dt);
        state.needsRender = true;
      } else if (state.burstRadius > 0) {
        state.burstRadius = 0;
        state.burstAlpha = 0;
        state.needsRender = true;
      }

      if (state.needsRender) {
        state.needsRender = false;
        renderFrame();
      }

      rafId = requestAnimationFrame(tick);
    }

    img.onload = () => {
      if (!disposed) {
        buildBuffers();
        if (!prefersReduced) {
          lastTime = performance.now();
          rafId = requestAnimationFrame(tick);
        }
      }
    };
    img.src = src;

    const ro = new ResizeObserver(() => buildBuffers());
    ro.observe(container);

    const toBufferCoords = (e: PointerEvent | MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const sx = canvas.width / Math.max(1, rect.width);
      const sy = canvas.height / Math.max(1, rect.height);
      return {
        x: (e.clientX - rect.left) * sx,
        y: (e.clientY - rect.top) * sy,
      };
    };

    const onMove = (e: PointerEvent) => {
      if (prefersReduced) return;
      const pt = toBufferCoords(e);
      if (!state.active) {
        state.x = pt.x;
        state.y = pt.y;
      }
      state.targetX = pt.x;
      state.targetY = pt.y;
      state.active = true;
      state.needsRender = true;
    };

    const onLeave = () => {
      state.active = false;
      state.needsRender = true;
    };

    const onClick = (e: MouseEvent) => {
      if (!clickBurst || prefersReduced) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const pt = toBufferCoords(e);
      state.x = pt.x;
      state.y = pt.y;
      state.targetX = pt.x;
      state.targetY = pt.y;
      state.burstRadius = revealRadius * dpr * 1.9;
      state.burstAlpha = 0.65;
      state.needsRender = true;
    };

    container.addEventListener("pointermove", onMove, { passive: true });
    container.addEventListener("pointerleave", onLeave, { passive: true });
    container.addEventListener("click", onClick);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      ro.disconnect();
      container.removeEventListener("pointermove", onMove);
      container.removeEventListener("pointerleave", onLeave);
      container.removeEventListener("click", onClick);
    };
  }, [src, pixelSize, inkColor, paperColor, rimColor, revealRadius, softness, contrast, brightness, linger, clickBurst]);

  return (
    <div ref={containerRef} className={`relative h-full w-full overflow-hidden ${className}`}>
      <canvas ref={canvasRef} className="block h-full w-full" aria-hidden="true" />
    </div>
  );
}
