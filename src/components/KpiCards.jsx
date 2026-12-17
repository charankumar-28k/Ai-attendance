export default function KpiCards({ summary }) {
  const attendancePct =
    summary.totalRegistered > 0
      ? ((summary.present / summary.totalRegistered) * 100).toFixed(1)
      : '0.0';

  const cards = [
    {
      id: 'kpi-total',
      value: summary.totalRegistered,
      label: 'Total Registered',
      subtext: 'Roster Synced',
      icon: 'groups',
      accentBar: 'from-cyan-400 via-teal-400 to-transparent',
      iconWrap:
        'bg-cyan-50 text-cyan-700 border-cyan-200/70 dark:bg-cyan-500/10 dark:text-cyan-400 dark:border-cyan-500/25',
      valueCls: 'text-slate-900 dark:text-white',
      pillCls: 'bg-cyan-500/10 text-cyan-700 dark:text-cyan-300',
    },
    {
      id: 'kpi-present',
      value: summary.present,
      label: 'Present (Inside)',
      subtext: `${attendancePct}% Rate`,
      icon: 'check_circle',
      accentBar: 'from-emerald-400 via-teal-400 to-transparent',
      iconWrap:
        'bg-emerald-50 text-emerald-700 border-emerald-200/70 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/25',
      valueCls: 'text-emerald-600 dark:text-emerald-400',
      pillCls: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
    },
    {
      id: 'kpi-exited',
      value: summary.exited,
      label: 'Exited',
      subtext: 'OUT Gate',
      icon: 'logout',
      accentBar: 'from-sky-400 via-blue-400 to-transparent',
      iconWrap:
        'bg-sky-50 text-sky-700 border-sky-200/70 dark:bg-sky-500/10 dark:text-sky-400 dark:border-sky-500/25',
      valueCls: 'text-slate-900 dark:text-white',
      pillCls: 'bg-sky-500/10 text-sky-700 dark:text-sky-300',
    },
    {
      id: 'kpi-absent',
      value: summary.absent,
      label: 'Absent',
      subtext: 'Unchecked',
      icon: 'person_off',
      accentBar: 'from-amber-400 via-orange-400 to-transparent',
      iconWrap:
        'bg-amber-50 text-amber-700 border-amber-200/70 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/25',
      valueCls: 'text-slate-900 dark:text-white',
      pillCls: 'bg-amber-500/10 text-amber-700 dark:text-amber-300',
    },
  ];

  return (
    <section id="section-overview" aria-label="Attendance Summary">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-stretch">
        {cards.map((card) => (
          <article
            key={card.id}
            data-component-id="card-kpi"
            data-component-type="card"
            data-component-variant="elevated"
            className="relative overflow-hidden rounded-2xl bg-white dark:bg-[#0C121E] border border-slate-200/90 dark:border-slate-800/90 p-4 shadow-card dark:shadow-card-dark flex flex-col justify-between gap-3 hover:-translate-y-0.5 transition-all duration-state-change"
          >
            {/* Top accent hairline */}
            <div className={`absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${card.accentBar}`} />

            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {card.label}
              </span>
              <div
                className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 ${card.iconWrap}`}
              >
                <span className="material-symbols-outlined text-[19px]" aria-hidden="true">
                  {card.icon}
                </span>
              </div>
            </div>

            <div className="flex items-baseline justify-between gap-2">
              <span
                id={card.id}
                data-design-text-token="display-lg"
                className={`font-display text-display-lg-mobile md:text-display-lg tabular-nums ${card.valueCls}`}
              >
                {card.value}
              </span>
              <span className={`px-2 py-0.5 rounded-md font-mono text-[10px] font-semibold ${card.pillCls}`}>
                {card.subtext}
              </span>
            </div>
          </article>
        ))}

        {/* KPI 5: Unregistered Inside (Critical Security Card) */}
        <article
          data-component-id="card-kpi"
          data-component-type="card"
          data-component-variant="elevated"
          className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-rose-50 via-white to-white dark:from-rose-950/45 dark:via-[#0C121E] dark:to-[#0C121E] border border-rose-200/90 dark:border-rose-500/35 p-4 shadow-card dark:shadow-card-dark flex flex-col justify-between gap-3"
        >
          <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-rose-500 via-rose-400 to-transparent" />

          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] uppercase tracking-wider text-rose-700 dark:text-rose-300 font-semibold">
              Security Alert
            </span>
            <div className="w-9 h-9 rounded-xl bg-rose-600 text-white shadow-sm shadow-rose-500/35 flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[19px]" aria-hidden="true">
                warning
              </span>
            </div>
          </div>

          <div className="flex items-baseline justify-between gap-2">
            <span
              id="kpi-unregistered"
              data-design-text-token="display-lg"
              className="font-display text-display-lg-mobile md:text-display-lg tabular-nums text-rose-700 dark:text-rose-300"
            >
              {summary.unregisteredInside}
            </span>
            <span
              id="kpi-unregistered-label"
              className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-rose-500/15 text-rose-700 dark:text-rose-300 font-mono text-[10px] font-semibold"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
              {summary.unregisteredInside} unregistered
            </span>
          </div>
        </article>
      </div>
    </section>
  );
}
