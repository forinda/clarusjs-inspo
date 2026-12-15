// Demo data for the wayfinding gallery section (src/components): the copy, lists and numbers its variants show.

export const tree: Record<string, Record<string, string[]>> = {
  "Acme Inc": {
    "web-app": ["Production", "Preview", "Development"],
    billing: ["Production", "Staging"],
    docs: ["Production"],
  },
  "Acme Labs": {
    "edge-proxy": ["Production", "Canary"],
    "ml-jobs": ["Production"],
  },
  Personal: { blog: ["Production", "Preview"] },
};

export const icons = ["users", "folder", "server"];

// Ids for the combobox wiring; the menu only renders in the browser, so a random prefix is safe.
export const uid = "cs" + Math.random().toString(36).slice(2, 8);

// Breadcrumb trail for a deep store path. Long trails keep the first item and the last two and fold the middle
// into a "…" menu; narrow screens show only a back link to the parent. The current page is text with
// aria-current, not a link. The matching schema.org BreadcrumbList is shown for search engines.
export const trails = {
  long: [
    "Home",
    "Women",
    "Clothing",
    "Jackets & coats",
    "Outdoor",
    "Field jacket",
  ],
  short: ["Home", "Journal", "How we test rain shells"],
};

export const SIZE = 6;

export const kinds = [
  { v: "deployed", icon: "rocket" },
  { v: "merged", icon: "git-merge" },
  { v: "commented on", icon: "message-square" },
  { v: "opened", icon: "circle-dot" },
];

export const who = ["Maya", "Kai", "Rosa", "Sam", "Nina", "Leo"];

export const things = [
  "web-app#412",
  "billing#88",
  "docs#1203",
  "api#356",
  "web-app#415",
  "mobile#77",
];

export const TOTAL = 40;

export const STEP = 8;

export const names = [
  "Field jacket",
  "Canvas tote",
  "Merino crew",
  "Trail cap",
  "Linen shirt",
  "Wool scarf",
  "Chore coat",
  "Rain shell",
];

export const COUNT = 389;

export const status = ["Paid", "Paid", "Refunded", "Pending", "Paid", "Failed"];
