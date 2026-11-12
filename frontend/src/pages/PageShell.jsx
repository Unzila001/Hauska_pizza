import styled from "styled-components";
import { Container } from "@hauska/Skeleton";

const Main = styled.main`
  display: flex;
  padding-block: clamp(64px, 8vw, 112px) 48px;
`;

const Title = styled.h1`
  margin: 0;
  font-size: clamp(38px, 5vw, 64px);
  font-weight: 600;
  line-height: 1.02;
  letter-spacing: -0.035em;
  color: var(--ink);
`;

export function PageShell({ title, children }) {
  return (
    <Main>
      <Container>
        <Title>{title}</Title>
        {children}
      </Container>
    </Main>
  );
}
