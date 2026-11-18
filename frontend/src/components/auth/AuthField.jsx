import { Field, FieldError, Input, Label } from "./authStyles";

export function AuthField({ id, label, error, ...inputProps }) {
  const errorId = error ? `${id}-error` : undefined;

  return (
    <Field>
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={errorId}
        {...inputProps}
      />
      {error && <FieldError id={errorId}>{error}</FieldError>}
    </Field>
  );
}
