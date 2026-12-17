import { NavLink } from 'react-router-dom';

const NAV_ITEMS = [
  { to: '/', end: true, icon: 'dashboard', label: 'Dashboard' },
  { to: '/cameras', icon: 'videocam', label: 'Live Cameras' },
  { to: '/students', icon: 'groups', label: 'Students' },
  { to: '/analytics', icon: 'bar_chart', label: 'Analytics' },
  { to: '/alerts', icon: 'notifications_active', label: 'Alerts' },
  { to: '/upload', icon: 'cloud_upload', label: 'Student List Upload' },
];

export default function Sidebar({ mobileOpen, onCloseMobile }) {
  return (
    <>
      {/* Mobile Drawer Backdrop */}
      <div
        id="sidebar-backdrop"
        className={`fixed inset-0 z-30 bg-slate-950/70 backdrop-blur-sm lg:hidden ${
          mobileOpen ? '' : 'hidden'
        }`}
        onClick={onCloseMobile}
      />

      {/* Left Command Rail Sidebar (Always sleek carbon-obsidian for executive contrast) */}
      <aside
        id="app-sidebar"
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-[#080C16] text-slate-100 border-r border-slate-800/80 flex flex-col justify-between p-5 transition-transform duration-surface-enter ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0 lg:static lg:min-h-screen shrink-0`}
      >
        <div className="flex flex-col gap-7">
          {/* Brand Header */}
          <div className="flex items-center justify-between gap-3">
            <NavLink to="/" onClick={onCloseMobile} className="flex items-center gap-3 group">
              <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 via-teal-500 to-emerald-500 text-slate-950 shadow-glow-cyan flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[21px] font-bold" aria-hidden="true">
                  center_focus_strong
                </span>
              </div>
              <div className="flex flex-col">
                <span
                  data-design-text-token="headline-md"
                  className="font-headline text-headline-md tracking-tight text-white leading-tight group-hover:text-cyan-300 transition-colors"
                >
                  SmartAttend
                </span>
                <span
                  data-design-text-token="label-sm"
                  className="font-mono text-[10px] uppercase tracking-[0.14em] text-cyan-400/90"
                >
                  Vision Telemetry
                </span>
              </div>
            </NavLink>
            <button
              type="button"
              className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:bg-slate-800/80 hover:text-white"
              aria-label="Close navigation"
              onClick={onCloseMobile}
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                close
              </span>
            </button>
          </div>

          {/* Primary Navigation Links */}
          <nav aria-label="Main Navigation" className="flex flex-col gap-1.5">
            <span className="px-3 pb-1 text-[10px] font-mono uppercase tracking-[0.16em] text-slate-500">
              Command Modules
            </span>
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={onCloseMobile}
                className={({ isActive }) =>
                  `nav-item relative flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition-all duration-state-change ${
                    isActive
                      ? 'bg-gradient-to-r from-cyan-500/15 via-cyan-500/5 to-transparent text-cyan-300 shadow-[inset_0_0_0_1px_rgba(34,211,238,0.22)]'
                      : 'text-slate-400 hover:bg-white/[0.04] hover:text-slate-100'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r-full bg-cyan-400 shadow-[0_0_10px_#22D3EE]"
                      />
                    )}
                    <span
                      className={`material-symbols-outlined text-[20px] ${
                        isActive ? 'text-cyan-400' : 'text-slate-400'
                      }`}
                      aria-hidden="true"
                    >
                      {item.icon}
                    </span>
                    <span data-design-text-token="label-lg" className="font-label text-label-lg">
                      {item.label}
                    </span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Bottom Neural Engine Card */}
        <div className="mt-8 rounded-2xl bg-gradient-to-br from-[#0F172A] to-[#0B1320] p-4 border border-slate-800/90 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] flex flex-col gap-2.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-cyan-400">
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                memory
              </span>
              <span data-design-text-token="label-lg" className="font-label text-label-lg">
                Dual-CCTV Core
              </span>
            </div>
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/25 font-mono text-[10px] text-emerald-300">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              SYNC
            </span>
          </div>
          <p
            data-design-text-token="body-sm"
            className="font-body text-body-sm text-slate-400 leading-relaxed"
          >
            ArcFace recognition active across entry &amp; exit corridors.
          </p>
          <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between font-mono text-[11px] text-slate-400">
            <span>MODEL V4.2</span>
            <span className="text-cyan-400">98.4% ACC</span>
          </div>
        </div>
      </aside>
    </>
  );
}
