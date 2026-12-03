import { useState } from "react";
import { useLocation } from "react-router-dom";
import { AuthShell } from "./AuthShell";
import { AuthField } from "./AuthField";
import {
  AltAction,
  AltLink,
  FieldRow,
  Form,
  FormError,
  SubmitButton,
} from "./authStyles";
import { state } from "@hauska/state";
import { validateRegister } from "@hauska/utils/validation";

const initialValues = {
  firstName: "",
  lastName: "",
  email: "",
  phoneNumber: "",
  address: "",
  city: "",
  postalCode: "",
  password: "",
  confirmPassword: "",
};

function getErrorMessage(error) {
  if (error instanceof TypeError) {
    return "Unable to reach the server. Please try again.";
  }

  return error instanceof Error ? error.message : "Unable to register.";
}

const fieldIds = {
  firstName: "register-first-name",
  lastName: "register-last-name",
  email: "register-email",
  phoneNumber: "register-phone",
  address: "register-address",
  city: "register-city",
  postalCode: "register-postal-code",
  password: "register-password",
  confirmPassword: "register-confirm-password",
};

export function Register() {
  const { state: navigationState } = useLocation();
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  function updateValue(field, value) {
    setValues((current) => ({ ...current, [field]: value }));

    if (errors[field]) {
      setErrors((current) => ({ ...current, [field]: undefined }));
    }

    if (error) {
      setError(null);
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const validationErrors = validateRegister(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setError("Please fix the highlighted fields.");

      const firstError = Object.keys(validationErrors)[0];
      document.getElementById(fieldIds[firstError])?.focus();
      return;
    }

    setErrors({});
    setError(null);
    setSubmitting(true);

    try {
      await state.auth.register({
        firstName: values.firstName.trim(),
        lastName: values.lastName.trim(),
        email: values.email.trim(),
        phoneNumber: values.phoneNumber.trim(),
        address: values.address.trim(),
        city: values.city.trim(),
        postalCode: values.postalCode.trim(),
        password: values.password,
      });
    } catch (submitError) {
      setError(getErrorMessage(submitError));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthShell title="Create an account">
      <Form onSubmit={handleSubmit} noValidate>
        <FieldRow>
          <AuthField
            id="register-first-name"
            label="First name"
            error={errors.firstName}
            name="firstName"
            type="text"
            autoComplete="given-name"
            placeholder="John"
            value={values.firstName}
            onChange={(event) => updateValue("firstName", event.target.value)}
            disabled={submitting}
            required
          />

          <AuthField
            id="register-last-name"
            label="Last name"
            error={errors.lastName}
            name="lastName"
            type="text"
            autoComplete="family-name"
            placeholder="Doe"
            value={values.lastName}
            onChange={(event) => updateValue("lastName", event.target.value)}
            disabled={submitting}
            required
          />
        </FieldRow>

        <AuthField
          id="register-email"
          label="Email"
          error={errors.email}
          name="email"
          type="email"
          autoComplete="email"
          placeholder="john.doe@example.com"
          value={values.email}
          onChange={(event) => updateValue("email", event.target.value)}
          disabled={submitting}
          required
        />

        <AuthField
          id="register-phone"
          label="Phone number"
          error={errors.phoneNumber}
          name="phoneNumber"
          type="tel"
          autoComplete="tel"
          placeholder="+358 40 123 4567"
          value={values.phoneNumber}
          onChange={(event) => updateValue("phoneNumber", event.target.value)}
          disabled={submitting}
          required
        />

        <AuthField
          id="register-address"
          label="Address"
          error={errors.address}
          name="address"
          type="text"
          autoComplete="address-line1"
          placeholder="Mannerheimintie 12 A 4"
          value={values.address}
          onChange={(event) => updateValue("address", event.target.value)}
          disabled={submitting}
          required
        />

        <FieldRow>
          <AuthField
            id="register-city"
            label="City"
            error={errors.city}
            name="city"
            type="text"
            autoComplete="address-level2"
            placeholder="Helsinki"
            value={values.city}
            onChange={(event) => updateValue("city", event.target.value)}
            disabled={submitting}
            required
          />

          <AuthField
            id="register-postal-code"
            label="Postal code"
            error={errors.postalCode}
            name="postalCode"
            type="text"
            inputMode="numeric"
            autoComplete="postal-code"
            placeholder="00100"
            value={values.postalCode}
            onChange={(event) => updateValue("postalCode", event.target.value)}
            disabled={submitting}
            required
          />
        </FieldRow>

        <AuthField
          id="register-password"
          label="Password"
          error={errors.password}
          name="password"
          type="password"
          autoComplete="new-password"
          placeholder="Enter your password"
          value={values.password}
          onChange={(event) => updateValue("password", event.target.value)}
          disabled={submitting}
          required
        />

        <AuthField
          id="register-confirm-password"
          label="Confirm Password"
          error={errors.confirmPassword}
          name="confirmPassword"
          type="password"
          autoComplete="new-password"
          placeholder="Enter your password"
          value={values.confirmPassword}
          onChange={(event) =>
            updateValue("confirmPassword", event.target.value)
          }
          disabled={submitting}
          required
        />

        {error && <FormError role="alert">{error}</FormError>}

        <SubmitButton type="submit" disabled={submitting}>
          {submitting ? "Creating account..." : "Create account"}
        </SubmitButton>

        <AltAction>
          Already have an account?{" "}
          <AltLink to="/login" state={navigationState}>
            Log in
          </AltLink>
        </AltAction>
      </Form>
    </AuthShell>
  );
}
