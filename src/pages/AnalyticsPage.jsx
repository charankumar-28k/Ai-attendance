import { useMemo } from 'react';
import AnalyticsSection from '../components/AnalyticsSection';
import PageHeader from '../components/PageHeader';

export default function AnalyticsPage({ analytics, summary, attendance, theme }) {
  const presentPct =
    summary.totalRegistered > 0
      ? ((summary.present / summary.totalRegistered) * 100).toFixed(1)
      : '0.0';

  const avgConfidence = useMemo(() => {
    const matched = attendance.filter((r) => r.confidence > 0);
    if (matched.length === 0) return '—';
    const sum = matched.reduce((acc, r) => acc + r.confidence, 0);
    return `${(sum / matched.length).toFixed(1)}%`;
  }, [attendance]);

  const departmentBreakdown = useMemo(() => {
    const map = new Map();
    attendance.forEach((row) => {
      const dept = row.department || 'Other';
      const cur = map.get(dept) || { department: dept, total: 0, presentOrExited: 0, absent: 0 };
      cur.total += 1;
      if (row.status === 'Absent') {
        cur.absent += 1;
      } else {
        cur.presentOrExited += 1;
      }
      map.set(dept, cur);
    });
    return Array.from(map.values());
  }, [attendance]);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        icon="bar_chart"
        title="Analytics"
        subtitle="Session trends, attendance rate distribution, peak arrival hours, and department stats."
        badge={
          <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/80 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/25 font-mono text-label-sm tabular-nums">
            {presentPct}% Present
          </span>
        }
      />

      {/* Analytics Highlight Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl bg-white dark:bg-[#0C121E] border border-slate-200/90 dark:border-slate-800/90 p-4 shadow-card dark:shadow-card-dark">
          <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">Attendance Rate</p>
          <p className="font-display text-headline-lg text-emerald-600 dark:text-emerald-400 tabular-nums mt-1">
            {presentPct}%
          </p>
        </div>
        <div className="rounded-2xl bg-white dark:bg-[#0C121E] border border-slate-200/90 dark:border-slate-800/90 p-4 shadow-card dark:shadow-card-dark">
          <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">Peak Entry Window</p>
          <p className="font-display text-headline-lg text-cyan-600 dark:text-cyan-400 tabular-nums mt-1">
            10:00 AM
          </p>
        </div>
        <div className="rounded-2xl bg-white dark:bg-[#0C121E] border border-slate-200/90 dark:border-slate-800/90 p-4 shadow-card dark:shadow-card-dark">
          <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">Avg AI Confidence</p>
          <p className="font-display text-headline-lg text-slate-900 dark:text-white tabular-nums mt-1">
            {avgConfidence}
          </p>
        </div>
        <div className="rounded-2xl bg-white dark:bg-[#0C121E] border border-slate-200/90 dark:border-slate-800/90 p-4 shadow-card dark:shadow-card-dark">
          <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">Total Exited</p>
          <p className="font-display text-headline-lg text-slate-900 dark:text-white tabular-nums mt-1">
            {summary.exited}
          </p>
        </div>
      </div>

      {/* Full-Width Charts */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <AnalyticsSection
          className="xl:col-span-12"
          chartHeightClass="h-60"
          analytics={analytics}
          summary={summary}
          theme={theme}
        />
      </section>

      {/* Department Breakdown */}
      <article className="rounded-2xl bg-white dark:bg-[#0C121E] border border-slate-200/90 dark:border-slate-800/90 p-5 shadow-card dark:shadow-card-dark flex flex-col gap-4">
        <header className="flex items-center justify-between">
          <h3 className="font-headline text-headline-md text-slate-900 dark:text-white">
            Department Breakdown (Logged Records)
          </h3>
          <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {departmentBreakdown.length} Departments
          </span>
        </header>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {departmentBreakdown.map((dept) => (
            <div
              key={dept.department}
              className="rounded-xl bg-slate-50/80 dark:bg-[#11192A]/80 border border-slate-200/70 dark:border-slate-800 p-4 flex items-center justify-between"
            >
              <div>
                <p className="font-title text-title-md text-slate-900 dark:text-white">
                  {dept.department}
                </p>
                <p className="font-body text-body-sm text-slate-500 dark:text-slate-400">
                  {dept.presentOrExited} active · {dept.absent} absent
                </p>
              </div>
              <span className="font-mono text-mono-lg text-cyan-600 dark:text-cyan-400 tabular-nums">
                {dept.total}
              </span>
            </div>
          ))}
        </div>
      </article>
    </div>
  );
}
