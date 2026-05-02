import React from "react";

/**
 * NextSteps
 *
 * Renders the 2-3 suggested actions based on the interpreted metrics.
 *
 * Design decision: Each step has a "tag" (Quick win / Build habit / Team action)
 * so users know what kind of effort and who is involved before reading the detail.
 * This mirrors how a good engineering manager might frame feedback.
 */
const TAG_STYLES = {
  quick: { background: "var(--color-success-bg)", color: "var(--color-success)" },
  habit: { background: "var(--color-warning-bg)", color: "var(--color-warning)" },
  team:  { background: "var(--color-bg-muted)",   color: "var(--color-text-muted)" },
};

export default function NextSteps({ steps, loading }) {
  if (loading) {
    return (
      <div style={{ fontSize: 13, color: "var(--color-text-muted)", padding: "12px 0" }}>
        Preparing recommendations...
      </div>
    );
  }

  if (!steps || steps.length === 0) return null;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      {steps.map((step, i) => (
        <div
          key={i}
          style={{
            background: "var(--color-bg-card)",
            border: "0.5px solid var(--color-border)",
            borderRadius: 10,
            padding: "13px 16px",
            display: "flex",
            gap: 12,
            alignItems: "flex-start",
          }}
        >
          {/* Step number circle */}
          <div
            style={{
              width: 22,
              height: 22,
              borderRadius: "50%",
              background: "var(--color-bg-muted)",
              border: "0.5px solid var(--color-border)",
              fontSize: 11,
              fontWeight: 500,
              color: "var(--color-text-muted)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              marginTop: 1,
            }}
          >
            {i + 1}
          </div>

          <div>
            <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 3 }}>
              {step.title}
            </div>
            <div style={{ fontSize: 12, color: "var(--color-text-muted)", lineHeight: 1.5 }}>
              {step.desc}
            </div>
            <span
              style={{
                display: "inline-block",
                marginTop: 6,
                fontSize: 10,
                fontWeight: 500,
                padding: "2px 7px",
                borderRadius: 4,
                textTransform: "uppercase",
                letterSpacing: "0.05em",
                ...TAG_STYLES[step.tag],
              }}
            >
              {step.tagLabel}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
