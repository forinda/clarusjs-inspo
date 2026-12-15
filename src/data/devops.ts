// Demo data for the devops gallery section (src/components): the copy, lists and numbers its variants show.
import { fakeList } from "~/lib/fake.ts";

export const DAY = 864e5;

export const levels = ["DEBUG", "INFO", "WARN", "ERROR"];

export const svcNames = [
  "checkout-api",
  "auth-gateway",
  "ledger-worker",
  "search-indexer",
  "edge-cdn",
];

export const msgs: Record<string, string[]> = {
  DEBUG: [
    "cache lookup key=cart:{id} hit=true",
    "pool stats active=14 idle=6 waiting=0",
    "feature flag new-pricing evaluated=false",
  ],
  INFO: [
    "GET /v2/orders/{id} 200 in {ms}ms",
    "POST /v2/checkout 201 in {ms}ms",
    "user session refreshed uid={id}",
    "job settle-batch completed items=128",
    "deploy v4.18.2 health check passed",
  ],
  WARN: [
    "slow query on orders_by_customer took {ms}ms",
    "retrying upstream payments-core attempt=2",
    "rate limit at 80% for tenant t_{id}",
  ],
  ERROR: [
    "upstream timeout payments-core after 5000ms",
    "POST /v2/checkout 502 bad gateway",
    "ledger write failed: deadlock detected, rolling back",
  ],
};

export const ranges = [
  { id: "1h", n: 60, step: 1, unit: "min" },
  { id: "6h", n: 72, step: 5, unit: "min" },
  { id: "24h", n: 96, step: 15, unit: "min" },
  { id: "7d", n: 84, step: 120, unit: "min" },
];

export const W = 640;

export const H = 240;

export const PAD = 36;

export const SLO = 500;

export const stages = [
  {
    id: "build",
    name: "Build",
    jobs: [
      { id: "compile", name: "Compile", d: "1m 12s" },
      { id: "image", name: "Container image", d: "2m 40s" },
    ],
  },
  {
    id: "test",
    name: "Test",
    jobs: [
      { id: "unit", name: "Unit tests", d: "3m 05s" },
      { id: "integ", name: "Integration tests", d: "4m 18s" },
      { id: "lint", name: "Lint and types", d: "48s" },
    ],
  },
  {
    id: "scan",
    name: "Security",
    jobs: [
      { id: "sast", name: "Static analysis", d: "1m 31s" },
      { id: "deps", name: "Dependency audit", d: "22s" },
    ],
  },
  {
    id: "staging",
    name: "Staging",
    jobs: [
      { id: "deploy-stg", name: "Deploy staging", d: "1m 54s" },
      { id: "smoke", name: "Smoke tests", d: "39s" },
    ],
  },
  {
    id: "approve",
    name: "Approval",
    jobs: [{ id: "gate", name: "Release manager", d: "" }],
  },
  {
    id: "prod",
    name: "Production",
    jobs: [
      { id: "canary", name: "Canary 10%", d: "5m 00s" },
      { id: "rollout", name: "Full rollout", d: "3m 12s" },
    ],
  },
];

export const initialJobs: Record<string, string> = {
  compile: "passed",
  image: "passed",
  unit: "passed",
  integ: "failed",
  lint: "passed",
  sast: "passed",
  deps: "passed",
  "deploy-stg": "waiting",
  smoke: "waiting",
  gate: "waiting",
  canary: "waiting",
  rollout: "waiting",
};

export const deploys = fakeList(4410, 4, (f, i) => ({
  v: "v4.18." + (3 - i),
  env: i % 2 ? "staging" : "production",
  who: f.person.firstName() + " " + f.person.lastName(),
  when: ["Yesterday 17:20", "Yesterday 11:02", "Dec 7, 15:48", "Dec 6, 09:14"][
    i
  ],
  dur: ["9m 41s", "6m 02s", "11m 15s", "8m 30s"][i],
  s: i === 2 ? "failed" : "passed",
}));

export const incSteps = [
  "Investigating",
  "Identified",
  "Monitoring",
  "Resolved",
];

export const responders = fakeList(5120, 4, (f, i) => ({
  name: f.person.firstName() + " " + f.person.lastName(),
  role: [
    "Incident commander",
    "Communications",
    "Operations",
    "Subject expert",
  ][i],
  since: ["09:44", "09:51", "09:46", "10:05"][i],
}));

export const nsList = ["all", "payments", "search", "platform", "web"];

export const apps = [
  "checkout-api",
  "ledger-worker",
  "search-indexer",
  "query-api",
  "ingress",
  "coredns",
  "web-ssr",
  "img-resizer",
];

export const appNs: Record<string, string> = {
  "checkout-api": "payments",
  "ledger-worker": "payments",
  "search-indexer": "search",
  "query-api": "search",
  ingress: "platform",
  coredns: "platform",
  "web-ssr": "web",
  "img-resizer": "web",
};

export const BUDGET = 48000;

export const groupings: Record<string, { name: string; share: number }[]> = {
  Service: [
    { name: "Compute", share: 0.38 },
    { name: "Managed Postgres", share: 0.21 },
    { name: "Kubernetes", share: 0.14 },
    { name: "Object storage", share: 0.1 },
    { name: "Network egress", share: 0.09 },
    { name: "Other", share: 0.08 },
  ],
  Team: [
    { name: "Payments", share: 0.31 },
    { name: "Discovery", share: 0.24 },
    { name: "Platform", share: 0.19 },
    { name: "Data", share: 0.14 },
    { name: "Growth", share: 0.07 },
    { name: "Untagged", share: 0.05 },
  ],
  Environment: [
    { name: "production", share: 0.64 },
    { name: "staging", share: 0.15 },
    { name: "preview", share: 0.09 },
    { name: "ci", share: 0.07 },
    { name: "sandbox", share: 0.03 },
    { name: "Untagged", share: 0.02 },
  ],
};

export const changes = [12.4, -3.1, 28.6, 1.2, -8.4, 4.9];

export const DAYS = 31;

export const ELAPSED = 9;

// ---------- devops-more.tscl ----------

// oncall: one week of a two-layer rotation; "now" is fixed to Thursday 10:04.
export const oncallPeople = fakeList(
  6101,
  5,
  (f) => f.person.firstName() + " " + f.person.lastName(),
);
export const oncallDays = [
  "Mon 7",
  "Tue 8",
  "Wed 9",
  "Thu 10",
  "Fri 11",
  "Sat 12",
  "Sun 13",
];
export const ONCALL_NOW_DAY = 3;
export const ONCALL_NOW_TIME = "Thu 10:04";
export const oncallLayers = [
  { id: "primary", name: "Primary", who: [0, 0, 1, 1, 2, 2, 2] },
  { id: "secondary", name: "Secondary", who: [3, 3, 4, 4, 0, 0, 0] },
];

// alerts: triage inbox
export type Alert = {
  id: string;
  title: string;
  svc: string;
  sev: "P1" | "P2" | "P3";
  since: string;
  n: number;
  state: "firing" | "acked" | "resolved";
};
export const alertSeed: Alert[] = [
  {
    id: "A-4821",
    title: "Error rate above 5% on POST /v2/checkout",
    svc: "checkout-api",
    sev: "P1",
    since: "4 min",
    n: 12,
    state: "firing",
  },
  {
    id: "A-4820",
    title: "p95 latency above 800ms for 10 min",
    svc: "checkout-api",
    sev: "P2",
    since: "9 min",
    n: 3,
    state: "firing",
  },
  {
    id: "A-4817",
    title: "Consumer lag above 50k on ledger.events",
    svc: "ledger-worker",
    sev: "P2",
    since: "22 min",
    n: 1,
    state: "firing",
  },
  {
    id: "A-4815",
    title: "Disk 85% full on pg-replica-2",
    svc: "postgres",
    sev: "P3",
    since: "41 min",
    n: 1,
    state: "acked",
  },
  {
    id: "A-4809",
    title: "Certificate expires in 14 days: api.halyard.dev",
    svc: "edge-cdn",
    sev: "P3",
    since: "2 h",
    n: 1,
    state: "firing",
  },
  {
    id: "A-4802",
    title: "Pod restarts above 3 in 15 min",
    svc: "search-indexer",
    sev: "P2",
    since: "3 h",
    n: 6,
    state: "resolved",
  },
];

// deploys: production history, newest first; "current" is the live one.
export const deployHistory = fakeList(6201, 6, (f, i) => ({
  id: "dpl_" + (918 - i),
  sha: f.git.commitSha().slice(0, 7),
  msg: [
    "Cache cart totals per session",
    "Bump payments-core client to 3.2",
    "Fix rounding on multi-currency refunds",
    "Add idempotency keys to checkout",
    "Move receipts to the new mailer",
    "Tune pool size for ledger writes",
  ][i],
  who: f.person.firstName() + " " + f.person.lastName(),
  ago: ["12 min ago", "2 h ago", "Yesterday", "Dec 7", "Dec 6", "Dec 4"][i],
  dur: ["1m 48s", "2m 02s", "1m 55s", "2m 31s", "1m 47s", "2m 10s"][i],
  env: i === 1 || i === 4 ? "preview" : "production",
  ok: i !== 3,
}));

// traces: one request's spans; start and dur in ms from the root's start.
export type Span = {
  id: string;
  parent: string;
  name: string;
  svc: string;
  start: number;
  dur: number;
  err?: boolean;
  attrs: [string, string][];
};
export const TRACE_MS = 486;
export const spans: Span[] = [
  {
    id: "s1",
    parent: "",
    name: "POST /v2/checkout",
    svc: "edge-cdn",
    start: 0,
    dur: 486,
    err: true,
    attrs: [
      ["http.status_code", "502"],
      ["http.route", "/v2/checkout"],
      ["region", "eu-west-2"],
    ],
  },
  {
    id: "s2",
    parent: "s1",
    name: "auth.verify_session",
    svc: "auth-gateway",
    start: 6,
    dur: 24,
    attrs: [
      ["cache.hit", "true"],
      ["user.tier", "pro"],
    ],
  },
  {
    id: "s3",
    parent: "s1",
    name: "checkout.create",
    svc: "checkout-api",
    start: 34,
    dur: 446,
    err: true,
    attrs: [
      ["cart.items", "3"],
      ["retry.count", "2"],
    ],
  },
  {
    id: "s4",
    parent: "s3",
    name: "SELECT carts",
    svc: "postgres",
    start: 40,
    dur: 18,
    attrs: [
      ["db.rows", "1"],
      ["db.statement", "SELECT * FROM carts WHERE id = $1"],
    ],
  },
  {
    id: "s5",
    parent: "s3",
    name: "pricing.quote",
    svc: "pricing",
    start: 62,
    dur: 41,
    attrs: [
      ["currency", "EUR"],
      ["rules.applied", "4"],
    ],
  },
  {
    id: "s6",
    parent: "s3",
    name: "payments.authorize",
    svc: "payments-core",
    start: 108,
    dur: 362,
    err: true,
    attrs: [
      ["error", "upstream timeout after 120ms x3"],
      ["attempts", "3"],
    ],
  },
  {
    id: "s7",
    parent: "s6",
    name: "attempt 1",
    svc: "payments-core",
    start: 112,
    dur: 120,
    err: true,
    attrs: [["error", "deadline exceeded"]],
  },
  {
    id: "s8",
    parent: "s6",
    name: "attempt 2",
    svc: "payments-core",
    start: 236,
    dur: 120,
    err: true,
    attrs: [["error", "deadline exceeded"]],
  },
  {
    id: "s9",
    parent: "s6",
    name: "attempt 3",
    svc: "payments-core",
    start: 360,
    dur: 108,
    err: true,
    attrs: [["error", "connection reset"]],
  },
];

// slo: good/total events over 30 days; daily bad events drive the burndown.
export const sloList = [
  {
    id: "avail",
    name: "Checkout availability",
    sli: "non-5xx responses",
    total: 42_800_000,
    bad: [
      310, 290, 420, 380, 300, 260, 1900, 2400, 610, 380, 350, 330, 310, 420,
      390, 300, 280, 260, 310, 5200, 4100, 380, 340, 330, 300, 290, 310, 350,
      320, 300,
    ],
  },
  {
    id: "latency",
    name: "Search latency",
    sli: "requests under 300 ms",
    total: 18_300_000,
    bad: [
      900, 1100, 980, 1040, 1200, 1500, 1300, 1150, 980, 1020, 1100, 2400, 2800,
      1900, 1200, 1100, 1000, 1050, 990, 980, 1020, 1100, 1180, 1300, 1250,
      1200, 1100, 1000, 980, 1050,
    ],
  },
];
export const sloTargets = [99, 99.5, 99.9, 99.95];

// errors: grouped exceptions with a stack trace each
export const errorGroups = [
  {
    id: "HAL-1K2",
    type: "TypeError",
    msg: "Cannot read properties of undefined (reading 'currency')",
    where: "pricing/quote.ts in applyRules",
    events: 1284,
    users: 312,
    first: "3 days ago",
    trend: [2, 4, 3, 6, 5, 9, 14, 22, 18, 30, 41, 38, 52, 61],
    frames: [
      {
        fn: "applyRules",
        file: "src/pricing/quote.ts",
        line: 88,
        app: true,
        code: "const rate = rates[cart.region].currency;",
      },
      {
        fn: "quote",
        file: "src/pricing/quote.ts",
        line: 41,
        app: true,
        code: "return applyRules(cart, await loadRules());",
      },
      {
        fn: "handler",
        file: "src/routes/checkout.ts",
        line: 23,
        app: true,
        code: "const price = await quote(cart);",
      },
      {
        fn: "dispatch",
        file: "node_modules/@hal/router/dist/index.js",
        line: 412,
        app: false,
        code: "return route.fn(req, res);",
      },
    ],
  },
  {
    id: "HAL-1JZ",
    type: "TimeoutError",
    msg: "payments-core did not respond within 120ms",
    where: "payments/client.ts in authorize",
    events: 642,
    users: 201,
    first: "Yesterday",
    trend: [0, 0, 0, 0, 0, 0, 0, 1, 3, 12, 40, 66, 58, 44],
    frames: [
      {
        fn: "authorize",
        file: "src/payments/client.ts",
        line: 57,
        app: true,
        code: "await withDeadline(120, () => rpc.authorize(req));",
      },
      {
        fn: "withDeadline",
        file: "src/lib/deadline.ts",
        line: 12,
        app: true,
        code: "throw new TimeoutError(name, ms);",
      },
      {
        fn: "Timeout._onTimeout",
        file: "node:internal/timers",
        line: 581,
        app: false,
        code: "",
      },
    ],
  },
  {
    id: "HAL-1JA",
    type: "UniqueViolation",
    msg: 'duplicate key value violates unique constraint "orders_idem_key"',
    where: "orders/repo.ts in insertOrder",
    events: 87,
    users: 64,
    first: "2 weeks ago",
    trend: [6, 5, 7, 6, 4, 6, 8, 5, 6, 7, 5, 6, 7, 6],
    frames: [
      {
        fn: "insertOrder",
        file: "src/orders/repo.ts",
        line: 30,
        app: true,
        code: "await db.insert(orders).values(row);",
      },
      {
        fn: "Client.query",
        file: "node_modules/pg/lib/client.js",
        line: 526,
        app: false,
        code: "",
      },
    ],
  },
];
export const breadcrumbs = [
  { t: "10:03:58", k: "http", text: "GET /v2/cart/8812 200" },
  { t: "10:03:59", k: "ui", text: "click button#checkout" },
  { t: "10:04:00", k: "http", text: "POST /v2/checkout" },
  { t: "10:04:00", k: "error", text: "TypeError thrown in applyRules" },
];

// envs: version per service per environment
export const envCols = ["dev", "staging", "production"];
export const envRows = [
  { svc: "checkout-api", v: ["4.19.0-rc.2", "4.18.3", "4.18.3"] },
  { svc: "ledger-worker", v: ["2.7.0", "2.7.0", "2.6.4"] },
  { svc: "auth-gateway", v: ["9.1.1", "9.1.1", "9.1.1"] },
  { svc: "search-indexer", v: ["1.33.0", "1.32.2", "1.31.9"] },
  { svc: "web-ssr", v: ["7.2.0", "7.2.0", "7.2.0"] },
];

// uptime: one synthetic check from six regions; two canned runs (run now flips between them)
export const checkPhases = ["DNS", "Connect", "TLS", "Wait", "Download"];
export const checkRuns = [
  [
    { r: "Frankfurt", code: "eu-central", ph: [8, 14, 22, 96, 6], ok: true },
    { r: "London", code: "eu-west", ph: [6, 11, 19, 88, 5], ok: true },
    { r: "Virginia", code: "us-east", ph: [12, 41, 60, 142, 9], ok: true },
    { r: "Oregon", code: "us-west", ph: [14, 72, 96, 168, 11], ok: true },
    { r: "Mumbai", code: "ap-south", ph: [22, 61, 88, 1260, 14], ok: false },
    {
      r: "Sydney",
      code: "ap-southeast",
      ph: [18, 140, 170, 210, 12],
      ok: true,
    },
  ],
  [
    { r: "Frankfurt", code: "eu-central", ph: [7, 13, 20, 91, 6], ok: true },
    { r: "London", code: "eu-west", ph: [6, 12, 18, 84, 5], ok: true },
    { r: "Virginia", code: "us-east", ph: [11, 40, 58, 150, 8], ok: true },
    { r: "Oregon", code: "us-west", ph: [13, 70, 92, 160, 10], ok: true },
    { r: "Mumbai", code: "ap-south", ph: [20, 58, 84, 310, 13], ok: true },
    {
      r: "Sydney",
      code: "ap-southeast",
      ph: [17, 138, 166, 204, 11],
      ok: true,
    },
  ],
];
export const CHECK_LIMIT = 1000;

// runbook: steps for the checkout 5xx alert
export const runbookSteps = [
  {
    title: "Confirm the blast radius",
    body: "Check whether errors are on one region or all of them.",
    cmd: "halctl metrics errors --svc checkout-api --by region --since 15m",
  },
  {
    title: "Check the last deploy",
    body: "If a deploy went out in the last hour, roll it back first and investigate after.",
    cmd: "halctl deploys list --svc checkout-api --limit 3",
  },
  {
    title: "Look at payments-core",
    body: "Most checkout 5xx come from timeouts upstream.",
    cmd: "halctl status payments-core",
  },
  {
    title: "Shed non-critical load",
    body: "Turn off recommendations on the checkout page to free connections.",
    cmd: "halctl flags off checkout.recommendations --env production",
  },
  {
    title: "Post an update",
    body: "Write in #inc-checkout what you've found, even if it's nothing yet.",
    cmd: "",
  },
];

// plan: an infrastructure plan, grouped by action
export const planWorkspace = "payments-prod";
export const planResources = [
  {
    a: "+",
    addr: "aws_sqs_queue.refunds_dlq",
    diff: [
      ["name", "", "refunds-dlq"],
      ["message_retention_seconds", "", "1209600"],
    ],
  },
  {
    a: "+",
    addr: "aws_cloudwatch_metric_alarm.dlq_depth",
    diff: [
      ["threshold", "", "100"],
      ["alarm_actions", "", "[sns.oncall]"],
    ],
  },
  {
    a: "~",
    addr: "aws_db_instance.ledger",
    diff: [
      ["instance_class", "db.r6g.large", "db.r6g.xlarge"],
      ["backup_retention_period", "7", "14"],
    ],
  },
  {
    a: "~",
    addr: "aws_lambda_function.receipts",
    diff: [["memory_size", "256", "512"]],
  },
  {
    a: "-",
    addr: "aws_s3_bucket.legacy_exports",
    diff: [["bucket", "hal-legacy-exports", ""]],
  },
];

// queue: background job queues and the failed set
export const queues = [
  { name: "critical", size: 0, latency: "0.1s", done: 18240, failed: 2 },
  { name: "default", size: 412, latency: "38s", done: 96210, failed: 14 },
  { name: "mailers", size: 1280, latency: "4m 12s", done: 30402, failed: 3 },
  { name: "low", size: 88, latency: "11s", done: 5120, failed: 0 },
];
export const failedJobs = [
  {
    id: "j_81a2",
    job: "SettleBatchJob",
    q: "default",
    err: "Ledger::DeadlockError: deadlock detected",
    tries: 3,
    at: "10:02",
  },
  {
    id: "j_81a1",
    job: "SendReceiptJob",
    q: "mailers",
    err: "Net::ReadTimeout after 30s",
    tries: 5,
    at: "09:58",
  },
  {
    id: "j_819f",
    job: "SyncTaxRatesJob",
    q: "default",
    err: "HTTP 429 from tax provider",
    tries: 2,
    at: "09:41",
  },
  {
    id: "j_819c",
    job: "RebuildSearchJob",
    q: "critical",
    err: "OOMKilled (exit 137)",
    tries: 1,
    at: "09:12",
  },
];

// topology: services placed on a 0–100 grid, edges caller -> callee
export const topoNodes = [
  {
    id: "edge",
    name: "edge-cdn",
    x: 10,
    y: 50,
    rps: "8.2k",
    err: 0.1,
    p95: 34,
  },
  { id: "web", name: "web-ssr", x: 36, y: 20, rps: "3.1k", err: 0.2, p95: 120 },
  {
    id: "checkout",
    name: "checkout-api",
    x: 36,
    y: 80,
    rps: "2.4k",
    err: 4.8,
    p95: 412,
  },
  {
    id: "auth",
    name: "auth-gateway",
    x: 62,
    y: 50,
    rps: "6.1k",
    err: 0.0,
    p95: 88,
  },
  {
    id: "payments",
    name: "payments-core",
    x: 88,
    y: 80,
    rps: "1.1k",
    err: 9.2,
    p95: 980,
  },
  {
    id: "search",
    name: "search-api",
    x: 62,
    y: 14,
    rps: "1.9k",
    err: 0.3,
    p95: 160,
  },
  { id: "pg", name: "postgres", x: 88, y: 36, rps: "12k", err: 0.0, p95: 6 },
];
export const topoEdges: [string, string][] = [
  ["edge", "web"],
  ["edge", "checkout"],
  ["web", "auth"],
  ["web", "search"],
  ["checkout", "auth"],
  ["checkout", "payments"],
  ["checkout", "pg"],
  ["auth", "pg"],
  ["search", "pg"],
];
