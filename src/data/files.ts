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
