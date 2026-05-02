# DevPulse — Developer Productivity MVP

A focused React MVP that helps individual contributors move from raw metrics
to understanding and action.

---

## Quick start

```bash
npm install
npm start
# Opens on http://localhost:3000
```

---

## What this builds

**IC Dashboard** for 5 developer productivity metrics:

| Metric | Source system | Formula |
|---|---|---|
| Lead Time | GitHub PRs + CI/CD | avg(deploy_at - pr_opened_at) in days |
| Cycle Time | Jira Issues | avg(done_at - in_progress_at) in days |
| Bug Rate | Jira + prod monitoring | escaped_bugs / issues_completed × 100 |
| Deploy Frequency | CI/CD pipeline | count(successful deploys this month) |
| PR Throughput | GitHub PRs | count(merged PRs this month) |

Each metric shows:
- Current value + unit
- Month-over-month delta (green = improved, red = regressed)
- 6-month sparkline trend
- Goal line in the detailed chart

---

## Architecture

```
src/
  data/
    mockData.js     ← Sample source tables + computed metrics + AI interpretations
    mockApi.js      ← Simulated async API (replace with real fetch() calls)
  hooks/
    useDeveloperData.js  ← Custom hook: loading state + data fetching
  components/
    MetricCard.jsx       ← Single metric with delta + sparkline
    TrendChart.jsx       ← 6-month Chart.js line chart + goal line
    InterpretationPanel.jsx ← AI-generated story + highlights
    NextSteps.jsx        ← Tagged action recommendations
  App.jsx               ← Root: layout + state + developer selector
  App.css               ← Design system (IBM Plex, dark mode, CSS vars)
```

### Data flow

```
mockData.js (raw records + metrics + interpretations)
    ↓
mockApi.js (async wrapper — simulates REST API calls)
    ↓
useDeveloperData hook (loading states, re-fetches on dev change)
    ↓
App.jsx (state: selectedDev, selectedMetric, selectedPeriod)
    ↓
MetricCard / TrendChart / InterpretationPanel / NextSteps
```

### What a real backend would do

In production, `mockApi.js` would be replaced with calls to e.g.:

```
GET /api/metrics/:devId       → SQL JOIN on issues + prs + deploys + bugs
GET /api/interpretation/:devId → LLM call with metrics context → story + steps
```

---

## Design decisions

**Why IC view only?**
The assignment asks for a focused MVP. An IC checking their own metrics has
a clearer job-to-be-done (understand + act) than a manager view, which needs
more aggregation and comparison logic.

**Why separate interpretation from metrics?**
Users should form their own initial impression of the numbers before reading
the AI narrative. The panel is placed below the metric cards intentionally.

**Why mock data instead of a live API?**
For an MVP, mock data lets us focus on product thinking and UX quality without
infrastructure complexity. The API layer (`mockApi.js`) is already structured
so swapping in real endpoints is straightforward.

**Why Chart.js over Recharts?**
Chart.js gives direct canvas control for the custom goal line (dashed) and
legend treatment. Either works — this was a pragmatic choice for the features
needed.

**Trade-offs I'd address in v2:**
- Real LLM integration (backend → OpenAI/Anthropic API for dynamic interpretation)
- Manager summary page (team-level rollup, distribution charts)
- Date range filtering backed by real event data
- Auth + per-user data scoping

---

## Interview prep — design questions

1. **Why these 5 metrics?** They cover the full SDLC: planning (cycle time),
   delivery (lead time, deploy freq, PR throughput), and quality (bug rate).
   DORA research links these to high-performing engineering teams.

2. **How would you handle missing data?** Show the metric card in a "no data"
   state with an explanation. Don't hide the card — absence of data is itself
   a signal.

3. **What's the risk of AI interpretation being wrong?** The interpretation
   is framed as a "likely story" not a fact. In v2 I'd show confidence levels
   and always surface the raw numbers alongside the narrative.

4. **How does this differ from a generic dashboard?** Generic dashboards show
   numbers. This shows numbers + why they matter + what to do next. The
   interpretation layer is the core product value.

5. **How would you validate this MVP?** Talk to 3-5 developers: do they
   recognize the story the tool is telling? Do the next steps feel relevant?
   Track whether reading the interpretation changes their next action.
