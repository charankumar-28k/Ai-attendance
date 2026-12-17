import LiveCamerasSection from '../components/LiveCamerasSection';
import PageHeader from '../components/PageHeader';
import UnregisteredLog from '../components/UnregisteredLog';

const CAMERA_SPECS = [
  {
    name: 'CAM-01 · Entry Gate (IN)',
    location: 'Main Doorway North',
    fps: '30 FPS',
    resolution: '1920 × 1080',
    model: 'InsightFace ArcFace v4',
    status: 'Streaming',
  },
  {
    name: 'CAM-02 · Exit Corridor (OUT)',
    location: 'Corridor Wing B',
    fps: '30 FPS',
    resolution: '1920 × 1080',
    model: 'InsightFace ArcFace v4',
    status: 'Streaming',
  },
];

export default function LiveCamerasPage({
  activityFeed,
  isSimulating,
  unregisteredCount,
  unregisteredLog,
  unregisteredAlertText,
}) {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        icon="videocam"
        title="Live Cameras"
        subtitle="Dual-CCTV facial recognition feeds, bounding boxes, and real-time entry/exit events."
        badge={
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-rose-600 text-white font-label text-label-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
            2 FEEDS LIVE
          </span>
        }
      />

      {/* Camera Stream Telemetry Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {CAMERA_SPECS.map((cam) => (
          <div
            key={cam.name}
            className="rounded-2xl bg-white dark:bg-[#0C121E] border border-slate-200/90 dark:border-slate-800/90 p-4 shadow-card dark:shadow-card-dark flex flex-wrap items-center justify-between gap-3"
          >
            <div>
              <p className="font-title text-title-md text-slate-900 dark:text-white">
                {cam.name}
              </p>
              <p className="font-body text-body-sm text-slate-500 dark:text-slate-400">
                {cam.location} · {cam.model}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-[#11192A] border border-slate-200/70 dark:border-slate-800 font-mono text-label-sm text-slate-700 dark:text-cyan-300">
                {cam.resolution} · {cam.fps}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/80 dark:bg-emerald-500/10 dark:text-emerald-300 dark:border-emerald-500/30 font-label text-label-sm">
                {cam.status}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Main Live Cameras + Activity Feed */}
      <LiveCamerasSection activityFeed={activityFeed} isSimulating={isSimulating} />

      {/* Unregistered Faces Caught on Camera */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <UnregisteredLog
          className="xl:col-span-12"
          unregisteredCount={unregisteredCount}
          unregisteredLog={unregisteredLog}
          alertBannerText={unregisteredAlertText}
        />
      </section>
    </div>
  );
}
