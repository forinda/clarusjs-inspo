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
