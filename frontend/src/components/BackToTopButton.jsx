import { useSyncExternalStore } from "react";
import styled from "styled-components";
import { ChevronIcon } from "@hauska/icons";

const Button = styled.button`
  position: fixed;
  right: max(var(--gutter), env(safe-area-inset-right, 0px));
  bottom: max(var(--gutter), env(safe-area-inset-bottom, 0px));
  z-index: 20;
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  color: #fff;
  background: var(--accent);
  box-shadow: 0 6px 20px rgba(22, 18, 15, 0.2);

  &:hover {
    background: var(--accent-hover);
  }

  &:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 3px;
  }

  svg {
    transform: rotate(-90deg);
  }
`;

function subscribeToScroll(onScroll) {
  window.addEventListener("scroll", onScroll, { passive: true });
  return () => window.removeEventListener("scroll", onScroll);
}

function isPageScrolled() {
  return window.scrollY > 0;
}

function scrollToTop(event) {
  event.currentTarget.closest("main")?.focus({ preventScroll: true });
  window.scrollTo({ top: 0 });
}

export function BackToTopButton() {
  const isVisible = useSyncExternalStore(subscribeToScroll, isPageScrolled);

  if (!isVisible) return null;

  return (
    <Button type="button" aria-label="Back to top" onClick={scrollToTop}>
      <ChevronIcon size={22} />
    </Button>
  );
}
