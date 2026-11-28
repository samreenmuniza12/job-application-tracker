export default function ApplicationSummary({ applications }) {
  const count = (status) =>
    applications.filter((application) => application.status === status).length;
  const summary = [
    {
      label: "Applications",
      count: applications.length,
      note: "Across every status",
      tone: "total",
      icon: "↗",
    },
    {
      label: "In progress",
      count: count("Applied") + count("Interview"),
      note: "Applied or interviewing",
      tone: "progress",
      icon: "◷",
    },
    {
      label: "Interviews",
      count: count("Interview"),
      note: "At the interview stage",
      tone: "interview",
      icon: "◎",
    },
    {
      label: "Offers",
      count: count("Offer"),
      note: "Opportunities to consider",
      tone: "offer",
      icon: "✓",
    },
  ];
  return (
    <section aria-labelledby="summary-heading" className="rt-summary-section">
      <h2 id="summary-heading" className="sr-only">
        Application summary
      </h2>
      <dl className="rt-summary-grid">
        {summary.map((item) => (
          <div key={item.label} className={`rt-stat rt-stat-${item.tone}`}>
            <dt className="rt-stat-label">
              {item.label}
              <span aria-hidden="true" className="rt-stat-icon">
                {item.icon}
              </span>
            </dt>
            <dd>
              <span className="rt-stat-value">{item.count}</span>
              <span className="rt-stat-note">{item.note}</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
