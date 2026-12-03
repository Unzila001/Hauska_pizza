import { useEffect, useRef } from "react";
import { Navigate, useLocation } from "react-router-dom";
import styled from "styled-components";
import { Container } from "@hauska/Skeleton";
import { BagIcon } from "@hauska/icons";
import { CheckoutSteps } from "./CheckoutSteps";
import {
  EmptyCard,
  EmptyLink,
  Main,
  PageHeader,
  Subtitle,
  Title,
} from "./cartStyles";

const Confirmation = styled(EmptyCard)`
  max-width: 640px;
  margin: 0 auto;
  background: var(--surface);
`;

const ConfirmationIcon = styled.div`
  display: grid;
  place-items: center;
  width: 56px;
  height: 56px;
  margin: 0 auto 18px;
  border-radius: 50%;
  background: var(--blush);
  color: var(--accent);
`;

const OrderNumber = styled.p`
  margin: 12px 0 22px;
  color: var(--accent);
  font-size: 24px;
  font-weight: 600;
`;

export function EnjoyPage() {
  const { state } = useLocation();
  const title = useRef(null);
  const orderId = state?.orderId;

  useEffect(() => {
    title.current?.focus({ preventScroll: true });
  }, []);

  if (!Number.isSafeInteger(orderId) || orderId <= 0) {
    return <Navigate to="/cart" replace />;
  }

  return (
    <Main>
      <Container>
        <PageHeader>
          <CheckoutSteps current="Enjoy" />
        </PageHeader>
        <Confirmation>
          <ConfirmationIcon aria-hidden="true">
            <BagIcon size={26} />
          </ConfirmationIcon>
          <Title ref={title} tabIndex={-1}>
            Thank you for your order!
          </Title>
          <Subtitle>Your order has been placed.</Subtitle>
          <OrderNumber>Order #{orderId}</OrderNumber>
          <EmptyLink to="/menu">Back to the menu</EmptyLink>
        </Confirmation>
      </Container>
    </Main>
  );
}
