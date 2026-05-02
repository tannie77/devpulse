import React, { useState } from "react";
import MetricCard from "./components/MetricCard";
import TrendChart from "./components/TrendChart";
import InterpretationPanel from "./components/InterpretationPanel";
import NextSteps from "./components/NextSteps";
import { useDeveloperData } from "./hooks/useDeveloperData";
import { METRIC_META, PERIODS } from "./data/mockData";
import "./App.css";

const METRIC_KEYS = ["leadTime", "cycleTime", "bugRate", "deployFreq", "prThroughput"];

/**
 * App
 *
 * Root component — IC Developer Productivity Dashboard.
 *
 * User journey:
 *   1. Select a developer (or view your own profile)
 *   2. See your 5 key metrics with delta badges and sparklines
 *   3. Click a metric to explore its 6-month trend vs goal
 *   4. Read the AI-generated interpretation ("what's happening")
 *   5. Act on 2-3 specific next steps tailored to your data
 *
 * Architecture:
 *   - useDeveloperData hook handles all async data fetching
 *   - Components are pure/presentational (data → UI, no fetch logic)
 *   - mockApi.js simulates the REST API layer
 *   - mockData.js holds the sample source data + computed metrics
 */
export default function App() {
  const [selectedDevId, setSelectedDevId] = useState("dev-001");
  const [selectedMetric, setSelectedMetric] = useState("cycleTime");
  const [selectedPeriod, setSelectedPeriod] = useState(0);

  const { developers, metrics, interpretation, loadingMetrics, loadingInterpretation } =
    useDeveloperData(selectedDevId);

  const currentDev = developers.find((d) => d.id === selectedDevId);

  return (
    <div className="app">
      {/* Top bar */}
      <div className="top-bar">
        <div className="top-bar-left">
          <div className="avatar">{currentDev?.avatar || "?"}</div>
          <div>
            <div className="user-name">{currentDev?.name || "Loading..."}</div>
            <div className="user-meta">
              {currentDev?.role} · {currentDev?.team} Team
            </div>
          </div>
        </div>

        <div className="period-selector">
          {PERIODS.map((p, i) => (
            <button
              key={p}
              className={`period-btn ${i === selectedPeriod ? "active" : ""}`}
              onClick={() => setSelectedPeriod(i)}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Developer selector */}
      <div className="dev-selector">
        <span className="label-sm">Viewing:</span>
        <select
          value={selectedDevId}
          onChange={(e) => setSelectedDevId(e.target.value)}
        >
          {developers.map((d) => (
            <option key={d.id} value={d.id}>{d.name}</option>
          ))}
        </select>
      </div>

      {/* Metrics grid */}
      <div className="section-label">Developer metrics — {PERIODS[selectedPeriod]}</div>
      <div className="metrics-grid">
        {loadingMetrics
          ? METRIC_KEYS.map((k) => (
              <div key={k} className="metric-skeleton" />
            ))
          : METRIC_KEYS.map((key) =>
              metrics?.[key] ? (
                <MetricCard
                  key={key}
                  metricKey={key}
                  data={metrics[key]}
                  isSelected={selectedMetric === key}
                  onClick={setSelectedMetric}
                />
              ) : null
            )}
      </div>

      {/* Trend chart + metric info */}
      {metrics && (
        <div className="two-col">
          <div className="panel">
            <TrendChart
              metricKey={selectedMetric}
              metricData={metrics[selectedMetric]}
            />
          </div>
          <div className="panel">
            <div className="panel-title">About this metric</div>
            <div style={{ fontSize: 13, color: "var(--color-text-muted)", lineHeight: 1.6 }}>
              {METRIC_META[selectedMetric]?.description}
            </div>
            <div style={{ marginTop: 14, fontSize: 13 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                <span style={{ color: "var(--color-text-muted)" }}>Current</span>
                <strong>{metrics[selectedMetric]?.value} {metrics[selectedMetric]?.unit}</strong>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                <span style={{ color: "var(--color-text-muted)" }}>Last month</span>
                <span>{metrics[selectedMetric]?.prev} {metrics[selectedMetric]?.unit}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "var(--color-text-muted)" }}>Goal</span>
                <span style={{ color: "var(--color-success)" }}>{metrics[selectedMetric]?.goal} {metrics[selectedMetric]?.unit}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Interpretation */}
      <div className="section-label">What's happening</div>
      <InterpretationPanel
        interpretation={interpretation}
        loading={loadingInterpretation}
      />

      {/* Next steps */}
      <div className="section-label">Suggested next steps</div>
      <NextSteps
        steps={interpretation?.steps}
        loading={loadingInterpretation}
      />

      <div className="footer">
        DevPulse · IC View · v0.1 MVP
      </div>
    </div>
  );
}
