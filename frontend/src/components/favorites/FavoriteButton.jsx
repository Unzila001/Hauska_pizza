import { useState } from "react";
import styled from "styled-components";
import { observer } from "mobx-react-lite";
import { useLocation, useNavigate } from "react-router-dom";
import { HeartIcon } from "@hauska/icons";
import { state } from "@hauska/state";

const Button = styled.button`
  position: absolute;
  top: 12px;
  right: 12px;
  z-index: 4;
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  border: 0;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.94);
  color: ${({ $active }) => ($active ? "var(--accent)" : "var(--ink)")};
  box-shadow: 0 3px 12px rgba(22, 18, 15, 0.16);
  cursor: pointer;
  transition:
    color 160ms ease,
    transform 160ms ease,
    background-color 160ms ease;

  &:hover {
    color: var(--accent);
    background: #fff;
    transform: translateY(-1px);
  }

  &:disabled {
    cursor: wait;
    opacity: 0.65;
    transform: none;
  }

  &:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }
`;

export const FavoriteButton = observer(function FavoriteButton({
  menuItemId,
  label,
}) {
  const navigate = useNavigate();
  const location = useLocation();
  const [saving, setSaving] = useState(false);
  const active = state.favorites.has(menuItemId);

  const handleClick = async () => {
    if (!state.auth.isAuthenticated) {
      navigate("/login", {
        state: {
          returnTo: `${location.pathname}${location.search}${location.hash}`,
        },
      });
      return;
    }

    setSaving(true);

    try {
      await state.favorites.toggle(menuItemId);
    } catch (error) {
      alert(
        error instanceof Error
          ? error.message
          : "Unable to update favourites.",
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <Button
      type="button"
      $active={active}
      disabled={saving}
      aria-pressed={active}
      aria-label={`${active ? "Remove" : "Add"} ${label} ${
        active ? "from" : "to"
      } favourites`}
      title={active ? "Remove from favourites" : "Add to favourites"}
      onClick={handleClick}
    >
      <HeartIcon size={18} />
    </Button>
  );
});
