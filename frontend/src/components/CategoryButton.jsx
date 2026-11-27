import styled from "styled-components";

const Button = styled.button`
  height: 36px;
  padding: 0 22px;
  border: 0;
  border-radius: 999px;
  background: ${({ $active }) =>
    $active ? "var(--ink)" : "var(--surface-soft)"};
  color: ${({ $active }) => ($active ? "#fff" : "var(--ink)")};
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
  cursor: pointer;
  transition:
    background-color 160ms ease,
    color 160ms ease;

  &:hover {
    background: ${({ $active }) =>
      $active ? "#2b2521" : "var(--blush)"};
  }

  &:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }
`;

export function CategoryButton({ active = false, children, ...props }) {
  return (
    <Button type="button" $active={active} {...props}>
      {children}
    </Button>
  );
}
