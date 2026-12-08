const FALSE_VALUES = new Set(["false", "0", "no", "off"]);

export function isFeatureEnabled(value, defaultValue = true) {
  if (value === undefined || value === null) {
    return defaultValue;
  }

  const normalized = String(value).trim().toLowerCase();

  if (normalized === "") {
    return defaultValue;
  }

  return !FALSE_VALUES.has(normalized);
}
