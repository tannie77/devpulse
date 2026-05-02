import React, { useRef, useEffect } from "react";
import {
  Chart,
  LineElement,
  PointElement,
  LineController,
  CategoryScale,
  LinearScale,
  Filler,
  Tooltip,
} from "chart.js";
import { METRIC_META, TREND_MONTHS } from "../data/mockData";

Chart.register(LineElement, PointElement, LineController, CategoryScale, LinearScale, Filler, Tooltip);

/**
 * TrendChart
 *
 * 6-month line chart for the selected metric, with a dashed goal line.
 * Built with Chart.js (raw) for full control over canvas rendering.
 */
export default function TrendChart({ metricKey, metricData }) {
  const canvasRef = useRef(null);
  const chartRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current || !metricData) return;
    if (chartRef.current) chartRef.current.destroy();

    const isDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const gridColor = isDark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.06)";
    const textColor = isDark ? "rgba(255,255,255,0.45)" : "rgba(0,0,0,0.4)";

    chartRef.current = new Chart(canvasRef.current, {
      type: "line",
      data: {
        labels: TREND_MONTHS,
        datasets: [
          {
            label: METRIC_META[metricKey]?.label || metricKey,
            data: metricData.trend,
            borderColor: "#378ADD",
            backgroundColor: "rgba(55,138,221,0.08)",
            borderWidth: 2,
            pointRadius: 3,
            pointBackgroundColor: "#378ADD",
            fill: true,
            tension: 0.4,
          },
          {
            label: "Goal",
            data: Array(6).fill(metricData.goal),
            borderColor: isDark ? "rgba(255,255,255,0.2)" : "rgba(0,0,0,0.15)",
            borderWidth: 1,
            borderDash: [4, 4],
            pointRadius: 0,
            fill: false,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: (ctx) => ` ${ctx.parsed.y} ${metricData.unit}`,
            },
          },
        },
        scales: {
          x: {
            grid: { color: gridColor },
            ticks: { color: textColor, font: { size: 11, family: "'IBM Plex Mono', monospace" } },
          },
          y: {
            grid: { color: gridColor },
            ticks: { color: textColor, font: { size: 11, family: "'IBM Plex Mono', monospace" } },
          },
        },
      },
    });

    return () => { if (chartRef.current) chartRef.current.destroy(); };
  }, [metricKey, metricData]);

  if (!metricData) return null;

  return (
    <div>
      <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 12 }}>
        {METRIC_META[metricKey]?.label} — 6-month trend
      </div>
      <div style={{ position: "relative", height: 160 }}>
        <canvas
          ref={canvasRef}
          role="img"
          aria-label={`6-month trend for ${METRIC_META[metricKey]?.label}`}
        >
          Trend data over 6 months.
        </canvas>
      </div>
      <div style={{ fontSize: 11, color: "var(--color-text-muted)", marginTop: 8, display: "flex", gap: 16 }}>
        <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
          <span style={{ width: 10, height: 2, background: "#378ADD", display: "inline-block", borderRadius: 1 }} />
          Actual
        </span>
        <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
          <span style={{ width: 10, height: 2, background: "#aaa", display: "inline-block", borderRadius: 1, borderTop: "1px dashed #aaa" }} />
          Goal ({metricData.goal} {metricData.unit})
        </span>
      </div>
    </div>
  );
}
