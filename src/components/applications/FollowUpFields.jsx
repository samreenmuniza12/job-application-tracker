import { isValidApplicationDate } from "../../utils/applicationDate";
import { NEXT_ACTION_MAX_LENGTH } from "../../utils/applicationFollowUp";

export default function FollowUpFields({ nextAction, followUpDate, appliedDate, onActionChange, onDateChange, onClear, inputClass }) {
  return (
    <fieldset className="mt-6 min-w-0 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
      <legend className="px-1 text-base font-semibold text-slate-900">Follow-up (optional)</legend>
      <p id="follow-up-help" className="text-sm leading-6 text-slate-600">
        Plan your next step. Add an action before choosing a date. These are on-screen reminders, not notifications.
      </p>
      <div className="mt-4 grid gap-5 sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <div className="min-w-0">
          <label htmlFor="application-next-action" className="text-sm font-medium text-slate-900">Next action</label>
          <input id="application-next-action" name="nextAction" type="text" value={nextAction}
            onChange={event => onActionChange(event.target.value)} maxLength={NEXT_ACTION_MAX_LENGTH}
            placeholder="e.g. Email the recruiter" aria-describedby="follow-up-help" className={inputClass} />
        </div>
        <div className="min-w-0">
          <label htmlFor="application-follow-up-date" className="text-sm font-medium text-slate-900">Follow-up date</label>
          <input id="application-follow-up-date" name="followUpDate" type="date" value={followUpDate}
            onChange={event => onDateChange(event.target.value)} min={isValidApplicationDate(appliedDate) ? appliedDate : "1900-01-01"}
            max="9999-12-31" aria-describedby="follow-up-help" className={inputClass} />
        </div>
      </div>
      <p className="mt-3 text-sm leading-6 text-slate-600">Finished this step? Clear the follow-up and save, or replace it with your next action.</p>
      <button type="button" onClick={onClear} disabled={!nextAction && !followUpDate}
        className="mt-2 min-h-11 rounded-lg px-2 text-sm font-semibold text-indigo-700 underline underline-offset-4 disabled:text-slate-500 disabled:no-underline">Clear follow-up</button>
    </fieldset>
  );
}
