import { useMemo, useState } from 'react';

const STATUS_BADGE_STYLES = {
  Present:
    'bg-emerald-50 text-emerald-700 border border-emerald-200/80 dark:bg-emerald-500/10 dark:text-emerald-300 dark:border-emerald-500/30',
  Exited:
    'bg-cyan-50 text-cyan-700 border border-cyan-200/80 dark:bg-cyan-500/10 dark:text-cyan-300 dark:border-cyan-500/30',
  Late:
    'bg-amber-50 text-amber-800 border border-amber-200/80 dark:bg-amber-500/10 dark:text-amber-300 dark:border-amber-500/30',
  Absent:
    'bg-rose-50 text-rose-700 border border-rose-200/80 dark:bg-rose-500/10 dark:text-rose-300 dark:border-rose-500/30',
};

const SORTABLE_COLUMNS = [
  { key: 'id', label: 'Student ID' },
  { key: 'name', label: 'Name' },
  { key: 'department', label: 'Department' },
  { key: 'entryTime', label: 'Entry Time' },
];

export default function AttendanceTable({
  attendance,
  animateFirstRow,
  isLoading = false,
  onShowToast,
  onOpenAddStudent,
  onRemoveStudent,
  className = 'xl:col-span-8',
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [sortKey, setSortKey] = useState(null);
  const [sortDir, setSortDir] = useState('asc');

  const filteredAndSortedRows = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    let rows = attendance.filter((r) => {
      const matchesQuery =
        !q ||
        r.name.toLowerCase().includes(q) ||
        r.id.toLowerCase().includes(q) ||
        r.department.toLowerCase().includes(q);
      const matchesStatus = statusFilter === 'ALL' || r.status === statusFilter;
      return matchesQuery && matchesStatus;
    });

    if (sortKey) {
      rows = [...rows].sort((a, b) => {
        const valA = a[sortKey];
        const valB = b[sortKey];
        if (typeof valA === 'number' && typeof valB === 'number') {
          return sortDir === 'asc' ? valA - valB : valB - valA;
        }
        return sortDir === 'asc'
          ? String(valA).localeCompare(String(valB))
          : String(valB).localeCompare(String(valA));
      });
    }

    return rows;
  }, [attendance, searchQuery, statusFilter, sortKey, sortDir]);

  function handleSort(key) {
    if (sortKey === key) {
      setSortDir((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  }

  function resetFilters() {
    setSearchQuery('');
    setStatusFilter('ALL');
  }

  function exportAttendanceCSV() {
    const headers = [
      'Student ID',
      'Name',
      'Department',
      'Entry Time',
      'Exit Time',
      'Duration',
      'Status',
      'Confidence',
    ];
    const lines = [headers.join(',')].concat(
      attendance.map((r) =>
        [
          r.id,
          `"${r.name}"`,
          `"${r.department}"`,
          r.entryTime,
          r.exitTime,
          r.duration,
          r.status,
          `${r.confidence}%`,
        ].join(',')
      )
    );
    const csvText = lines.join('\n');
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(csvText);
      }
    } catch {
      /* ignore in sandbox */
    }
    onShowToast(`Exported ${attendance.length} attendance rows to CSV.`);
  }

  return (
    <article
      className={`${className} rounded-2xl bg-white dark:bg-[#0C121E] border border-slate-200/90 dark:border-slate-800/90 p-5 shadow-card dark:shadow-card-dark flex flex-col gap-4`}
    >
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span
            className="material-symbols-outlined text-[22px] text-cyan-600 dark:text-cyan-400"
            aria-hidden="true"
          >
            fact_check
          </span>
          <h2
            data-design-text-token="headline-md"
            className="font-headline text-headline-md text-slate-900 dark:text-white"
          >
            Live Attendance
          </h2>
        </div>

        {/* Search, Status Filter, Export CSV */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <span
              className="material-symbols-outlined text-[18px] text-slate-400 dark:text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            >
              search
            </span>
            <input
              id="attendance-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search name or ID..."
              className="pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#11192A] text-body-md text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/40 focus:border-cyan-500 w-48 sm:w-56"
            />
          </div>

          <select
            id="attendance-status-filter"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter by attendance status"
            className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#11192A] text-body-md text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-cyan-500/40 focus:border-cyan-500"
          >
            <option value="ALL">All Status</option>
            <option value="Present">Present</option>
            <option value="Exited">Exited</option>
            <option value="Late">Late</option>
            <option value="Absent">Absent</option>
          </select>

          {onOpenAddStudent && (
            <button
              type="button"
              onClick={onOpenAddStudent}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-500 hover:to-teal-500 text-white font-semibold shadow-glow-cyan active:scale-[0.98] transition-all duration-state-change"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                person_add
              </span>
              <span data-design-text-token="label-lg" className="font-label text-label-lg">
                Add Student
              </span>
            </button>
          )}

          <button
            data-component-id="button-with-icon"
            data-component-type="button"
            data-component-variant="with-icon"
            type="button"
            onClick={exportAttendanceCSV}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-slate-900 dark:bg-slate-800 text-white hover:bg-slate-800 dark:hover:bg-slate-700 border border-slate-700/60 active:scale-[0.98] transition-all duration-state-change"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              download
            </span>
            <span data-design-text-token="label-lg" className="font-label text-label-lg">
              Export CSV
            </span>
          </button>
        </div>
      </header>

      {/* Loading State */}
      {isLoading ? (
        <div
          id="table-loading-state"
          className="py-12 flex flex-col items-center justify-center gap-3 text-slate-500 dark:text-slate-400"
        >
          <span
            className="material-symbols-outlined text-[32px] animate-spin text-cyan-500"
            aria-hidden="true"
          >
            progress_activity
          </span>
          <span data-design-text-token="body-md" className="font-body text-body-md">
            Syncing live attendance records...
          </span>
        </div>
      ) : (
        <div
          id="table-wrapper"
          className="w-full overflow-x-auto rounded-xl border border-slate-200/80 dark:border-slate-800/90"
        >
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200/80 dark:border-slate-800 bg-slate-50/90 dark:bg-[#11192A]/90">
                <th scope="col" className="px-3.5 py-3 text-slate-500 dark:text-slate-400">
                  <span className="font-mono text-[11px] uppercase tracking-wider">Photo</span>
                </th>
                {SORTABLE_COLUMNS.map((col) => (
                  <th
                    key={col.key}
                    scope="col"
                    onClick={() => handleSort(col.key)}
                    className="px-3.5 py-3 cursor-pointer select-none hover:text-cyan-600 dark:hover:text-cyan-400 text-slate-500 dark:text-slate-400 transition-colors"
                  >
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider">
                      {col.label}{' '}
                      <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                        unfold_more
                      </span>
                    </span>
                  </th>
                ))}
                <th scope="col" className="px-3.5 py-3 text-slate-500 dark:text-slate-400">
                  <span className="font-mono text-[11px] uppercase tracking-wider">Exit Time</span>
                </th>
                <th scope="col" className="px-3.5 py-3 text-slate-500 dark:text-slate-400">
                  <span className="font-mono text-[11px] uppercase tracking-wider">Duration</span>
                </th>
                <th
                  scope="col"
                  onClick={() => handleSort('status')}
                  className="px-3.5 py-3 cursor-pointer select-none hover:text-cyan-600 dark:hover:text-cyan-400 text-slate-500 dark:text-slate-400 transition-colors"
                >
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider">
                    Status{' '}
                    <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                      unfold_more
                    </span>
                  </span>
                </th>
                <th
                  scope="col"
                  onClick={() => handleSort('confidence')}
                  className="px-3.5 py-3 cursor-pointer select-none hover:text-cyan-600 dark:hover:text-cyan-400 text-slate-500 dark:text-slate-400 transition-colors"
                >
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider">
                    AI Match{' '}
                    <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                      unfold_more
                    </span>
                  </span>
                </th>
                {onRemoveStudent && (
                  <th scope="col" className="px-3.5 py-3 text-right text-slate-500 dark:text-slate-400">
                    <span className="font-mono text-[11px] uppercase tracking-wider">Action</span>
                  </th>
                )}
              </tr>
            </thead>
            <tbody
              id="attendance-table-body"
              className="divide-y divide-slate-200/70 dark:divide-slate-800/80"
            >
              {filteredAndSortedRows.map((row, idx) => {
                const badgeCls = STATUS_BADGE_STYLES[row.status] || STATUS_BADGE_STYLES.Present;
                const barColor =
                  row.confidence >= 95
                    ? 'bg-emerald-500'
                    : row.confidence >= 85
                      ? 'bg-cyan-500'
                      : 'bg-amber-500';
                return (
                  <tr
                    key={`${row.id}-${row.entryTime}-${idx}`}
                    className={`hover:bg-cyan-50/40 dark:hover:bg-cyan-500/[0.04] transition-colors duration-state-change ${
                      animateFirstRow && idx === 0 ? 'animate-row-in' : ''
                    }`}
                  >
                    <td className="px-3.5 py-2.5">
                      <img
                        src={row.photo}
                        alt={row.name}
                        className="w-8 h-8 rounded-full object-cover ring-2 ring-slate-200 dark:ring-slate-700"
                      />
                    </td>
                    <td className="px-3.5 py-2.5 font-mono text-mono-md tabular-nums text-cyan-700 dark:text-cyan-300">
                      {row.id}
                    </td>
                    <td className="px-3.5 py-2.5 font-body text-body-md font-medium text-slate-900 dark:text-white">
                      {row.name}
                    </td>
                    <td className="px-3.5 py-2.5">
                      <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800/90 text-slate-600 dark:text-slate-300 font-mono text-[11px]">
                        {row.department}
                      </span>
                    </td>
                    <td className="px-3.5 py-2.5 font-mono text-mono-md tabular-nums text-slate-600 dark:text-slate-400">
                      {row.entryTime}
                    </td>
                    <td className="px-3.5 py-2.5 font-mono text-mono-md tabular-nums text-slate-600 dark:text-slate-400">
                      {row.exitTime}
                    </td>
                    <td className="px-3.5 py-2.5 font-mono text-mono-md tabular-nums text-slate-600 dark:text-slate-400">
                      {row.duration}
                    </td>
                    <td className="px-3.5 py-2.5">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full font-label text-label-sm ${badgeCls}`}
                      >
                        {row.status}
                      </span>
                    </td>
                    <td className="px-3.5 py-2.5">
                      {row.confidence > 0 ? (
                        <div className="flex items-center gap-2">
                          <div className="w-12 h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                            <div
                              className={`h-full rounded-full ${barColor}`}
                              style={{ width: `${row.confidence}%` }}
                            />
                          </div>
                          <span className="font-mono text-mono-md tabular-nums text-slate-800 dark:text-slate-200">
                            {row.confidence}%
                          </span>
                        </div>
                      ) : (
                        <span className="font-mono text-mono-md text-slate-400">—</span>
                      )}
                    </td>
                    {onRemoveStudent && (
                      <td className="px-3.5 py-2.5 text-right">
                        <button
                          type="button"
                          onClick={() => onRemoveStudent(row)}
                          aria-label={`Remove ${row.name}`}
                          title={`Remove ${row.name}`}
                          className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/15 transition-colors"
                        >
                          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                            delete
                          </span>
                        </button>
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>

          {/* Empty State */}
          {filteredAndSortedRows.length === 0 && (
            <div
              id="table-empty-state"
              className="py-10 px-4 flex flex-col items-center justify-center gap-2 text-center"
            >
              <span
                className="material-symbols-outlined text-[32px] text-slate-400 dark:text-slate-500"
                aria-hidden="true"
              >
                search_off
              </span>
              <p
                data-design-text-token="title-md"
                className="font-title text-title-md text-slate-900 dark:text-slate-100"
              >
                No matching attendance records
              </p>
              <p
                data-design-text-token="body-sm"
                className="font-body text-body-sm text-slate-500 dark:text-slate-400"
              >
                Try adjusting your search query or status filter.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-2 px-4 py-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white transition-colors"
              >
                <span data-design-text-token="label-lg" className="font-label text-label-lg">
                  Clear Filters
                </span>
              </button>
            </div>
          )}
        </div>
      )}
    </article>
  );
}
