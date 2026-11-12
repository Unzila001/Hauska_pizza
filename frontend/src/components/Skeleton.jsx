import styled, { keyframes } from "styled-components";

const tones = {
  base: "var(--skeleton)",
  soft: "var(--skeleton-soft)",
  strong: "var(--skeleton-strong)",
  image: "var(--skeleton-image)",
  map: "var(--skeleton-map)",
  dark: "var(--ink)",
  blush: "var(--blush)",
  blushStrong: "var(--blush-strong)",
  accent: "var(--accent)",
};

const shimmer = keyframes`
  from {
    transform: translateX(-100%);
  }

  to {
    transform: translateX(100%);
  }
`;

const Base = styled.span.attrs({ "aria-hidden": "true" })`
  position: relative;
  display: block;
  flex: none;
  overflow: hidden;
  background: ${({ $tone }) => tones[$tone] ?? tones.base};
  border-radius: ${({ $radius }) => $radius ?? "var(--radius-pill)"};

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    z-index: 1;
    background: linear-gradient(
      90deg,
      transparent 0%,
      rgba(255, 255, 255, 0.55) 50%,
      transparent 100%
    );
    transform: translateX(-100%);
    animation: ${shimmer} 1.8s ease-in-out infinite;
    animation-delay: ${({ $delay = "0s" }) => $delay};
    opacity: ${({ $shimmer = true }) => ($shimmer ? 1 : 0)};
    pointer-events: none;
    will-change: transform;
  }
`;

export const Bar = styled(Base)`
  width: ${({ $w }) => $w ?? "100%"};
  height: ${({ $h }) => $h ?? "12px"};
`;

export const Box = styled(Base)`
  width: ${({ $w }) => $w ?? "100%"};
  height: ${({ $h }) => $h ?? "auto"};
  min-height: ${({ $minH }) => $minH ?? "0"};
  border-radius: ${({ $radius }) => $radius ?? "var(--radius-lg)"};
`;

export const Circle = styled(Base)`
  width: ${({ $size }) => $size ?? "40px"};
  height: ${({ $size }) => $size ?? "40px"};
  border-radius: 50%;
`;

export const Container = styled.div`
  width: min(100%, calc(var(--container) + (var(--gutter) * 2)));
  margin: 0 auto;
  padding-inline: var(--gutter);
`;
