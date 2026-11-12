// True when the visitor has asked their OS/browser to reduce motion.
// For use in event handlers; components that render differently should use
// framer-motion's useReducedMotion() hook instead.
export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
