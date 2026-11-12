import styled from "styled-components";
import { Hero } from "@hauska/Hero";
import { MenuSection } from "@hauska/MenuSection";
import { PromoBanner } from "@hauska/PromoBanner";
import { Location } from "@hauska/Location";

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
  return (
    <Main aria-busy="true">
      <span className="sr-only" role="status">
        Homepage content is loading
      </span>
      <Hero />
      <MenuSection />
      <PromoBanner />
      <Location />
    </Main>
  );
}
