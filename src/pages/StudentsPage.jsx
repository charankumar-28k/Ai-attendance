import AttendanceTable from '../components/AttendanceTable';
import KpiCards from '../components/KpiCards';
import PageHeader from '../components/PageHeader';

export default function StudentsPage({
  summary,
  attendance,
  animateFirstRow,
  onShowToast,
  onOpenAddStudent,
  onRemoveStudent,
}) {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        icon="groups"
        title="Students & Attendance"
        subtitle="Search, filter, sort, and export live classroom student attendance records."
        badge={
          <span className="px-2.5 py-0.5 rounded-full bg-cyan-50 text-cyan-700 border border-cyan-200/80 dark:bg-cyan-500/10 dark:text-cyan-300 dark:border-cyan-500/30 font-mono text-label-sm tabular-nums">
            {attendance.length} records
          </span>
        }
      />

      <KpiCards summary={summary} />

      <section className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <AttendanceTable
          className="xl:col-span-12"
          attendance={attendance}
          animateFirstRow={animateFirstRow}
          onShowToast={onShowToast}
          onOpenAddStudent={onOpenAddStudent}
          onRemoveStudent={onRemoveStudent}
        />
      </section>
    </div>
  );
}
