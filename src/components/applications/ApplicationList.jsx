import ApplicationCard from "./ApplicationCard";
import EmptyState from "../ui/EmptyState";

export default function ApplicationList({ applications, onDelete, onEdit, today }) {
  if (applications.length === 0)
    return (
      <EmptyState
        title="Your next opportunity starts here"
        description="Add your first application to start building your list."
      />
    );
  return (
    <div className="rt-results">
      <div className="rt-list-head" aria-hidden="true">
        <span>POSITION</span>
        <span>COMPANY</span>
        <span>STATUS</span>
        <span>APPLIED</span>
        <span>ACTIONS</span>
      </div>
      <ul className="rt-application-list" aria-label="Applications">
        {applications.map((application) => (
          <li key={application.id}>
            <ApplicationCard
              application={application}
              today={today}
              onDelete={onDelete}
              onEdit={onEdit}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
