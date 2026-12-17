import { useEffect, useRef } from 'react';

export default function CsvPreviewModal({ isOpen, rows, onClose, onConfirm }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      id="csv-preview-modal"
      data-component-id="modal-standard"
      data-component-type="modal"
      data-component-variant="standard"
      aria-labelledby="csv-modal-title"
      aria-describedby="csv-modal-desc"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      className="rounded-2xl bg-white dark:bg-[#0C121E] text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-800 p-6 max-w-2xl w-[92vw] shadow-2xl backdrop:bg-slate-950/70 backdrop:backdrop-blur-sm"
    >
      <header className="flex items-start justify-between gap-4 mb-4">
        <div>
          <h2 id="csv-modal-title" data-design-text-token="headline-md" className="font-headline text-headline-md">
            Preview Student List CSV
          </h2>
          <p
            id="csv-modal-desc"
            data-design-text-token="body-sm"
            className="font-body text-body-sm text-slate-500 dark:text-slate-400"
          >
            Review parsed student records before importing into Classroom B-201.
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="p-1.5 rounded-full text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
        >
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            close
          </span>
        </button>
      </header>

      <div className="max-h-64 overflow-y-auto thin-scroll rounded-xl border border-slate-200 dark:border-slate-800 mb-5">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#11192A]">
              <th className="px-3.5 py-2.5 font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Student ID
              </th>
              <th className="px-3.5 py-2.5 font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Name
              </th>
              <th className="px-3.5 py-2.5 font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Department
              </th>
            </tr>
          </thead>
          <tbody
            id="csv-preview-tbody"
            className="divide-y divide-slate-200/70 dark:divide-slate-800"
          >
            {rows.map((r, idx) => (
              <tr key={`${r.id}-${idx}`}>
                <td className="px-3.5 py-2.5 font-mono text-mono-md tabular-nums text-cyan-700 dark:text-cyan-300">
                  {r.id}
                </td>
                <td className="px-3.5 py-2.5 font-body text-body-md font-medium">{r.name}</td>
                <td className="px-3.5 py-2.5 font-body text-body-sm text-slate-500 dark:text-slate-400">
                  {r.department}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <footer className="flex items-center justify-end gap-3">
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <span data-design-text-token="label-lg" className="font-label text-label-lg">
            Cancel
          </span>
        </button>
        <button
          type="button"
          onClick={onConfirm}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-500 hover:to-teal-500 text-white shadow-glow-cyan transition-all"
        >
          <span data-design-text-token="label-lg" className="font-label text-label-lg">
            Confirm
          </span>
        </button>
      </footer>
    </dialog>
  );
}
