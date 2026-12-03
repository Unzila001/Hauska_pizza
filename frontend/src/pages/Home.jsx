import styled from "styled-components";
import { BackToTopButton } from "@hauska/BackToTopButton";
import { Hero } from "@hauska/Hero";
import { MenuSection } from "@hauska/MenuSection";
import { Location } from "@hauska/Location";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const Main = styled.main`
  display: flex;
  flex-direction: column;
  gap: 56px;
  padding-top: 18px;

  @media (max-width: 640px) {
    gap: 38px;
    padding-top: 14px;
  }
`;

export function Home() {
  // Get the hask from current URL
  const { hash } = useLocation();

  // Scroll to the restaurant
  useEffect(() => {
    if (hash === "#location" || hash === "#about") {
      document.getElementById(hash.slice(1))?.scrollIntoView({
        behavior: "smooth",
      });
    }
  }, [hash]);

  return (
    <Main aria-busy="true" tabIndex={-1}>
      <Hero />
      <MenuSection />
      <Location />
      <BackToTopButton />
    </Main>
  );
}
