import styled from "styled-components";
import { Bar, Circle, Container } from "@hauska/Skeleton";
import { PizzaMap } from "@hauska/PizzaMap";

const Section = styled.section`
  display: flex;
`;

const Layout = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  align-items: center;
  gap: clamp(40px, 6vw, 80px);

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: 30px;
  }
`;

const Copy = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
`;

const Eyebrow = styled(Bar)`
  width: 96px;
  height: 9px;
  margin-bottom: 6px;
`;

const Heading = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 100%;
  margin-bottom: 4px;
`;

const HeadingLine = styled(Bar)`
  width: ${({ $w }) => $w};
  height: clamp(30px, 3.4vw, 42px);
  border-radius: 10px;
  background: var(--skeleton-strong);
`;

const BodyLine = styled(Bar)`
  width: min(250px, 72%);
  height: 10px;
`;

const Address = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin-top: 16px;
`;

const AddressIcon = styled(Circle)`
  width: 16px;
  height: 16px;
  margin-top: 2px;
  border: 2px solid var(--skeleton-strong);
  background: transparent;
`;

const AddressLines = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-top: 1px;
`;

const AddressTitle = styled(Bar)`
  width: 104px;
  height: 11px;
`;

const AddressText = styled(Bar)`
  width: 190px;
  height: 9px;
`;

const MapWrap = styled.div`
  position: relative;
  isolation: isolate;
  aspect-ratio: 1.85 / 1;
  overflow: hidden;
  border-radius: var(--radius-md);
  background: var(--skeleton-map);

  @media (max-width: 900px) {
    aspect-ratio: 1.7 / 1;
  }

  @media (max-width: 520px) {
    aspect-ratio: 1.35 / 1;
  }
`;

export function Location() {
  return (
    <Section id="location" aria-label="Location">
      <Container>
        <Layout>
          <Copy>
            {/* Small heading above the main title */}
            <p
              style={{ color: "#ff315c", fontWeight: "bold", fontSize: "12px" }}
            >
              COME SAY HEI
            </p>

            {/* MAIN heading */}
            <h2 style={{ fontSize: "32px", lineHeight: 1.2 }}>
              Your happy place,
              <br />
              Right around the corner.
            </h2>

            {/* Restaurant introduction */}
            <p style={{ color: "#777" }}>
              Craving something delicious? Visit Hauska Pizza for freshly made
              pizzas, good vibes and a warm welcome.
            </p>

            {/* Restaurant location */}
            <Address>
              <div>
                <strong>📍 HauskaPizza</strong>
                <p>Kaivopiha, 00100 Helsinki, Finland</p>

                {/* Opening hours */}
                <strong style={{ display: "block", marginTop: "20px" }}>
                  ⏱️ Opening Hours
                </strong>
                <p>Monday - Thursday: 10:00 - 21:00</p>
                <p>Friday - Sunday: 11:00 - 22:00</p>
              </div>
            </Address>
          </Copy>

          <MapWrap>
            <PizzaMap />
          </MapWrap>
        </Layout>
      </Container>
    </Section>
  );
}
