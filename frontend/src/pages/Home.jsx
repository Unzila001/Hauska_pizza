import styled from "styled-components";
import { Hero } from "@hauska/Hero";
import { MenuSection } from "@hauska/MenuSection";
import { PromoBanner } from "@hauska/PromoBanner";
import { Location } from "@hauska/Location";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { About } from "@hauska/About";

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
    <Main aria-busy="true">
      <span className="sr-only" role="status">
        Homepage content is loading
      </span>
      <Hero />
      <MenuSection />
      <About />
      <PromoBanner />
      <Location />
    </Main>
  );
}
