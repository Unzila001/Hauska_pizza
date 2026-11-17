import styled from "styled-components";
import { Link } from "react-router-dom";
import { Container } from "@hauska/Skeleton";

const HeaderBar = styled.header`
  border-bottom: 1px solid var(--line);
  background: var(--bg);
`;

const Inner = styled(Container)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 28px;
  min-height: 92px;
  padding-block: 20px;

  @media (max-width: 900px) {
    gap: 20px;
  }

  @media (max-width: 420px) {
    gap: 12px;
    min-height: 76px;
    padding-block: 14px;
  }
`;

const Brand = styled.div`
  display: flex;
  align-items: center;
  gap: 30px;
  min-width: 0;
`;

// Container for our text-based Hauska Pizza logo.
// Using text instead of an image....
const Logo = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;

  /* dark black color */
  color: var(--ink);

  /* Lines close together */
  line-height: 1;
`;

// Main brand name - "hauska"
const LogoName = styled.span`
  font-size: 28px;
  font-weight: 700;
  letter-spacing: -1.5px;
`;

// Small word "PIZZA" underneath the brand name
const LogoSubtitle = styled.span`
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 3px;
  margin-top: 3px;
`;

const Tagline = styled.p`
  margin: 0;
  font-size: 13px;
  line-height: 1.4;
  font-weight: 400;
  color: var(--muted);
  white-space: nowrap;

  @media (max-width: 900px) {
    display: none;
  }
`;

const Actions = styled.nav`
  display: flex;
  align-items: center;
  gap: 10px;

  @media (max-width: 420px) {
    gap: 6px;
  }
`;

const BaseButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 0;
  border-radius: var(--radius-pill);
  font-size: 13px;
  font-weight: 600;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  transition:
    background-color 160ms ease,
    transform 160ms ease;

  &:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 3px;
  }

  &:active {
    transform: translateY(1px);
  }
`;

const SignIn = styled(BaseButton)`
  padding: 12px 14px;
  color: var(--ink);
  background: transparent;

  &:hover {
    background: var(--surface-soft);
  }

  @media (max-width: 760px) {
    display: none;
  }
`;

const Register = styled(BaseButton)`
  height: 42px;
  padding: 0 22px;
  color: #fff;
  background: var(--ink);

  &:hover {
    background: #2b2521;
  }

  @media (max-width: 640px) {
    height: 38px;
    padding: 0 18px;
  }

  @media (max-width: 420px) {
    height: 36px;
    padding: 0 14px;
  }
`;

const Cart = styled(BaseButton)`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  height: 42px;
  padding: 0 20px;
  color: #fff;
  background: var(--accent);

  &:hover {
    background: #d93a5c;
  }

  @media (max-width: 640px) {
    height: 38px;
    padding: 0 16px;
  }

  @media (max-width: 420px) {
    height: 36px;
    padding: 0 13px;
    gap: 6px;
  }
`;

const CartLabelFull = styled.span`
  @media (max-width: 560px) {
    display: none;
  }
`;

const CartLabelShort = styled.span`
  display: none;

  @media (max-width: 560px) {
    display: inline;
  }
`;

const CartCount = styled.span`
  font-weight: 700;
`;

export function Header() {
  return (
    <HeaderBar>
      <Inner>
        <Brand>
          {/* Clicking the logo takes customer back to the homapage */}
          <Link
            to="/"
            aria-label="Hauska Pizza homepage"
            style={{ textDecoration: "none" }}
          >
            <Logo>
              <LogoName>hauska</LogoName>
              <LogoSubtitle>PIZZA</LogoSubtitle>
            </Logo>
          </Link>
          <Tagline>Good pizza. Good mood.</Tagline>
        </Brand>

        <Actions aria-label="Account and cart">
          <SignIn as={Link} to="/login">
            Sign in
          </SignIn>
          <Register as={Link} to="/register">
            Register
          </Register>
          <Cart type="button" aria-label="Shopping cart, 0 items">
            <span>
              <CartLabelFull>Shopping cart</CartLabelFull>
              <CartLabelShort>Cart</CartLabelShort>
            </span>
            <CartCount>0</CartCount>
          </Cart>
        </Actions>
      </Inner>
    </HeaderBar>
  );
}
