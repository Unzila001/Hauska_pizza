import styled from "styled-components";
import { Bar, Box, Circle, Container } from "@hauska/Skeleton";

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

const Eyebrow = styled(Bar)`
  width: 116px;
  height: 9px;
  margin-bottom: 8px;
`;

const Heading = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
  margin-bottom: 6px;
`;

const HeadingLine = styled(Bar)`
  width: ${({ $w }) => $w};
  height: clamp(36px, 4.4vw, 58px);
  border-radius: 12px;
  background: var(--skeleton-strong);

  @media (max-width: 880px) {
    height: clamp(32px, 7vw, 48px);
  }
`;

const Paragraph = styled.div`
  display: flex;
  flex-direction: column;
  gap: 9px;
  width: 100%;
  max-width: 440px;
`;

const ParagraphLine = styled(Bar)`
  width: ${({ $w }) => $w};
  height: 11px;
`;

const Cta = styled(Bar)`
  width: 154px;
  height: 46px;
  margin-top: 16px;
  background: var(--accent);
`;

const Note = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: auto;
  padding-top: 40px;
`;

const NoteText = styled(Bar)`
  width: 134px;
  height: 9px;
`;

const Media = styled.div`
  position: relative;
  min-height: 100%;
  background: var(--skeleton-image);

  @media (max-width: 880px) {
    min-height: 300px;
  }
`;

const MediaFill = styled(Box)`
  position: absolute;
  inset: 0;
  height: 100%;
  border-radius: 0;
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

  @media (max-width: 640px) {
    right: 14px;
    bottom: 14px;
    padding: 12px 14px;
  }
`;

const BadgeTitle = styled(Bar)`
  width: 144px;
  height: 11px;
`;

const BadgeText = styled(Bar)`
  width: 186px;
  height: 9px;
`;

export function Hero() {
  return (
    <Section aria-label="Promoted content">
      <Container>
        <Card>
          <Copy>
            <Eyebrow $tone="blushStrong" $shimmer={false} />
            <Heading>
              <HeadingLine $w="94%" />
              <HeadingLine $w="58%" />
            </Heading>
            <Paragraph>
              <ParagraphLine $w="86%" />
              <ParagraphLine $w="62%" />
            </Paragraph>
            <Cta $shimmer={false} $radius="var(--radius-pill)" />
            <Note>
              <Circle $size="15px" $tone="strong" $shimmer={false} />
              <NoteText $tone="base" $shimmer={false} />
            </Note>
          </Copy>

          <Media>
            <MediaFill $tone="image" $radius="0" $delay="0.15s" />
            <Badge>
              <BadgeTitle $tone="strong" $shimmer={false} />
              <BadgeText $tone="base" $shimmer={false} />
            </Badge>
          </Media>
        </Card>
      </Container>
    </Section>
  );
}
