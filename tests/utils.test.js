import assert from "node:assert/strict";
import test from "node:test";
import { createLogger, formatLog } from "../src/logger.js";
import { isValidEmail, validateTaskPayload } from "../src/validator.js";

test("formatLog formats timestamp, level, and message", () => {
  const fixed = new Date("2026-12-30T12:00:00.000Z");
  assert.equal(formatLog("info", "Server started", fixed), "[2026-12-30T12:00:00.000Z] [INFO] Server started");
});

test("createLogger writes formatted output through provided writer", () => {
  const lines = [];
  const log = createLogger((line) => lines.push(line));
  log.warn("Check config");
  assert.equal(lines.length, 1);
  assert.ok(lines[0].includes("[WARN] Check config"));
});

test("isValidEmail validates basic email format", () => {
  assert.equal(isValidEmail("khushi@example.com"), true);
  assert.equal(isValidEmail("not-an-email"), false);
});

test("validateTaskPayload validates required title and priority enum", () => {
  assert.equal(validateTaskPayload({ title: "Read docs", priority: "high" }).length, 0);
  assert.equal(validateTaskPayload({ title: "" }).length > 0, true);
  assert.equal(validateTaskPayload({ title: "Test", priority: "urgent" }).length > 0, true);
});
