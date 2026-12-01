import styled from "styled-components";
import { useEffect, useRef } from "react";
import { observer } from "mobx-react-lite";
import { Link } from "react-router-dom";
import { Container } from "@hauska/Skeleton";
import { state } from "@hauska/state";
import { animateJelly, CART_BUMP_EVENT } from "@hauska/utils/cartAnimation";
import { CartIcon, UserIcon } from "@hauska/icons";

const HeaderBar = styled.header`
  position: fixed;
  top: 0;
  right: 0;
  left: 0;
  z-index: 100;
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

const FilledAction = styled(BaseButton)`
  height: 42px;
  gap: 7px;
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
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  padding: 0;
  color: #fff;
  background: var(--accent);

  &:hover {
    background: var(--accent-hover);
  }

  @media (max-width: 640px) {
    width: 38px;
    height: 38px;
  }

  @media (max-width: 420px) {
    width: 36px;
    height: 36px;
  }
`;

const CartBadge = styled.span`
  position: absolute;
  top: -5px;
  right: -5px;
  display: grid;
  place-items: center;
  min-width: 18px;
  height: 18px;
  padding: 0 4px;
  border-radius: 999px;
  background: var(--ink);
  color: #fff;
  font-size: 10px;
  font-weight: 700;
  line-height: 1;
`;

const CartMotion = styled.div`
  display: inline-flex;
  border-radius: 50%;
  transform-origin: center;
  will-change: transform;
`;

export const Header = observer(function Header() {
  const count = state.cart.itemCount;
  const badgeText = count > 99 ? "99+" : count; // damn, imagine 99 pizzas
  const cartMotionRef = useRef(null);
  const bumpAnimationRef = useRef(null);

  useEffect(() => {
    const element = cartMotionRef.current;
    if (!element) return undefined;

    const bump = () => {
      if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
        return;
      }

      bumpAnimationRef.current?.stop();
      bumpAnimationRef.current = animateJelly(element);
    };

    window.addEventListener(CART_BUMP_EVENT, bump);

    return () => {
      window.removeEventListener(CART_BUMP_EVENT, bump);
      bumpAnimationRef.current?.stop();
    };
  }, []);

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
          <Tagline>Good pizza. Good mood</Tagline>
        </Brand>

        <Actions aria-label="Account and cart">
          {state.auth.isAuthenticated ? (
            <FilledAction as={Link} to="/profile" aria-label="Open profile">
              <UserIcon size={16} />
              Profile
            </FilledAction>
          ) : (
            <>
              <SignIn as={Link} to="/login">
                Sign in
              </SignIn>
              <FilledAction as={Link} to="/register">
                Register
              </FilledAction>
            </>
          )}
          <CartMotion ref={cartMotionRef}>
            <Cart
              as={Link}
              to="/cart"
              title="Shopping cart"
              aria-label={`Shopping cart, ${count} ${count === 1 ? "item" : "items"}`}
            >
              <CartIcon />
              {count > 0 && (
                <CartBadge aria-hidden="true">{badgeText}</CartBadge>
              )}
            </Cart>
          </CartMotion>
        </Actions>
      </Inner>
    </HeaderBar>
  );
});
