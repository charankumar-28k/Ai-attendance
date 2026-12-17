import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import StudentUploadCard from '../components/StudentUploadCard';

export default function StudentUploadPage({
  totalRegistered,
  onCsvFileParsed,
  onOpenSampleCsvPreview,
  onShowToast,
}) {
  function handleDownloadTemplate() {
    const csv = ['Student ID,Name,Department', 'STU053,Ananya P,CSE', 'STU054,Vikram S,AI & DS', 'STU055,Neha R,ECE'].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'smartattend_students_template.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    onShowToast('Downloaded sample CSV template.');
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        icon="cloud_upload"
        title="Student List Upload"
        subtitle="Bulk import registered students into Classroom B-201 via CSV file upload."
        badge={
          <span className="px-2.5 py-0.5 rounded-full bg-cyan-50 text-cyan-700 border border-cyan-200/80 dark:bg-cyan-500/10 dark:text-cyan-300 dark:border-cyan-500/30 font-mono text-label-sm tabular-nums">
            {totalRegistered} registered
          </span>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-6 flex flex-col">
          <StudentUploadCard
            onCsvFileParsed={onCsvFileParsed}
            onOpenSamplePreview={onOpenSampleCsvPreview}
          />
        </div>

        <div className="lg:col-span-6 flex flex-col gap-4">
          <article className="rounded-2xl bg-white dark:bg-[#0C121E] border border-slate-200/90 dark:border-slate-800/90 p-5 shadow-card dark:shadow-card-dark flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-title text-title-md text-slate-900 dark:text-white">
                Expected CSV Format
              </h3>
              <button
                type="button"
                onClick={handleDownloadTemplate}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-[#11192A] border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-cyan-300 hover:border-cyan-500/40 font-label text-label-sm transition-colors"
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  download
                </span>
                Download Template
              </button>
            </div>
            <p className="font-body text-body-sm text-slate-500 dark:text-slate-400">
              Include a header row with <span className="font-mono text-cyan-600 dark:text-cyan-400">Student ID</span>,{' '}
              <span className="font-mono text-cyan-600 dark:text-cyan-400">Name</span>, and{' '}
              <span className="font-mono text-cyan-600 dark:text-cyan-400">Department</span> columns.
            </p>
            <pre className="rounded-xl bg-[#080C16] border border-slate-800 text-cyan-300 p-3.5 font-mono text-[12px] overflow-x-auto">
{`Student ID,Name,Department
STU053,Ananya P,CSE
STU054,Vikram S,AI & DS
STU055,Neha R,ECE`}
            </pre>
          </article>

          <article className="rounded-2xl bg-white dark:bg-[#0C121E] border border-slate-200/90 dark:border-slate-800/90 p-5 shadow-card dark:shadow-card-dark flex items-center justify-between gap-4">
            <div>
              <p className="font-title text-title-md text-slate-900 dark:text-white">
                Review Roster &amp; Live Attendance
              </p>
              <p className="font-body text-body-sm text-slate-500 dark:text-slate-400">
                Imported students appear immediately in the Students attendance table as Absent until detected by CAM-01.
              </p>
            </div>
            <Link
              to="/students"
              className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 dark:bg-slate-800 text-white hover:bg-slate-800 dark:hover:bg-slate-700 font-label text-label-sm transition-colors"
            >
              View Students
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                arrow_forward
              </span>
            </Link>
          </article>
        </div>
      </div>
    </div>
  );
}
