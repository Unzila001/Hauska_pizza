import { useState } from "react";
import { useLocation } from "react-router-dom";
import { AuthShell } from "./AuthShell";
import { AuthField } from "./AuthField";
import {
  AltAction,
  AltLink,
  Checkbox,
  CheckboxRow,
  Form,
  FormError,
  SubmitButton,
} from "./authStyles";
import { state } from "@hauska/state";
import { validateLogin } from "@hauska/utils/validation";

function getErrorMessage(error) {
  if (error instanceof TypeError) {
    return "Unable to reach the server. Please try again.";
  }

  return error instanceof Error ? error.message : "Unable to log in.";
}

const fieldIds = {
  email: "login-email",
  password: "login-password",
};

export function Login() {
  const { state: navigationState } = useLocation();
  const [values, setValues] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [rememberMe, setRememberMe] = useState(false);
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

    const validationErrors = validateLogin(values);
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
      await state.auth.login(
        {
          email: values.email.trim(),
          password: values.password,
        },
        { rememberMe },
      );
    } catch (submitError) {
      setError(getErrorMessage(submitError));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthShell title="Log in to HauskaPizza">
      <Form onSubmit={handleSubmit} noValidate>
        <AuthField
          id="login-email"
          label="Email"
          error={errors.email}
          name="email"
          type="email"
          autoComplete="email"
          placeholder="Enter your email"
          value={values.email}
          onChange={(event) => updateValue("email", event.target.value)}
          disabled={submitting}
          required
        />

        <AuthField
          id="login-password"
          label="Password"
          error={errors.password}
          name="password"
          type="password"
          autoComplete="current-password"
          placeholder="Enter your password"
          value={values.password}
          onChange={(event) => updateValue("password", event.target.value)}
          disabled={submitting}
          required
        />

        <CheckboxRow>
          <Checkbox
            name="rememberMe"
            checked={rememberMe}
            onChange={(event) => setRememberMe(event.target.checked)}
            disabled={submitting}
          />
          Remember me
        </CheckboxRow>

        {error && <FormError role="alert">{error}</FormError>}

        <SubmitButton type="submit" disabled={submitting}>
          {submitting ? "Logging in..." : "Log in"}
        </SubmitButton>

        <AltAction>
          Don&apos;t have an account?{" "}
          <AltLink to="/register" state={navigationState}>
            Sign up
          </AltLink>
        </AltAction>
      </Form>
    </AuthShell>
  );
}
