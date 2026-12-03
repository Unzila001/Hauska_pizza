const trimmed = (value) => String(value ?? "").trim();

export const patterns = {
  email: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
  name: /^[\p{L}][\p{L}\s'’.-]{0,49}$/u,
  phone: /^\+?[\d\s()-]{7,20}$/,
  address: /^[\p{L}\p{N}][\p{L}\p{N}\s.,'’#-]{2,99}$/u,
  city: /^[\p{L}][\p{L}\s'’.-]{1,49}$/u,
  postalCode: /^\d{5}$/,
  password: /^.{8,}$/,
};

export function validateLogin(values) {
  const errors = {};
  const email = trimmed(values.email);

  if (!email) {
    errors.email = "Email is required.";
  } else if (!patterns.email.test(email)) {
    errors.email = "Enter a valid email address.";
  }

  if (!values.password) {
    errors.password = "Password is required.";
  }

  return errors;
}

export function validateContactDetails(values) {
  const errors = {};

  const firstName = trimmed(values.firstName);
  if (!firstName) {
    errors.firstName = "First name is required.";
  } else if (!patterns.name.test(firstName)) {
    errors.firstName = "Use letters, spaces, apostrophes or hyphens.";
  }

  const lastName = trimmed(values.lastName);
  if (!lastName) {
    errors.lastName = "Last name is required.";
  } else if (!patterns.name.test(lastName)) {
    errors.lastName = "Use letters, spaces, apostrophes or hyphens.";
  }

  const email = trimmed(values.email);
  if (!email) {
    errors.email = "Email is required.";
  } else if (!patterns.email.test(email)) {
    errors.email = "Enter a valid email address.";
  }

  const phoneNumber = trimmed(values.phoneNumber);
  const phoneDigits = phoneNumber.replace(/\D/g, "");
  if (!phoneNumber) {
    errors.phoneNumber = "Phone number is required.";
  } else if (
    !patterns.phone.test(phoneNumber) ||
    phoneDigits.length < 7 ||
    phoneDigits.length > 15
  ) {
    errors.phoneNumber = "Enter a valid phone number (7–15 digits).";
  }

  return errors;
}

export function validateDeliveryAddress(values) {
  const errors = {};
  const address = trimmed(values.address);
  if (!address) {
    errors.address = "Address is required.";
  } else if (!patterns.address.test(address)) {
    errors.address = "Enter a valid street address.";
  }

  const city = trimmed(values.city);
  if (!city) {
    errors.city = "City is required.";
  } else if (!patterns.city.test(city)) {
    errors.city = "Enter a valid city.";
  }

  const postalCode = trimmed(values.postalCode);
  if (!postalCode) {
    errors.postalCode = "Postal code is required.";
  } else if (!patterns.postalCode.test(postalCode)) {
    errors.postalCode = "Enter a 5-digit postal code.";
  }

  return errors;
}

export function validateRegister(values) {
  const errors = {
    ...validateContactDetails(values),
    ...validateDeliveryAddress(values),
  };

  if (!values.password) {
    errors.password = "Password is required.";
  } else if (!patterns.password.test(values.password)) {
    errors.password = "Use at least 8 characters.";
  }

  if (!values.confirmPassword) {
    errors.confirmPassword = "Confirm your password.";
  } else if (values.confirmPassword !== values.password) {
    errors.confirmPassword = "Passwords do not match.";
  }

  return errors;
}
