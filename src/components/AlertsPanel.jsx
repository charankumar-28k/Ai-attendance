export default function AlertsPanel({ alerts, maxHeightClass = 'max-h-[200px]' }) {
  return (
    <article className="flex-1 rounded-2xl bg-white dark:bg-[#0C121E] border border-slate-200/90 dark:border-slate-800/90 p-5 shadow-card dark:shadow-card-dark flex flex-col gap-3">
      <header className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span
            className="material-symbols-outlined text-[20px] text-amber-500"
            aria-hidden="true"
          >
            notifications_active
          </span>
          <h2
            data-design-text-token="headline-md"
            className="font-headline text-headline-md text-slate-900 dark:text-white"
          >
            Alerts
          </h2>
        </div>
        <span
          id="alerts-count-badge"
          className="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200/80 dark:bg-amber-500/10 dark:text-amber-300 dark:border-amber-500/30 font-mono text-label-sm tabular-nums"
        >
          {alerts.length}
        </span>
      </header>

      <ul
        id="alerts-list"
        className={`flex flex-col gap-2.5 ${maxHeightClass} overflow-y-auto thin-scroll pr-1`}
      >
        {alerts.map((a, idx) => {
          const iconStyle =
            a.type === 'error'
              ? 'text-rose-500'
              : a.type === 'warning'
                ? 'text-amber-500'
                : 'text-cyan-500';

          return (
            <li
              key={`${a.title}-${a.time}-${idx}`}
              className="flex items-start justify-between gap-2.5 p-2.5 rounded-xl bg-slate-50/90 dark:bg-[#11192A]/80 border border-slate-200/70 dark:border-slate-800/80"
            >
              <div className="flex items-start gap-2 min-w-0">
                <span
                  className={`material-symbols-outlined text-[18px] mt-0.5 shrink-0 ${iconStyle}`}
                  aria-hidden="true"
                >
                  {a.icon}
                </span>
                <span className="font-body text-body-sm text-slate-800 dark:text-slate-200">
                  {a.title}
                </span>
              </div>
              <span className="font-mono text-[11px] tabular-nums text-slate-500 dark:text-slate-400 shrink-0">
                {a.time}
              </span>
            </li>
          );
        })}
      </ul>
    </article>
  );
}
