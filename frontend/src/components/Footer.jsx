import styled from "styled-components";
import { Link } from "react-router-dom";
import LogoImage from "../assets/logo.png";
import { Container } from "@hauska/Skeleton";

const FooterBar = styled.footer`
  margin-top: 64px;
  border-top: 1px solid var(--line);

  @media (max-width: 640px) {
    margin-top: 46px;
  }
`;

const Top = styled(Container)`
  display: grid;
  grid-template-columns: 1.5fr repeat(3, 1fr);
  gap: 40px;
  padding-block: 52px 44px;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, 1fr);
    row-gap: 38px;
    padding-block: 42px 36px;
  }

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
    gap: 30px;
    padding-block: 36px 30px;
  }
`;

const Brand = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
`;

const Logo = styled.img`
  width: 110px;
  height: auto;

  @media (max-width: 520px) {
    width: 96px;
  }
`;

const Tagline = styled.p`
  margin: 0;
  font-size: 13px;
  line-height: 1.5;
  color: var(--muted);
`;

const Column = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 11px;
`;

const ColumnTitle = styled.h2`
  margin: 0 0 5px;
  font-family: inherit;
  font-size: 13px;
  font-weight: 600;
  line-height: 1.4;
  color: var(--ink);
`;

const FooterLink = styled(Link)`
  font-size: 13px;
  line-height: 1.5;
  color: var(--muted);
  transition: color 160ms ease;

  &:hover {
    color: var(--accent);
  }

  &:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 3px;
    border-radius: 2px;
  }
`;

const Socials = styled.div`
  display: flex;
  gap: 9px;
  margin-top: 2px;
`;

const SocialLink = styled.a`
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border: 1px solid var(--line);
  border-radius: 50%;
  color: var(--ink);
  background: var(--surface);
  transition:
    color 160ms ease,
    background-color 160ms ease,
    border-color 160ms ease;

  &:hover {
    color: var(--accent);
    background: var(--blush);
    border-color: transparent;
  }

  &:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 3px;
  }
`;

const Bottom = styled(Container)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding-block: 20px 14px;
  border-top: 1px solid var(--line);

  @media (max-width: 640px) {
    align-items: flex-start;
    flex-direction: column;
    gap: 14px;
  }
`;

const Copyright = styled.p`
  margin: 0;
  font-size: 12px;
  line-height: 1.5;
  color: var(--muted);
`;

const Legal = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 25px;
`;

const LegalLink = styled(Link)`
  font-size: 12px;
  line-height: 1.5;
  color: var(--muted);
  transition: color 160ms ease;

  &:hover {
    color: var(--accent);
  }

  &:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 3px;
    border-radius: 2px;
  }
`;

const Attribution = styled(Container)`
  display: flex;
  justify-content: flex-end;
  padding-bottom: 22px;

  @media (max-width: 640px) {
    justify-content: flex-start;
  }
`;

const AttributionLink = styled.a`
  font-size: 11px;
  line-height: 1.5;
  color: var(--muted);
  text-decoration: underline;
  text-decoration-color: var(--skeleton-strong);
  text-underline-offset: 3px;
  transition:
    color 160ms ease,
    text-decoration-color 160ms ease;

  &:hover {
    color: var(--accent);
    text-decoration-color: var(--accent);
  }

  &:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 3px;
    border-radius: 2px;
  }
`;

function InstagramIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      aria-hidden="true"
    >
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M13.5 21v-7h2.4l.4-2.8h-2.8V9.4c0-.8.2-1.4 1.4-1.4h1.5V5.5c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2H8v2.8h2.5v7h3Z" />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12.53.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.5.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.08-.14 1.62.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07Z" />
    </svg>
  );
}

export function Footer() {
  return (
    <FooterBar>
      <Top>
        <Brand>
          <Link to="/" aria-label="Hauska Pizza homepage">
            <Logo src={LogoImage} alt="Hauska Pizza" />
          </Link>
          <Tagline>Good pizza. Good mood.</Tagline>
        </Brand>

        <Column>
          <ColumnTitle>Explore</ColumnTitle>
          <FooterLink to="/menu">Our menu</FooterLink>
          <FooterLink to="/about">About Hauska</FooterLink>
        </Column>

        <Column>
          <ColumnTitle>Get in touch</ColumnTitle>
          <FooterLink to="/find-us">Find us</FooterLink>
          <FooterLink to="/allergens">
            Allergens &amp; dietary info
          </FooterLink>
        </Column>

        <Column>
          <ColumnTitle>Follow the good stuff</ColumnTitle>
          <Socials>
            <SocialLink
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Hauska Pizza on Instagram"
            >
              <InstagramIcon />
            </SocialLink>
            <SocialLink
              href="https://www.facebook.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Hauska Pizza on Facebook"
            >
              <FacebookIcon />
            </SocialLink>
            <SocialLink
              href="https://www.tiktok.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Hauska Pizza on TikTok"
            >
              <TikTokIcon />
            </SocialLink>
          </Socials>
        </Column>
      </Top>

      <Bottom>
        <Copyright>&copy; 2026 HauskaPizza, All rights reserved.</Copyright>
        <Legal>
          <LegalLink to="/privacy">Privacy policy</LegalLink>
          <LegalLink to="/terms">Terms &amp; conditions</LegalLink>
        </Legal>
      </Bottom>

      <Attribution>
        <AttributionLink
          href="https://leafletjs.com/"
          target="_blank"
          rel="noreferrer"
        >
          Leaflet - a JavaScript library for interactive maps
        </AttributionLink>
      </Attribution>
    </FooterBar>
  );
}
