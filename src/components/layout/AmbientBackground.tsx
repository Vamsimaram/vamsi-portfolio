"use client";

import { useEffect, useRef } from "react";

/**
 * AmbientBackground — five quiet layers that keep the screen alive
 * without ever becoming the focus.
 *
 *   1. Matte charcoal base
 *   2. Paper-grain texture
 *   3. A slow-moving radial light
 *   4. Very subtle architectural grid lines
 *   5. A cursor-responsive light that moves only a few pixels
 *
 * No particles, stars, matrix, scanlines, or radar.
 */
export function AmbientBackground() {
  const lightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const el = lightRef.current;
    if (!el) return;

    let tx = 0.5;
    let ty = 0.4;
    let x = tx;
    let y = ty;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      tx = e.clientX / window.innerWidth;
      ty = e.clientY / window.innerHeight;
    };

    const loop = () => {
      // move only a few pixels — the light "leans" toward the cursor
      x += (tx - x) * 0.04;
      y += (ty - y) * 0.04;
      const dx = (x - 0.5) * 40; // max ~20px each way
      const dy = (y - 0.5) * 40;
      el.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* 1 · matte charcoal base */}
      <div className="absolute inset-0" style={{ background: "var(--bg)" }} />

      {/* 3 · slow-moving radial light */}
      <div
        className="absolute left-1/2 top-0 h-[120vh] w-[120vw] -translate-x-1/2"
        style={{
          background:
            "radial-gradient(closest-side, rgba(198,106,60,0.10), rgba(198,106,60,0.03) 45%, transparent 70%)",
          animation: "ambient-drift 26s ease-in-out infinite",
          willChange: "transform",
        }}
      />
      <div
        className="absolute bottom-[-30vh] right-[-10vw] h-[90vh] w-[90vw]"
        style={{
          background:
            "radial-gradient(closest-side, rgba(92,154,124,0.06), transparent 70%)",
          animation: "ambient-drift 34s ease-in-out infinite",
          animationDelay: "-12s",
          willChange: "transform",
        }}
      />

      {/* 5 · cursor-responsive light (moves only a few px) */}
      <div
        ref={lightRef}
        className="absolute left-1/2 top-1/3 h-[70vh] w-[70vh] -translate-x-1/2 -translate-y-1/2"
        style={{
          background:
            "radial-gradient(closest-side, rgba(243,238,228,0.05), transparent 70%)",
          willChange: "transform",
        }}
      />

      {/* 4 · subtle architectural grid */}
      <div
        className="absolute inset-0 opacity-[0.4]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(243,238,228,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(243,238,228,0.025) 1px, transparent 1px)",
          backgroundSize: "88px 88px",
          maskImage:
            "radial-gradient(ellipse 90% 80% at 50% 30%, black 40%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 90% 80% at 50% 30%, black 40%, transparent 100%)",
        }}
      />

      {/* 2 · paper grain */}
      <div
        className="absolute inset-0 opacity-[0.05] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          backgroundSize: "200px 200px",
        }}
      />

      {/* top + bottom vignette to seat content */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(12,12,14,0.6) 0%, transparent 18%, transparent 82%, rgba(12,12,14,0.85) 100%)",
        }}
      />
    </div>
  );
}
