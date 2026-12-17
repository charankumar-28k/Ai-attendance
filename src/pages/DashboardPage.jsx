import AlertsPanel from '../components/AlertsPanel';
import AnalyticsSection from '../components/AnalyticsSection';
import AttendanceTable from '../components/AttendanceTable';
import KpiCards from '../components/KpiCards';
import LiveCamerasSection from '../components/LiveCamerasSection';
import StudentUploadCard from '../components/StudentUploadCard';
import UnregisteredLog from '../components/UnregisteredLog';

export default function DashboardPage({
  summary,
  activityFeed,
  isSimulating,
  attendance,
  animateFirstRow,
  onShowToast,
  onOpenAddStudent,
  onRemoveStudent,
  unregisteredLog,
  unregisteredAlertText,
  analytics,
  theme,
  alerts,
  onCsvFileParsed,
  onOpenSampleCsvPreview,
}) {
  return (
    <>
      <KpiCards summary={summary} />

      <LiveCamerasSection activityFeed={activityFeed} isSimulating={isSimulating} />

      <section id="section-attendance" className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <AttendanceTable
          attendance={attendance}
          animateFirstRow={animateFirstRow}
          onShowToast={onShowToast}
          onOpenAddStudent={onOpenAddStudent}
          onRemoveStudent={onRemoveStudent}
        />
        <UnregisteredLog
          unregisteredCount={summary.unregisteredInside}
          unregisteredLog={unregisteredLog}
          alertBannerText={unregisteredAlertText}
        />
      </section>

      <section id="section-analytics" className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
        <AnalyticsSection analytics={analytics} summary={summary} theme={theme} />

        <div id="section-alerts" className="xl:col-span-5 grid grid-cols-1 md:grid-cols-2 gap-4">
          <AlertsPanel alerts={alerts} />
          <StudentUploadCard
            onCsvFileParsed={onCsvFileParsed}
            onOpenSamplePreview={onOpenSampleCsvPreview}
          />
        </div>
      </section>
    </>
  );
}
