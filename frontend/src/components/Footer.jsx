import styled from "styled-components";
import { Link } from "react-router-dom";
import { Container } from "@hauska/Skeleton";
import { FacebookIcon, InstagramIcon, TikTokIcon } from "@hauska/icons";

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

const Logo = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  color: var(--ink);
  line-height: 1;

  span {
    font-size: 24px;
    font-weight: 700;
    letter-spacing: -1.5px;
  }

  small {
    margin-top: 3px;
    font-size: 8px;
    font-weight: 700;
    letter-spacing: 3px;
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
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding-bottom: 22px;

  @media (max-width: 640px) {
    align-items: flex-start;
    flex-direction: column;
    gap: 8px;
  }
`;

const Credits = styled.p`
  margin: 0;
  color: var(--muted);
  font-size: 11px;
  line-height: 1.5;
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

export function Footer() {
  // Open social media pages in seperate popup window
  const openSocialPopup = (event, url) => {
    event.preventDefault();

    window.open(
      url,
      "_blank",
      "popup,width=500,height=650,noopener,noreferrer",
    );
  };

  return (
    <FooterBar>
      <Top>
        <Brand>
          <Link to="/" aria-label="Hauska Pizza homepage">
            <Logo>
              <span>hauska</span>
              <small>PIZZA</small>
            </Logo>
          </Link>
          <Tagline>Good pizza. Good mood</Tagline>
        </Brand>

        <Column>
          <ColumnTitle>Explore</ColumnTitle>
          <FooterLink to="/menu">Our menu</FooterLink>
          <FooterLink to="/about">About Hauska</FooterLink>
        </Column>

        <Column>
          <ColumnTitle>Get in touch</ColumnTitle>
          {/* Navigate directly to the restaurant location */}
          <FooterLink to="/#location">Find us</FooterLink>
          <FooterLink to="/allergens">Allergens &amp; dietary info</FooterLink>
        </Column>

        <Column>
          <ColumnTitle>Follow the good stuff</ColumnTitle>
          <Socials>
            <SocialLink
              href="https://www.instagram.com/accounts/login/"
              onClick={(event) =>
                openSocialPopup(
                  event,
                  "https://www.instagram.com/accounts/login",
                )
              }
              target="_blank"
              rel="noreferrer"
              aria-label="Hauska Pizza on Instagram"
            >
              <InstagramIcon />
            </SocialLink>

            <SocialLink
              href="https://www.facebook.com/login"
              onClick={(event) =>
                openSocialPopup(event, "https://www.facebook.com/login")
              }
              target="_blank"
              rel="noreferrer"
              aria-label="Hauska Pizza on Facebook"
            >
              <FacebookIcon />
            </SocialLink>

            <SocialLink
              href="https://www.tiktok.com/login"
              onClick={(event) =>
                openSocialPopup(event, "https://www.tiktok.com/login")
              }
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
        <Copyright>&copy; 2026 HauskaPizza, All rights reserved</Copyright>
        <Legal>
          <LegalLink to="/privacy">Privacy policy</LegalLink>
          <LegalLink to="/terms">Terms &amp; conditions</LegalLink>
        </Legal>
      </Bottom>

      <Attribution>
        <Credits>Made with ❤️ from Alex, Unzila, Jukka and Igor</Credits>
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
