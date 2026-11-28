export default function WorkspaceShell({ children }) {
  return (
    <div className="rt-workspace">
      <a href="#main-content" className="rt-skip">
        Skip to main content
      </a>
      <aside className="rt-sidebar" aria-label="Workspace">
        <a
          className="rt-brand"
          href="#overview"
          aria-label="RoleTrail overview"
        >
          <span className="rt-brand-mark" aria-hidden="true">
            r<span>.</span>
          </span>
          <span>
            RoleTrail<span className="rt-brand-caption">YOUR NEXT CHAPTER</span>
          </span>
        </a>
        <div className="rt-nav-label">WORKSPACE</div>
        <nav aria-label="Workspace navigation">
          <a className="rt-nav-item" href="#overview">
            <span aria-hidden="true">◈</span> Overview
          </a>
          <a className="rt-nav-item rt-nav-active" href="#applications-heading">
            <span aria-hidden="true">▤</span> Applications{" "}
            <span className="rt-nav-arrow" aria-hidden="true">
              ↗
            </span>
          </a>
        </nav>
        <div className="rt-sidebar-bottom">
          <div className="rt-local">
            <span className="rt-local-dot" aria-hidden="true" />
            <span>Local workspace</span>
          </div>
          <details className="rt-data-details">
            <summary>About your data</summary>
            <p>
              Entries stay in this browser. There is no account or cloud sync.
              Clearing site data removes saved applications.
            </p>
          </details>
        </div>
      </aside>
      <div className="rt-main-area">
        <div className="rt-topbar">
          <span>
            Workspace <span className="rt-slash">/</span>{" "}
            <strong>Applications</strong>
          </span>
          <span className="rt-topbar-note">
            <span aria-hidden="true">●</span> On this device
          </span>
        </div>
        {children}
      </div>
    </div>
  );
}
