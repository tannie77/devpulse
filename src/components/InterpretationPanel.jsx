import React from "react";

/**
 * InterpretationPanel
 *
 * Renders the AI-generated "story" behind the metrics.
 * This is the core value-add of the MVP — converting raw numbers
 * into a human-readable narrative that explains what is likely happening.
 *
 * Design decision: intentionally separated from MetricCards so users
 * see the metrics first, then understand them — not the other way around.
 */
export default function InterpretationPanel({ interpretation, loading }) {
  if (loading) {
    return (
      <div style={wrapStyle}>
        <div style={headerStyle}>
          <span style={badgeStyle}>AI interpretation</span>
        </div>
        <div style={{ fontSize: 13, color: "var(--color-text-muted)" }}>
          Analyzing your metrics...
        </div>
      </div>
    );
  }

  if (!interpretation) return null;

  const highlightColors = {
    positive: { bg: "var(--color-success-bg)", text: "var(--color-success)" },
    warning:  { bg: "var(--color-warning-bg)", text: "var(--color-warning)" },
    danger:   { bg: "var(--color-danger-bg)",  text: "var(--color-danger)"  },
  };

  return (
    <div style={wrapStyle}>
      <div style={headerStyle}>
        <span style={badgeStyle}>AI interpretation</span>
        <span style={{ fontSize: 14, fontWeight: 500 }}>{interpretation.headline}</span>
      </div>

      <p style={{ fontSize: 13, color: "var(--color-text-muted)", lineHeight: 1.6, marginBottom: 14 }}>
        {interpretation.summary}
      </p>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
        {interpretation.highlights.map((h, i) => {
          const colors = highlightColors[h.type] || highlightColors.warning;
          return (
            <span
              key={i}
              style={{
                fontSize: 11,
                padding: "3px 9px",
                borderRadius: 4,
                background: colors.bg,
                color: colors.text,
                fontWeight: 500,
              }}
            >
              {h.text}
            </span>
          );
        })}
      </div>
    </div>
  );
}

const wrapStyle = {
  background: "var(--color-bg-card)",
  border: "0.5px solid var(--color-border)",
  borderLeft: "3px solid #378ADD",
  borderRadius: "0 10px 10px 0",
  padding: "16px 18px",
  marginBottom: "1.5rem",
};

const headerStyle = {
  display: "flex",
  alignItems: "center",
  gap: 10,
  marginBottom: 10,
  flexWrap: "wrap",
};

const badgeStyle = {
  fontSize: 10,
  fontWeight: 500,
  letterSpacing: "0.06em",
  textTransform: "uppercase",
  padding: "2px 8px",
  background: "var(--color-accent-bg)",
  color: "var(--color-accent)",
  borderRadius: 4,
  flexShrink: 0,
};
