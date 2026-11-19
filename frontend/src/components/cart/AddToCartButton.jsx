import styled from "styled-components";
import { state } from "@hauska/state";
import { bumpCart } from "@hauska/utils/cartAnimation";

const Button = styled.button`
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border: 0;
  user-select: none;
  border-radius: 50%;
  background: var(--blush);
  color: var(--accent);
  font-size: 22px;
  font-weight: 400;
  line-height: 1;
  cursor: pointer;
  transition:
    background-color 160ms ease,
    color 160ms ease,
    transform 120ms ease;

  &:hover {
    background: var(--accent);
    color: #fff;
  }

  &:active {
    transform: translateY(1px);
  }

  &:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 3px;
  }

  @media (max-width: 600px) {
    width: 32px;
    height: 32px;
    font-size: 20px;
  }
`;

export function AddToCartButton({ menuItemId, label }) {
  return (
    <Button
      type="button"
      aria-label={`Add ${label} to cart`}
      onClick={() => {
        state.cart.addItem(menuItemId);
        bumpCart();
      }}
    >
      +
    </Button>
  );
}
