// Demo data for the files gallery section (src/components): the copy, lists and numbers its variants show.
import { fakeList } from "~/lib/fake.ts";

export const people = fakeList(
  5301,
  8,
  (f) => f.person.firstName() + " " + f.person.lastName(),
);

export const roles = ["Viewer", "Commenter", "Editor"];

export const linkUrl = "https://stowbox.example/s/hX92kq-brief";

export const pTabs = ["Details", "Activity", "Versions"];

export const pages = 4;

export const lines = [
  92, 100, 86, 97, 64, 0, 100, 94, 88, 99, 72, 0, 95, 81, 100, 58,
];

export const QUOTA = 200;

export const largest = [
  { name: "Site walkthrough 4K.mov", where: "Projects", gb: 14.8 },
  { name: "Studio tour raw.mov", where: "Archive", gb: 11.2 },
  { name: "MacBook backup, Mar 2", where: "Backups", gb: 9.4 },
  { name: "Photo library 2025.zip", where: "Photos", gb: 7.9 },
  { name: "Workshop recording.mp4", where: "Archive", gb: 6.3 },
];

export const rTabs = ["Recent", "Starred", "Shared"];

// ---------- files-more variants ----------

// picker: sources and what each holds
export const pickSources = ["Recent", "My drive", "Shared with me", "Link"];
export const pickFiles: Record<
  string,
  { name: string; size: string; seed?: string }[]
> = {
  Recent: [
    { name: "Harbor moodboard.png", size: "2.4 MB", seed: "harbor-mood" },
    { name: "Kiln shoot 014.jpg", size: "5.1 MB", seed: "kiln-014" },
    { name: "Brief v3.pdf", size: "820 KB" },
    { name: "Kiln shoot 022.jpg", size: "4.8 MB", seed: "kiln-022" },
    { name: "Budget 2026.xlsx", size: "96 KB" },
    { name: "Logo lockups.png", size: "1.2 MB", seed: "logo-lockups" },
  ],
  "My drive": [
    { name: "Studio floorplan.pdf", size: "3.3 MB" },
    { name: "Team offsite.jpg", size: "6.0 MB", seed: "offsite" },
    { name: "Invoice template.docx", size: "48 KB" },
    { name: "Showreel still.png", size: "3.9 MB", seed: "showreel" },
  ],
  "Shared with me": [
    { name: "Linden Mill site photo.jpg", size: "4.4 MB", seed: "linden-site" },
    { name: "Contract draft.docx", size: "120 KB" },
    { name: "Signage spec.pdf", size: "1.1 MB" },
  ],
};
export const pickMax = 3;

// sync: the desktop client's recent activity
export type SyncItem = {
  id: string;
  name: string;
  where: string;
  state: "synced" | "uploading" | "conflict" | "error" | "queued";
  pct: number;
  detail: string;
};
export const syncItems: SyncItem[] = [
  {
    id: "s1",
    name: "Showreel 2026 final.mov",
    where: "Projects/Showreel",
    state: "uploading",
    pct: 62,
    detail: "1.2 GB of 1.9 GB",
  },
  {
    id: "s2",
    name: "Harbor brand guide.pdf",
    where: "Projects/Harbor rebrand",
    state: "conflict",
    pct: 0,
    detail: "Changed here and by Lena Fischer at the same time",
  },
  {
    id: "s3",
    name: "Q4 report: draft?.docx",
    where: "Finance",
    state: "error",
    pct: 0,
    detail: "“?” can't be used in a file name on Windows",
  },
  {
    id: "s4",
    name: "Kiln shoot selects.zip",
    where: "Photos",
    state: "queued",
    pct: 0,
    detail: "Waiting for the upload above",
  },
  {
    id: "s5",
    name: "Invoice 0412.pdf",
    where: "Finance/Invoices",
    state: "synced",
    pct: 100,
    detail: "Synced 2 min ago",
  },
  {
    id: "s6",
    name: "Moodboard.png",
    where: "Projects/Harbor rebrand",
    state: "synced",
    pct: 100,
    detail: "Synced 9 min ago",
  },
];

// request: a file request and who has sent what
export const reqFolders = [
  "Client uploads",
  "Projects/Harbor rebrand",
  "Finance/Receipts",
];
export const reqToday = "2026-12-15";
export const reqSubs = [
  { who: "Amara Okafor", files: 3, at: "Today 09:12", done: true },
  { who: "Jonas Weber", files: 1, at: "Yesterday 17:40", done: true },
  { who: "Lena Fischer", files: 0, at: "", done: false },
  { who: "Tomás Rivera", files: 0, at: "", done: false },
];

// rename: the selection being renamed
export const renameFiles = [
  "IMG_4021.jpg",
  "IMG_4022.jpg",
  "IMG_4023.jpg",
  "IMG_4027.jpg",
  "IMG_4031.jpg",
  "IMG_4033.jpg",
];

// search: a drive to search, with a content snippet each
export const searchKinds = ["Any type", "Docs", "Sheets", "PDFs", "Images"];
export const searchOwners = ["Anyone", "Me", "Others"];
export const searchWhen = ["Any time", "Past week", "Past month"];
export const searchFiles = [
  {
    name: "Harbor rebrand brief.docx",
    kind: "Docs",
    owner: "Me",
    days: 2,
    text: "The Harbor brand should feel calm, maritime and confident on small screens.",
  },
  {
    name: "Harbor invoice 0412.pdf",
    kind: "PDFs",
    owner: "Others",
    days: 12,
    text: "Invoice 0412 for Harbor Freightworks, brand identity phase two, due 30 Dec.",
  },
  {
    name: "Budget 2026.xlsx",
    kind: "Sheets",
    owner: "Me",
    days: 5,
    text: "Harbor rebrand line: £18,400 approved, £6,200 spent to date.",
  },
  {
    name: "Kiln shoot 014.jpg",
    kind: "Images",
    owner: "Others",
    days: 40,
    text: "Kiln & Co studio shoot, wide shot of the glaze room.",
  },
  {
    name: "Signage spec.pdf",
    kind: "PDFs",
    owner: "Others",
    days: 3,
    text: "Wayfinding signs for Linden Mill: sizes, materials and the harbor-blue accent.",
  },
  {
    name: "Meeting notes 9 Dec.docx",
    kind: "Docs",
    owner: "Me",
    days: 6,
    text: "Agreed: Harbor launch moves to 12 Jan; Kiln shoot reshoot on Friday.",
  },
  {
    name: "Client list.xlsx",
    kind: "Sheets",
    owner: "Me",
    days: 70,
    text: "Harbor Freightworks, Kiln & Co, Linden Mill, Northloop Supply.",
  },
];

// tags: colour tags and the files that carry them
export const tagDefs = [
  { name: "Urgent", dot: "bg-danger" },
  { name: "In review", dot: "bg-warning" },
  { name: "Approved", dot: "bg-success" },
  { name: "Client", dot: "bg-accent" },
  { name: "Personal", dot: "bg-accent-2" },
];
export const taggedFiles = [
  { name: "Harbor brand guide.pdf", tags: ["In review", "Client"] },
  { name: "Q4 report.docx", tags: ["Urgent"] },
  { name: "Logo lockups.png", tags: ["Approved", "Client"] },
  { name: "Signage spec.pdf", tags: ["Client"] },
  { name: "Holiday rota.xlsx", tags: ["Personal"] },
  { name: "Invoice 0412.pdf", tags: ["Urgent", "Client"] },
  { name: "Showreel 2026.mov", tags: ["In review"] },
  { name: "Studio floorplan.pdf", tags: [] },
];

// photos: a library grouped by day
export const photoDays = [
  {
    day: "Today",
    place: "Fieldnote Studio",
    seeds: ["ph-a1", "ph-a2", "ph-a3", "ph-a4", "ph-a5"],
  },
  {
    day: "Fri 12 Dec",
    place: "Kiln & Co, Leeds",
    seeds: ["ph-b1", "ph-b2", "ph-b3"],
  },
  {
    day: "Tue 9 Dec",
    place: "Linden Mill",
    seeds: ["ph-c1", "ph-c2", "ph-c3", "ph-c4", "ph-c5", "ph-c6"],
  },
];

// access: who can do what, per folder
export const accessRoles = ["No access", "View", "Edit", "Manage"];
export const accessFolders = ["Projects", "Finance", "Photos", "HR"];
export const accessPeople = [
  { name: "Design team", group: true, base: "Edit" },
  { name: "Freelancers", group: true, base: "View" },
  { name: "Lena Fischer", group: false, base: "Manage" },
  { name: "Jonas Weber", group: false, base: "Edit" },
  { name: "Amara Okafor", group: false, base: "View" },
];
// folder overrides that start set: person|folder -> role
export const accessStart: Record<string, string> = {
  "Freelancers|Finance": "No access",
  "Freelancers|HR": "No access",
  "Design team|HR": "No access",
  "Jonas Weber|Finance": "View",
};

// columns: a folder tree for the column browser
export type Node = {
  id: string;
  name: string;
  kids?: Node[];
  size?: string;
  mod?: string;
  seed?: string;
};
export const tree: Node[] = [
  {
    id: "projects",
    name: "Projects",
    kids: [
      {
        id: "harbor",
        name: "Harbor rebrand",
        kids: [
          { id: "h1", name: "Brand guide.pdf", size: "8.2 MB", mod: "Today" },
          {
            id: "h2",
            name: "Moodboard.png",
            size: "2.4 MB",
            mod: "Mon",
            seed: "harbor-mood",
          },
          { id: "h3", name: "Brief v3.docx", size: "88 KB", mod: "2 Dec" },
        ],
      },
      {
        id: "kiln",
        name: "Kiln & Co shoot",
        kids: [
          {
            id: "k1",
            name: "Selects 014.jpg",
            size: "5.1 MB",
            mod: "Fri",
            seed: "kiln-014",
          },
          { id: "k2", name: "Shot list.xlsx", size: "40 KB", mod: "Thu" },
        ],
      },
      { id: "p1", name: "Studio roadmap.pdf", size: "1.4 MB", mod: "1 Dec" },
    ],
  },
  {
    id: "finance",
    name: "Finance",
    kids: [
      {
        id: "inv",
        name: "Invoices",
        kids: [
          { id: "i1", name: "Invoice 0412.pdf", size: "220 KB", mod: "Today" },
        ],
      },
      { id: "f1", name: "Budget 2026.xlsx", size: "96 KB", mod: "Wed" },
    ],
  },
  {
    id: "photos",
    name: "Photos",
    kids: [
      {
        id: "ph1",
        name: "Team offsite.jpg",
        size: "6.0 MB",
        mod: "Oct",
        seed: "offsite",
      },
      {
        id: "ph2",
        name: "Linden site.jpg",
        size: "4.4 MB",
        mod: "Nov",
        seed: "linden-site",
      },
    ],
  },
  { id: "readme", name: "Read me.txt", size: "2 KB", mod: "Jan" },
];

// selective sync: folders and their sizes in GB
export const syncTree = [
  {
    id: "projects",
    name: "Projects",
    kids: [
      { id: "harbor", name: "Harbor rebrand", gb: 3.2 },
      { id: "kiln", name: "Kiln & Co shoot", gb: 18.6 },
      { id: "showreel", name: "Showreel 2026", gb: 24.1 },
    ],
  },
  {
    id: "finance",
    name: "Finance",
    kids: [
      { id: "invoices", name: "Invoices", gb: 0.4 },
      { id: "receipts", name: "Receipts", gb: 0.9 },
    ],
  },
  {
    id: "archive",
    name: "Archive",
    kids: [
      { id: "a2024", name: "2024", gb: 41.5 },
      { id: "a2025", name: "2025", gb: 36.8 },
    ],
  },
];
export const syncStart = ["harbor", "invoices", "receipts", "kiln"];
export const diskFree = 64;

// transfer: files you can add, size cap
export const transferPool = [
  { name: "Showreel 2026 final.mov", mb: 1890 },
  { name: "Kiln selects.zip", mb: 412 },
  { name: "Brand guide.pdf", mb: 8.2 },
  { name: "Fonts.zip", mb: 3.1 },
  { name: "Raw footage day 2.mov", mb: 2240 },
];
export const transferCapMb = 2048;
export const transferExpiry = ["1 day", "3 days", "7 days", "30 days"];
export const transferLink = "https://stowbox.example/t/9Qm2rx";

// duplicates: groups of identical files
export const dupGroups = [
  {
    id: "d1",
    name: "Showreel 2026 final.mov",
    mb: 1890,
    copies: [
      { path: "Projects/Showreel", mod: "Today" },
      { path: "Desktop", mod: "Fri" },
      { path: "Archive/2025", mod: "Mar" },
    ],
  },
  {
    id: "d2",
    name: "Brand guide.pdf",
    mb: 8.2,
    copies: [
      { path: "Projects/Harbor rebrand", mod: "Today" },
      { path: "Downloads", mod: "Mon" },
    ],
  },
  {
    id: "d3",
    name: "Kiln selects.zip",
    mb: 412,
    copies: [
      { path: "Photos", mod: "Fri" },
      { path: "Shared with me/Kiln & Co", mod: "Fri" },
    ],
  },
  {
    id: "d4",
    name: "Team offsite.jpg",
    mb: 6,
    copies: [
      { path: "Photos/2025", mod: "Oct" },
      { path: "Desktop", mod: "Oct" },
      { path: "Downloads", mod: "Oct" },
    ],
  },
];

// checkout: documents with locks
export const lockDocs = [
  {
    id: "c1",
    name: "Master services agreement.docx",
    lock: "",
    ver: 12,
    by: "Lena Fischer",
    at: "Mon",
  },
  {
    id: "c2",
    name: "Harbor brand guide.indd",
    lock: "Jonas Weber",
    ver: 31,
    by: "Jonas Weber",
    at: "Today 10:05",
  },
  {
    id: "c3",
    name: "Budget 2026.xlsx",
    lock: "you",
    ver: 7,
    by: "You",
    at: "Today 09:40",
  },
  {
    id: "c4",
    name: "Signage spec.pdf",
    lock: "",
    ver: 4,
    by: "Amara Okafor",
    at: "2 Dec",
  },
];
