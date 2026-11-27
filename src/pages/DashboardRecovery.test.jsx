import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import DashboardPage from "./DashboardPage";
import ApplicationCard from "../components/applications/ApplicationCard";
import ApplicationForm from "../components/applications/ApplicationForm";
import {
  loadApplications,
  saveApplications,
} from "../services/applicationStorage";

const key = "job-tracker-applications";
const application = {
  id: "recovery-1",
  company: "Example Company",
  role: "React Developer",
  appliedDate: "2026-11-27",
  status: "Applied",
};

it("shows recovery instead of crashing and preserves the original invalid data", async () => {
  const original = JSON.stringify([
    { ...application, appliedDate: "not-a-date" },
  ]);
  localStorage.setItem(key, original);
  const user = userEvent.setup();
  render(<DashboardPage />);
  expect(
    screen.getByRole("heading", { name: "Your saved data needs attention" }),
  ).toBeInTheDocument();
  expect(
    screen.getByRole("button", { name: "Add application" }),
  ).toBeDisabled();
  expect(localStorage.getItem(key)).toBe(original);

  const confirm = vi.spyOn(window, "confirm").mockReturnValue(false);
  await user.click(screen.getByRole("button", { name: "Start a fresh list" }));
  expect(localStorage.getItem(key)).toBe(original);

  confirm.mockReturnValue(true);
  await user.click(screen.getByRole("button", { name: "Start a fresh list" }));
  expect(loadApplications()).toEqual([]);
  expect(screen.getByRole("button", { name: "Add application" })).toBeEnabled();
  expect(
    screen.queryByRole("heading", { name: "Your saved data needs attention" }),
  ).not.toBeInTheDocument();
});

it("renders a defensive date fallback if a card receives invalid data", () => {
  render(
    <ApplicationCard
      application={{ ...application, appliedDate: "invalid-date" }}
    />,
  );
  expect(screen.getByText("Date unavailable")).toBeInTheDocument();
});

it("blocks a programmatic invalid form submission before saving", () => {
  const save = vi.fn();
  const { container } = render(
    <>
      <h2 id="add-application-heading">Add an application</h2>
      <ApplicationForm onSaveApplication={save} />
    </>,
  );
  fireEvent.submit(container.querySelector("form"));
  expect(save).not.toHaveBeenCalled();
  expect(screen.getByRole("alert")).toHaveTextContent("real applied date");
});

it("places filters before results and restores all records with clear filters", async () => {
  saveApplications([application]);
  const user = userEvent.setup();
  render(<DashboardPage />);
  const search = screen.getByRole("searchbox", { name: "Search applications" });
  const card = screen.getByRole("article");
  expect(
    search.compareDocumentPosition(card) & Node.DOCUMENT_POSITION_FOLLOWING,
  ).toBeTruthy();
  await user.type(search, "missing");
  expect(screen.queryAllByRole("article")).toHaveLength(0);
  await user.click(screen.getByRole("button", { name: "Clear filters" }));
  expect(screen.getByRole("article")).toBeInTheDocument();
  expect(screen.getByText("1 of 1 shown")).toBeInTheDocument();
});

it("focuses the form heading on open and returns focus on cancel", async () => {
  const user = userEvent.setup();
  render(<DashboardPage />);
  const add = screen.getByRole("button", { name: "Add application" });
  await user.click(add);
  expect(
    screen.getByRole("heading", { name: "Add an application" }),
  ).toHaveFocus();
  await user.click(screen.getByRole("button", { name: "Cancel" }));
  expect(add).toHaveFocus();
});

it("keeps the original data if starting a fresh list fails", async () => {
  const original = "{broken";
  localStorage.setItem(key, original);
  const user = userEvent.setup();
  render(<DashboardPage />);
  vi.spyOn(window, "confirm").mockReturnValue(true);
  vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
    throw new Error("Storage full");
  });
  await user.click(screen.getByRole("button", { name: "Start a fresh list" }));
  expect(localStorage.getItem(key)).toBe(original);
  expect(screen.getByText(/fresh list could not be saved/)).toBeInTheDocument();
});

it("does not show a blank screen for valid saved dates after a reload", () => {
  saveApplications([application]);
  const view = render(<DashboardPage />);
  expect(
    within(screen.getByRole("article")).getByText("27 Nov 2026"),
  ).toBeInTheDocument();
  view.unmount();
  render(<DashboardPage />);
  expect(
    screen.getByRole("heading", { name: "React Developer" }),
  ).toBeInTheDocument();
});

it("derives in-progress and offer totals from application records", () => {
  saveApplications([
    application,
    { ...application, id: "interview", status: "Interview" },
    { ...application, id: "offer", status: "Offer" },
    { ...application, id: "rejected", status: "Rejected" },
  ]);
  render(<DashboardPage />);
  const progress = screen.getByText("In progress", {
    selector: "dt",
  }).parentElement;
  const offers = screen.getByText("Offers", { selector: "dt" }).parentElement;
  expect(within(progress).getByRole("definition")).toHaveTextContent(/^2/);
  expect(within(offers).getByRole("definition")).toHaveTextContent(/^1/);
  expect(loadApplications()).toHaveLength(4);
});
