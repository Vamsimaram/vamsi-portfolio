import type Lenis from "lenis";

/**
 * A tiny singleton around the app's Lenis instance so overlays (case study,
 * command palette) can pause smooth-scroll and let a native scroll container
 * take over, then resume it on close.
 */

let instance: Lenis | null = null;

export function setLenis(l: Lenis | null) {
  instance = l;
}

export function stopLenis() {
  instance?.stop();
}

export function startLenis() {
  instance?.start();
}

export function scrollToTop(immediate = false) {
  instance?.scrollTo(0, { immediate });
}
