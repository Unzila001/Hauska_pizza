import styled from "styled-components";
import { Link } from "react-router-dom";

const StyledLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 13px;
  font-weight: 500;
  line-height: 1.4;
  color: var(--accent);
  transition: color 160ms ease;

  &:hover {
    color: var(--accent-hover);

    .back-link-label {
      text-decoration: underline;
    }
  }

  &:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 4px;
    border-radius: 2px;
  }
`;

export function BackLink({ children, ...props }) {
  return (
    <StyledLink {...props}>
      <span aria-hidden="true">&larr;</span>
      <span className="back-link-label">{children}</span>
    </StyledLink>
  );
}
