import styled from "styled-components";
import { Bar, Box, Circle, Container } from "@hauska/Skeleton";

const Section = styled.section`
  display: flex;
  flex-direction: column;
`;

const TopRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;

  @media (max-width: 680px) {
    align-items: flex-start;
    flex-direction: column;
    gap: 18px;
  }
`;

const Title = styled(Bar)`
  width: min(310px, 70%);
  height: 30px;

  @media (max-width: 680px) {
    height: 24px;
  }
`;

const Search = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  width: min(286px, 100%);
  height: 46px;
  padding: 0 18px;
  border: 1px solid var(--line);
  border-radius: var(--radius-pill);
  background: var(--skeleton-soft);

  @media (max-width: 680px) {
    width: 100%;
    height: 42px;
  }
`;

const SearchGlyph = styled(Circle)`
  width: 12px;
  height: 12px;
  border: 2px solid var(--skeleton-strong);
  background: transparent;
`;

const SearchLine = styled(Bar)`
  width: 54%;
  height: 9px;
`;

const Filters = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 26px;

  @media (max-width: 760px) {
    flex-wrap: nowrap;
    overflow-x: auto;
    padding-bottom: 6px;
    margin-inline: calc(var(--gutter) * -1);
    padding-inline: var(--gutter);
    scrollbar-width: none;

    &::-webkit-scrollbar {
      display: none;
    }
  }
`;

const FilterPill = styled(Bar)`
  width: ${({ $w }) => $w};
  height: 36px;
  background: ${({ $active }) =>
    $active ? "var(--ink)" : "var(--skeleton-soft)"};
`;

const Groups = styled.div`
  display: flex;
  flex-direction: column;
  gap: 58px;
  margin-top: 52px;

  @media (max-width: 680px) {
    gap: 44px;
    margin-top: 38px;
  }
`;

const Group = styled.article``;

const GroupHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 24px;
`;

const GroupTitles = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const GroupTitle = styled(Bar)`
  width: min(330px, 70vw);
  height: 26px;
`;

const GroupSubtitle = styled(Bar)`
  width: min(260px, 62vw);
  height: 9px;
`;

const Controls = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  padding-top: 2px;
`;

const Arrow = styled.span`
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  color: var(--ink);
  background: var(--skeleton-soft);
  opacity: ${({ $muted }) => ($muted ? 0.55 : 1)};

  @media (max-width: 640px) {
    width: 32px;
    height: 32px;
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 22px;
  margin-top: 22px;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 24px 18px;
  }

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
    gap: 28px;
  }
`;

const Card = styled.div`
  display: flex;
  flex-direction: column;
  min-width: 0;
`;

const Media = styled.div`
  position: relative;
`;

const MediaImage = styled(Box)`
  aspect-ratio: 1.22 / 1;
  height: auto;
  border-radius: var(--radius-md);
`;

const MediaTag = styled(Bar)`
  position: absolute;
  top: 14px;
  left: 14px;
  z-index: 2;
  width: 78px;
  height: 24px;
  background: rgba(255, 255, 255, 0.9);
`;

const CardBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: 9px;
  padding-top: 16px;
`;

const CardTitle = styled(Bar)`
  width: 58%;
  height: 16px;
  margin-bottom: 2px;
`;

const CardText = styled(Bar)`
  width: ${({ $w }) => $w};
  height: 9px;
`;

const CardFooter = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-top: 10px;
`;

const Price = styled(Bar)`
  width: 46px;
  height: 13px;
`;

const AddButton = styled(Circle)`
  width: 30px;
  height: 30px;
  background: var(--blush);
`;

const ProgressRail = styled.div`
  position: relative;
  height: 2px;
  margin-top: 24px;
  background: var(--line);
`;

const ProgressValue = styled.span`
  position: absolute;
  inset: 0 auto 0 0;
  width: calc(25% - 15px);
  background: var(--ink);

  @media (max-width: 1024px) {
    width: calc(50% - 9px);
  }

  @media (max-width: 560px) {
    width: 100%;
  }
`;

const filterWidths = ["92px", "118px", "112px", "162px", "108px", "82px"];
const cardWidths = ["90%", "74%", "86%", "68%"];

function Chevron({ direction = "right" }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      style={{
        transform: direction === "left" ? "rotate(180deg)" : undefined,
      }}
    >
      <path
        d="M2.75 8h10.5M9.25 3.75 13.5 8l-4.25 4.25"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PizzaCardSkeleton({ index }) {
  return (
    <Card>
      <Media>
        <MediaImage $tone="image" $delay={`${index * 0.08}s`} />
        <MediaTag $shimmer={false} />
      </Media>
      <CardBody>
        <CardTitle $tone="strong" $shimmer={false} />
        <CardText $w="88%" />
        <CardText $w={cardWidths[index]} />
      </CardBody>
      <CardFooter>
        <Price $tone="strong" $shimmer={false} />
        <AddButton $size="30px" $tone="blush" $shimmer={false} />
      </CardFooter>
    </Card>
  );
}

function MenuGroup({ delayOffset = 0 }) {
  return (
    <Group>
      <GroupHeader>
        <GroupTitles>
          <GroupTitle $tone="strong" $shimmer={false} />
          <GroupSubtitle $tone="base" $shimmer={false} />
        </GroupTitles>
        <Controls aria-hidden="true">
          <Arrow $muted>
            <Chevron direction="left" />
          </Arrow>
          <Arrow>
            <Chevron />
          </Arrow>
        </Controls>
      </GroupHeader>

      <Grid>
        {Array.from({ length: 4 }, (_, index) => (
          <PizzaCardSkeleton
            key={`${index}-${delayOffset}`}
            index={index}
          />
        ))}
      </Grid>

      <ProgressRail>
        <ProgressValue />
      </ProgressRail>
    </Group>
  );
}

export function MenuSection() {
  return (
    <Section aria-label="Menu">
      <Container>
        <TopRow>
          <Title $tone="strong" $shimmer={false} />
          <Search>
            <SearchGlyph $size="12px" $shimmer={false} />
            <SearchLine $tone="base" />
          </Search>
        </TopRow>

        <Filters aria-hidden="true">
          {filterWidths.map((width, index) => (
            <FilterPill
              key={width}
              $w={width}
              $active={index === 0}
              $shimmer={false}
              $radius="var(--radius-pill)"
            />
          ))}
        </Filters>

        <Groups>
          <MenuGroup />
          <MenuGroup delayOffset={4} />
        </Groups>
      </Container>
    </Section>
  );
}
