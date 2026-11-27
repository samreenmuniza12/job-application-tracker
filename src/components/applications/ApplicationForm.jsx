import { useState } from "react";
import Button from "../ui/Button";
import FollowUpFields from "./FollowUpFields";
import { getFollowUpError } from "../../utils/applicationFollowUp";
import { isValidApplicationDate } from "../../utils/applicationDate";

const inputClass =
  "mt-2 block min-h-11 w-full rounded-lg border border-slate-400 bg-white px-3 py-2 text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700";

export default function ApplicationForm({
  onSaveApplication,
  application = null,
  onCancel,
}) {
  const [company, setCompany] = useState(application?.company ?? "");
  const [role, setRole] = useState(application?.role ?? "");
  const [appliedDate, setAppliedDate] = useState(
    application?.appliedDate ?? "",
  );
  const [status, setStatus] = useState(application?.status ?? "Applied");
  const [nextAction, setNextAction] = useState(application?.nextAction ?? "");
  const [followUpDate, setFollowUpDate] = useState(application?.followUpDate ?? "");
  const [formError, setFormError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (
      !company.trim() ||
      !role.trim() ||
      !isValidApplicationDate(appliedDate) ||
      !["Applied", "Interview", "Offer", "Rejected"].includes(status)
    ) {
      setFormError(
        "Enter a company, role, supported status and a real applied date between 1900 and 9999.",
      );
      return;
    }
    const followUpError = getFollowUpError({ nextAction, followUpDate, appliedDate });
    if (followUpError) {
      setFormError(followUpError);
      return;
    }
    setFormError("");

    onSaveApplication({
      company: company.trim(),
      role: role.trim(),
      appliedDate,
      status,
      nextAction: nextAction.trim(),
      followUpDate,
    });

    if (application) return;

    setCompany("");
    setRole("");
    setAppliedDate("");
    setStatus("Applied");
    setNextAction("");
    setFollowUpDate("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      aria-labelledby="add-application-heading"
      className="mt-5"
    >
      <p className="text-sm text-slate-600">Company, role, applied date and status are required.</p>
      {formError && (
        <p
          role="alert"
          className="mt-3 rounded-lg bg-rose-50 p-3 text-sm text-rose-800"
        >
          {formError}
        </p>
      )}
      <div className="mt-4 grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="application-company"
            className="text-sm font-medium text-slate-900"
          >
            Company
          </label>
          <input
            id="application-company"
            name="company"
            type="text"
            value={company}
            onChange={(event) => setCompany(event.target.value)}
            required
            maxLength={100}
            pattern=".*\S.*"
            title="Enter a company name, not only spaces."
            className={inputClass}
          />
        </div>
        <div>
          <label
            htmlFor="application-role"
            className="text-sm font-medium text-slate-900"
          >
            Role
          </label>
          <input
            id="application-role"
            name="role"
            type="text"
            value={role}
            onChange={(event) => setRole(event.target.value)}
            required
            maxLength={120}
            pattern=".*\S.*"
            title="Enter a role, not only spaces."
            className={inputClass}
          />
        </div>
        <div>
          <label
            htmlFor="application-date"
            className="text-sm font-medium text-slate-900"
          >
            Applied date
          </label>
          <input
            id="application-date"
            name="appliedDate"
            type="date"
            value={appliedDate}
            onChange={(event) => setAppliedDate(event.target.value)}
            required
            min="1900-01-01"
            max="9999-12-31"
            className={inputClass}
          />
        </div>
        <div>
          <label
            htmlFor="application-status"
            className="text-sm font-medium text-slate-900"
          >
            Status
          </label>
          <select
            id="application-status"
            name="status"
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            required
            className={inputClass}
          >
            <option value="Applied">Applied</option>
            <option value="Interview">Interview</option>
            <option value="Offer">Offer</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>
      </div>
      <FollowUpFields nextAction={nextAction} followUpDate={followUpDate} appliedDate={appliedDate}
        onActionChange={setNextAction} onDateChange={setFollowUpDate}
        onClear={() => { setNextAction(""); setFollowUpDate(""); setFormError(""); }} inputClass={inputClass} />
      <div className="mt-6">
        <Button type="submit">
          {application ? "Save changes" : "Save application"}
        </Button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="ml-3 min-h-11 rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
