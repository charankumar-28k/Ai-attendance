import { useEffect, useState } from 'react';

export default function TopBar({
  onOpenMobileSidebar,
  isOnline,
  onToggleSystemStatus,
  isSimulating,
  onToggleSimulation,
  theme,
  onToggleTheme,
}) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timerId = setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => clearInterval(timerId);
  }, []);

  const timeString = now.toTimeString().slice(0, 8);
  const dateString = now.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <header className="sticky top-0 z-20 bg-white/80 dark:bg-[#080C16]/85 backdrop-blur-xl border-b border-slate-200/80 dark:border-slate-800/80 px-4 md:px-6 py-3">
      <div className="flex flex-wrap items-center justify-between gap-3 max-w-[1600px] mx-auto">
        {/* Left: Mobile Menu + Classroom Badge */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            aria-label="Open navigation menu"
            onClick={onOpenMobileSidebar}
          >
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
              menu
            </span>
          </button>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 border border-cyan-500/25 flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[21px]" aria-hidden="true">
                meeting_room
              </span>
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <h1
                  data-design-text-token="headline-md"
                  className="font-headline text-headline-md text-slate-900 dark:text-white"
                >
                  Classroom B-201
                </h1>
                <span className="hidden sm:inline-flex px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/80 font-mono text-[10px] text-slate-600 dark:text-slate-300">
                  ZONE-02
                </span>
              </div>
              <span
                data-design-text-token="body-sm"
                className="font-body text-body-sm text-slate-500 dark:text-slate-400"
              >
                Computer Science Block · Dual-Gate Biometrics
              </span>
            </div>
          </div>
        </div>

        {/* Center: Segmented Telemetry Clock & System Heartbeat */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-xl bg-slate-100/90 dark:bg-[#0C121E] border border-slate-200/90 dark:border-slate-800 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.03)]">
            <span className="w-2 h-2 rounded-full bg-cyan-500 shadow-[0_0_8px_#06B6D4]" />
            <span
              id="live-clock"
              data-design-text-token="mono-lg"
              className="font-mono text-[16px] font-bold tabular-nums text-slate-900 dark:text-cyan-300"
            >
              {timeString}
            </span>
            <span className="h-3.5 w-px bg-slate-300 dark:bg-slate-700 hidden sm:inline-block" />
            <span
              id="live-date"
              data-design-text-token="label-sm"
              className="font-label text-label-sm text-slate-500 dark:text-slate-400 hidden sm:inline"
            >
              {dateString}
            </span>
          </div>

          {/* System Status Badge */}
          <button
            id="system-status-btn"
            type="button"
            onClick={onToggleSystemStatus}
            title="Click to test Online / Reconnecting state"
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full border text-label-lg font-label transition-colors duration-state-change ${
              isOnline
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200/90 dark:bg-emerald-500/10 dark:text-emerald-300 dark:border-emerald-500/30'
                : 'bg-amber-50 text-amber-800 border-amber-200/90 dark:bg-amber-500/10 dark:text-amber-300 dark:border-amber-500/30'
            }`}
          >
            <span
              id="system-status-dot"
              className={`w-2 h-2 rounded-full ${
                isOnline
                  ? 'bg-emerald-500 shadow-[0_0_8px_#10B981]'
                  : 'bg-amber-500 animate-pulse'
              }`}
            />
            <span id="system-status-text" data-design-text-token="label-lg">
              {isOnline ? 'Online' : 'Reconnecting'}
            </span>
          </button>
        </div>

        {/* Right: Simulate Button + Dark/Light Toggle */}
        <div className="flex items-center gap-2.5">
          <button
            id="simulate-btn"
            data-component-id="button-primary"
            data-component-type="button"
            data-component-variant="primary"
            type="button"
            onClick={onToggleSimulation}
            className={`inline-flex items-center justify-center gap-2 h-10 px-4 rounded-xl font-label text-label-lg active:scale-[0.98] transition-all duration-state-change ${
              isSimulating
                ? 'bg-rose-600 hover:bg-rose-700 text-white shadow-sm shadow-rose-500/30'
                : 'bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-500 hover:to-teal-500 text-white shadow-glow-cyan'
            }`}
          >
            <span id="simulate-icon" className="material-symbols-outlined text-[18px]" aria-hidden="true">
              {isSimulating ? 'stop' : 'play_arrow'}
            </span>
            <span id="simulate-label" data-design-text-token="label-lg">
              {isSimulating ? 'Stop Demo' : 'Simulate'}
            </span>
          </button>

          <button
            id="theme-toggle-btn"
            data-component-id="button-icon"
            data-component-type="button"
            data-component-variant="icon"
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle dark or light mode"
            className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-slate-100 dark:bg-[#0C121E] text-slate-700 dark:text-cyan-300 hover:bg-slate-200/80 dark:hover:bg-slate-800/80 transition-colors duration-state-change border border-slate-200/90 dark:border-slate-800"
          >
            <span id="theme-icon" className="material-symbols-outlined text-[20px]" aria-hidden="true">
              {theme === 'dark' ? 'light_mode' : 'dark_mode'}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
