import { formatApplicationDate } from "../../utils/applicationDate";
import { getFollowUpStatus } from "../../utils/applicationFollowUp";

const tones = { Overdue: "overdue", "Due today": "today", Upcoming: "upcoming" };

export default function ApplicationFollowUp({ nextAction, followUpDate, today }) {
  if (typeof nextAction !== "string" || !nextAction.trim()) return null;
  const status = getFollowUpStatus(followUpDate, today);
  return (
    <div className="rt-follow-up" role="group" aria-label="Follow-up">
      <div className="rt-follow-up-copy">
        <span className="rt-follow-up-label">Next action</span>
        <p>{nextAction}</p>
      </div>
      <div className="rt-follow-up-meta">
        {followUpDate ? (
          <time dateTime={status ? followUpDate : undefined}>{formatApplicationDate(followUpDate)}</time>
        ) : <span>No date set</span>}
        {status && <span className={`rt-follow-up-badge rt-follow-up-${tones[status]}`}>{status}</span>}
      </div>
    </div>
  );
}
