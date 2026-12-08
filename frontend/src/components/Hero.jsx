import styled from "styled-components";
import { Link } from "react-router-dom";
import { Container } from "@hauska/Skeleton";

// import Hero Pizza image from assets folder
const HeroPizza = `${import.meta.env.BASE_URL}assets/pizza/margherita.webp`;

const Section = styled.section`
  padding-top: 18px;
`;

const Card = styled.div`
  display: grid;
  grid-template-columns: 48% 52%;
  min-height: clamp(430px, 36vw, 510px);
  overflow: hidden;
  border-radius: var(--radius-xl);
  background: var(--blush);

  @media (max-width: 880px) {
    grid-template-columns: 1fr;
    min-height: 0;
  }
`;

const Copy = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
  padding: clamp(30px, 4vw, 52px);
  background: var(--blush);

  @media (max-width: 880px) {
    padding: 32px 26px 36px;
  }
`;

const Eyebrow = styled.p`
  color: var(--accent);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  margin: 0 0 8px;
`;

// Pink call-to-action button for the Hero section
const Cta = styled(Link)`
  /* Keep the text centered */
  display: inline-flex;
  align-items: center;
  justify-content: center;

  /* Button dimesnions and spacing */
  min-width: 154px;
  padding: 0 24px;
  height: 46px;
  box-sizing: border-box;

  /* Space above the button */
  margin-top: 16px;

  /* Pink background with wghite text */
  background: var(--accent);
  color: white;

  /* Make the button fully rounded */
  border-radius: var(--radius-pill);

  /* Easy to read text */
  font-size: 14px;
  font-weight: 700;
  text-decoration: none;

  /* Show hand cursor when hovering */
  cursor: pointer;
  transition:
    background-color 0.2s ease,
    box-shadow 0.2s ease,
    transform 0.2s ease;

  &:hover {
    background: var(--accent-hover);
    transform: translateY(-2px);
    box-shadow: 0 6px 16px rgba(169, 31, 67, 0.25);
  }

  &:active {
    transform: translateY(0);
  }

  &:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 4px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    transform: none;

    &:hover {
      transform: none;
    }
  }
`;

const Media = styled.div`
  position: relative;
  min-height: 100%;
  background: var(--skeleton-image);

  @media (max-width: 880px) {
    min-height: 300px;
  }
`;

// Style the pizza photograph on the right side of the homepage
const MediaFill = styled.img`
  /* Position the image inside the Media container */
  position: absolute;
  inset: 0;

  /* Make the image fill the entire available space */
  height: 100%;
  width: 100%;

  /* Crop te photograpg without stretching it */
  object-fit: cover;
`;

const Badge = styled.div`
  position: absolute;
  right: 22px;
  bottom: 22px;
  z-index: 3;
  display: flex;
  flex-direction: column;
  gap: 9px;
  width: min(230px, calc(100% - 44px));
  padding: 16px 18px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.94);
  box-shadow: 0 10px 30px rgba(30, 20, 16, 0.08);

  /* Main badge heading */
  strong {
    font-size: 15px;
    line-height: 1.3;
  }

  /* Smaller description below the heading */
  span {
    font-size: 12px;
    line-height: 1.4;
    color: var(--muted);
  }

  @media (max-width: 640px) {
    right: 14px;
    bottom: 14px;
    padding: 12px 14px;
  }
`;

// Small supporting message below the main button
const HeroNote = styled.p`
  /* Soft grey text */
  color: var(--muted);

  /* Smaller than the main paragraph */
  font-size: 13px;

  /* Space above the message */
  margin-top: 8px;
`;
export function Hero() {
  return (
    <Section aria-label="Promoted content">
      <Container>
        <Card>
          <Copy>
            <Eyebrow>FRESH FROM THE OVEN</Eyebrow>
            {/* Display the current restaurant status */}

            <h1>
              A little slice
              <br />
              of happiness
            </h1>
            <p>
              Freshly baked pizzas, delicious toppings, and a little happiness
              in every slice
            </p>
            <Cta to="/menu" replace>
              Explore our menu →
            </Cta>

            {/* Small promotional message */}
            <HeroNote>♡ Made fresh, served with love</HeroNote>
          </Copy>

          <Media>
            {/*  Accessible description of the Hero pizza photograph */}
            <MediaFill
              src={HeroPizza}
              alt="Freshly baked pizza with mozzarello, tomatos and basil"
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
            <Badge>
              {/*  Main promotional message - Highlight our pizza dough preparation */}
              <strong>48-hour fermented dough</strong>

              {/* Additional description */}
              <span>Slowly rested for a light, airy crust</span>
            </Badge>
          </Media>
        </Card>
      </Container>
    </Section>
  );
}
