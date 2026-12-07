import { useEffect } from "react";
import styled from "styled-components";
import { Outlet, useLocation } from "react-router-dom";
import { Header } from "@hauska/Header";
import { Footer } from "@hauska/Footer";

const HeaderSpacer = styled.div`
  height: calc(var(--header-height) + 1px);
`;

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}

export function Layout({ children, headerAction }) {
  return (
    <>
      <ScrollToTop />
      <Header action={headerAction} />
      <HeaderSpacer aria-hidden="true" />
      {children ?? <Outlet />}
      <Footer />
    </>
  );
}
