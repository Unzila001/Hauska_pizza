import styled from "styled-components";
import { Bar, Container } from "@hauska/Skeleton";
import { useNavigate } from "react-router-dom";

const Section = styled.section`
  display: flex;
`;

const Banner = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
  width: 100%;
  padding: 38px clamp(26px, 4vw, 46px);
  border-radius: var(--radius-lg);
  background: var(--surface-soft);

  @media (max-width: 760px) {
    align-items: flex-start;
    flex-direction: column;
    gap: 24px;
    padding: 30px 24px;
  }
`;

const Copy = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const Title = styled(Bar)`
  width: min(330px, 74vw);
  height: 30px;

  @media (max-width: 640px) {
    height: 24px;
  }
`;

const Subtitle = styled(Bar)`
  width: min(300px, 66vw);
  height: 10px;
`;

const Button = styled.button`
  border: none;
  border-radius: var(--radius-pill);
  cursor: pointer;
  font-weight: 600;
`;

export function PromoBanner() {
  // Navigate between pages
  const navigate = useNavigate();

  return (
    <Section aria-label="Promotion">
      <Container>
        <Banner>
          <Copy>
            {/* Promotional heading */}
            <h2>Pizza night? Make it Hauska.</h2>

            {/* Promotional description */}
            <p>
              Join the Hauska family, save your favourites and enjoy a more
              personal pizza experience.
            </p>
          </Copy>
          {/* Registration Button - Navigate to registration page */}
          <Button onClick={() => navigate("/register")}>Join Hauska →</Button>
        </Banner>
      </Container>
    </Section>
  );
}
