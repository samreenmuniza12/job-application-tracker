import { isValidApplicationDate } from "./applicationDate";

export const NEXT_ACTION_MAX_LENGTH = 160;

export function getLocalToday(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

export function getFollowUpError({ nextAction = "", followUpDate = "", appliedDate }) {
  if (typeof nextAction !== "string" || nextAction.length > NEXT_ACTION_MAX_LENGTH) {
    return "Next action must be text with 160 characters or fewer.";
  }
  if (typeof followUpDate !== "string" || (followUpDate && !isValidApplicationDate(followUpDate))) {
    return "Enter a real follow-up date between 1900 and 9999.";
  }
  if (followUpDate && !nextAction.trim()) {
    return "Add a next action for the follow-up date, or clear the date.";
  }
  if (followUpDate && isValidApplicationDate(appliedDate) && followUpDate < appliedDate) {
    return "Follow-up date cannot be before the applied date.";
  }
  return "";
}

export function getFollowUpStatus(followUpDate, today = getLocalToday()) {
  if (!isValidApplicationDate(followUpDate) || !isValidApplicationDate(today)) return null;
  if (followUpDate < today) return "Overdue";
  if (followUpDate === today) return "Due today";
  return "Upcoming";
}
