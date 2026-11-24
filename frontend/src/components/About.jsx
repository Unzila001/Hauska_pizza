import styled from "styled-components";
import { Container } from "@hauska/Skeleton";

// About main Hauska section
const Section = styled.section`
  display: flex;
  scroll-margin-top: 110px;
`;

// Two-column layout for photograph and story
const Layout = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  gap: 40px;

  /* Single column on smaller screens */
  @media (max-width: 760px) {
    grid-template-columns: 1fr;
    gap: 24px;
  }
`;

// Photograph styling
const Photo = styled.img`
  width: 100%;
  height: 100%;
  max-height: 450px;
  object-fit: cover;
  border-radius: var(--radius-lg);
`;

// Container for the restaurant story
const Story = styled.div`
  display: flex;
  flex-direction: column;
  dap: 16px;
`;

// Small pink heading
const Label = styled.span`
  color: var(--accent);
  font-size: 12px;
  font-weight: 700;
`;

// Main heading
const Title = styled.h2`
  font-size: 32px;
  line-height: 1.2;
  margin: 0;
  margin-bottom: 16px;
`;

// Story paragraphs
const Description = styled.p`
  color: var(--muted);
  font-size: 15px;
  line-height: 1.7;
  margin: 0;
`;

// Final brand slogan
const Slogan = styled.strong`
  display: block;
  margin-top: 16px;
  font-size: 17px;
  font-weight: 700;
`;

// ========================================================================================

export function About() {
  return (
    <Section id="about" aria-label="About Hauska">
      <Container>
        <Layout>
          {/* Restaurant ABOUT pic */}
          <Photo
            src="/assets/about-pizza.webp"
            alt="Chef preparing fresh handmade pizza dough"
            loading="lazy"
          />

          {/* Restaurant Story */}
          <Story>
            <Label>OUR STORY</Label>

            <Title>More than just pizza.</Title>

            <Description>
              At Hauska Pizza, we believe the best moments in life are shared
              around a table with good food, great company and plenty of
              laughter.
            </Description>

            <Description>
              Located in the heart of Helsinki, Hauska brings together a love
              for delicious pizza, fresh ingredients and a welcoming atmosphere.
              Our menu combines classic favourites with exciting flavours,
              offering something for everyone.
            </Description>

            <Description>
              The word Hauska means fun in Finnish, and that is exactly what we
              want every visit to feel like. Whether you're catching up with
              friends, enjoying a family dinner or grabbing a quick lunch, we
              want you to feel at home.
            </Description>

            <Description>
              Our goal is simple: great taste, happy faces and memorable
              moments. Because pizza isn't just food - it's an experience worth
              sharing.
            </Description>

            <Slogan>Good pizza. Good mood. That's Hauska!</Slogan>
          </Story>
        </Layout>
      </Container>
    </Section>
  );
}
