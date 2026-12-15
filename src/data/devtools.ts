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
