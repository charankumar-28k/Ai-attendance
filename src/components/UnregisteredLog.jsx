export default function UnregisteredLog({
  unregisteredCount,
  unregisteredLog,
  alertBannerText,
  className = 'xl:col-span-4',
}) {
  return (
    <article
      className={`${className} rounded-2xl bg-white dark:bg-[#0C121E] border border-slate-200/90 dark:border-slate-800/90 p-5 shadow-card dark:shadow-card-dark flex flex-col gap-4`}
    >
      <header className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span
            className="material-symbols-outlined text-[20px] text-rose-600 dark:text-rose-400"
            aria-hidden="true"
          >
            gpp_maybe
          </span>
          <h2
            data-design-text-token="headline-md"
            className="font-headline text-headline-md text-slate-900 dark:text-white"
          >
            Unregistered Log
          </h2>
        </div>
        <span
          id="unregistered-badge-count"
          className="px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200/80 dark:bg-rose-500/10 dark:text-rose-300 dark:border-rose-500/30 font-mono text-label-sm tabular-nums"
        >
          {unregisteredCount}
        </span>
      </header>

      {/* Alert Banner when a new unregistered person appears */}
      <div
        id="unregistered-alert-banner"
        className="rounded-xl bg-rose-50 dark:bg-rose-500/10 text-rose-800 dark:text-rose-200 border border-rose-200/80 dark:border-rose-500/30 px-3.5 py-2.5 flex items-center gap-2.5"
      >
        <span
          className="material-symbols-outlined text-[18px] text-rose-600 dark:text-rose-400 shrink-0"
          aria-hidden="true"
        >
          error
        </span>
        <span
          id="unregistered-alert-text"
          data-design-text-token="body-sm"
          className="font-body text-body-sm font-semibold"
        >
          {alertBannerText}
        </span>
      </div>

      {/* Thumbnails Grid */}
      <div id="unregistered-grid" className="grid grid-cols-3 gap-3">
        {unregisteredLog.slice(0, 6).map((item, idx) => (
          <div
            key={`${item.id}-${item.time}-${idx}`}
            className="relative rounded-xl overflow-hidden border border-rose-300/70 dark:border-rose-500/40 bg-slate-100 dark:bg-slate-900 group"
          >
            <img
              src={item.photo}
              alt={`Unregistered person ${item.id}`}
              className="w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-x-0 bottom-0 bg-slate-950/80 backdrop-blur-sm px-1.5 py-1 flex flex-col items-center">
              <span className="font-mono text-[10px] tracking-wider text-rose-300">{item.camera}</span>
              <span className="font-mono text-[10px] tabular-nums text-slate-200">
                {item.time}
              </span>
            </div>
          </div>
        ))}
      </div>
    </article>
  );
}
