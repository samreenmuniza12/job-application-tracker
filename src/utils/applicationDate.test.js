import { describe, expect, it } from "vitest";
import {
  isValidApplicationDate,
  formatApplicationDate,
} from "./applicationDate";

describe("application dates", () => {
  it.each(["2024-02-29", "2026-11-27", "1900-01-01", "9999-12-31"])(
    "accepts a real calendar date: %s",
    (value) => {
      expect(isValidApplicationDate(value)).toBe(true);
    },
  );
  it.each([
    "2026-02-29",
    "2026-04-31",
    "2026-13-01",
    "2026-00-01",
    "1899-12-31",
    "10000-01-01",
    "2026-1-01",
    "27/11/2026",
    "",
    "invalid-date",
    null,
    undefined,
  ])("rejects an invalid or unsupported date: %s", (value) => {
    expect(isValidApplicationDate(value)).toBe(false);
    expect(() => formatApplicationDate(value)).not.toThrow();
    expect(formatApplicationDate(value)).toBe("Date unavailable");
  });
  it("formats a valid date consistently in UTC", () => {
    expect(formatApplicationDate("2026-11-27")).toBe("27 Nov 2026");
  });
});
