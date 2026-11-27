import { describe, expect, it } from "vitest";
import { getFollowUpError, getFollowUpStatus, getLocalToday } from "./applicationFollowUp";

const base = { appliedDate: "2026-11-01" };

describe("follow-up dates and validation", () => {
  it("uses local calendar parts rather than UTC conversion", () => {
    const date = new Date(2026, 10, 30, 0, 5);
    date.toISOString = () => "2026-11-29T19:05:00.000Z";
    expect(getLocalToday(date)).toBe("2026-11-30");
  });
  it.each([
    ["2026-11-29", "Overdue"],
    ["2026-11-30", "Due today"],
    ["2026-12-01", "Upcoming"],
    ["", null],
    ["2026-02-30", null],
  ])("classifies %s against the local reference day", (date, expected) => {
    expect(getFollowUpStatus(date, "2026-11-30")).toBe(expected);
  });
  it("accepts legacy records, an unscheduled action and a valid past due action", () => {
    expect(getFollowUpError(base)).toBe("");
    expect(getFollowUpError({ ...base, nextAction: "Email recruiter" })).toBe("");
    expect(getFollowUpError({ ...base, nextAction: "Email recruiter", followUpDate: "2026-11-02" })).toBe("");
  });
  it.each([
    [{ nextAction: "   ", followUpDate: "2026-12-01" }, /Add a next action/],
    [{ nextAction: "Call", followUpDate: "2026-10-31" }, /before the applied date/],
    [{ nextAction: "Call", followUpDate: "2026-02-30" }, /real follow-up date/],
    [{ nextAction: 123 }, /must be text/],
    [{ nextAction: null }, /must be text/],
    [{ nextAction: "x".repeat(161) }, /160 characters/],
    [{ nextAction: "Call", followUpDate: null }, /real follow-up date/],
  ])("rejects an invalid follow-up %#", (fields, error) => {
    expect(getFollowUpError({ ...base, ...fields })).toMatch(error);
  });
});
