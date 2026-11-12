import styled from "styled-components";
import { Bar, Container } from "@hauska/Skeleton";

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

const Button = styled(Bar)`
  width: 186px;
  height: 46px;
  background: var(--ink);

  @media (max-width: 760px) {
    width: 158px;
    height: 42px;
  }
`;

export function PromoBanner() {
  return (
    <Section aria-label="Promotion">
      <Container>
        <Banner>
          <Copy>
            <Title $tone="strong" $shimmer={false} />
            <Subtitle />
          </Copy>
          <Button $shimmer={false} $radius="var(--radius-pill)" />
        </Banner>
      </Container>
    </Section>
  );
}
