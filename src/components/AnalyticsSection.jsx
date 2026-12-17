import { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';

function getChartColors(isDark) {
  return {
    text: isDark ? '#94A3B8' : '#64748B',
    grid: isDark ? 'rgba(148, 163, 184, 0.1)' : 'rgba(15, 23, 42, 0.07)',
    emerald: isDark ? '#34D399' : '#10B981',
    emeraldFill: isDark ? 'rgba(52, 211, 153, 0.14)' : 'rgba(16, 185, 129, 0.12)',
    cyan: isDark ? '#22D3EE' : '#0891B2',
    cyanFill: isDark ? 'rgba(34, 211, 238, 0.12)' : 'rgba(8, 145, 178, 0.1)',
    amber: isDark ? '#FBBF24' : '#F59E0B',
  };
}

export default function AnalyticsSection({
  analytics,
  summary,
  theme,
  className = 'xl:col-span-7',
  chartHeightClass = 'h-40',
}) {
  const lineCanvasRef = useRef(null);
  const donutCanvasRef = useRef(null);
  const barCanvasRef = useRef(null);

  const chartsRef = useRef({ line: null, donut: null, bar: null });

  const isDark = theme === 'dark';
  const presentPct =
    summary.totalRegistered > 0
      ? ((summary.present / summary.totalRegistered) * 100).toFixed(1)
      : '0.0';

  // Initialize charts once
  useEffect(() => {
    const c = getChartColors(isDark);

    const lineChart = new Chart(lineCanvasRef.current.getContext('2d'), {
      type: 'line',
      data: {
        labels: analytics.timeLabels,
        datasets: [
          {
            label: 'Entries',
            data: analytics.entries,
            borderColor: c.emerald,
            backgroundColor: c.emeraldFill,
            fill: true,
            tension: 0.38,
            pointRadius: 3.5,
            pointHoverRadius: 5,
          },
          {
            label: 'Exits',
            data: analytics.exits,
            borderColor: c.cyan,
            backgroundColor: c.cyanFill,
            fill: true,
            tension: 0.38,
            pointRadius: 3.5,
            pointHoverRadius: 5,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: true,
            position: 'top',
            labels: { color: c.text, boxWidth: 10, font: { size: 11 } },
          },
        },
        scales: {
          x: { ticks: { color: c.text, font: { size: 10 } }, grid: { display: false } },
          y: {
            ticks: { color: c.text, font: { size: 10 } },
            grid: { color: c.grid },
            beginAtZero: true,
          },
        },
      },
    });

    const donutChart = new Chart(donutCanvasRef.current.getContext('2d'), {
      type: 'doughnut',
      data: {
        labels: ['Present', 'Absent'],
        datasets: [
          {
            data: [summary.present, summary.absent],
            backgroundColor: [c.emerald, c.amber],
            borderWidth: 0,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '74%',
        plugins: {
          legend: {
            display: true,
            position: 'bottom',
            labels: { color: c.text, boxWidth: 10, font: { size: 11 } },
          },
        },
      },
    });

    const barChart = new Chart(barCanvasRef.current.getContext('2d'), {
      type: 'bar',
      data: {
        labels: analytics.peakLabels,
        datasets: [
          {
            label: 'Entries',
            data: analytics.peakCounts,
            backgroundColor: c.cyan,
            borderRadius: 6,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { ticks: { color: c.text, font: { size: 10 } }, grid: { display: false } },
          y: {
            ticks: { color: c.text, font: { size: 10 } },
            grid: { color: c.grid },
            beginAtZero: true,
          },
        },
      },
    });

    chartsRef.current = { line: lineChart, donut: donutChart, bar: barChart };

    return () => {
      lineChart.destroy();
      donutChart.destroy();
      barChart.destroy();
      chartsRef.current = { line: null, donut: null, bar: null };
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Update donut data when summary changes
  useEffect(() => {
    const donut = chartsRef.current.donut;
    if (donut) {
      donut.data.datasets[0].data = [summary.present, summary.absent];
      donut.update();
    }
  }, [summary.present, summary.absent]);

  // Update chart colors when theme changes
  useEffect(() => {
    const c = getChartColors(isDark);
    const { line, donut, bar } = chartsRef.current;

    if (line) {
      line.data.datasets[0].borderColor = c.emerald;
      line.data.datasets[0].backgroundColor = c.emeraldFill;
      line.data.datasets[1].borderColor = c.cyan;
      line.data.datasets[1].backgroundColor = c.cyanFill;
    }
    if (donut) {
      donut.data.datasets[0].backgroundColor = [c.emerald, c.amber];
    }
    if (bar) {
      bar.data.datasets[0].backgroundColor = c.cyan;
    }

    [line, donut, bar].forEach((chart) => {
      if (!chart) return;
      if (chart.options.plugins?.legend?.labels) {
        chart.options.plugins.legend.labels.color = c.text;
      }
      if (chart.options.scales?.x) {
        chart.options.scales.x.ticks.color = c.text;
      }
      if (chart.options.scales?.y) {
        chart.options.scales.y.ticks.color = c.text;
        chart.options.scales.y.grid.color = c.grid;
      }
      chart.update();
    });
  }, [isDark]);

  return (
    <article
      className={`${className} rounded-2xl bg-white dark:bg-[#0C121E] border border-slate-200/90 dark:border-slate-800/90 p-5 shadow-card dark:shadow-card-dark flex flex-col gap-4`}
    >
      <header className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span
            className="material-symbols-outlined text-[22px] text-cyan-600 dark:text-cyan-400"
            aria-hidden="true"
          >
            analytics
          </span>
          <h2
            data-design-text-token="headline-md"
            className="font-headline text-headline-md text-slate-900 dark:text-white"
          >
            Analytics Overview
          </h2>
        </div>
        <span
          data-design-text-token="body-sm"
          className="px-2.5 py-0.5 rounded-md bg-slate-100 dark:bg-[#11192A] border border-slate-200/80 dark:border-slate-800 font-mono text-[11px] text-slate-600 dark:text-slate-300"
        >
          SESSION 09:00 – 12:00
        </span>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 flex-1">
        {/* Chart 1: Entries vs Exits (Line) */}
        <div className="rounded-xl bg-slate-50/80 dark:bg-[#11192A]/75 p-3.5 border border-slate-200/70 dark:border-slate-800/90 flex flex-col gap-2">
          <h3
            data-design-text-token="title-md"
            className="font-title text-title-md text-slate-800 dark:text-slate-100"
          >
            Entries vs Exits
          </h3>
          <div className={`relative ${chartHeightClass} w-full`}>
            <canvas ref={lineCanvasRef} id="chart-entries-exits" />
          </div>
        </div>

        {/* Chart 2: Present vs Absent (Donut) */}
        <div className="rounded-xl bg-slate-50/80 dark:bg-[#11192A]/75 p-3.5 border border-slate-200/70 dark:border-slate-800/90 flex flex-col gap-2">
          <h3
            data-design-text-token="title-md"
            className="font-title text-title-md text-slate-800 dark:text-slate-100"
          >
            Present vs Absent
          </h3>
          <div className={`relative ${chartHeightClass} w-full flex items-center justify-center`}>
            <canvas ref={donutCanvasRef} id="chart-present-absent" />
            <div className="absolute inset-0 -mt-5 flex flex-col items-center justify-center pointer-events-none">
              <div className="px-2 py-0.5 rounded-md flex flex-col items-center">
                <span
                  id="donut-center-pct"
                  data-design-text-token="headline-md"
                  className="font-headline text-headline-md tabular-nums text-slate-900 dark:text-white"
                >
                  {presentPct}%
                </span>
                <span
                  data-design-text-token="label-sm"
                  className="font-label text-label-sm text-slate-500 dark:text-slate-400"
                >
                  Present
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Chart 3: Peak Entry Time (Bar) */}
        <div className="rounded-xl bg-slate-50/80 dark:bg-[#11192A]/75 p-3.5 border border-slate-200/70 dark:border-slate-800/90 flex flex-col gap-2">
          <h3
            data-design-text-token="title-md"
            className="font-title text-title-md text-slate-800 dark:text-slate-100"
          >
            Peak Entry Time
          </h3>
          <div className={`relative ${chartHeightClass} w-full`}>
            <canvas ref={barCanvasRef} id="chart-peak-entry" />
          </div>
        </div>
      </div>
    </article>
  );
}
