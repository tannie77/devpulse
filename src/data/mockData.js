/**
 * Mock data simulating what would come from a real backend.
 *
 * In a real system:
 *  - Issues come from Jira / Linear (cycle time, bug rate)
 *  - PRs come from GitHub / GitLab (lead time, PR throughput)
 *  - Deployments come from CI/CD pipeline (deployment frequency)
 *  - This backend would JOIN these sources and compute per-developer metrics
 *
 * Formula reference (from assignment workbook):
 *  Lead Time     = avg(deployment_timestamp - pr_opened_timestamp) in days
 *  Cycle Time    = avg(issue_done_timestamp - issue_in_progress_timestamp) in days
 *  Bug Rate      = escaped_prod_bugs_this_month / issues_completed_this_month * 100
 *  Deploy Freq   = count(successful_prod_deployments_this_month)
 *  PR Throughput = count(merged_prs_this_month)
 */

export const DEVELOPERS = [
  {
    id: "dev-001",
    name: "Priya Sharma",
    role: "Senior Frontend Engineer",
    team: "Growth",
    avatar: "PS",
  },
  {
    id: "dev-002",
    name: "Arjun Mehta",
    role: "Backend Engineer",
    team: "Platform",
    avatar: "AM",
  },
  {
    id: "dev-003",
    name: "Riya Nair",
    role: "Full Stack Engineer",
    team: "Core",
    avatar: "RN",
  },
];

/**
 * Raw source-like records (simplified mock of DB tables)
 * In production, the backend API would compute these from real events.
 */
export const RAW_RECORDS = {
  "dev-001": {
    // Jira-like issues: [{ id, type, inProgressAt, doneAt, isEscapedBug }]
    issues: [
      { id: "ISS-101", type: "feature", inProgressDays: 5.1, isEscapedBug: false },
      { id: "ISS-102", type: "bug",     inProgressDays: 4.2, isEscapedBug: false },
      { id: "ISS-103", type: "feature", inProgressDays: 4.8, isEscapedBug: false },
      { id: "ISS-104", type: "feature", inProgressDays: 5.3, isEscapedBug: false },
      { id: "ISS-105", type: "feature", inProgressDays: 4.6, isEscapedBug: false },
    ],
    escapedBugs: 3,
    // GitHub-like PRs: [{ id, openedAt, mergedAt, deployedAt }]
    prs: [
      { id: "PR-201", leadTimeDays: 2.1 },
      { id: "PR-202", leadTimeDays: 2.8 },
      { id: "PR-203", leadTimeDays: 2.3 },
      { id: "PR-204", leadTimeDays: 2.4 },
      // ... 19 more merged PRs (abbreviated)
      ...Array.from({ length: 19 }, (_, i) => ({ id: `PR-2${i+5}`, leadTimeDays: +(2.0 + Math.random() * 1.5).toFixed(1) }))
    ],
    // CI/CD deployments
    deployments: { successful: 18, failed: 2 },
  },
  "dev-002": {
    issues: [
      { id: "ISS-201", type: "feature", inProgressDays: 3.0, isEscapedBug: false },
      { id: "ISS-202", type: "feature", inProgressDays: 3.2, isEscapedBug: false },
      { id: "ISS-203", type: "bug",     inProgressDays: 3.1, isEscapedBug: false },
      { id: "ISS-204", type: "feature", inProgressDays: 3.0, isEscapedBug: false },
      { id: "ISS-205", type: "feature", inProgressDays: 2.9, isEscapedBug: false },
    ],
    escapedBugs: 0,
    prs: Array.from({ length: 11 }, (_, i) => ({ id: `PR-3${i}`, leadTimeDays: +(4.8 + Math.random() * 1.2).toFixed(1) })),
    deployments: { successful: 7, failed: 1 },
  },
  "dev-003": {
    issues: [
      { id: "ISS-301", type: "feature", inProgressDays: 2.8, isEscapedBug: false },
      { id: "ISS-302", type: "feature", inProgressDays: 3.1, isEscapedBug: false },
      { id: "ISS-303", type: "bug",     inProgressDays: 2.7, isEscapedBug: false },
      { id: "ISS-304", type: "feature", inProgressDays: 2.9, isEscapedBug: false },
      { id: "ISS-305", type: "feature", inProgressDays: 3.0, isEscapedBug: false },
    ],
    escapedBugs: 1,
    prs: Array.from({ length: 29 }, (_, i) => ({ id: `PR-4${i}`, leadTimeDays: +(1.6 + Math.random() * 0.8).toFixed(1) })),
    deployments: { successful: 24, failed: 0 },
  },
};

/**
 * Computed metrics — in a real backend this would be a SQL/API computation layer.
 * Each metric includes: current value, previous month value, goal, and 6-month trend.
 */
export const METRICS = {
  "dev-001": {
    leadTime:    { value: 2.4, prev: 3.1, goal: 2.0, unit: "days",    trend: [3.1,3.4,2.9,2.7,2.6,2.4], lowerBetter: true  },
    cycleTime:   { value: 4.8, prev: 4.2, goal: 3.5, unit: "days",    trend: [3.9,4.0,4.2,4.5,4.6,4.8], lowerBetter: true  },
    bugRate:     { value: 12,  prev: 8,   goal: 5,   unit: "%",       trend: [6,7,8,9,10,12],            lowerBetter: true  },
    deployFreq:  { value: 18,  prev: 16,  goal: 20,  unit: "deps/mo", trend: [12,14,16,15,17,18],        lowerBetter: false },
    prThroughput:{ value: 23,  prev: 20,  goal: 25,  unit: "PRs/mo",  trend: [17,18,20,21,22,23],        lowerBetter: false },
  },
  "dev-002": {
    leadTime:    { value: 5.2, prev: 4.8, goal: 3.0, unit: "days",    trend: [4.0,4.2,4.5,4.8,5.0,5.2], lowerBetter: true  },
    cycleTime:   { value: 3.1, prev: 3.4, goal: 3.0, unit: "days",    trend: [4.1,3.9,3.7,3.5,3.3,3.1], lowerBetter: true  },
    bugRate:     { value: 4,   prev: 6,   goal: 5,   unit: "%",       trend: [9,8,7,6,5,4],              lowerBetter: true  },
    deployFreq:  { value: 7,   prev: 8,   goal: 12,  unit: "deps/mo", trend: [10,9,9,8,8,7],             lowerBetter: false },
    prThroughput:{ value: 11,  prev: 13,  goal: 15,  unit: "PRs/mo",  trend: [15,14,13,13,12,11],        lowerBetter: false },
  },
  "dev-003": {
    leadTime:    { value: 1.8, prev: 2.2, goal: 2.0, unit: "days",    trend: [3.0,2.7,2.5,2.3,2.0,1.8], lowerBetter: true  },
    cycleTime:   { value: 2.9, prev: 3.1, goal: 3.0, unit: "days",    trend: [3.8,3.6,3.4,3.2,3.1,2.9], lowerBetter: true  },
    bugRate:     { value: 3,   prev: 4,   goal: 5,   unit: "%",       trend: [7,6,5,5,4,3],              lowerBetter: true  },
    deployFreq:  { value: 24,  prev: 22,  goal: 20,  unit: "deps/mo", trend: [17,18,20,21,23,24],        lowerBetter: false },
    prThroughput:{ value: 29,  prev: 27,  goal: 25,  unit: "PRs/mo",  trend: [20,22,24,26,28,29],        lowerBetter: false },
  },
};

/**
 * AI-generated interpretations.
 * In production, this would come from an LLM call to a backend endpoint
 * that passes the developer's metrics as context.
 */
export const INTERPRETATIONS = {
  "dev-001": {
    headline: "Strong shipping pace, but quality signals need attention",
    summary: "You're shipping faster than last month — lead time improved 23% to 2.4 days and PR throughput hit 23. However, cycle time is creeping up (+14%) and your bug rate doubled since 3 months ago (6% → 12%). This pattern often means review bottlenecks or PRs being merged under pressure. Deployment frequency is healthy and trending toward your goal of 20/month.",
    highlights: [
      { type: "positive", text: "Lead time improved 23% month-over-month" },
      { type: "positive", text: "Deployment frequency trending toward goal" },
      { type: "warning",  text: "Bug rate has doubled in 3 months (6% → 12%)" },
      { type: "warning",  text: "Cycle time rising despite higher throughput" },
    ],
    steps: [
      {
        title: "Review recent bug sources before your next PR",
        desc: "Scan the last 3 escaped bugs — are they from the same module or reviewer? A 15-min root-cause can break the pattern.",
        tag: "quick", tagLabel: "Quick win",
      },
      {
        title: "Split your largest PRs into smaller chunks",
        desc: "Cycle time rising alongside throughput often means PRs are getting larger. Aim for PRs under 400 lines to keep reviews fast.",
        tag: "habit", tagLabel: "Build habit",
      },
      {
        title: "Sync with your reviewer on review turnaround",
        desc: "A shared SLA for same-day feedback often unblocks cycle time issues without any process change.",
        tag: "team", tagLabel: "Team action",
      },
    ],
  },
  "dev-002": {
    headline: "Quality is recovering, but velocity is stalling",
    summary: "Bug rate has dropped 56% over 6 months — excellent quality work. Cycle time improved to 3.1 days, nearly at your goal. The concern is on velocity: lead time is rising (5.2 days), deployment frequency dipped to 7/month, and PR throughput is down. This pattern can signal blocked pipelines, larger ticket scope, or upstream dependencies slowing you.",
    highlights: [
      { type: "positive", text: "Bug rate down 56% over 6 months" },
      { type: "positive", text: "Cycle time close to goal at 3.1 days" },
      { type: "warning",  text: "Lead time growing month-over-month" },
      { type: "warning",  text: "Throughput and deploy freq declining" },
    ],
    steps: [
      {
        title: "Identify what's adding to lead time post-review",
        desc: "Your cycle time is healthy but lead time is high. The gap is likely in CI/CD wait time or staging sign-offs. Map one PR end-to-end.",
        tag: "quick", tagLabel: "Quick win",
      },
      {
        title: "Flag cross-team dependency blockers explicitly",
        desc: "Stalling throughput often hides external blockers. Name them in your next standup so they can be escalated early.",
        tag: "team", tagLabel: "Team action",
      },
    ],
  },
  "dev-003": {
    headline: "All five metrics trending in the right direction",
    summary: "A strong month across the board. Lead time is below goal at 1.8 days, cycle time hit 2.9 days (at goal), bug rate is 3% (below team goal of 5%), and both deployment frequency and PR throughput exceed targets. This combination — high throughput, low bug rate, fast lead time — is rare and reflects strong work habits and reviewer collaboration.",
    highlights: [
      { type: "positive", text: "Lead time below goal — best on the team" },
      { type: "positive", text: "Bug rate 3%, well below the 5% goal" },
      { type: "positive", text: "PR throughput and deploy freq above target" },
      { type: "positive", text: "All 5 metrics moving in the right direction" },
    ],
    steps: [
      {
        title: "Document your PR workflow for the team",
        desc: "Your metrics are strong enough to be a reference. A 1-page note on how you structure PRs and request reviews could help others.",
        tag: "team", tagLabel: "Team action",
      },
      {
        title: "Volunteer for a more complex ticket this sprint",
        desc: "With delivery health this strong, this is a good time to take on a harder, higher-impact piece of work.",
        tag: "habit", tagLabel: "Build habit",
      },
    ],
  },
};

export const METRIC_META = {
  leadTime:     { label: "Lead Time",      description: "Avg time from PR opened → production deploy" },
  cycleTime:    { label: "Cycle Time",     description: "Avg time from issue In Progress → Done" },
  bugRate:      { label: "Bug Rate",       description: "Escaped prod bugs / issues completed × 100" },
  deployFreq:   { label: "Deploy Freq",    description: "Successful production deployments this month" },
  prThroughput: { label: "PR Throughput",  description: "Merged pull requests this month" },
};

export const PERIODS = ["This month", "Last month", "Last 3 months"];
export const TREND_MONTHS = ["Nov", "Dec", "Jan", "Feb", "Mar", "Apr"];
