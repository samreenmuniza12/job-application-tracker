import { isValidApplicationDate } from "../utils/applicationDate";

import { getFollowUpError } from "../utils/applicationFollowUp";

const STORAGE_KEY = "job-tracker-applications";

const VALID_STATUSES = ["Applied", "Interview", "Offer", "Rejected"];

function isValidApplication(application) {
  if (!application || typeof application !== "object") {
    return false;
  }

  return (
    typeof application.id === "string" &&
    application.id.trim() !== "" &&
    typeof application.company === "string" &&
    application.company.trim() !== "" &&
    typeof application.role === "string" &&
    application.role.trim() !== "" &&
    isValidApplicationDate(application.appliedDate) &&
    VALID_STATUSES.includes(application.status) &&
    getFollowUpError(application) === ""
  );
}

export function loadApplications() {
  const saved = localStorage.getItem(STORAGE_KEY);

  if (saved === null) {
    return null;
  }

  const applications = JSON.parse(saved);

  if (
    !Array.isArray(applications) ||
    !applications.every(isValidApplication) ||
    new Set(applications.map((application) => application.id)).size !==
      applications.length
  ) {
    throw new Error("Saved applications contain invalid data.");
  }

  return applications;
}

export function saveApplications(applications) {
  if (
    !Array.isArray(applications) ||
    !applications.every(isValidApplication) ||
    new Set(applications.map((application) => application.id)).size !==
      applications.length
  ) {
    throw new Error("Applications contain invalid data.");
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(applications));
}

export function downloadApplicationBackup() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === null) throw new Error("No saved data is available.");
  const url = URL.createObjectURL(
    new Blob([saved], { type: "application/json" }),
  );
  const link = document.createElement("a");
  link.href = url;
  link.download = "roletrail-applications-backup.json";
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
