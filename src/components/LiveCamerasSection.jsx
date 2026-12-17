import { API_CONFIG } from '../config/apiConfig';

function ViewfinderCorners({ colorClass = 'border-cyan-400/70' }) {
  return (
    <>
      <span className={`pointer-events-none absolute top-2.5 left-2.5 w-3.5 h-3.5 border-t-2 border-l-2 ${colorClass}`} />
      <span className={`pointer-events-none absolute top-2.5 right-2.5 w-3.5 h-3.5 border-t-2 border-r-2 ${colorClass}`} />
      <span className={`pointer-events-none absolute bottom-2.5 left-2.5 w-3.5 h-3.5 border-b-2 border-l-2 ${colorClass}`} />
      <span className={`pointer-events-none absolute bottom-2.5 right-2.5 w-3.5 h-3.5 border-b-2 border-r-2 ${colorClass}`} />
    </>
  );
}

export default function LiveCamerasSection({ activityFeed, isSimulating }) {
  return (
    <section id="section-cameras" className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
      {/* Left 8 cols: IN Camera & OUT Camera side by side */}
      <div className="xl:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* IN Camera Panel */}
        <article className="rounded-2xl bg-white dark:bg-[#0C121E] border border-slate-200/90 dark:border-slate-800/90 p-4 shadow-card dark:shadow-card-dark flex flex-col gap-3">
          <header className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span
                className="material-symbols-outlined text-[20px] text-cyan-600 dark:text-cyan-400"
                aria-hidden="true"
              >
                videocam
              </span>
              <h2
                data-design-text-token="headline-md"
                className="font-headline text-headline-md text-slate-900 dark:text-white shrink-0"
              >
                IN Camera
              </h2>
              <span className="inline-flex items-center gap-1.5 text-body-sm text-emerald-600 dark:text-emerald-400 font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_#10B981]" />
                <span data-design-text-token="body-sm">Connected</span>
              </span>
            </div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-rose-600 text-white shadow-sm shadow-rose-500/30">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              <span data-design-text-token="label-sm" className="font-mono text-[10px] tracking-wider">
                LIVE
              </span>
            </span>
          </header>

          {/* Camera Stream Area with Tactical Vision HUD */}
          <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-slate-950 ring-1 ring-slate-900/15 dark:ring-white/10">
            <img
              id="cam-in-stream"
              src={API_CONFIG.CAMERAS.IN_STREAM_URL}
              alt="IN Camera classroom doorway feed"
              className="w-full h-full object-cover"
            />

            <ViewfinderCorners />

            {/* Top-right AI Telemetry Chip */}
            <div className="absolute top-2.5 right-6 px-2 py-0.5 rounded-md bg-slate-950/75 backdrop-blur-md border border-white/10 text-cyan-300 font-mono text-[10px] tracking-wider">
              1080P · 30 FPS
            </div>

            {/* Face Box 1: Registered (Emerald) */}
            <div
              id="cam-in-box-1"
              className="absolute top-[18%] left-[22%] w-[24%] h-[42%] border-2 border-emerald-400 rounded-md bg-emerald-500/10 transition-all duration-surface-enter shadow-[0_0_16px_rgba(16,185,129,0.4)]"
            >
              <span className="absolute -top-6 left-0 px-2 py-0.5 rounded-md bg-emerald-600 text-white font-mono text-label-sm tabular-nums whitespace-nowrap shadow">
                Rahul 98%
              </span>
            </div>

            {/* Face Box 2: Registered (Emerald) */}
            <div
              id="cam-in-box-2"
              className="absolute top-[24%] left-[60%] w-[20%] h-[36%] border-2 border-emerald-400 rounded-md bg-emerald-500/10 transition-all duration-surface-enter shadow-[0_0_16px_rgba(16,185,129,0.4)]"
            >
              <span className="absolute -top-6 left-0 px-2 py-0.5 rounded-md bg-emerald-600 text-white font-mono text-label-sm tabular-nums whitespace-nowrap shadow">
                Divya 97%
              </span>
            </div>

            {/* Camera Timestamp Watermark */}
            <div className="absolute bottom-2.5 left-6 px-2.5 py-1 rounded-lg bg-slate-950/80 backdrop-blur-md border border-white/10 text-slate-100 font-mono text-[10px] tracking-wider tabular-nums">
              CAM-01 · ENTRY GATE
            </div>
          </div>
        </article>

        {/* OUT Camera Panel */}
        <article className="rounded-2xl bg-white dark:bg-[#0C121E] border border-slate-200/90 dark:border-slate-800/90 p-4 shadow-card dark:shadow-card-dark flex flex-col gap-3">
          <header className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span
                className="material-symbols-outlined text-[20px] text-cyan-600 dark:text-cyan-400"
                aria-hidden="true"
              >
                videocam
              </span>
              <h2
                data-design-text-token="headline-md"
                className="font-headline text-headline-md text-slate-900 dark:text-white"
              >
                OUT Camera
              </h2>
              <span className="inline-flex items-center gap-1.5 text-body-sm text-emerald-600 dark:text-emerald-400 font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_#10B981]" />
                <span data-design-text-token="body-sm">Connected</span>
              </span>
            </div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-rose-600 text-white shadow-sm shadow-rose-500/30">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              <span data-design-text-token="label-sm" className="font-mono text-[10px] tracking-wider">
                LIVE
              </span>
            </span>
          </header>

          {/* Camera Stream Area with Tactical Vision HUD */}
          <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-slate-950 ring-1 ring-slate-900/15 dark:ring-white/10">
            <img
              id="cam-out-stream"
              src={API_CONFIG.CAMERAS.OUT_STREAM_URL}
              alt="OUT Camera corridor exit feed"
              className="w-full h-full object-cover"
            />

            <ViewfinderCorners />

            <div className="absolute top-2.5 right-6 px-2 py-0.5 rounded-md bg-slate-950/75 backdrop-blur-md border border-white/10 text-cyan-300 font-mono text-[10px] tracking-wider">
              1080P · 30 FPS
            </div>

            {/* Face Box 1: Registered (Emerald) */}
            <div
              id="cam-out-box-1"
              className="absolute top-[28%] left-[24%] w-[22%] h-[38%] border-2 border-emerald-400 rounded-md bg-emerald-500/10 transition-all duration-surface-enter shadow-[0_0_16px_rgba(16,185,129,0.4)]"
            >
              <span className="absolute -top-6 left-0 px-2 py-0.5 rounded-md bg-emerald-600 text-white font-mono text-label-sm tabular-nums whitespace-nowrap shadow">
                Sneha 96%
              </span>
            </div>

            {/* Face Box 2: Unregistered / Unknown (Rose) */}
            <div
              id="cam-out-box-2"
              className="absolute top-[20%] left-[64%] w-[21%] h-[38%] border-2 border-rose-500 rounded-md bg-rose-500/15 transition-all duration-surface-enter shadow-[0_0_16px_rgba(244,63,94,0.45)]"
            >
              <span className="absolute -top-6 left-0 px-2 py-0.5 rounded-md bg-rose-600 text-white font-mono text-label-sm tabular-nums whitespace-nowrap shadow">
                Unknown 72%
              </span>
            </div>

            {/* Camera Timestamp Watermark */}
            <div className="absolute bottom-2.5 left-6 px-2.5 py-1 rounded-lg bg-slate-950/80 backdrop-blur-md border border-white/10 text-slate-100 font-mono text-[10px] tracking-wider tabular-nums">
              CAM-02 · EXIT CORRIDOR
            </div>
          </div>
        </article>
      </div>

      {/* Right 4 cols: Live Activity Feed */}
      <article className="xl:col-span-4 rounded-2xl bg-white dark:bg-[#0C121E] border border-slate-200/90 dark:border-slate-800/90 p-4 shadow-card dark:shadow-card-dark flex flex-col gap-3">
        <header className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span
              className="material-symbols-outlined text-[20px] text-cyan-600 dark:text-cyan-400"
              aria-hidden="true"
            >
              bolt
            </span>
            <h2
              data-design-text-token="headline-md"
              className="font-headline text-headline-md text-slate-900 dark:text-white"
            >
              Live Activity Feed
            </h2>
          </div>
          <span
            data-design-text-token="label-sm"
            className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border border-cyan-500/20 font-mono text-[10px] uppercase tracking-wider"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            Real-time
          </span>
        </header>

        <ul
          id="activity-feed-list"
          className="flex-1 max-h-[260px] overflow-y-auto thin-scroll flex flex-col gap-2 pr-1"
        >
          {activityFeed.map((item, idx) => {
            const dotColor =
              item.type === 'entry'
                ? 'bg-emerald-500 shadow-[0_0_8px_#10B981]'
                : item.type === 'exit'
                  ? 'bg-cyan-500 shadow-[0_0_8px_#06B6D4]'
                  : 'bg-rose-500 shadow-[0_0_8px_#F43F5E]';
            const animClass = idx === 0 && isSimulating ? 'animate-row-in' : '';

            return (
              <li
                key={`${item.time}-${item.text}-${idx}`}
                className={`flex items-center gap-3 p-2.5 rounded-xl bg-slate-50/90 dark:bg-[#11192A]/80 border border-slate-200/70 dark:border-slate-800/80 ${animClass}`}
              >
                <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${dotColor}`} />
                <div className="flex flex-col min-w-0">
                  <span className="font-mono text-[11px] tabular-nums text-slate-500 dark:text-slate-400">
                    {item.time}
                  </span>
                  <span className="font-body text-body-sm text-slate-800 dark:text-slate-200">
                    {item.text}
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      </article>
    </section>
  );
}
