/** Whether the user asked the system to reduce motion (false where `matchMedia` is missing). */
function prefersReducedMotion(): boolean {
  return (
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false
  );
}

/**
 * Scrolls smoothly to the element with `id` (instantly when reduced motion is preferred), then moves
 * keyboard focus to it without another scroll, so Tab continues from the section (the element needs
 * `tabIndex={-1}`). The URL hash is not changed. Returns false when there is no such element, so the
 * caller can leave the link's default jump in place. Smooth scrolling is per call, not
 * `scroll-behavior` on `html`: that would also animate the router's scroll to the top between `/lab`
 * steps.
 */
export function scrollToSection(id: string): boolean {
  const target = document.getElementById(id);
  if (!target) return false;
  target.scrollIntoView({
    behavior: prefersReducedMotion() ? "auto" : "smooth",
    block: "start",
  });
  target.focus({ preventScroll: true });
  return true;
}
