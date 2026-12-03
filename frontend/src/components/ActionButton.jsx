import styled from "styled-components";

export const ActionButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 0;
  border-radius: var(--radius-pill);
  font-size: 13px;
  font-weight: 600;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  transition:
    background-color 160ms ease,
    transform 160ms ease;

  &:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 3px;
  }

  &:active {
    transform: translateY(1px);
  }
`;

export const TextButton = styled(ActionButton)`
  padding: 12px 14px;
  color: var(--ink);
  background: transparent;

  &:hover {
    background: var(--surface-soft);
  }
`;
