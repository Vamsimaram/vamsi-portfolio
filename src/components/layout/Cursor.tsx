"use client";

import { useEffect, useRef } from "react";

/**
 * Cursor — a soft copper glow that trails the pointer.
 *
 * • Gentle magnetic lerp toward the pointer.
 * • Grows and warms over interactive elements.
 * • Shows a context label when an element sets `data-cursor="Label"`.
 *
 * No coordinates, velocity, or debug text. Desktop + fine pointer only.
 */
export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    const dot = dotRef.current;
    const label = labelRef.current;
    if (!dot || !label) return;

    let tx = window.innerWidth / 2;
    let ty = window.innerHeight / 2;
    let x = tx;
    let y = ty;
    let scale = 1;
    let targetScale = 1;
    let labelText = "";
    let raf = 0;
    let seen = false;

    const show = (v: boolean) => {
      dot.style.opacity = v ? "1" : "0";
      if (!v) label.style.opacity = "0";
    };

    const findContext = (t: EventTarget | null): { active: boolean; label: string } => {
      if (!(t instanceof Element)) return { active: false, label: "" };
      const labeled = t.closest<HTMLElement>("[data-cursor]");
      if (labeled) return { active: true, label: labeled.dataset.cursor || "" };
      const interactive = t.closest('a, button, [role="button"], input, textarea, select');
      return { active: !!interactive, label: "" };
    };

    const applyContext = (t: EventTarget | null) => {
      const ctx = findContext(t);
      targetScale = ctx.active ? 2.6 : 1;
      if (ctx.label) {
        if (ctx.label !== labelText) {
          label.textContent = ctx.label;
          labelText = ctx.label;
        }
        label.style.opacity = "1";
      } else {
        label.style.opacity = "0";
        labelText = "";
      }
    };

    const onMove = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!seen) {
        seen = true;
        show(true);
      }
      applyContext(e.target);
    };
    // Re-evaluate context when layers open/close under a stationary pointer.
    const onOver = (e: Event) => applyContext(e.target);
    const onWindowLeave = () => show(false);
    const onWindowEnter = () => show(true);

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    document.documentElement.addEventListener("mouseleave", onWindowLeave);
    document.documentElement.addEventListener("mouseenter", onWindowEnter);

    const loop = () => {
      x += (tx - x) * 0.2;
      y += (ty - y) * 0.2;
      scale += (targetScale - scale) * 0.16;
      dot.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${scale})`;
      label.style.transform = `translate3d(${x}px, ${y}px, 0) translate(14px, 14px)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      document.documentElement.removeEventListener("mouseleave", onWindowLeave);
      document.documentElement.removeEventListener("mouseenter", onWindowEnter);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[1300] h-3 w-3 rounded-full opacity-0"
        style={{
          background:
            "radial-gradient(circle, rgba(220,138,92,0.9) 0%, rgba(198,106,60,0.35) 55%, transparent 75%)",
          mixBlendMode: "screen",
          transition: "opacity 0.6s var(--ease)",
          willChange: "transform",
        }}
      />
      <div
        ref={labelRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[1301] rounded-full px-2.5 py-1 opacity-0"
        style={{
          background: "var(--text)",
          color: "#141416",
          fontFamily: "var(--font-inter), sans-serif",
          fontSize: "11px",
          fontWeight: 600,
          letterSpacing: "-0.01em",
          whiteSpace: "nowrap",
          transition: "opacity 0.35s var(--ease)",
          willChange: "transform",
        }}
      />
    </>
  );
}
