// Demo data for the Glassmorphism gallery section (src/components/glass-*.tscl).
import { fakeList, initials } from "~/lib/fake.ts";

export const headerLinks = ["Discover", "Saved", "Trips", "Guides"];
export const headerCards = fakeList(4101, 8, (f, i) => ({
  id: i,
  seed: `gl-feed-${i}`,
  title: f.location.city(),
  sub: `${f.number.int({ min: 2, max: 9 })} nights · from $${f.number.int({ min: 380, max: 1900 })}`,
}));

export const tabs = [
  { id: "home", label: "Home" },
  { id: "search", label: "Search" },
  { id: "library", label: "Library" },
  { id: "me", label: "Profile" },
] as const;
export const tabFeed = fakeList(4102, 6, (f, i) => ({
  id: i,
  seed: `gl-tab-${i}`,
  title: f.music.songName(),
  by: f.person.fullName(),
}));

export const sideGroups = [
  {
    label: "Favourites",
    items: ["Recents", "Applications", "Desktop", "Documents", "Downloads"],
  },
  { label: "Locations", items: ["Cloud drive", "Studio NAS"] },
  { label: "Tags", items: ["Client work", "Personal", "Archive"] },
];
export const sideFiles = fakeList(4103, 6, (f) => ({
  name: `${f.system.fileName({ extensionCount: 0 })}.${f.helpers.arrayElement(["pdf", "png", "key", "md", "zip"])}`,
  size: `${f.number.int({ min: 12, max: 980 })} KB`,
}));

export const sheetStops = fakeList(4104, 5, (f, i) => ({
  id: i,
  name: f.location.street(),
  eta: `${4 + i * 3} min`,
}));

export const commands = [
  { label: "Open Notes", hint: "App", group: "Apps" },
  { label: "Open Calendar", hint: "App", group: "Apps" },
  { label: "Toggle dark mode", hint: "System", group: "Commands" },
  { label: "Empty trash", hint: "System", group: "Commands" },
  { label: "Search files", hint: "Finder", group: "Commands" },
  { label: "Lock screen", hint: "System", group: "Commands" },
  { label: "New window", hint: "Browser", group: "Commands" },
  { label: "Screenshot area", hint: "Capture", group: "Commands" },
];

export const toastPool = [
  { title: "Upload complete", body: "4 photos added to Coastline" },
  { title: "Message from Ines", body: "Running 5 minutes late" },
  { title: "Backup finished", body: "Studio NAS · 12.4 GB" },
  { title: "Calendar", body: "Design review in 10 minutes" },
  { title: "Low battery", body: "Trackpad at 10%" },
];

export const track = {
  title: "Low Tide Static",
  artist: "Marrow & Vale",
  album: "Glasshouse",
  length: 214,
  seed: "gl-album",
};

export const forecast = [
  { h: "Now", c: 19, icon: "sun" },
  { h: "13", c: 21, icon: "sun" },
  { h: "14", c: 22, icon: "cloud-sun" },
  { h: "15", c: 20, icon: "cloud" },
  { h: "16", c: 18, icon: "cloud-rain" },
  { h: "17", c: 17, icon: "cloud-rain" },
] as const;
export const weatherCity = {
  name: "Harbourview",
  hi: 23,
  lo: 14,
  cond: "Mostly sunny",
};

export const plans = [
  {
    id: "solo",
    name: "Solo",
    month: 9,
    blurb: "For one person and a side project.",
    feats: ["3 projects", "Basic analytics", "Email support"],
  },
  {
    id: "team",
    name: "Team",
    month: 24,
    blurb: "For small teams shipping weekly.",
    feats: ["Unlimited projects", "Roles and SSO", "Priority support"],
  },
  {
    id: "scale",
    name: "Scale",
    month: 79,
    blurb: "For orgs with audits to pass.",
    feats: ["Audit log", "Custom contracts", "Dedicated manager"],
  },
];

export const kpiRanges = ["7d", "30d", "90d"] as const;
export const kpis = [
  {
    label: "Revenue",
    unit: "$",
    vals: { "7d": 18400, "30d": 76200, "90d": 221900 },
    delta: { "7d": 4.2, "30d": 9.8, "90d": 21.5 },
    spark: [4, 6, 5, 8, 7, 9, 11],
  },
  {
    label: "Active users",
    unit: "",
    vals: { "7d": 3120, "30d": 8740, "90d": 19300 },
    delta: { "7d": 1.1, "30d": -2.4, "90d": 6.3 },
    spark: [7, 6, 8, 7, 6, 5, 6],
  },
  {
    label: "Conversion",
    unit: "%",
    vals: { "7d": 3.4, "30d": 3.1, "90d": 2.9 },
    delta: { "7d": 0.3, "30d": -0.2, "90d": -0.5 },
    spark: [5, 5, 6, 4, 5, 6, 7],
  },
  {
    label: "Churn",
    unit: "%",
    vals: { "7d": 0.8, "30d": 1.2, "90d": 1.6 },
    delta: { "7d": -0.1, "30d": 0.2, "90d": 0.4 },
    spark: [3, 4, 3, 5, 4, 3, 2],
  },
];

export const notifGroups = [
  {
    app: "Messages",
    items: [
      { t: "Ines Okafor", b: "Are we still on for Thursday?", ago: "2m" },
      { t: "Ines Okafor", b: "I booked the room by the window", ago: "6m" },
      { t: "Dev guild", b: "Theo: merged the fix", ago: "14m" },
    ],
  },
  {
    app: "Calendar",
    items: [
      { t: "Design review", b: "Today 15:00 · Room 4", ago: "20m" },
      { t: "Dentist", b: "Tomorrow 09:30", ago: "1h" },
    ],
  },
  {
    app: "Mail",
    items: [{ t: "Northwind Rail", b: "Your ticket for Friday", ago: "3h" }],
  },
];

export const dockApps = [
  { id: "finder", label: "Files", icon: "folder" },
  { id: "mail", label: "Mail", icon: "mail" },
  { id: "music", label: "Music", icon: "music" },
  { id: "photos", label: "Photos", icon: "image" },
  { id: "notes", label: "Notes", icon: "notebook-pen" },
  { id: "calendar", label: "Calendar", icon: "calendar" },
  { id: "terminal", label: "Terminal", icon: "terminal" },
  { id: "settings", label: "Settings", icon: "settings" },
] as const;

export const video = {
  title: "Kelp forest, dawn dive",
  length: 312,
  seed: "gl-video",
};

export const places = fakeList(4105, 4, (f, i) => ({
  id: i,
  name: `${f.word.adjective({ length: { min: 4, max: 8 } })} ${f.helpers.arrayElement(["Bakery", "Books", "Coffee", "Market", "Gallery"])}`.replace(
    /^./,
    (c) => c.toUpperCase(),
  ),
  kind: f.helpers.arrayElement([
    "Open until 18:00",
    "Open until 22:00",
    "Closes soon",
  ]),
  dist: `${(0.2 + i * 0.35).toFixed(1)} km`,
  x: [22, 64, 40, 78][i],
  y: [34, 26, 66, 58][i],
}));

export const chatSeed = [
  { me: false, t: "Landed! The light here is unreal" },
  { me: true, t: "Send pictures or it didn't happen" },
  { me: false, t: "Uploading now, the hotel wifi is slow" },
];
export const chatReply = "Ha, fair. Dinner at 8?";

const person = fakeList(4106, 1, (f) => f.person.fullName())[0];
export const profile = {
  name: person,
  initials: initials(person),
  role: "Landscape photographer",
  place: "Fjordholm",
  stats: [
    { k: "Posts", v: 412 },
    { k: "Followers", v: 18300 },
    { k: "Following", v: 271 },
  ],
};

export const controls = [
  { id: "wifi", label: "Wi-Fi", sub: "Home 5G", icon: "wifi" },
  { id: "bt", label: "Bluetooth", sub: "On", icon: "bluetooth" },
  { id: "air", label: "AirShare", sub: "Contacts only", icon: "radio" },
  { id: "focus", label: "Focus", sub: "Off", icon: "moon" },
] as const;

export const shots = fakeList(4107, 6, (f, i) => ({
  id: i,
  seed: `gl-shot-${i}`,
  title: f.location.city(),
  meta: `${f.helpers.arrayElement(["35mm", "50mm", "85mm"])} · f/${f.helpers.arrayElement(["1.8", "2.8", "4", "8"])} · 1/${f.helpers.arrayElement(["250", "500", "1000"])}`,
}));

export const materials = [
  { id: "ultra", label: "Ultra thin", tint: 30, blur: 6 },
  { id: "thin", label: "Thin", tint: 45, blur: 12 },
  { id: "regular", label: "Regular", tint: 62, blur: 20 },
  { id: "thick", label: "Thick", tint: 80, blur: 32 },
];
