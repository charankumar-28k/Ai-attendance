import AlertsPanel from '../components/AlertsPanel';
import PageHeader from '../components/PageHeader';
import UnregisteredLog from '../components/UnregisteredLog';

export default function AlertsUploadPage({
  alerts,
  unregisteredCount,
  unregisteredLog,
  unregisteredAlertText,
}) {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        icon="notifications_active"
        title="Alerts & Security"
        subtitle="Review camera/AI security alerts and inspect unregistered person detections."
        badge={
          <span className="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200/80 dark:bg-amber-500/10 dark:text-amber-300 dark:border-amber-500/30 font-mono text-label-sm tabular-nums">
            {alerts.length} alerts
          </span>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-6 flex flex-col">
          <AlertsPanel alerts={alerts} maxHeightClass="max-h-[420px]" />
        </div>

        <UnregisteredLog
          className="lg:col-span-6"
          unregisteredCount={unregisteredCount}
          unregisteredLog={unregisteredLog}
          alertBannerText={unregisteredAlertText}
        />
      </div>
    </div>
  );
}
