import styled from "styled-components";
import { Link, useLocation } from "react-router-dom";

const Page = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100svh;
  background: var(--bg);
`;

const Main = styled.main`
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 30px;
  padding: 48px 20px 24px;

  @media (max-width: 600px) {
    gap: 24px;
    padding: 28px 16px 20px;
  }
`;

const Card = styled.section`
  width: 100%;
  max-width: 480px;
  padding: 34px 80px 28px;
  border: 1px solid var(--line);
  border-radius: 4px;
  background: var(--surface);
  box-shadow: 0 12px 40px rgba(22, 18, 15, 0.03);

  @media (max-width: 600px) {
    max-width: 100%;
    padding: 28px 24px 26px;
    border-radius: 6px;
  }
`;

const Inner = styled.div`
  width: 100%;
  max-width: 322px;
  margin: 0 auto;
`;

const Title = styled.h1`
  margin: 0 0 34px;
  text-align: center;
  font-size: 24px;
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: -0.02em;
  color: var(--ink);

  @media (max-width: 600px) {
    margin-bottom: 28px;
    font-size: 22px;
  }
`;

const BackLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 13px;
  line-height: 1.4;
  color: var(--muted);
  transition: color 160ms ease;

  &:hover {
    color: var(--ink);
  }

  &:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 4px;
    border-radius: 2px;
  }
`;

const Footer = styled.footer`
  padding: 0 20px 28px;
`;

const Copyright = styled.p`
  margin: 0;
  text-align: center;
  font-size: 12px;
  line-height: 1.5;
  color: var(--muted);
`;

export function AuthShell({ title, children }) {
  const { state } = useLocation();
  const fromCheckout = state?.returnTo === "/checkout";

  return (
    <Page>
      <Main>
        <Card aria-labelledby="auth-title">
          <Inner>
            <Title id="auth-title">{title}</Title>
            {children}
          </Inner>
        </Card>

        <BackLink to={fromCheckout ? "/checkout" : "/"}>
          <span aria-hidden="true">&larr;</span>
          {fromCheckout ? "Back to checkout" : "Back to home"}
        </BackLink>
      </Main>

      <Footer>
        <Copyright>&copy; 2026 HauskaPizza, All rights reserved</Copyright>
      </Footer>
    </Page>
  );
}
