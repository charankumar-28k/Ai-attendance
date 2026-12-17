import { Link } from 'react-router-dom';

export default function PageHeader({ icon, title, subtitle, badge, showBackLink = true }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 pb-1">
      <div className="flex items-center gap-3.5">
        <div className="w-11 h-11 rounded-xl bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 border border-cyan-500/25 flex items-center justify-center shrink-0 shadow-sm">
          <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
            {icon}
          </span>
        </div>
        <div>
          <div className="flex items-center gap-2.5">
            <h2 className="font-headline text-headline-lg text-slate-900 dark:text-white">
              {title}
            </h2>
            {badge}
          </div>
          <p className="font-body text-body-sm text-slate-500 dark:text-slate-400">{subtitle}</p>
        </div>
      </div>

      {showBackLink && (
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C121E] text-slate-700 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-300 hover:border-cyan-400/50 font-label text-label-sm transition-colors shadow-sm"
        >
          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
            arrow_back
          </span>
          Back to Dashboard
        </Link>
      )}
    </div>
  );
}
