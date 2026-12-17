export default function Toast({ message }) {
  if (!message) return null;

  return (
    <div
      id="toast-notification"
      className="fixed bottom-5 right-5 z-50 rounded-xl bg-[#0C121E] dark:bg-slate-100 text-white dark:text-slate-950 px-4 py-3 shadow-2xl border border-cyan-500/30 dark:border-slate-300 flex items-center gap-2.5"
    >
      <span
        className="material-symbols-outlined text-[18px] text-cyan-400 dark:text-cyan-600"
        aria-hidden="true"
      >
        check_circle
      </span>
      <span id="toast-message" data-design-text-token="body-sm" className="font-body text-body-sm font-medium">
        {message}
      </span>
    </div>
  );
}
