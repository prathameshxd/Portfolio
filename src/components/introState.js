export const SEEN_KEY = 'introSeen';

// TESTING ONLY: plays the intro on every load. Set to false before going live
// so it plays once per visit.
const ALWAYS_PLAY_INTRO = false;

/* The intro plays once per browser session, and never for reduced motion. */
export function shouldPlayIntro() {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  if (ALWAYS_PLAY_INTRO) return true;
  try {
    return !sessionStorage.getItem(SEEN_KEY);
  } catch {
    return true;
  }
}
