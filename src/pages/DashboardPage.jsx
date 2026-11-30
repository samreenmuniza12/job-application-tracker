import { useEffect, useRef, useState } from "react";
import useLocalToday from "../hooks/useLocalToday";
import ApplicationForm from "../components/applications/ApplicationForm";
import WorkspaceShell from "../components/layout/WorkspaceShell";
import "../workspace.css";
import Button from "../components/ui/Button";
import ApplicationList from "../components/applications/ApplicationList";
import ApplicationSummary from "../components/applications/ApplicationSummary";
import ApplicationFilters from "../components/applications/ApplicationFilters";
import StorageRecovery from "../components/applications/StorageRecovery";
import { sampleApplications } from "../data/sampleApplications";
import {
  loadApplications,
  saveApplications,
  downloadApplicationBackup,
} from "../services/applicationStorage";

function getInitialStorage() {
  try {
    return { applications: loadApplications(), error: "" };
  } catch {
    return {
      applications: [],
      error:
        "Saved applications could not be loaded. The saved data may be invalid, or browser storage may be unavailable.",
    };
  }
}

export default function DashboardPage() {
  const today = useLocalToday();
  const [initialStorage] = useState(getInitialStorage);
  const [userApplications, setUserApplications] = useState(
    initialStorage.applications ?? [],
  );
  const [loadError, setLoadError] = useState(initialStorage.error);
  const [storageError, setStorageError] = useState("");
  const [isDemo, setIsDemo] = useState(initialStorage.applications === null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingApplication, setEditingApplication] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortOrder, setSortOrder] = useState("newest");
  const formHeading = useRef(null);
  const addButton = useRef(null);

  useEffect(() => {
    if (isFormOpen) formHeading.current?.focus();
  }, [isFormOpen, editingApplication]);

  const applications = isDemo ? sampleApplications : userApplications;
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const visibleApplications = applications
    .filter(
      (application) =>
        (application.company.toLowerCase().includes(normalizedQuery) ||
          application.role.toLowerCase().includes(normalizedQuery)) &&
        (statusFilter === "all" || application.status === statusFilter),
    )
    .sort((a, b) =>
      sortOrder === "newest"
        ? b.appliedDate.localeCompare(a.appliedDate)
        : a.appliedDate.localeCompare(b.appliedDate),
    );

  function clearFilters() {
    setSearchQuery("");
    setStatusFilter("all");
    setSortOrder("newest");
  }

  function handleCancelEditing() {
    setEditingApplication(null);
    setIsFormOpen(false);
    addButton.current?.focus();
  }

  function handleToggleForm() {
    setEditingApplication(null);
    setIsFormOpen((previous) => !previous);
  }

  function handleEditApplication(application) {
    setEditingApplication(application);
    setIsFormOpen(true);
    setSuccessMessage("");
  }

  function persistApplications(nextApplications) {
    setUserApplications(nextApplications);
    setIsDemo(false);
    try {
      saveApplications(nextApplications);
      setStorageError("");
    } catch {
      setStorageError(
        "Changes could not be saved. They may be lost on refresh.",
      );
    }
  }

  function handleUpdateApplication(values) {
    persistApplications(
      userApplications.map((application) =>
        application.id === editingApplication.id
          ? { ...application, ...values }
          : application,
      ),
    );
    setSuccessMessage(`Updated ${values.role} at ${values.company}.`);
    handleCancelEditing();
  }

  function handleDeleteApplication(application) {
    if (
      !window.confirm(`Delete ${application.role} at ${application.company}?`)
    )
      return;
    if (editingApplication?.id === application.id) handleCancelEditing();
    persistApplications(
      userApplications.filter((item) => item.id !== application.id),
    );
    setSuccessMessage(`Deleted ${application.role} at ${application.company}.`);
  }

  function handleAddApplication(values) {
    const nextApplications = [
      { ...values, id: crypto.randomUUID() },
      ...userApplications,
    ];
    persistApplications(nextApplications);
    clearFilters();
    setSuccessMessage(
      `Added ${values.role} at ${values.company}. Total applications: ${nextApplications.length}.`,
    );
  }

  function handleBackup() {
    try {
      downloadApplicationBackup();
    } catch {
      setStorageError(
        "The backup could not be downloaded. Browser storage may be unavailable.",
      );
    }
  }

  function handleReset() {
    if (
      !window.confirm(
        "Replace saved applications with an empty list? Download a backup first. This cannot be undone.",
      )
    )
      return;
    try {
      saveApplications([]);
      setUserApplications([]);
      setIsDemo(false);
      setLoadError("");
      setStorageError("");
      clearFilters();
      setSuccessMessage("A fresh application list is ready.");
    } catch {
      setStorageError(
        "A fresh list could not be saved. Your original data has not been changed.",
      );
    }
  }

  return (
    <WorkspaceShell>
      <main id="main-content" tabIndex={-1} className="rt-content">
        <div id="overview" className="rt-page-heading">
          <div>
            <p className="rt-eyebrow">MAKE YOUR NEXT MOVE</p>
            <h1>Applications</h1>
            <p>A clear view of every opportunity.</p>
          </div>
          <Button
            buttonRef={addButton}
            disabled={Boolean(loadError)}
            onClick={handleToggleForm}
            expanded={isFormOpen}
            controls="add-application-section"
          >
            <span aria-hidden="true">{isFormOpen ? "−" : "+"}</span>{" "}
            {isFormOpen ? "Close form" : "Add application"}
          </Button>
        </div>
        {loadError && (
          <StorageRecovery
            message={loadError}
            onBackup={handleBackup}
            onReset={handleReset}
          />
        )}
        <section
          id="add-application-section"
          hidden={!isFormOpen}
          aria-labelledby="add-application-heading"
          className="rt-form-panel"
        >
          <h2 ref={formHeading} tabIndex={-1} id="add-application-heading">
            {editingApplication ? "Edit application" : "Add an application"}
          </h2>
          <p>
            Record the opportunity and plan your next step.
          </p>
          <ApplicationForm
            key={editingApplication?.id ?? "new"}
            application={editingApplication}
            onSaveApplication={
              editingApplication
                ? handleUpdateApplication
                : handleAddApplication
            }
            onCancel={handleCancelEditing}
          />
        </section>
        <p
          role="status"
          aria-atomic="true"
          className={successMessage ? "rt-notice" : "sr-only"}
        >
          {successMessage}
        </p>
        {storageError && (
          <p role="alert" className="rt-storage-error">
            {storageError}
          </p>
        )}
        {!loadError && (
          <>
            <ApplicationSummary applications={applications} />
            <section
              aria-labelledby="applications-heading"
              className="rt-section"
            >
              <div className="rt-section-heading">
                <div className="rt-section-title-group">
                  <h2 id="applications-heading">
                    {isDemo ? "Sample applications" : "Your applications"}
                  </h2>
                  <span className="rt-record-count">{applications.length}</span>
                </div>
                {isDemo && (
                  <p className="rt-demo-label">
                    <strong>Demo mode:</strong> Fictional examples. Add your
                    first application to start your own list.
                  </p>
                )}
              </div>
              <ApplicationFilters
                searchQuery={searchQuery}
                statusFilter={statusFilter}
                sortOrder={sortOrder}
                onSearchChange={setSearchQuery}
                onStatusChange={setStatusFilter}
                onSortChange={setSortOrder}
                onClear={clearFilters}
              />
              {applications.length > 0 && visibleApplications.length === 0 ? (
                <div className="rt-empty-results">
                  <h3>No matching applications</h3>
                  <p>
                    Try another company or job title, or clear your filters.
                  </p>
                  <button type="button" onClick={clearFilters}>
                    Show all applications
                  </button>
                </div>
              ) : (
                <ApplicationList
                  applications={visibleApplications}
                  today={today}
                  onDelete={isDemo ? undefined : handleDeleteApplication}
                  onEdit={isDemo ? undefined : handleEditApplication}
                />
              )}
              <div className="rt-results-footer">
                <p role="status" aria-atomic="true">
                  <strong>
                    {visibleApplications.length} of {applications.length} shown
                  </strong>
                </p>
                <span>Dates shown by application date</span>
              </div>
            </section>
          </>
        )}
        <div className="rt-bottom-note">
          <span>RoleTrail</span>
          <span>Stored only in this browser</span>
        </div>
      </main>
    </WorkspaceShell>
  );
}
