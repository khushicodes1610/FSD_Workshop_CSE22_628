export function isNonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

export function isValidEmail(value) {
  if (!isNonEmptyString(value)) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export function validateTaskPayload(payload) {
  const errors = [];
  if (!payload || typeof payload !== "object") {
    return ["Request body must be a JSON object."];
  }
  if (!isNonEmptyString(payload.title)) {
    errors.push("Task title is required.");
  }
  if (payload.priority !== undefined && !["low", "medium", "high"].includes(payload.priority)) {
    errors.push("Priority must be low, medium, or high.");
  }
  return errors;
}
