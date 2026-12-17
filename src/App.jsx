import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import AddStudentModal from './components/AddStudentModal';
import CsvPreviewModal from './components/CsvPreviewModal';
import ErrorBanner from './components/ErrorBanner';
import Sidebar from './components/Sidebar';
import Toast from './components/Toast';
import TopBar from './components/TopBar';
import {
  DEFAULT_STUDENT_PHOTO,
  INITIAL_DATA,
  SIMULATION_SCENARIOS,
} from './data/mockData';
import AlertsUploadPage from './pages/AlertsUploadPage';
import AnalyticsPage from './pages/AnalyticsPage';
import DashboardPage from './pages/DashboardPage';
import LiveCamerasPage from './pages/LiveCamerasPage';
import StudentUploadPage from './pages/StudentUploadPage';
import StudentsPage from './pages/StudentsPage';

function getInitialTheme() {
  try {
    return localStorage.getItem('smartattend_theme') || 'dark';
  } catch {
    return 'dark';
  }
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [isOnline, setIsOnline] = useState(true);
  const [isSimulating, setIsSimulating] = useState(false);
  const [animateFirstRow, setAnimateFirstRow] = useState(false);

  const [summary, setSummary] = useState(() => ({ ...INITIAL_DATA.summary }));
  const [attendance, setAttendance] = useState(() => [...INITIAL_DATA.attendance]);
  const [activityFeed, setActivityFeed] = useState(() => [...INITIAL_DATA.activityFeed]);
  const [unregisteredLog, setUnregisteredLog] = useState(() => [...INITIAL_DATA.unregisteredLog]);
  const [unregisteredAlertText, setUnregisteredAlertText] = useState(
    'New unregistered person detected!'
  );
  const [alerts] = useState(() => [...INITIAL_DATA.alerts]);
  const [analytics] = useState(() => INITIAL_DATA.analytics);

  const [csvModalOpen, setCsvModalOpen] = useState(false);
  const [addStudentModalOpen, setAddStudentModalOpen] = useState(false);
  const [pendingCsvRows, setPendingCsvRows] = useState([]);
  const [toastMessage, setToastMessage] = useState('');

  const toastTimerRef = useRef(null);
  const simIntervalRef = useRef(null);

  const showToast = useCallback((msg) => {
    setToastMessage(msg);
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = setTimeout(() => {
      setToastMessage('');
    }, 3200);
  }, []);

  // Sync theme class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.remove('dark');
      root.classList.add('light');
    }
    try {
      localStorage.setItem('smartattend_theme', theme);
    } catch {
      /* ignore */
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const fireSimulatedEvent = useCallback(() => {
    const nowStr = new Date().toTimeString().slice(0, 8);
    const pick =
      SIMULATION_SCENARIOS[Math.floor(Math.random() * SIMULATION_SCENARIOS.length)];

    if (pick.type === 'entry') {
      setSummary((prev) => ({
        ...prev,
        present: prev.present + 1,
        absent: Math.max(0, prev.absent - 1),
      }));
      setAttendance((prev) => [
        {
          id: pick.id,
          name: pick.name,
          department: pick.dept,
          entryTime: nowStr,
          exitTime: '—',
          duration: '—',
          status: 'Present',
          confidence: pick.conf,
          photo: pick.photo,
        },
        ...prev,
      ]);
      setActivityFeed((prev) => [
        { time: nowStr, text: `${pick.name} entered (${pick.conf}%)`, type: 'entry' },
        ...prev,
      ]);
      setAnimateFirstRow(true);
    } else if (pick.type === 'exit') {
      setSummary((prev) => ({
        ...prev,
        present: Math.max(0, prev.present - 1),
        exited: prev.exited + 1,
      }));
      setAttendance((prev) => [
        {
          id: pick.id,
          name: pick.name,
          department: pick.dept,
          entryTime: '09:42:10',
          exitTime: nowStr,
          duration: '22m 14s',
          status: 'Exited',
          confidence: pick.conf,
          photo: pick.photo,
        },
        ...prev,
      ]);
      setActivityFeed((prev) => [
        { time: nowStr, text: `${pick.name} exited (${pick.conf}%)`, type: 'exit' },
        ...prev,
      ]);
      setAnimateFirstRow(true);
    } else {
      setSummary((prev) => {
        const nextUnregistered = prev.unregisteredInside + 1;
        setUnregisteredLog((prevLog) => [
          {
            id: `UNK-0${nextUnregistered}`,
            camera: pick.camera,
            time: nowStr,
            photo: pick.photo,
          },
          ...prevLog,
        ]);
        return {
          ...prev,
          unregisteredInside: nextUnregistered,
        };
      });
      setActivityFeed((prev) => [
        {
          time: nowStr,
          text: `Unknown person detected at ${pick.camera} camera`,
          type: 'unregistered',
        },
        ...prev,
      ]);
      setUnregisteredAlertText(`New unregistered person detected at ${pick.camera} (${nowStr})!`);
      setAnimateFirstRow(false);
    }
  }, []);

  const toggleSimulation = useCallback(() => {
    setIsSimulating((prev) => {
      if (prev) {
        if (simIntervalRef.current) {
          clearInterval(simIntervalRef.current);
          simIntervalRef.current = null;
        }
        showToast('Live simulation paused.');
        return false;
      }

      fireSimulatedEvent();
      simIntervalRef.current = setInterval(fireSimulatedEvent, 3500);
      showToast('Live AI detection simulation started.');
      return true;
    });
  }, [fireSimulatedEvent, showToast]);

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      if (simIntervalRef.current) clearInterval(simIntervalRef.current);
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const handleCsvFileParsed = useCallback((parsedRows) => {
    setPendingCsvRows(
      parsedRows.length > 0 ? parsedRows : INITIAL_DATA.sampleCsvRows
    );
    setCsvModalOpen(true);
  }, []);

  const handleOpenSampleCsvPreview = useCallback(() => {
    setPendingCsvRows(INITIAL_DATA.sampleCsvRows);
    setCsvModalOpen(true);
  }, []);

  const existingStudentIds = useMemo(
    () => attendance.map((student) => student.id),
    [attendance]
  );

  const handleAddStudent = useCallback(
    ({ id, name, department, status }) => {
      const nowStr = new Date().toTimeString().slice(0, 8);
      const isEntered = status === 'Present' || status === 'Late';
      const isExited = status === 'Exited';

      setAttendance((prev) => [
        {
          id,
          name,
          department,
          entryTime: status === 'Absent' ? '—' : nowStr,
          exitTime: isExited ? nowStr : '—',
          duration: isExited ? '1m 0s' : '—',
          status,
          confidence: status === 'Absent' ? 0 : 98,
          photo: DEFAULT_STUDENT_PHOTO,
        },
        ...prev,
      ]);

      setSummary((prev) => ({
        ...prev,
        totalRegistered: prev.totalRegistered + 1,
        present: isEntered ? prev.present + 1 : prev.present,
        exited: isExited ? prev.exited + 1 : prev.exited,
        absent: status === 'Absent' ? prev.absent + 1 : prev.absent,
      }));

      if (isEntered) {
        setActivityFeed((prev) => [
          { time: nowStr, text: `${name} added (${status})`, type: 'entry' },
          ...prev,
        ]);
      } else if (isExited) {
        setActivityFeed((prev) => [
          { time: nowStr, text: `${name} exited (98%)`, type: 'exit' },
          ...prev,
        ]);
      }

      setAnimateFirstRow(true);
      setAddStudentModalOpen(false);
      showToast(`Added ${name} (${id}) to Classroom B-201.`);
    },
    [showToast]
  );

  const handleRemoveStudent = useCallback(
    (student) => {
      setAttendance((prev) =>
        prev.filter(
          (row) => !(row.id === student.id && row.entryTime === student.entryTime)
        )
      );

      setSummary((prev) => {
        const isEntered = student.status === 'Present' || student.status === 'Late';
        const isExited = student.status === 'Exited';
        const isAbsent = student.status === 'Absent';

        return {
          ...prev,
          totalRegistered: Math.max(0, prev.totalRegistered - 1),
          present: isEntered ? Math.max(0, prev.present - 1) : prev.present,
          exited: isExited ? Math.max(0, prev.exited - 1) : prev.exited,
          absent: isAbsent ? Math.max(0, prev.absent - 1) : prev.absent,
        };
      });

      showToast(`Removed ${student.name} (${student.id}).`);
    },
    [showToast]
  );

  const handleConfirmCsvImport = useCallback(() => {
    const count = pendingCsvRows.length;
    setSummary((prev) => ({
      ...prev,
      totalRegistered: prev.totalRegistered + count,
      absent: prev.absent + count,
    }));
    setAttendance((prev) => [
      ...prev,
      ...pendingCsvRows.map((r) => ({
        id: r.id,
        name: r.name,
        department: r.department,
        entryTime: '—',
        exitTime: '—',
        duration: '—',
        status: 'Absent',
        confidence: 0,
        photo: DEFAULT_STUDENT_PHOTO,
      })),
    ]);
    setCsvModalOpen(false);
    showToast(`Imported ${count} students into Classroom B-201.`);
  }, [pendingCsvRows, showToast]);

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#F1F5F9] dark:bg-[#060911] bg-telemetry-grid text-slate-900 dark:text-slate-100">
      <Sidebar
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
      />

      {/* Main Workspace Column */}
      <div className="flex-1 flex flex-col min-w-0">
        <TopBar
          onOpenMobileSidebar={() => setMobileSidebarOpen(true)}
          isOnline={isOnline}
          onToggleSystemStatus={() => setIsOnline((prev) => !prev)}
          isSimulating={isSimulating}
          onToggleSimulation={toggleSimulation}
          theme={theme}
          onToggleTheme={toggleTheme}
        />

        <ErrorBanner
          isOnline={isOnline}
          onRetry={() => setIsOnline((prev) => !prev)}
        />

        <main className="flex-1 p-4 md:p-6 flex flex-col gap-6 max-w-[1600px] w-full mx-auto">
          <Routes>
            <Route
              path="/"
              element={
                <DashboardPage
                  summary={summary}
                  activityFeed={activityFeed}
                  isSimulating={isSimulating}
                  attendance={attendance}
                  animateFirstRow={animateFirstRow}
                  onShowToast={showToast}
                  onOpenAddStudent={() => setAddStudentModalOpen(true)}
                  onRemoveStudent={handleRemoveStudent}
                  unregisteredLog={unregisteredLog}
                  unregisteredAlertText={unregisteredAlertText}
                  analytics={analytics}
                  theme={theme}
                  alerts={alerts}
                  onCsvFileParsed={handleCsvFileParsed}
                  onOpenSampleCsvPreview={handleOpenSampleCsvPreview}
                />
              }
            />
            <Route
              path="/cameras"
              element={
                <LiveCamerasPage
                  activityFeed={activityFeed}
                  isSimulating={isSimulating}
                  unregisteredCount={summary.unregisteredInside}
                  unregisteredLog={unregisteredLog}
                  unregisteredAlertText={unregisteredAlertText}
                />
              }
            />
            <Route
              path="/students"
              element={
                <StudentsPage
                  summary={summary}
                  attendance={attendance}
                  animateFirstRow={animateFirstRow}
                  onShowToast={showToast}
                  onOpenAddStudent={() => setAddStudentModalOpen(true)}
                  onRemoveStudent={handleRemoveStudent}
                />
              }
            />
            <Route
              path="/analytics"
              element={
                <AnalyticsPage
                  analytics={analytics}
                  summary={summary}
                  attendance={attendance}
                  theme={theme}
                />
              }
            />
            <Route
              path="/alerts"
              element={
                <AlertsUploadPage
                  alerts={alerts}
                  unregisteredCount={summary.unregisteredInside}
                  unregisteredLog={unregisteredLog}
                  unregisteredAlertText={unregisteredAlertText}
                />
              }
            />
            <Route
              path="/upload"
              element={
                <StudentUploadPage
                  totalRegistered={summary.totalRegistered}
                  onCsvFileParsed={handleCsvFileParsed}
                  onOpenSampleCsvPreview={handleOpenSampleCsvPreview}
                  onShowToast={showToast}
                />
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>

      <AddStudentModal
        isOpen={addStudentModalOpen}
        existingIds={existingStudentIds}
        onClose={() => setAddStudentModalOpen(false)}
        onAdd={handleAddStudent}
      />

      <CsvPreviewModal
        isOpen={csvModalOpen}
        rows={pendingCsvRows}
        onClose={() => setCsvModalOpen(false)}
        onConfirm={handleConfirmCsvImport}
      />

      <Toast message={toastMessage} />
    </div>
  );
}
