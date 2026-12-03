import { useState } from "react";
import { observer } from "mobx-react-lite";
import { Link, Navigate } from "react-router-dom";
import styled from "styled-components";
import { Container } from "@hauska/Skeleton";
import { AuthField } from "@hauska/auth/AuthField";
import { FieldRow, Form, FormError } from "@hauska/auth/authStyles";
import { BagIcon, ScooterIcon } from "@hauska/icons";
import { state } from "@hauska/state";
import { createOrder, getCheckoutWarning } from "@hauska/utils/orders";
import { formatPrice } from "@hauska/utils/price";
import {
  validateContactDetails,
  validateDeliveryAddress,
} from "@hauska/utils/validation";
import { CheckoutSteps } from "./CheckoutSteps";
import {
  BackLink,
  CheckoutButton,
  Divider,
  Grid,
  Main,
  PageHeader,
  PlanMain,
  PlanRow,
  SectionTitle,
  Subtitle,
  Summary,
  SummaryRow,
  SummaryRows,
  SummaryTitle,
  Title,
  TotalRow,
  Vat,
} from "./cartStyles";

const Panel = styled.section`
  min-width: 0;
  padding: clamp(18px, 4vw, 30px);
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  background: var(--surface);
`;

const ChoiceTitle = styled(SectionTitle)`
  margin-bottom: 8px;
`;

const ChoiceActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 20px;
`;

const ChoiceButton = styled(CheckoutButton)`
  width: auto;
  padding: 0 22px;
`;

const GuestButton = styled(ChoiceButton)`
  border: 1px solid var(--line);
  background: var(--surface);
  color: var(--ink);

  &:hover {
    background: var(--surface-soft);
  }
`;

const Fields = styled.fieldset`
  display: grid;
  gap: 14px;
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
`;

const Legend = styled(SectionTitle).attrs({ as: "legend" })`
  margin-bottom: 12px;
  padding: 0;
`;

const OrderSummary = styled(Summary)`
  top: calc(var(--header-height) + 24px);
`;

const OrderMethod = styled(PlanRow)`
  margin-bottom: 18px;
`;

const OrderNotice = styled(FormError)`
  margin: 0 0 12px;
`;

const checkoutFormId = "checkout-details";

const fields = {
  firstName: { label: "First name", autoComplete: "given-name", maxLength: 50 },
  lastName: { label: "Last name", autoComplete: "family-name", maxLength: 50 },
  email: {
    label: "Email",
    type: "email",
    autoComplete: "email",
    maxLength: 254,
  },
  phoneNumber: {
    label: "Phone number",
    type: "tel",
    autoComplete: "tel",
    maxLength: 20,
  },
  address: {
    label: "Street address",
    autoComplete: "address-line1",
    maxLength: 100,
  },
  city: { label: "City", autoComplete: "address-level2", maxLength: 50 },
  postalCode: {
    label: "Postal code",
    inputMode: "numeric",
    autoComplete: "postal-code",
    maxLength: 5,
  },
};

function CheckoutForm({ user, isDelivery, submitting, errors, onSubmit }) {
  function field(name) {
    const savedValue =
      name === "address" ? (user?.address ?? user?.adress) : user?.[name];

    return (
      <AuthField
        id={`checkout-${name}`}
        name={name}
        defaultValue={savedValue ?? ""}
        error={errors[name]}
        required
        {...fields[name]}
      />
    );
  }

  return (
    <Form
      id={checkoutFormId}
      onSubmit={onSubmit}
      noValidate
      aria-busy={submitting}
    >
      <Fields disabled={submitting}>
        <Legend>Contact details</Legend>
        <FieldRow>
          {field("firstName")}
          {field("lastName")}
        </FieldRow>
        <FieldRow>
          {field("email")}
          {field("phoneNumber")}
        </FieldRow>
      </Fields>

      {isDelivery && (
        <Fields disabled={submitting}>
          <Legend>Delivery address</Legend>
          {field("address")}
          <FieldRow>
            {field("postalCode")}
            {field("city")}
          </FieldRow>
        </Fields>
      )}
    </Form>
  );
}

export const CheckoutPage = observer(function CheckoutPage() {
  const { auth, cart, menu, restaurantSettings } = state;
  const [continueAsGuest, setContinueAsGuest] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [orderId, setOrderId] = useState(null);
  const showForm = auth.isAuthenticated || continueAsGuest;
  const isDelivery = cart.orderType === "delivery";
  const warning = getCheckoutWarning();

  async function handleSubmit(event) {
    event.preventDefault();
    if (submitting || warning) return;

    const form = event.currentTarget;
    const customer = Object.fromEntries(
      Array.from(new FormData(form), ([name, value]) => [name, value.trim()]),
    );
    const nextErrors = {
      ...validateContactDetails(customer),
      ...(isDelivery ? validateDeliveryAddress(customer) : {}),
    };
    const firstInvalid = Object.keys(nextErrors)[0];

    setErrors(nextErrors);
    setSubmitError("");

    if (firstInvalid) {
      form.elements.namedItem(firstInvalid)?.focus();
      return;
    }

    setSubmitting(true);
    try {
      const receipt = await createOrder(customer);
      setOrderId(receipt.orderId);
    } catch (error) {
      setSubmitError(
        error instanceof TypeError
          ? "Unable to reach the server. Please try again."
          : error.message || "Unable to place your order. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (orderId) return <Navigate to="/enjoy" replace state={{ orderId }} />;
  if (!cart.items.length && !submitting) return <Navigate to="/cart" replace />;

  return (
    <Main>
      <Container>
        <PageHeader>
          <div>
            <BackLink to="/cart">
              <span aria-hidden="true">&larr;</span>
              Back to cart
            </BackLink>
            <Title>Checkout</Title>
          </div>
          <CheckoutSteps current="Checkout" />
        </PageHeader>

        <Grid>
          <Panel>
            {showForm ? (
              <CheckoutForm
                key={auth.user?.id ?? "guest"}
                user={auth.user}
                isDelivery={isDelivery}
                submitting={submitting}
                errors={errors}
                onSubmit={handleSubmit}
              />
            ) : (
              <>
                <ChoiceTitle>How would you like to continue?</ChoiceTitle>
                <Subtitle>Log in to use your saved contact details.</Subtitle>
                <ChoiceActions>
                  <ChoiceButton
                    as={Link}
                    to="/login"
                    state={{ returnTo: "/checkout" }}
                  >
                    Log in
                  </ChoiceButton>
                  <GuestButton
                    type="button"
                    onClick={() => setContinueAsGuest(true)}
                  >
                    Continue as guest
                  </GuestButton>
                </ChoiceActions>
              </>
            )}
          </Panel>

          <OrderSummary>
            <SummaryTitle>Order summary</SummaryTitle>
            <OrderMethod>
              {isDelivery ? <ScooterIcon size={22} /> : <BagIcon size={22} />}
              <PlanMain>
                <strong>{isDelivery ? "Delivery" : "Pick up"}</strong>
                {!isDelivery && <span>{restaurantSettings.address}</span>}
              </PlanMain>
            </OrderMethod>

            <SummaryRows as="ul">
              {cart.items.map((line) => {
                const item = menu.getItem(line.menuItemId);
                return (
                  <SummaryRow as="li" key={line.lineId}>
                    <span>
                      {line.quantity} &times; {item?.name ?? "Unavailable item"}
                    </span>
                    {item && (
                      <strong>
                        {formatPrice(item.priceCents * line.quantity)}
                      </strong>
                    )}
                  </SummaryRow>
                );
              })}
            </SummaryRows>

            <Divider />

            <SummaryRows>
              <SummaryRow>
                <span>Subtotal</span>
                <strong>{formatPrice(cart.subtotal)}</strong>
              </SummaryRow>
              {isDelivery && (
                <SummaryRow>
                  <span>Delivery fee</span>
                  <strong>{formatPrice(cart.deliveryFee)}</strong>
                </SummaryRow>
              )}
            </SummaryRows>

            <TotalRow>
              <span>Total</span>
              <strong>{formatPrice(cart.total)}</strong>
            </TotalRow>
            <Vat>Including VAT</Vat>

            {(submitError || warning) && (
              <OrderNotice role="alert">{submitError || warning}</OrderNotice>
            )}
            {showForm && (
              <CheckoutButton
                type="submit"
                form={checkoutFormId}
                disabled={submitting || Boolean(warning)}
              >
                {submitting ? "Placing order..." : "Place order"}
              </CheckoutButton>
            )}
          </OrderSummary>
        </Grid>
      </Container>
    </Main>
  );
});
