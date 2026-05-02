import React from "react";
import { computeDelta } from "../data/mockApi";
import { METRIC_META } from "../data/mockData";

/**
 * MetricCard
 *
 * Displays a single DORA/productivity metric with:
 * - Current value + unit
 * - Month-over-month delta badge (green = improved, red = regressed)
 * - Mini sparkline trend bar (last 6 months)
 * - Clickable to select and show in the trend chart
 */
function trendHeights(arr) {
  const max = Math.max(...arr);
  const min = Math.min(...arr);
  const range = max - min || 1;
  return arr.map((v) => Math.round(8 + ((v - min) / range) * 40));
}

export default function MetricCard({ metricKey, data, isSelected, onClick }) {
  const { label } = METRIC_META[metricKey];
  const { value, prev, unit, trend, lowerBetter } = data;
  const { pct, improved, sign } = computeDelta(value, prev, lowerBetter);
  const heights = trendHeights(trend);

  return (
    <div
      onClick={() => onClick(metricKey)}
      title={METRIC_META[metricKey].description}
      style={{
        background: isSelected ? "var(--color-bg-card)" : "var(--color-bg-muted)",
        border: isSelected
          ? "1.5px solid var(--color-accent)"
          : "1.5px solid transparent",
        borderRadius: 10,
        padding: "14px 16px",
        cursor: "pointer",
        position: "relative",
        transition: "all 0.15s",
      }}
    >
      <div style={{ fontSize: 11, color: "var(--color-text-muted)", marginBottom: 5 }}>
        {label}
      </div>
      <div style={{ fontFamily: "var(--font-mono)", fontSize: 22, fontWeight: 500, lineHeight: 1 }}>
        {value}
      </div>
      <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--color-text-muted)", marginTop: 3 }}>
        {unit}
      </div>

      {/* Delta badge */}
      <div
        style={{
          position: "absolute",
          top: 10,
          right: 12,
          fontSize: 11,
          fontWeight: 500,
          fontFamily: "var(--font-mono)",
          padding: "2px 6px",
          borderRadius: 4,
          background: improved ? "var(--color-success-bg)" : "var(--color-danger-bg)",
          color: improved ? "var(--color-success)" : "var(--color-danger)",
        }}
      >
        {sign}{pct}%
      </div>

      {/* Sparkline */}
      <div style={{ display: "flex", gap: 2, alignItems: "flex-end", height: 24, marginTop: 10 }}>
        {trend.map((_, i) => (
          <div
            key={i}
            style={{
              flex: 1,
              height: heights[i],
              borderRadius: 2,
              background: i === trend.length - 1 ? "var(--color-accent)" : "var(--color-border)",
              transition: "height 0.3s",
            }}
          />
        ))}
      </div>
    </div>
  );
}
