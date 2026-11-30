import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it } from "vitest";
import DashboardPage from "./DashboardPage";
import { loadApplications, saveApplications } from "../services/applicationStorage";
import { getLocalToday } from "../utils/applicationFollowUp";

const record = { id: "follow-up-1", company: "Example Company", role: "React Developer", appliedDate: "2020-01-01", status: "Applied" };
const edit = () => screen.getByRole("button", { name: "Edit React Developer at Example Company" });
const changeDate = (label, value) => fireEvent.change(screen.getByLabelText(label), { target: { value } });

it("adds a follow-up, trims the action and restores it after a remount", async () => {
  const user = userEvent.setup();
  const view = render(<DashboardPage />);
  await user.click(screen.getByRole("button", { name: "Add application" }));
  await user.type(screen.getByLabelText("Company"), record.company);
  await user.type(screen.getByLabelText("Role"), record.role);
  changeDate("Applied date", record.appliedDate);
  await user.type(screen.getByLabelText("Next action"), "  Email the recruiter  ");
  changeDate("Follow-up date", getLocalToday());
  await user.click(screen.getByRole("button", { name: "Save application" }));
  const saved = loadApplications()[0];
  expect(saved.nextAction).toBe("Email the recruiter");
  expect(saved.followUpDate).toBe(getLocalToday());
  expect(screen.getByLabelText("Next action")).toHaveValue("");
  view.unmount();
  render(<DashboardPage />);
  const followUp = screen.getByRole("group", { name: "Follow-up" });
  expect(within(followUp).getByText("Email the recruiter")).toBeInTheDocument();
  expect(within(followUp).getByText("Due today")).toBeInTheDocument();
});

it("edits a legacy record, cancels a reschedule and clears a finished follow-up without changing its ID", async () => {
  saveApplications([record]);
  const user = userEvent.setup();
  const view = render(<DashboardPage />);
  expect(screen.queryByRole("group", { name: "Follow-up" })).not.toBeInTheDocument();
  await user.click(edit());
  await user.type(screen.getByLabelText("Next action"), "Prepare interview notes");
  changeDate("Follow-up date", "2090-12-01");
  await user.click(screen.getByRole("button", { name: "Save changes" }));
  expect(loadApplications()).toEqual([{ ...record, nextAction: "Prepare interview notes", followUpDate: "2090-12-01" }]);
  expect(screen.getByText("Upcoming")).toBeInTheDocument();
  await user.click(edit());
  changeDate("Follow-up date", "2090-12-02");
  await user.click(screen.getByRole("button", { name: "Cancel" }));
  expect(loadApplications()[0].followUpDate).toBe("2090-12-01");
  await user.click(edit());
  await user.click(screen.getByRole("button", { name: "Clear follow-up" }));
  await user.click(screen.getByRole("button", { name: "Save changes" }));
  expect(loadApplications()).toEqual([{ ...record, nextAction: "", followUpDate: "" }]);
  view.unmount();
  render(<DashboardPage />);
  expect(screen.queryByRole("group", { name: "Follow-up" })).not.toBeInTheDocument();
});

it("blocks a date without an action and a date before the application", async () => {
  saveApplications([record]);
  const user = userEvent.setup();
  render(<DashboardPage />);
  await user.click(edit());
  changeDate("Follow-up date", "2026-12-01");
  const form = screen.getByRole("form", { name: "Edit application" });
  fireEvent.submit(form);
  expect(screen.getByRole("alert")).toHaveTextContent("Add a next action");
  expect(loadApplications()).toEqual([record]);
  await user.type(screen.getByLabelText("Next action"), "Email recruiter");
  changeDate("Follow-up date", "2019-12-31");
  fireEvent.submit(form);
  expect(screen.getByRole("alert")).toHaveTextContent("before the applied date");
  expect(loadApplications()).toEqual([record]);
});

it("can save an action without a date", async () => {
  saveApplications([record]);
  const user = userEvent.setup();
  render(<DashboardPage />);
  await user.click(edit());
  await user.type(screen.getByLabelText("Next action"), "Review job description");
  await user.click(screen.getByRole("button", { name: "Save changes" }));
  expect(within(screen.getByRole("group", { name: "Follow-up" })).getByText("No date set")).toBeInTheDocument();
  expect(loadApplications()[0].nextAction).toBe("Review job description");
});

it("shows overdue tasks and preserves filters when rescheduling", async () => {
  saveApplications([{ ...record, nextAction: "Check for a response", followUpDate: "2020-01-02" }]);
  const user = userEvent.setup();
  render(<DashboardPage />);
  expect(screen.getByText("Overdue")).toBeInTheDocument();
  await user.type(screen.getByRole("searchbox", { name: "Search applications" }), "Example");
  await user.click(edit());
  changeDate("Follow-up date", "2090-12-01");
  await user.click(screen.getByRole("button", { name: "Save changes" }));
  expect(screen.queryByText("Overdue")).not.toBeInTheDocument();
  expect(screen.getByText("Upcoming")).toBeInTheDocument();
  expect(screen.getByRole("searchbox", { name: "Search applications" })).toHaveValue("Example");
});

it("preserves malformed saved follow-ups and shows recovery", () => {
  const original = JSON.stringify([{ ...record, nextAction: "Call", followUpDate: "2026-02-30" }]);
  localStorage.setItem("job-tracker-applications", original);
  render(<DashboardPage />);
  expect(screen.getByRole("heading", { name: "Your saved data needs attention" })).toBeInTheDocument();
  expect(localStorage.getItem("job-tracker-applications")).toBe(original);
});
