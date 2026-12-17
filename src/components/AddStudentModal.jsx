import { useEffect, useRef, useState } from 'react';

const DEPARTMENTS = ['CSE', 'AI & DS', 'ECE', 'IT', 'MECH'];
const STATUSES = ['Present', 'Late', 'Absent', 'Exited'];

export default function AddStudentModal({ isOpen, existingIds, onClose, onAdd }) {
  const dialogRef = useRef(null);
  const [studentId, setStudentId] = useState('');
  const [name, setName] = useState('');
  const [department, setDepartment] = useState('CSE');
  const [status, setStatus] = useState('Present');
  const [error, setError] = useState('');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      // Suggest a unique student ID whenever opened
      let nextNum = 25;
      while (existingIds.includes(`STU0${nextNum}`)) {
        nextNum += 1;
      }
      setStudentId(`STU0${nextNum}`);
      setName('');
      setDepartment('CSE');
      setStatus('Present');
      setError('');
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen, existingIds]);

  function handleSubmit(e) {
    e.preventDefault();
    const trimmedId = studentId.trim().toUpperCase();
    const trimmedName = name.trim();

    if (!trimmedId || !trimmedName) {
      setError('Please enter both Student ID and Name.');
      return;
    }

    if (existingIds.includes(trimmedId)) {
      setError(`Student ID "${trimmedId}" already exists.`);
      return;
    }

    onAdd({
      id: trimmedId,
      name: trimmedName,
      department,
      status,
    });
  }

  return (
    <dialog
      ref={dialogRef}
      id="add-student-modal"
      aria-labelledby="add-student-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      className="rounded-2xl bg-white dark:bg-[#0C121E] text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-800 p-6 max-w-md w-[92vw] shadow-2xl backdrop:bg-slate-950/70 backdrop:backdrop-blur-sm"
    >
      <header className="flex items-start justify-between gap-4 mb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/25 flex items-center justify-center">
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              person_add
            </span>
          </div>
          <div>
            <h2 id="add-student-title" className="font-headline text-headline-md">
              Add Student
            </h2>
            <p className="font-body text-body-sm text-slate-500 dark:text-slate-400">
              Register a student into Classroom B-201.
            </p>
          </div>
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

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="new-student-id" className="font-label text-label-sm text-slate-600 dark:text-slate-300">
            Student ID
          </label>
          <input
            id="new-student-id"
            type="text"
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
            placeholder="e.g. STU025"
            className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#11192A] font-mono text-body-md text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-cyan-500/40 focus:border-cyan-500"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="new-student-name" className="font-label text-label-sm text-slate-600 dark:text-slate-300">
            Full Name
          </label>
          <input
            id="new-student-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Ananya P"
            className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#11192A] text-body-md text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-cyan-500/40 focus:border-cyan-500"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="new-student-dept" className="font-label text-label-sm text-slate-600 dark:text-slate-300">
              Department
            </label>
            <select
              id="new-student-dept"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#11192A] text-body-md text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-cyan-500/40 focus:border-cyan-500"
            >
              {DEPARTMENTS.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="new-student-status" className="font-label text-label-sm text-slate-600 dark:text-slate-300">
              Status
            </label>
            <select
              id="new-student-status"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#11192A] text-body-md text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-cyan-500/40 focus:border-cyan-500"
            >
              {STATUSES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>
        </div>

        {error && (
          <p className="rounded-lg bg-rose-500/10 border border-rose-500/30 px-3 py-2 font-body text-body-sm text-rose-600 dark:text-rose-300">
            {error}
          </p>
        )}

        <footer className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <span className="font-label text-label-lg">Cancel</span>
          </button>
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-500 hover:to-teal-500 text-white shadow-glow-cyan transition-all"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              add
            </span>
            <span className="font-label text-label-lg">Add Student</span>
          </button>
        </footer>
      </form>
    </dialog>
  );
}
