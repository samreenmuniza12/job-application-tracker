import ApplicationFollowUp from "./ApplicationFollowUp";
import StatusBadge from "../ui/StatusBadge";
import {
  formatApplicationDate,
  isValidApplicationDate,
} from "../../utils/applicationDate";

export default function ApplicationCard({ application, onDelete, onEdit, today }) {
  const { company, role, appliedDate, status } = application;
  const tone =
    [...company].reduce(
      (total, character) => total + character.charCodeAt(0),
      0,
    ) % 4;
  return (
    <article className="rt-application-row">
      <div className="rt-position-cell">
        <span
          className={`rt-company-mark rt-company-tone-${tone}`}
          aria-hidden="true"
        >
          {company.slice(0, 1).toUpperCase()}
        </span>
        <h3>{role}</h3>
      </div>
      <p className="rt-company-cell">
        <span className="rt-mobile-label">Company</span>
        {company}
      </p>
      <div className="rt-status-cell">
        <span className="rt-mobile-label">Status</span>
        <StatusBadge status={status} />
      </div>
      <p className="rt-date-cell">
        <span className="rt-mobile-label">Applied</span>
        {isValidApplicationDate(appliedDate) ? (
          <time dateTime={appliedDate}>
            {formatApplicationDate(appliedDate)}
          </time>
        ) : (
          <span>Date unavailable</span>
        )}
      </p>
      <div className="rt-actions-cell">
        {onEdit && (
          <button
            type="button"
            onClick={() => onEdit(application)}
            aria-label={`Edit ${role} at ${company}`}
            className="rt-row-edit"
          >
            Edit <span aria-hidden="true">↗</span>
          </button>
        )}
        {onDelete && (
          <button
            type="button"
            onClick={() => onDelete(application)}
            aria-label={`Delete ${role} at ${company}`}
            className="rt-row-delete"
          >
            Delete
          </button>
        )}
        {!onEdit && !onDelete && (
          <span className="rt-example-label">Example</span>
        )}
      </div>
      <ApplicationFollowUp nextAction={application.nextAction} followUpDate={application.followUpDate} today={today} />
    </article>
  );
}
