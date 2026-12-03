import { useState, useEffect } from "react";
import { observer } from "mobx-react-lite";
import { Container } from "@hauska/Skeleton";
import { state } from "@hauska/state";
import { formatPrice } from "@hauska/utils/price";
import { createOrder } from "@hauska/utils/orders";
import {
  BagIcon,
  ClockIcon,
  HeartIcon,
  InfoIcon,
  LockIcon,
  NoteIcon,
  PinIcon,
  ScooterIcon,
} from "@hauska/icons";
import {
  AddDrink,
  Allergies,
  BackLink,
  CheckoutButton,
  CheckoutNote,
  CountPill,
  Divider,
  DrinkArt,
  DrinkCard,
  DrinkPrice,
  Drinks,
  DrinksGrid,
  DrinksSubtitle,
  DrinksTitle,
  DrinkText,
  EmptyCard,
  EmptyLink,
  EmptyText,
  EmptyTitle,
  FeeNote,
  Grid,
  ItemActions,
  ItemBody,
  ItemBottom,
  ItemCard,
  ItemDescription,
  ItemDrinkArt,
  ItemImage,
  ItemName,
  ItemOptions,
  ItemTop,
  ItemTotal,
  Items,
  Left,
  Main,
  MinimumOrderCopy,
  MinimumOrderIcon,
  MinimumOrderNotice,
  NoteBlock,
  NoteInput,
  NoteTitle,
  Optional,
  PageHeader,
  PlanIcon,
  PlanInfo,
  PlanMain,
  PlanRow,
  Promo,
  PromoIcon,
  PromoText,
  Quantity,
  QuantityButton,
  QuantityValue,
  RemoveButton,
  SectionHeadingRow,
  SectionTitle,
  Secure,
  Step,
  StepDot,
  StepLabel,
  StepLine,
  Steps,
  Subtitle,
  Summary,
  SummaryRow,
  SummaryRows,
  SummaryTitle,
  Title,
  TotalRow,
  TypeButton,
  TypeToggle,
  UnitPrice,
  Vat,
} from "./cartStyles";

function ItemOptionsText(line) {
  const size = line.size === 1 ? "Regular" : `Size ${line.size}`;
  const extras = line.toppingIds?.length
    ? `${line.toppingIds.length} extras`
    : "No changes";

  return `${size} · Classic dough · ${extras}`;
}

function CartSteps() {
  const steps = ["Cart", "Checkout", "Enjoy"];

  return (
    <Steps aria-label="Checkout progress">
      {steps.map((step, index) => (
        <span key={step} style={{ display: "contents" }}>
          <Step>
            <StepDot $active={index === 0}>{index + 1}</StepDot>
            <StepLabel $active={index === 0}>{step}</StepLabel>
          </Step>
          {index < steps.length - 1 && <StepLine aria-hidden="true" />}
        </span>
      ))}
    </Steps>
  );
}

function CartLine({ line, menuItem, canOrder }) {
  const isDrink = menuItem.category === "Drinks";
  const art = menuItem.image ? (
    <ItemImage src={menuItem.image} alt={menuItem.name} />
  ) : (
    <ItemDrinkArt $color={menuItem.canColor} $accent="#fff">
      <span>{menuItem.name}</span>
      <small>{menuItem.description}</small>
    </ItemDrinkArt>
  );

  return (
    <ItemCard>
      {art}
      <ItemBody>
        <ItemTop>
          <ItemName>{menuItem.name}</ItemName>
          <ItemTotal>
            {formatPrice(menuItem.priceCents * line.quantity)}
          </ItemTotal>
        </ItemTop>
        <ItemDescription>{menuItem.description}</ItemDescription>
        {!isDrink && <ItemOptions>{ItemOptionsText(line)}</ItemOptions>}
        <ItemBottom>
          <UnitPrice>{formatPrice(menuItem.priceCents)} each</UnitPrice>
          <ItemActions>
            <Quantity>
              <QuantityButton
                type="button"
                aria-label={`Decrease ${menuItem.name} quantity`}
                onClick={() => state.cart.decrement(line.lineId)}
              >
                &minus;
              </QuantityButton>
              <QuantityValue>{line.quantity}</QuantityValue>
              <QuantityButton
                type="button"
                disabled={!canOrder}
                aria-label={`Increase ${menuItem.name} quantity`}
                onClick={() => state.cart.increment(line.lineId)}
              >
                +
              </QuantityButton>
            </Quantity>
            <RemoveButton
              type="button"
              onClick={() => state.cart.removeItem(line.lineId)}
            >
              Remove
            </RemoveButton>
          </ItemActions>
        </ItemBottom>
      </ItemBody>
    </ItemCard>
  );
}

function DrinkVisual({ drink }) {
  if (drink.image) {
    return (
      <img
        src={drink.image}
        alt=""
        style={{
          width: 54,
          height: 68,
          flex: "none",
          borderRadius: 8,
          objectFit: "cover",
        }}
      />
    );
  }

  return (
    <DrinkArt $color={drink.canColor} $accent="#fff">
      <span>{drink.name}</span>
      <small>{drink.description}</small>
    </DrinkArt>
  );
}

export const CartPage = observer(function CartPage() {
  // Access shared restaurant settings
  const settings = state.restaurantSettings;
  // Check whether customers can add items
  const canOrder =
    settings.isRestaurantOpen &&
    settings.acceptOnlineOrders &&
    (settings.pickupAvailable || settings.deliveryAvailable);

  const [checkoutStatus, setCheckoutStatus] = useState("idle");
  const [checkoutMessage, setCheckoutMessage] = useState("");

  const drinkItems = state.menu.drinks;
  const lines = state.cart.items
    .map((line) => ({
      line,
      menuItem: state.menu.getItem(line.menuItemId),
    }))
    .filter((entry) => entry.menuItem);
  const itemCount = state.cart.itemCount;
  const itemLabel = `${itemCount} ${itemCount === 1 ? "item" : "items"}`;
  const isDelivery = state.cart.orderType === "delivery";
  // Check if the delivery orders meets the minimum amount
  const meetsMinimumOrder =
    !isDelivery || state.cart.subtotal >= settings.minimumOrder;

  // Calculate how much more the customers need to add
  const remainingAmount = Math.max(
    0,
    settings.minimumOrder - state.cart.subtotal,
  );

  // Check whether the selected order type is available
  const isOrderTypeAvailable = isDelivery
    ? settings.deliveryAvailable
    : settings.pickupAvailable;

  // Check whether the customer can proceed to checkout
  const canCheckout = canOrder && isOrderTypeAvailable && meetsMinimumOrder;

  // Automatically select an available order type
  useEffect(() => {
    if (isDelivery && !settings.deliveryAvailable && settings.pickupAvailable) {
      state.cart.setOrderType("pickup");
    } else if (
      !isDelivery &&
      !settings.pickupAvailable &&
      settings.deliveryAvailable
    ) {
      state.cart.setOrderType("delivery");
    }
  }, [isDelivery, settings.deliveryAvailable, settings.pickupAvailable]);

  // Explain why checkout is unavailable
  const orderWarning = !settings.isRestaurantOpen
    ? "The restaurant is currently closed."
    : !settings.acceptOnlineOrders
      ? "Online orders are temporarily paused."
      : !isOrderTypeAvailable
        ? "The selected order method is currently unavailable."
        : "";

  async function handleCheckout() {
    // Prevent checkout when ordering is unavailable
    if (checkoutStatus === "loading" || !canCheckout) return;

    setCheckoutStatus("loading");
    setCheckoutMessage("");

    try {
      const order = await createOrder();
      state.cart.clear();
      setCheckoutStatus("success");
      setCheckoutMessage(
        order?.message ??
          (order?.orderId
            ? `Order #${order.orderId} has been placed`
            : "Your order has been placed"),
      );
    } catch (submitError) {
      setCheckoutStatus("error");
      setCheckoutMessage(
        submitError instanceof TypeError
          ? "Unable to reach the server. Please try again."
          : submitError.message || "Unable to place order.",
      );
    }
  }

  const pageHeader = (
    <PageHeader>
      <div>
        <BackLink to="/menu">
          <span aria-hidden="true">&larr;</span>
          Back to the menu
        </BackLink>
        <Title>
          {checkoutStatus === "success"
            ? "Your order is in"
            : "A little cart of happiness"}
        </Title>
        <Subtitle>
          {checkoutStatus === "success"
            ? "Thanks for choosing Hauska. We'll get the oven going"
            : "Good choices. Great pizza. Let's make this pizza night happen"}
        </Subtitle>
      </div>
      {checkoutStatus !== "success" && <CartSteps />}
    </PageHeader>
  );

  if (checkoutStatus === "success") {
    return (
      <Main>
        <Container>
          {pageHeader}
          <EmptyCard role="status">
            <EmptyTitle>Order placed</EmptyTitle>
            <EmptyText>{checkoutMessage}</EmptyText>
            <EmptyLink to="/menu">Back to the menu</EmptyLink>
          </EmptyCard>
        </Container>
      </Main>
    );
  }

  if (lines.length === 0) {
    return (
      <Main>
        <Container>
          {pageHeader}
          <EmptyCard>
            <EmptyTitle>Your cart is empty</EmptyTitle>
            <EmptyText>
              Pick a pizza or two and let&apos;s make it a pizza night
            </EmptyText>
            <EmptyLink to="/menu">Browse the menu</EmptyLink>
          </EmptyCard>
        </Container>
      </Main>
    );
  }

  return (
    <Main>
      <Container>
        {pageHeader}

        <Grid>
          <Left>
            <SectionHeadingRow>
              <SectionTitle>Your good choices</SectionTitle>
              <CountPill>{itemLabel}</CountPill>
            </SectionHeadingRow>

            <Items>
              {lines.map(({ line, menuItem }) => (
                <CartLine
                  key={line.lineId}
                  line={line}
                  menuItem={menuItem}
                  canOrder={canOrder}
                />
              ))}
            </Items>

            <NoteBlock>
              <NoteTitle>
                <NoteIcon />A note for the kitchen?{" "}
                <Optional>Optional</Optional>
              </NoteTitle>
              <NoteInput
                value={state.cart.comment}
                onChange={(event) => state.cart.setComment(event.target.value)}
                placeholder="Anything we should know about your order?"
                maxLength={300}
              />
            </NoteBlock>

            <Allergies>
              <InfoIcon style={{ flex: "none", marginTop: "1px" }} />
              <span>Allergies? Please contact us before ordering. </span>
            </Allergies>

            <Drinks>
              <DrinksTitle>Would you like something to drink?</DrinksTitle>
              <DrinksSubtitle>Favorites</DrinksSubtitle>
              <DrinksGrid>
                {drinkItems.map((drink) => (
                  <DrinkCard key={drink.id}>
                    <DrinkVisual drink={drink} />
                    <DrinkText>
                      <h3>{drink.name}</h3>
                      <p>{drink.description}</p>
                      <DrinkPrice>{formatPrice(drink.priceCents)}</DrinkPrice>
                    </DrinkText>
                    <AddDrink
                      type="button"
                      disabled={!canOrder}
                      aria-label={`Add ${drink.name} to cart`}
                      onClick={() => state.cart.addItem(drink.id)}
                    >
                      +
                    </AddDrink>
                  </DrinkCard>
                ))}
              </DrinksGrid>
            </Drinks>
          </Left>

          <Summary>
            <SummaryTitle>Your pizza plan</SummaryTitle>

            <TypeToggle>
              <TypeButton
                type="button"
                disabled={!settings.deliveryAvailable}
                $active={isDelivery}
                onClick={() => state.cart.setOrderType("delivery")}
              >
                <ScooterIcon />
                Delivery
              </TypeButton>

              <TypeButton
                type="button"
                disabled={!settings.pickupAvailable}
                $active={!isDelivery}
                onClick={() => state.cart.setOrderType("pickup")}
              >
                <BagIcon />
                Pick up
              </TypeButton>
            </TypeToggle>

            {/* Show the delivery minimum next to the delivery option */}
            {isDelivery && (
              <MinimumOrderNotice $met={meetsMinimumOrder}>
                <MinimumOrderIcon $met={meetsMinimumOrder}>
                  <InfoIcon size={20} />
                </MinimumOrderIcon>

                <MinimumOrderCopy>
                  <strong>
                    Minimum delivery order: {formatPrice(settings.minimumOrder)}
                  </strong>
                  <span>
                    {meetsMinimumOrder
                      ? "Minimum reached. You can continue with delivery."
                      : `Add ${formatPrice(remainingAmount)} more to continue with delivery.`}
                  </span>
                </MinimumOrderCopy>
              </MinimumOrderNotice>
            )}

            <PlanInfo>
              <PlanRow>
                <PlanIcon>
                  <ClockIcon size={24} />
                </PlanIcon>
                <PlanMain>
                  <strong>Preparation · {settings.preparationTime} min</strong>
                  <span>
                    {isDelivery
                      ? "Good things are on their way"
                      : "Ready to collect from Hauska"}
                  </span>
                </PlanMain>
              </PlanRow>
              <PlanRow>
                <PlanIcon>
                  <PinIcon size={24} />
                </PlanIcon>
                <PlanMain>
                  <strong>
                    {isDelivery ? "Where's pizza night?" : "Pickup location"}
                  </strong>
                  <span>
                    {isDelivery
                      ? "Add your delivery address at checkout"
                      : `${settings.restaurantName} . ${settings.address}`}
                  </span>
                </PlanMain>
              </PlanRow>
            </PlanInfo>

            <Divider />

            <SummaryRows>
              <SummaryRow>
                <span>Subtotal ({itemLabel})</span>
                <strong>{formatPrice(state.cart.subtotal)}</strong>
              </SummaryRow>
              <SummaryRow>
                <span>Delivery fee</span>
                <strong>
                  {isDelivery ? formatPrice(state.cart.deliveryFee) : "Free"}
                </strong>
              </SummaryRow>
            </SummaryRows>

            <FeeNote>
              {isDelivery
                ? "Delivery estimate. Confirmed with your address"
                : "Pickup estimate. We'll have it ready for you"}
            </FeeNote>

            <Divider />

            <TotalRow>
              <span>Total</span>
              <strong>{formatPrice(state.cart.total)}</strong>
            </TotalRow>
            <Vat>Including VAT</Vat>

            {/* Display restaurant availability warning */}
            {orderWarning && (
              <CheckoutNote role="alert">{orderWarning}</CheckoutNote>
            )}

            <CheckoutButton
              type="button"
              onClick={handleCheckout}
              disabled={checkoutStatus === "loading" || !canCheckout}
            >
              {checkoutStatus === "loading" ? (
                "Sending order..."
              ) : (
                <>
                  Continue to checkout <span aria-hidden="true">&rarr;</span>
                </>
              )}
            </CheckoutButton>
            {checkoutStatus === "error" && (
              <CheckoutNote role="alert">{checkoutMessage}</CheckoutNote>
            )}

            <Secure>
              <LockIcon />
              Secure checkout · No account needed
            </Secure>

            <Promo>
              <PromoIcon>
                <HeartIcon />
              </PromoIcon>
              <PromoText>
                <strong>Slow dough. Fast love</strong>
                <span>48-hour dough. Made fresh, every order</span>
              </PromoText>
            </Promo>
          </Summary>
        </Grid>
      </Container>
    </Main>
  );
});
