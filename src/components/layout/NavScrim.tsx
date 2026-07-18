"use client";

/**
 * NavScrim — the premium separation layer beneath the floating nav.
 *
 * A fixed band at the top of the viewport that (a) darkens toward the top so
 * content fades out as it rises, and (b) applies a blur that itself fades out
 * downward — so text and images gently dissolve into a soft blur as they pass
 * under the navigation, which stays on its own crisp layer above.
 */
export function NavScrim() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-[650] h-32">
      {/* progressive blur — strongest at the very top, gone by ~85% down */}
      <div
        className="absolute inset-0"
        style={{
          backdropFilter: "blur(10px)",
          WebkitBackdropFilter: "blur(10px)",
          maskImage:
            "linear-gradient(to bottom, black 0%, black 34%, transparent 90%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, black 0%, black 34%, transparent 90%)",
        }}
      />
      {/* tint that seats content into the bg toward the top */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, var(--bg) 0%, rgba(12,12,14,0.82) 26%, rgba(12,12,14,0.4) 60%, transparent 100%)",
        }}
      />
    </div>
  );
}
