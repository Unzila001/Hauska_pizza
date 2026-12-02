import styled from "styled-components";
import { Link } from "react-router-dom";
import { Container } from "@hauska/Skeleton";
import { FacebookIcon, InstagramIcon, TikTokIcon } from "@hauska/icons";
import { useState } from "react";
import { InfoModal } from "@hauska/InfoModal";
import { observer } from "mobx-react-lite";
import { state } from "@hauska/state";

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

  /* Remove default button appearance */
  background: transparent;
  border: none;
  padding: 0;
  font-family: inherit;
  cursor: pointer;
  text-align: left;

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

  /* Remove default button appearance */
  background: transparent;
  border: none;
  padding: 0;
  font-family: inherit;
  cursor: pointer;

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

export const Footer = observer(function Footer() {
  // Access shared restaurant settings
  const settings = state.restaurantSettings;
  // Track which information popup is open
  const [activeModal, setActiveModal] = useState(null);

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
          <FooterLink to="/#about">About Hauska</FooterLink>
        </Column>

        <Column>
          <ColumnTitle>Get in touch</ColumnTitle>

          {/* Display phone number if available */}
          {settings.phoneNumber && (
            <FooterLink as="a" href={`tel:${settings.phoneNumber}`}>
              {settings.phoneNumber}
            </FooterLink>
          )}

          {/* Display email address if available */}
          {settings.email && (
            <FooterLink as="a" href={`mailto:${settings.email}`}>
              {settings.email}
            </FooterLink>
          )}
          {/* Navigate directly to the restaurant location */}
          <FooterLink to="/#location">Find us</FooterLink>
          <FooterLink
            as="button"
            type="button"
            onClick={() => setActiveModal("allergens")}
          >
            Allergen & dietary Information
          </FooterLink>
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
          <LegalLink
            as="button"
            type="button"
            onClick={() => setActiveModal("privacy")}
          >
            Privacy Policy
          </LegalLink>

          <LegalLink
            as="button"
            type="button"
            onClick={() => setActiveModal("terms")}
          >
            Terms & Conditions
          </LegalLink>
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

      {/* Allergens and dietary information popup */}
      {activeModal === "allergens" && (
        <InfoModal
          title="Allergens & Dietary Information"
          onClose={() => setActiveModal(null)}
        >
          <p>Your wellbeing matters to us at Hauska Pizza.</p>

          <h3>Common Allergens</h3>
          <p>🌾 Wheat and gluten</p>
          <p>🥛 Milk and dairy</p>
          <p>🥚 Eggs</p>
          <p>🥜 Nuts</p>

          <h3>Dietary Preferences</h3>
          <p>🌱 Vegetarian</p>
          <p>🍃 Vegan</p>

          <h3>Important Information</h3>
          <p>
            Please inform our staff about any food allergies or dietary
            requirements before ordering. Cross-contamination may be possible.
          </p>
        </InfoModal>
      )}

      {/* Privacy policy popup */}
      {activeModal === "privacy" && (
        <InfoModal title="Privacy Policy" onClose={() => setActiveModal(null)}>
          <p>Your privacy matters to us at Hauska Pizza.</p>

          <h3>Personal Information</h3>
          <p>
            Information provided during account registration may include your
            name and email address.
          </p>

          <h3>Use of Information</h3>
          <p>
            Information is intended to support account management and website
            functionality.
          </p>

          <h3>Your Privacy Rights</h3>
          <p>
            You have rights concerning access, correction and deletion of your
            personal information.
          </p>

          <h3>Educational Project</h3>
          <p>
            Hauska Pizza is a Metropolia University of Applied Sciences student
            project.
          </p>
        </InfoModal>
      )}

      {/* Terms and conditions popup */}
      {activeModal === "terms" && (
        <InfoModal
          title="Terms & Conditions"
          onClose={() => setActiveModal(null)}
        >
          <p>Welcome to Hauska Pizza.</p>

          <h3>Website Usage</h3>
          <p>
            Users are expected to use this website responsibly and provide
            accurate account information.
          </p>

          <h3>Menu and Pricing</h3>
          <p>Menu items, prices and availability are subject to change.</p>

          <h3>Customer Accounts</h3>
          <p>
            Users are responsible for keeping their account credentials secure.
          </p>

          <h3>Educational Purpose</h3>
          <p>
            This website is developed as a university project and is intended
            for demonstration purposes.
          </p>

          <strong>Good pizza. Good mood. That's Hauska!</strong>
        </InfoModal>
      )}
    </FooterBar>
  );
});
