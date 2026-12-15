// Demo data for the changelog gallery section (src/components): the copy, lists and numbers its variants show.
import { fakeList } from "~/lib/fake.ts";
import { pic } from "~/lib/img.ts";

// gutter: long-form posts with a sticky date
export const posts = [
  {
    slug: "shared-inboxes",
    date: "Dec 2, 2026",
    title: "Shared inboxes",
    img: pic("changelog-inbox", 960, 480),
    body: "Handle requests as a team. Assign a thread, leave an internal note, and reply from one place without forwarding anything.",
    improved: [
      "Search finds attachments and comments",
      "Threads load twice as fast",
    ],
    fixed: ["Reminders no longer send twice across time zones"],
  },
  {
    slug: "calendar-sync",
    date: "Nov 18, 2026",
    title: "Two-way calendar sync",
    img: pic("changelog-calendar", 960, 480),
    body: "Bookings and deadlines now stay in step with the calendar you already use. Move a meeting there and it moves here.",
    improved: ["Faster loading on large projects"],
    fixed: ["Exported CSVs keep accented characters"],
  },
];

// weekly: digests per fortnight
export const weeks = [
  {
    range: "Nov 30 – Dec 13, 2026",
    items: [
      "Shared inboxes are out of beta for every plan",
      "Added `assignee` to the inbox webhook payload",
      "Fixed reminders sending twice across time zones",
    ],
  },
  {
    range: "Nov 16 – 29, 2026",
    items: [
      "Two-way calendar sync with Google and Outlook",
      "Bulk-select tasks with Shift-click",
      "Fixed CSV exports dropping accented characters",
      "Fixed a crash when pasting very large tables",
    ],
  },
  {
    range: "Nov 2 – 15, 2026",
    items: ["Client portal with approvals", "Custom domains for shared links"],
  },
];

// tags: categories with a dot colour (theme tokens)
export const cats = [
  { name: "Feature", dot: "bg-accent" },
  { name: "Enhancement", dot: "bg-accent-2" },
  { name: "Design", dot: "bg-accent-3" },
  { name: "Fix", dot: "bg-muted" },
];
export const tagged = [
  {
    title: "Pin favourites in your sidebar",
    date: "Dec 4, 2026",
    tags: ["Feature", "Design"],
    text: "Pin views, records and templates to the top of the sidebar.",
  },
  {
    title: "Faster record pages",
    date: "Nov 27, 2026",
    tags: ["Enhancement"],
    text: "Record pages open in under 200 ms on large workspaces.",
  },
  {
    title: "Refreshed empty states",
    date: "Nov 20, 2026",
    tags: ["Design"],
    text: "Every empty list now explains itself and offers a next step.",
  },
  {
    title: "Formula fields",
    date: "Nov 12, 2026",
    tags: ["Feature"],
    text: "Compute values from other fields, with autocomplete as you type.",
  },
  {
    title: "Import keeps line breaks",
    date: "Nov 5, 2026",
    tags: ["Fix"],
    text: "Multi-line cells in CSV imports keep their line breaks.",
  },
  {
    title: "Keyboard shortcuts sheet",
    date: "Oct 29, 2026",
    tags: ["Enhancement", "Design"],
    text: "Press ? anywhere to see every shortcut for the current page.",
  },
];

// search: flat list of changes
export const changes = [
  { v: "4.2.0", text: "Shared inboxes with assignees and internal notes" },
  { v: "4.2.0", text: "Search finds attachments and comments" },
  { v: "4.1.2", text: "Reminders no longer send twice across time zones" },
  { v: "4.1.0", text: "Two-way calendar sync with Google and Outlook" },
  { v: "4.1.0", text: "Faster loading on large projects" },
  { v: "4.0.1", text: "Exported CSVs keep accented characters" },
  { v: "4.0.0", text: "Client portal with approvals" },
  { v: "4.0.0", text: "Custom domains for shared links" },
  { v: "3.9.0", text: "Recurring tasks and checklists" },
  { v: "3.9.0", text: "Drag and drop works on touch screens" },
];

// since: what changed between two versions
export const versions = ["3.8", "3.9", "4.0", "4.1", "4.2"];
export const byVersion: {
  v: string;
  items: { kind: "Added" | "Changed" | "Removed"; text: string }[];
}[] = [
  {
    v: "3.9",
    items: [
      { kind: "Added", text: "Recurring tasks" },
      { kind: "Changed", text: "Due dates default to end of day" },
    ],
  },
  {
    v: "4.0",
    items: [
      { kind: "Added", text: "Client portal" },
      { kind: "Removed", text: "Legacy share links (use custom domains)" },
    ],
  },
  {
    v: "4.1",
    items: [
      { kind: "Added", text: "Two-way calendar sync" },
      { kind: "Changed", text: "Exports are UTF-8 with BOM" },
    ],
  },
  {
    v: "4.2",
    items: [
      { kind: "Added", text: "Shared inboxes" },
      { kind: "Changed", text: "Search includes attachments" },
    ],
  },
];

// strip: recent releases on a home page
export const recent = [
  {
    v: "4.2",
    date: "Dec 2",
    text: "Shared inboxes, attachment search and fewer duplicate reminders",
  },
  {
    v: "4.1",
    date: "Nov 18",
    text: "Two-way calendar sync and faster large projects",
  },
  {
    v: "4.0",
    date: "Nov 4",
    text: "Client portal with approvals and custom domains",
  },
  { v: "3.9", date: "Oct 21", text: "Recurring tasks and touch drag and drop" },
  { v: "3.8", date: "Oct 7", text: "Saved filters, shared with your team" },
  { v: "3.7", date: "Sep 23", text: "Dark mode and a refreshed sidebar" },
];

// api: endpoint changes with severity
export const apiChanges = [
  {
    date: "2026-12-01",
    kind: "Breaking",
    title: "`GET /tasks` paginates by cursor",
    text: "`page` is gone; pass `cursor` from the previous response. Pinned versions before 2026-12-01 keep page numbers.",
    before: "GET /v4/tasks?page=2",
    after: "GET /v4/tasks?cursor=tsk_8fK2",
  },
  {
    date: "2026-11-18",
    kind: "Added",
    title: "`assignee` on inbox webhooks",
    text: "`inbox.thread.updated` events now include the assignee's id and name.",
    before: "",
    after: "",
  },
  {
    date: "2026-11-04",
    kind: "Deprecated",
    title: "`share_url` on projects",
    text: "Use `links.public` instead. `share_url` will be removed on 2027-05-01.",
    before: "project.share_url",
    after: "project.links.public",
  },
  {
    date: "2026-10-21",
    kind: "Added",
    title: "`recurrence` on tasks",
    text: "Create repeating tasks with an RRULE string.",
    before: "",
    after: "",
  },
  {
    date: "2026-10-07",
    kind: "Breaking",
    title: "Timestamps are ISO 8601 with offset",
    text: "All `*_at` fields include a UTC offset instead of a bare local time.",
    before: '"2026-10-07 09:00"',
    after: '"2026-10-07T09:00:00+00:00"',
  },
];

// tour: what's new, one step at a time
export const tourSteps = [
  {
    title: "Shared inboxes",
    text: "Assign threads, leave internal notes and reply as a team.",
    img: pic("changelog-tour-0", 720, 360),
  },
  {
    title: "Calendar sync",
    text: "Bookings follow your calendar both ways.",
    img: pic("changelog-tour-1", 720, 360),
  },
  {
    title: "Faster search",
    text: "Search now reaches into attachments and comments.",
    img: pic("changelog-tour-2", 720, 360),
  },
];

// reactions
export const reactable = [
  {
    title: "Shared inboxes",
    date: "Dec 2, 2026",
    text: "Assign threads, leave internal notes and reply as a team.",
    counts: [48, 12, 7],
  },
  {
    title: "Two-way calendar sync",
    date: "Nov 18, 2026",
    text: "Move a meeting in your calendar and it moves here too.",
    counts: [31, 19, 2],
  },
];
export const emoji = ["👍", "🎉", "👀"];

// archive: a few years of releases by month
export const archive: Record<string, { month: string; items: string[] }[]> = {
  "2026": [
    { month: "December", items: ["Shared inboxes"] },
    { month: "November", items: ["Two-way calendar sync", "Client portal"] },
    { month: "October", items: ["Recurring tasks", "Saved filters"] },
    { month: "September", items: ["Dark mode", "Refreshed sidebar"] },
  ],
  "2025": [
    { month: "November", items: ["Public API v4"] },
    { month: "June", items: ["Mobile app", "Offline drafts"] },
    { month: "February", items: ["Time tracking"] },
  ],
  "2024": [
    { month: "September", items: ["Invoices"] },
    { month: "March", items: ["Teams and roles", "Single sign-on"] },
  ],
};

// platform: notes per platform
export const platforms = [
  {
    name: "iOS",
    v: "4.2.1",
    date: "Dec 3, 2026",
    notes: [
      "Reply to shared inbox threads from a notification",
      "Fixed the keyboard covering the comment box on iPad",
    ],
  },
  {
    name: "Android",
    v: "4.2.0",
    date: "Dec 2, 2026",
    notes: [
      "Shared inboxes",
      "Home screen widget for today's tasks",
      "Fixed scrolling jank on long lists",
    ],
  },
  {
    name: "Web",
    v: "4.2",
    date: "Dec 2, 2026",
    notes: ["Shared inboxes", "Search finds attachments and comments"],
  },
  {
    name: "Desktop",
    v: "4.2.0",
    date: "Dec 4, 2026",
    notes: [
      "Shared inboxes",
      "Menu bar quick add (macOS)",
      "Fixed the window forgetting its size on Windows",
    ],
  },
];

// release: an open-source release page
export const release = {
  tag: "v4.2.0",
  date: "Dec 2, 2026",
  install: "npm install fieldnote@4.2.0",
  highlights: [
    "Shared inbox components (`<inbox-thread>`, `<assignee-picker>`)",
    "Search adapter for attachments",
    "Smaller bundle: 38 kB to 31 kB gzipped",
  ],
  assets: [
    { name: "fieldnote-4.2.0-macos-arm64.dmg", size: "48.2 MB" },
    { name: "fieldnote-4.2.0-macos-x64.dmg", size: "51.0 MB" },
    { name: "fieldnote-4.2.0-windows-x64.exe", size: "56.7 MB" },
    { name: "fieldnote-4.2.0-linux-x86_64.AppImage", size: "61.3 MB" },
    { name: "Source code (zip)", size: "" },
  ],
};
export const contributors = fakeList(
  5401,
  7,
  (f) => f.person.firstName() + " " + f.person.lastName(),
);
