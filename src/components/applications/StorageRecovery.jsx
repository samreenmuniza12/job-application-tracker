export default function StorageRecovery({ message, onBackup, onReset }) {
  return (
    <section
      aria-labelledby="storage-recovery-title"
      className="mt-6 rounded-2xl border border-amber-300 bg-amber-50 p-5 text-amber-950"
    >
      <h2 id="storage-recovery-title" className="font-semibold">
        Your saved data needs attention
      </h2>
      <p role="alert" className="mt-2 text-sm leading-6">
        {message}
      </p>
      <p className="mt-2 text-sm leading-6">
        Your original data has not been changed. Download a backup before
        starting a fresh list. Editing is paused to protect your saved entries.
      </p>
      <div className="mt-3 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={onBackup}
          className="min-h-11 rounded-lg border border-amber-400 bg-white px-4 py-2 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          Download saved data
        </button>
        <button
          type="button"
          onClick={onReset}
          className="min-h-11 rounded-lg px-4 py-2 text-sm font-semibold underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          Start a fresh list
        </button>
      </div>
    </section>
  );
}
