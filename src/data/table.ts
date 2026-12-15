// Demo data for the table gallery section (src/components): the copy, lists and numbers its variants show.
import { type Subject } from "~/lib/tables.ts";
import { fakeList } from "~/lib/fake.ts";

export const rows = [
  {
    name: "Northwind",
    plan: "Business",
    status: "Active",
    mrr: 2370,
    seen: "2m ago",
    picked: true,
  },
  {
    name: "Globex",
    plan: "Pro",
    status: "Active",
    mrr: 870,
    seen: "1h ago",
    picked: true,
  },
  {
    name: "Initech",
    plan: "Pro",
    status: "Trial",
    mrr: 0,
    seen: "3h ago",
    picked: false,
  },
  {
    name: "Umbrella",
    plan: "Business",
    status: "Active",
    mrr: 1580,
    seen: "1d ago",
    picked: false,
  },
  {
    name: "Hooli",
    plan: "Pro",
    status: "Past due",
    mrr: 580,
    seen: "4d ago",
    picked: false,
  },
  {
    name: "Stark",
    plan: "Enterprise",
    status: "Active",
    mrr: 6400,
    seen: "5d ago",
    picked: false,
  },
];

export const views = ["All customers", "Active", "At risk"];

export const filters = ["Plan: Pro, Business", "Country: US"];

export const CAP = 3;

export const subjects: Subject[] = [
  { id: "en", name: "English", core: true },
  { id: "ma", name: "Mathematics", core: true },
  { id: "bi", name: "Biology", core: false },
  { id: "ch", name: "Chemistry", core: false },
  { id: "ph", name: "Physics", core: false },
  { id: "hi", name: "History", core: false },
  { id: "ge", name: "Geography", core: false },
  { id: "ar", name: "Art", core: false },
];

export const FORMS = [
  "Form 3 East",
  "Form 3 West",
  "Form 4 East",
  "Form 4 West",
];

export const students = fakeList(93, 42, (f, i) => ({
  id: "s" + i,
  name: f.person.fullName(),
  form: FORMS[i % FORMS.length],
}));

export const ITEMS = [
  "Field jacket",
  "Canvas tote",
  "Merino crew",
  "Trail cap",
  "Linen shirt",
  "Wool scarf",
  "Rain shell",
];

export const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];

export const DEPTS = ["Support", "Sales", "Engineering", "Finance", "People"];

export const people = fakeList(77, 34, (f, i) => ({
  id: "e" + i,
  name: f.person.fullName(),
  dept: DEPTS[i % DEPTS.length],
}));
