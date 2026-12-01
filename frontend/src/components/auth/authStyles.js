import styled from "styled-components";
import { Link } from "react-router-dom";

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 18px;
`;

export const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const FieldError = styled.p`
  margin: 0;
  color: #b51f44;
  font-size: 11.5px;
  line-height: 1.45;
`;

export const FieldRow = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 420px) {
    grid-template-columns: 1fr;
  }
`;

export const Label = styled.label`
  font-size: 13px;
  font-weight: 600;
  line-height: 1.4;
  color: var(--ink);
`;

export const Input = styled.input`
  width: 100%;
  height: 42px;
  padding: 0 14px;
  border: 1px solid #dcd7d2;
  border-radius: 6px;
  background: #fff;
  color: var(--ink);
  font: inherit;
  font-size: 13px;
  outline: none;
  transition:
    border-color 160ms ease,
    box-shadow 160ms ease;

  &::placeholder {
    color: var(--muted);
    opacity: 1;
  }

  &:focus {
    border-color: var(--accent);
    box-shadow: 0 0 0 3px rgba(236, 69, 105, 0.12);
  }

  &[aria-invalid="true"] {
    border-color: #d9365a;
  }

  &[aria-invalid="true"]:focus {
    box-shadow: 0 0 0 3px rgba(217, 54, 90, 0.12);
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.65;
  }

  @media (max-width: 600px) {
    height: 44px;
    font-size: 16px;
  }
`;

export const CheckboxRow = styled.label`
  display: flex;
  align-items: center;
  gap: 8px;
  width: max-content;
  font-size: 13px;
  line-height: 1.4;
  color: var(--ink);
  cursor: pointer;
`;

export const Checkbox = styled.input.attrs({ type: "checkbox" })`
  width: 16px;
  height: 16px;
  margin: 0;
  flex: none;
  appearance: none;
  border: 1.5px solid var(--accent);
  border-radius: 3px;
  background-color: #fff;
  background-position: center;
  background-repeat: no-repeat;
  background-size: 10px 8px;
  cursor: pointer;
  transition: background-color 160ms ease;

  &:checked {
    background-color: var(--accent);
    background-image: url("data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20width='10'%20height='8'%20viewBox='0%200%2010%208'%3E%3Cpath%20d='M1%204.2L3.4%206.6L9%201'%20fill='none'%20stroke='%23fff'%20stroke-width='1.7'%20stroke-linecap='round'%20stroke-linejoin='round'/%3E%3C/svg%3E");
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }

  &:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }
`;

export const FormError = styled.p`
  margin: 0;
  padding: 10px 12px;
  border: 1px solid #f2c4cf;
  border-radius: 6px;
  background: #fff2f5;
  color: #b51f44;
  font-size: 12px;
  line-height: 1.5;
`;

export const SubmitButton = styled.button`
  width: 100%;
  height: 42px;
  margin-top: 4px;
  border: 0;
  border-radius: 6px;
  background: var(--accent);
  color: #fff;
  font: inherit;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition:
    background-color 160ms ease,
    opacity 160ms ease;

  &:hover:not(:disabled) {
    background: var(--accent-hover);
  }

  &:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 3px;
  }

  &:disabled {
    cursor: wait;
    opacity: 0.65;
  }

  @media (max-width: 600px) {
    height: 44px;
  }
`;

export const AltAction = styled.p`
  margin: 2px 0 0;
  text-align: center;
  font-size: 13px;
  line-height: 1.5;
  color: var(--muted);
`;

export const AltLink = styled(Link)`
  color: var(--accent);
  font-weight: 500;

  &:hover {
    text-decoration: underline;
  }

  &:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 3px;
    border-radius: 2px;
  }
`;
