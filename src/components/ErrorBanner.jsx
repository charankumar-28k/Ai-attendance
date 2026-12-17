export default function ErrorBanner({ isOnline, onRetry }) {
  if (isOnline) return null;

  return (
    <div
      id="global-error-banner"
      className="mx-4 md:mx-6 mt-4 rounded-xl bg-rose-50 dark:bg-rose-500/15 text-rose-900 dark:text-rose-200 px-4 py-3 flex items-center justify-between gap-3 border border-rose-200 dark:border-rose-500/30"
    >
      <div className="flex items-center gap-2.5">
        <span className="material-symbols-outlined text-[20px] text-rose-600 dark:text-rose-400" aria-hidden="true">
          cloud_off
        </span>
        <span data-design-text-token="body-md" className="font-body text-body-md">
          Connection interrupted — attempting to reconnect to AI recognition backend.
        </span>
      </div>
      <button
        type="button"
        onClick={onRetry}
        className="px-3.5 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white transition-colors"
      >
        <span data-design-text-token="label-sm" className="font-label text-label-sm">
          Retry Now
        </span>
      </button>
    </div>
  );
}
