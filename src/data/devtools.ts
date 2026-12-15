// Demo data for the devtools gallery section (src/components): the copy, lists and numbers its variants show.
import { fake, fakeList } from "~/lib/fake.ts";

export const prPeople = fakeList(
  4101,
  4,
  (f) => f.person.firstName() + " " + f.person.lastName(),
);

export const checks = [
  { name: "build / node 20", status: "passed", dur: "1m 12s" },
  { name: "lint + typecheck", status: "passed", dur: "48s" },
  { name: "test / unit", status: "passed", dur: "2m 31s" },
  { name: "test / integration", status: "running", dur: "3m 02s" },
  { name: "preview deploy", status: "failed", dur: "34s" },
];

export const failLog = [
  "$ pnpm test:e2e --shard=2/3",
  "  ✓ checkout › pays with saved card (2.1s)",
  "  ✓ checkout › applies coupon (1.4s)",
  "  ✗ payouts › retries a failed payout once (5.0s)",
  "      Error: expected 1 ledger entry, received 2",
  "        at tests/payouts.spec.ts:48:19",
  "  2 passed, 1 failed",
  "Error: Process completed with exit code 1.",
];

export const passLog = [
  "$ pnpm test:e2e --shard=2/3",
  "  ✓ checkout › pays with saved card (2.0s)",
  "  ✓ checkout › applies coupon (1.3s)",
  "  ✓ payouts › retries a failed payout once (1.8s)",
  "  3 passed",
  "Job succeeded in 1m 58s",
];

export const stages = ["Setup", "Build", "Test", "Deploy"];

export const customers = fakeList(4201, 2, (f) => ({
  id: "cus_" + f.string.alphanumeric(14),
  object: "customer",
  name: f.person.firstName() + " " + f.person.lastName(),
  email: f.internet.email().toLowerCase(),
  created: 1765000000 + f.number.int(900000),
  metadata: {
    plan: f.helpers.arrayElement(["starter", "team", "scale"]),
    seats: f.number.int({ min: 2, max: 40 }),
  },
  tags: ["beta", "eu-west"],
  balance: null,
}));

export const invoice = fake(4202, (f) => ({
  id: "in_" + f.string.alphanumeric(14),
  object: "invoice",
  customer: customers[0].id,
  status: "open",
  total: 12900,
  currency: "usd",
  lines: [
    { description: "Team plan · 12 seats", amount: 12000 },
    { description: "Usage overage", amount: 900 },
  ],
  sent: true,
}));

export const endpoints = [
  {
    id: "list",
    group: "Customers",
    method: "GET",
    path: "/v1/customers",
    status: 200,
    ms: 142,
    body: { object: "list", data: customers, has_more: true },
  },
  {
    id: "create",
    group: "Customers",
    method: "POST",
    path: "/v1/customers",
    status: 201,
    ms: 218,
    body: customers[1],
  },
  {
    id: "get",
    group: "Customers",
    method: "GET",
    path: "/v1/customers/:id",
    status: 200,
    ms: 96,
    body: customers[0],
  },
  {
    id: "del",
    group: "Customers",
    method: "DELETE",
    path: "/v1/customers/:id",
    status: 200,
    ms: 121,
    body: { id: customers[0].id, object: "customer", deleted: true },
  },
  {
    id: "inv",
    group: "Invoices",
    method: "GET",
    path: "/v1/invoices",
    status: 200,
    ms: 173,
    body: { object: "list", data: [invoice], has_more: false },
  },
  {
    id: "send",
    group: "Invoices",
    method: "POST",
    path: "/v1/invoices/:id/send",
    status: 200,
    ms: 264,
    body: invoice,
  },
];

export const apiGroups = ["Customers", "Invoices"];

export const reqHeaders = [
  { k: "Authorization", v: "Bearer sk_test_••••••••3f9a" },
  { k: "Content-Type", v: "application/json" },
  { k: "Forge-Version", v: "2026-11-01" },
];

export const reqBody =
  '{\n  "name": "Tessa Okafor",\n  "email": "tessa@example.com",\n  "metadata": { "plan": "team" }\n}';

export const envs = ["dev", "staging", "prod"];

export const envLabel: Record<string, string> = {
  dev: "Development",
  staging: "Staging",
  prod: "Production",
};

export const envShort: Record<string, string> = {
  dev: "Dev",
  staging: "Stg",
  prod: "Prod",
};

export const owners = fakeList(
  4501,
  5,
  (f) => f.person.firstName() + " " + f.person.lastName(),
);

export const MAU = 18400;

export const files = [
  "README.md",
  "forge.toml",
  "package.json",
  "src/",
  "tests/",
  "migrations/",
];

export const events = [
  "invoice.paid",
  "payout.failed",
  "customer.created",
  "invoice.paid",
  "payout.updated",
  "charge.refunded",
  "payout.failed",
];

export const codes = [200, 500, 200, 200, 200, 200, 408];

export const langs = ["Node", "Python", "Go", "curl"];

export const snippets: Record<string, string[]> = {
  Node: [
    "npm install @forgeline/node",
    'import Forgeline from "@forgeline/node";\n\nconst forge = new Forgeline(process.env.FORGE_KEY);',
    'const customer = await forge.customers.create({\n  email: "tessa@example.com",\n  metadata: { plan: "team" },\n});\nconsole.log(customer.id);',
  ],
  Python: [
    "pip install forgeline",
    'import os, forgeline\n\nforge = forgeline.Client(os.environ["FORGE_KEY"])',
    'customer = forge.customers.create(\n    email="tessa@example.com",\n    metadata={"plan": "team"},\n)\nprint(customer.id)',
  ],
  Go: [
    "go get github.example/forgeline/forgeline-go",
    'import forge "github.example/forgeline/forgeline-go"\n\nclient := forge.New(os.Getenv("FORGE_KEY"))',
    'c, err := client.Customers.Create(ctx, &forge.CustomerParams{\n    Email:    "tessa@example.com",\n    Metadata: map[string]string{"plan": "team"},\n})\nfmt.Println(c.ID)',
  ],
  curl: [
    "# curl ships with your OS; nothing to install",
    "export FORGE_KEY=sk_test_••••••••3f9a",
    'curl https://api.forgeline.dev/v1/customers \\\n  -u "$FORGE_KEY:" \\\n  -d email="tessa@example.com" \\\n  -d "metadata[plan]"=team',
  ],
};

export const qsSteps = [
  {
    title: "Install the SDK",
    body: "Add the client library to your project.",
  },
  {
    title: "Create a client",
    body: "Use your test key. It only touches test data.",
  },
  {
    title: "Make your first call",
    body: "Create a customer and print its id.",
  },
];

export const sampleResp =
  '{\n  "id": "cus_Q7wLx2Rk9mTn4B",\n  "object": "customer",\n  "email": "tessa@example.com"\n}';

// conflicts: one file left with merge conflicts after merging the feature branch into main
export const mergeFile = {
  path: "src/payouts/retry.ts",
  ours: "main",
  theirs: "feat/idem-keys",
};
export type MergeSeg =
  | { k: "ctx"; lines: string[] }
  | { k: "conflict"; id: string; ours: string[]; theirs: string[] };
export const mergeSegs: MergeSeg[] = [
  { k: "ctx", lines: ['import { db } from "../db";'] },
  {
    k: "conflict",
    id: "imports",
    ours: ['import { ledger } from "../ledger";'],
    theirs: [
      'import { ledger } from "../ledger";',
      'import { idempotencyKey } from "../lib/keys";',
    ],
  },
  {
    k: "ctx",
    lines: [
      "",
      "export async function retryPayout(id: string) {",
      "  const payout = await db.payouts.find(id);",
      "  if (!payout) throw new NotFound(id);",
    ],
  },
  {
    k: "conflict",
    id: "post",
    ours: [
      "  const attempt = payout.attempts + 1;",
      "  const entry = await ledger.post(payout.amount, payout.account);",
    ],
    theirs: [
      "  const key = idempotencyKey(payout.id, payout.attempts + 1);",
      "  const existing = await ledger.findByKey(key);",
      "  if (existing) return existing;",
      "  const entry = await ledger.post(payout.amount, payout.account, { key });",
    ],
  },
  { k: "ctx", lines: ["  await db.payouts.update(id, {"] },
  {
    k: "conflict",
    id: "update",
    ours: ["    attempts: attempt,", "    retriedAt: new Date(),"],
    theirs: ["    attempts: payout.attempts + 1,", "    lastEntry: entry.id,"],
  },
  {
    k: "ctx",
    lines: ['    status: "pending",', "  });", "  return entry;", "}"],
  },
];

// ---------- devtools-more.tscl ----------

// envvars: project environment variables; sensitive ones never reveal again
export type EnvVar = {
  key: string;
  val: string;
  envs: string[];
  secret: boolean;
  at: string;
};
export const envVarSeed: EnvVar[] = [
  {
    key: "DATABASE_URL",
    val: "postgres://app:k3s9@db.internal:5432/halyard",
    envs: ["production"],
    secret: true,
    at: "Dec 2",
  },
  {
    key: "NEXT_PUBLIC_API_BASE",
    val: "https://api.halyard.dev",
    envs: ["production", "preview"],
    secret: false,
    at: "Nov 28",
  },
  {
    key: "STRIPE_LIKE_KEY",
    val: "sk_test_51Hal9xQ2",
    envs: ["preview", "development"],
    secret: false,
    at: "Nov 20",
  },
  {
    key: "LOG_LEVEL",
    val: "info",
    envs: ["production", "preview", "development"],
    secret: false,
    at: "Oct 14",
  },
];
export const envScopes = ["production", "preview", "development"];

// codesearch: a tiny repo to search
export const codeFiles = [
  {
    path: "src/payments/client.ts",
    lang: "TypeScript",
    lines: [
      'import { retry } from "../lib/retry";',
      "export async function authorize(req: AuthReq) {",
      "  return retry(() => rpc.authorize(req), { tries: 3 });",
      "}",
    ],
  },
  {
    path: "src/lib/retry.ts",
    lang: "TypeScript",
    lines: [
      "export async function retry<T>(fn: () => Promise<T>, o = { tries: 3 }) {",
      "  for (let i = 0; i < o.tries; i++) {",
      "    try { return await fn(); } catch (e) { if (i === o.tries - 1) throw e; }",
      "  }",
      "}",
    ],
  },
  {
    path: "worker/settle.go",
    lang: "Go",
    lines: [
      "func Settle(ctx context.Context, b Batch) error {",
      "\treturn backoff.Retry(func() error { return write(ctx, b) }, policy)",
      "}",
    ],
  },
  {
    path: "migrations/0042_orders_idem.sql",
    lang: "SQL",
    lines: [
      "ALTER TABLE orders ADD COLUMN idem_key text;",
      "CREATE UNIQUE INDEX orders_idem_key ON orders (idem_key);",
    ],
  },
  {
    path: "src/routes/checkout.ts",
    lang: "TypeScript",
    lines: [
      "const price = await quote(cart);",
      "const order = await insertOrder({ ...cart, idemKey });",
      "await authorize({ order, retry: false });",
    ],
  },
];
export const codeLangs = ["All", "TypeScript", "Go", "SQL"];

// regex: starting pattern and text
export const regexStart = "(\\w+)@(\\w+)\\.dev";
export const regexText =
  "Ship notes go to ada@halyard.dev and ops@harbor.dev.\nBounced: grace@halyard,dev (typo) and lin@keel.dev.";

// schema: tables with columns and a few rows
export type Col = {
  name: string;
  type: string;
  pk?: boolean;
  fk?: string;
  nullable?: boolean;
  def?: string;
};
export const dbTables: {
  name: string;
  rows: number;
  cols: Col[];
  data: string[][];
}[] = [
  {
    name: "customers",
    rows: 18402,
    cols: [
      { name: "id", type: "uuid", pk: true, def: "gen_random_uuid()" },
      { name: "email", type: "text" },
      { name: "name", type: "text", nullable: true },
      { name: "created_at", type: "timestamptz", def: "now()" },
    ],
    data: [
      ["8f1c…a2", "ada@keel.dev", "Ada Moreau", "2026-11-02 09:12"],
      ["21be…7d", "tomas@harbor.dev", "Tomás Rivera", "2026-11-04 16:40"],
      ["c03a…19", "lin@marlin.dev", "NULL", "2026-11-09 08:03"],
    ],
  },
  {
    name: "orders",
    rows: 52710,
    cols: [
      { name: "id", type: "bigint", pk: true, def: "identity" },
      { name: "customer_id", type: "uuid", fk: "customers" },
      { name: "total_cents", type: "integer" },
      { name: "status", type: "order_status", def: "'pending'" },
      { name: "idem_key", type: "text", nullable: true },
    ],
    data: [
      ["90211", "8f1c…a2", "4800", "paid", "k_91x"],
      ["90212", "21be…7d", "12900", "pending", "NULL"],
      ["90213", "8f1c…a2", "2300", "refunded", "k_92a"],
    ],
  },
  {
    name: "order_items",
    rows: 140388,
    cols: [
      { name: "order_id", type: "bigint", pk: true, fk: "orders" },
      { name: "product_id", type: "bigint", pk: true, fk: "products" },
      { name: "qty", type: "smallint", def: "1" },
    ],
    data: [
      ["90211", "17", "2"],
      ["90211", "4", "1"],
      ["90212", "31", "3"],
    ],
  },
  {
    name: "products",
    rows: 312,
    cols: [
      { name: "id", type: "bigint", pk: true, def: "identity" },
      { name: "sku", type: "text" },
      { name: "price_cents", type: "integer" },
    ],
    data: [
      ["4", "HAL-TEE-M", "2400"],
      ["17", "HAL-MUG", "1200"],
      ["31", "HAL-CAP", "1900"],
    ],
  },
];

// versions: dated API versions, oldest first; the account is pinned to the first
export const apiVersions = [
  { v: "2026-03-31", changes: [] as { k: string; text: string }[] },
  {
    v: "2026-06-30",
    changes: [
      {
        k: "breaking",
        text: "invoice.total is now an integer in cents, not a decimal string",
      },
      { k: "added", text: "customer.tax_ids lists every tax ID on file" },
    ],
  },
  {
    v: "2026-09-30",
    changes: [
      {
        k: "breaking",
        text: "Listing endpoints return 50 items by default instead of 10",
      },
      {
        k: "breaking",
        text: "The legacy source field is removed from charges",
      },
      {
        k: "added",
        text: "Idempotency keys are kept for 72 hours, up from 24",
      },
    ],
  },
  {
    v: "2026-12-01",
    changes: [
      {
        k: "breaking",
        text: "Webhook payloads nest the object under data.object",
      },
      { k: "added", text: "Search endpoints for invoices and refunds" },
    ],
  },
];

// commits: newest first; lane 0 is main, lane 1 a feature branch
export const commits = [
  {
    sha: "a91f3c2",
    msg: "Merge branch 'feat/idem-keys'",
    who: "Ada Moreau",
    ago: "12 min",
    lane: 0,
    merge: true,
    files: [
      ["src/routes/checkout.ts", 14, 3],
      ["migrations/0042_orders_idem.sql", 2, 0],
    ],
  },
  {
    sha: "77c0e1d",
    msg: "Store idempotency key on orders",
    who: "Lin Okafor",
    ago: "1 h",
    lane: 1,
    files: [
      ["migrations/0042_orders_idem.sql", 2, 0],
      ["src/orders/repo.ts", 9, 2],
    ],
  },
  {
    sha: "3e2b9aa",
    msg: "Bump payments-core client to 3.2",
    who: "Tomás Rivera",
    ago: "3 h",
    lane: 0,
    files: [
      ["package.json", 1, 1],
      ["pnpm-lock.yaml", 22, 19],
    ],
  },
  {
    sha: "c4d81f0",
    msg: "Accept Idempotency-Key header",
    who: "Lin Okafor",
    ago: "5 h",
    lane: 1,
    files: [["src/routes/checkout.ts", 8, 1]],
  },
  {
    sha: "0b6a7e4",
    msg: "Cache cart totals per session",
    who: "Ada Moreau",
    ago: "Yesterday",
    lane: 0,
    branchFrom: true,
    files: [
      ["src/cart/totals.ts", 31, 4],
      ["src/cart/totals.test.ts", 40, 0],
    ],
  },
  {
    sha: "f19de33",
    msg: "Fix rounding on multi-currency refunds",
    who: "Grace Lindqvist",
    ago: "Dec 7",
    lane: 0,
    files: [["src/refunds/money.ts", 6, 6]],
  },
];

// profiler: CPU samples as a call tree (ms)
export type Frame = { id: string; name: string; ms: number; kids: Frame[] };
export const profile: Frame = {
  id: "root",
  name: "(root)",
  ms: 1000,
  kids: [
    {
      id: "handle",
      name: "handleRequest",
      ms: 820,
      kids: [
        {
          id: "auth",
          name: "verifySession",
          ms: 90,
          kids: [{ id: "jwt", name: "jwt.verify", ms: 80, kids: [] }],
        },
        {
          id: "render",
          name: "renderPage",
          ms: 610,
          kids: [
            {
              id: "query",
              name: "loadOrders",
              ms: 260,
              kids: [
                { id: "pg", name: "pg.query", ms: 210, kids: [] },
                { id: "map", name: "mapRows", ms: 40, kids: [] },
              ],
            },
            {
              id: "tpl",
              name: "renderTemplate",
              ms: 300,
              kids: [
                {
                  id: "fmt",
                  name: "formatMoney",
                  ms: 190,
                  kids: [
                    {
                      id: "intl",
                      name: "Intl.NumberFormat",
                      ms: 170,
                      kids: [],
                    },
                  ],
                },
                { id: "esc", name: "escapeHtml", ms: 70, kids: [] },
              ],
            },
          ],
        },
        {
          id: "log",
          name: "logger.info",
          ms: 80,
          kids: [{ id: "json", name: "JSON.stringify", ms: 70, kids: [] }],
        },
      ],
    },
    { id: "gc", name: "(garbage collector)", ms: 120, kids: [] },
    { id: "idle", name: "(idle)", ms: 60, kids: [] },
  ],
};

// network: one page load
export const netReqs = [
  {
    name: "orders",
    type: "doc",
    status: 200,
    size: "14.2 kB",
    start: 0,
    ms: 182,
    headers: [
      ["content-type", "text/html; charset=utf-8"],
      ["cache-control", "no-store"],
      ["server-timing", "db;dur=96, render;dur=61"],
    ],
    body: '<!doctype html><html lang="en">…',
  },
  {
    name: "app.4f9a.js",
    type: "js",
    status: 200,
    size: "88.1 kB",
    start: 190,
    ms: 140,
    headers: [
      ["content-type", "text/javascript"],
      ["cache-control", "public, max-age=31536000, immutable"],
    ],
    body: 'import{h as e}from"./vendor.js";…',
  },
  {
    name: "app.c21e.css",
    type: "css",
    status: 200,
    size: "21.7 kB",
    start: 192,
    ms: 64,
    headers: [
      ["content-type", "text/css"],
      ["cache-control", "public, max-age=31536000, immutable"],
    ],
    body: ":root{--accent:oklch(62% .19 262)}…",
  },
  {
    name: "orders?page=1",
    type: "fetch",
    status: 200,
    size: "6.4 kB",
    start: 340,
    ms: 210,
    headers: [
      ["content-type", "application/json"],
      ["x-request-id", "req_8Qz1"],
    ],
    body: '{ "data": [{ "id": 90211, "status": "paid" }], "has_more": true }',
  },
  {
    name: "me",
    type: "fetch",
    status: 401,
    size: "0.2 kB",
    start: 344,
    ms: 38,
    headers: [
      ["content-type", "application/json"],
      ["www-authenticate", 'Bearer error="invalid_token"'],
    ],
    body: '{ "error": "token expired" }',
  },
  {
    name: "logo.svg",
    type: "img",
    status: 304,
    size: "0.3 kB",
    start: 352,
    ms: 22,
    headers: [["etag", '"9a1f"']],
    body: "(not modified)",
  },
  {
    name: "hero.avif",
    type: "img",
    status: 200,
    size: "142 kB",
    start: 360,
    ms: 320,
    headers: [["content-type", "image/avif"]],
    body: "(binary)",
  },
];
export const NET_MS = 700;
export const netTypes = ["all", "doc", "fetch", "js", "css", "img"];

// device: the code the terminal shows
export const DEVICE_CODE = "WDJB-MJHT";
export const deviceScopes = [
  { s: "deploy", d: "Create and roll back deployments" },
  { s: "logs:read", d: "Stream logs from your projects" },
  { s: "env:read", d: "Read environment variables (not sensitive ones)" },
];

// oauth: app settings
export const oauthClientId = "hal_cli_7Qx2nV91";
export const oauthRedirects = [
  "https://app.keel.dev/auth/callback",
  "http://localhost:3000/auth/callback",
];
export const oauthScopes = [
  { s: "read:user", d: "Name, avatar and public profile", on: true },
  { s: "user:email", d: "Primary email address", on: true },
  { s: "repo", d: "Read and write every repository", on: false },
  { s: "workflow", d: "Update CI workflow files", on: false },
];

// cron: fixed "now" for next runs (Tue 15 Dec 2026, 10:04 UTC)
export const CRON_NOW = Date.UTC(2026, 11, 15, 10, 4);
export const cronPresets = [
  { label: "Every 15 min", expr: "*/15 * * * *" },
  { label: "Weekdays 9:00", expr: "0 9 * * 1-5" },
  { label: "Nightly 2:30", expr: "30 2 * * *" },
  { label: "1st of month", expr: "0 0 1 * *" },
];

// packages: outdated dependencies
export const pkgs = [
  {
    name: "hal-router",
    cur: "4.2.1",
    latest: "4.2.3",
    kind: "patch",
    vuln: "high",
    dev: false,
  },
  {
    name: "datefns-lite",
    cur: "2.30.0",
    latest: "3.6.0",
    kind: "major",
    vuln: "",
    dev: false,
  },
  {
    name: "zod-ish",
    cur: "3.22.4",
    latest: "3.23.8",
    kind: "minor",
    vuln: "",
    dev: false,
  },
  {
    name: "yaml-parse",
    cur: "1.10.0",
    latest: "1.10.3",
    kind: "patch",
    vuln: "moderate",
    dev: false,
  },
  {
    name: "vitest-lite",
    cur: "1.6.0",
    latest: "2.1.4",
    kind: "major",
    vuln: "",
    dev: true,
  },
  {
    name: "prettierish",
    cur: "3.2.5",
    latest: "3.3.3",
    kind: "minor",
    vuln: "",
    dev: true,
  },
];
