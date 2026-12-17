import { useState } from 'react';

export default function StudentUploadCard({ onCsvFileParsed, onOpenSamplePreview }) {
  const [isDragging, setIsDragging] = useState(false);

  function parseCsvFile(file) {
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = typeof e.target?.result === 'string' ? e.target.result : '';
      const lines = text.split(/\r?\n/).filter(Boolean);
      const parsed = lines
        .slice(1)
        .map((line) => {
          const [id = '', name = '', department = 'CSE'] = line
            .split(',')
            .map((s) => s.trim());
          return { id, name, department };
        })
        .filter((r) => r.id && r.name);

      onCsvFileParsed(parsed);
    };
    reader.readAsText(file);
  }

  function handleFileChange(event) {
    const file = event.target.files?.[0];
    if (file) {
      parseCsvFile(file);
      event.target.value = '';
    }
  }

  function handleDragOver(e) {
    e.preventDefault();
    setIsDragging(true);
  }

  function handleDragLeave() {
    setIsDragging(false);
  }

  function handleDrop(e) {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      parseCsvFile(file);
    }
  }

  return (
    <article
      data-component-id="card-action"
      data-component-type="card"
      data-component-variant="action"
      className="rounded-2xl bg-white dark:bg-[#0C121E] border border-slate-200/90 dark:border-slate-800/90 p-5 shadow-card dark:shadow-card-dark flex flex-col justify-between gap-4"
    >
      <header className="flex items-center gap-2">
        <span
          className="material-symbols-outlined text-[20px] text-cyan-600 dark:text-cyan-400"
          aria-hidden="true"
        >
          cloud_upload
        </span>
        <h2
          data-design-text-token="headline-md"
          className="font-headline text-headline-md text-slate-900 dark:text-white"
        >
          Student List Upload
        </h2>
      </header>

      <label
        id="csv-dropzone"
        htmlFor="csv-file-input"
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`flex-1 rounded-xl border-2 border-dashed ${
          isDragging
            ? 'border-cyan-500 bg-cyan-500/10'
            : 'border-slate-300/80 dark:border-slate-700/80 bg-slate-50/70 dark:bg-[#11192A]/70'
        } p-4 flex flex-col items-center justify-center text-center gap-1.5 cursor-pointer hover:border-cyan-500 dark:hover:border-cyan-400 transition-colors duration-state-change`}
      >
        <span
          className="material-symbols-outlined text-[28px] text-cyan-600 dark:text-cyan-400"
          aria-hidden="true"
        >
          upload_file
        </span>
        <span
          data-design-text-token="body-sm"
          className="font-body text-body-sm font-semibold text-slate-800 dark:text-slate-200"
        >
          Drag &amp; drop CSV file
        </span>
        <span
          data-design-text-token="label-sm"
          className="font-label text-label-sm text-slate-500 dark:text-slate-400"
        >
          or click to browse
        </span>
        <input
          id="csv-file-input"
          type="file"
          accept=".csv"
          className="hidden"
          onChange={handleFileChange}
        />
      </label>

      <button
        type="button"
        onClick={onOpenSamplePreview}
        className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-500 hover:to-teal-500 text-white shadow-glow-cyan active:scale-[0.98] transition-all duration-state-change"
      >
        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
          table_view
        </span>
        <span data-design-text-token="label-lg" className="font-label text-label-lg">
          Upload Student List
        </span>
      </button>
    </article>
  );
}
