import { animate } from "motion";

export const CART_BUMP_EVENT = "hauska:cart-bump";

export function bumpCart() {
  window.dispatchEvent(new CustomEvent(CART_BUMP_EVENT));
}

export function animateJelly(element) {
  if (
    !element ||
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
  ) {
    return null;
  }

  return animate(
    element,
    {
      scaleX: [1, 1.16, 0.92, 1.06, 0.98, 1],
      scaleY: [1, 0.84, 1.08, 0.94, 1.02, 1],
    },
    { duration: 0.52, ease: "easeInOut" },
  );
}
