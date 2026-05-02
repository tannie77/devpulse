/**
 * mockApi.js
 *
 * Simulates a REST API backend. In production, these functions would be
 * replaced with real fetch() calls to your Node/Express/FastAPI backend.
 *
 * Example real endpoint structure:
 *   GET /api/developers          → list of developers
 *   GET /api/metrics/:devId      → computed metrics for one developer
 *   GET /api/interpretation/:devId → AI-generated story + next steps
 */

import { DEVELOPERS, METRICS, INTERPRETATIONS } from "./mockData";

const SIMULATED_DELAY = 250; // ms — feels like a real API

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function fetchDevelopers() {
  await delay(SIMULATED_DELAY);
  return { data: DEVELOPERS, error: null };
}

export async function fetchMetrics(devId) {
  await delay(SIMULATED_DELAY);
  const metrics = METRICS[devId];
  if (!metrics) return { data: null, error: "Developer not found" };
  return { data: metrics, error: null };
}

export async function fetchInterpretation(devId) {
  await delay(SIMULATED_DELAY * 2); // AI calls take longer
  const interpretation = INTERPRETATIONS[devId];
  if (!interpretation) return { data: null, error: "Interpretation not available" };
  return { data: interpretation, error: null };
}

/**
 * Utility: compute delta between current and previous value.
 * @param {number} curr
 * @param {number} prev
 * @param {boolean} lowerBetter
 * @returns {{ pct: number, improved: boolean, sign: string }}
 */
export function computeDelta(curr, prev, lowerBetter) {
  const pct = Math.round(((curr - prev) / prev) * 100);
  const improved = lowerBetter ? curr < prev : curr > prev;
  const sign = pct >= 0 ? "+" : "";
  return { pct, improved, sign };
}
