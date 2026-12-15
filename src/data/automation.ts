// Demo data for the automation gallery section (src/components): the copy, lists and numbers its variants show.
import { fakeList } from "~/lib/fake.ts";

// Fake app tiles: a hue per app, so logos stay made up and theme-neutral.
export const appHue: Record<string, number> = {
  Ledgerly: 250,
  Pinecall: 150,
  Mailbarn: 30,
  Taskwell: 300,
  Formjar: 200,
  Billcove: 85,
  Sheetly: 140,
  Hirebay: 0,
  Helpnest: 330,
  Signloft: 270,
  Tidewire: 220,
  Calendo: 50,
  Paysprout: 120,
  Drivebox: 230,
  Shipcrate: 20,
  Pulsedesk: 180,
  Quotewell: 60,
  Rostery: 280,
};

export const ops = ["is over", "is under", "equals", "contains"];

export const condFields = [
  "Team size",
  "Country",
  "Email domain",
  "Plan interest",
];

export const numOps = ["is over", "is under", "equals"];

export const textOps = ["is", "is not", "contains"];

export const actionKinds: Record<
  string,
  { label: string; app: string; ph: string }
> = {
  message: { label: "Post a message in", app: "Pinecall", ph: "#channel" },
  email: { label: "Send an email to", app: "Mailbarn", ph: "person or list" },
  task: { label: "Create a task for", app: "Taskwell", ph: "assignee" },
  field: {
    label: "Set a field on the record",
    app: "Ledgerly",
    ph: "Field = value",
  },
  sheet: { label: "Add a row to", app: "Sheetly", ph: "sheet name" },
};

export const appCats = [
  "All",
  "CRM",
  "Communication",
  "Productivity",
  "Finance",
  "HR",
  "Support",
  "Operations",
];

export const who = fakeList(
  4101,
  6,
  (f) => f.person.firstName() + " " + f.person.lastName(),
);

export const runFilters = ["All", "Failed", "Running", "Succeeded"];

export const ppl = fakeList(
  4202,
  8,
  (f) => f.person.firstName() + " " + f.person.lastName(),
);

export const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export const monNames = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export const minuteOpts = [0, 5, 10, 15, 20, 30, 45];

export const tplCats = [
  "All",
  "Sales",
  "Finance",
  "HR",
  "Support",
  "Operations",
];

export const formFields = [
  { k: "full_name", label: "Full name", sample: "Amara Okafor" },
  {
    k: "work_email",
    label: "Work email",
    sample: "amara@harborfreight.example",
  },
  { k: "company", label: "Company", sample: "Harbor Freightworks" },
  { k: "team_size", label: "Team size", sample: "51–200" },
  { k: "phone", label: "Phone", sample: "+44 20 7946 0321" },
  {
    k: "message",
    label: "What do you need?",
    sample: "Route planning for 40 vans.",
  },
];

// Derived sources: split one field so it fills two targets.
export const derivedSrc = [
  { k: "full_name:first", label: "Full name → first word" },
  { k: "full_name:rest", label: "Full name → rest" },
];

export const targets = [
  { k: "first", label: "First name", req: true, guess: "full_name:first" },
  { k: "last", label: "Last name", req: true, guess: "full_name:rest" },
  { k: "email", label: "Email", req: true, guess: "work_email" },
  { k: "company", label: "Company", req: false, guess: "company" },
  { k: "size", label: "Employees", req: false, guess: "team_size" },
  { k: "phone", label: "Phone", req: false, guess: "phone" },
  { k: "notes", label: "Notes", req: false, guess: "message" },
  { k: "source", label: "Lead source", req: false, guess: "fixed" },
];
