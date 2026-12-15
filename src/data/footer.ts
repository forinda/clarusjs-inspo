// Demo data for the footer gallery section (src/components): the copy, lists and numbers its variants show.
import { pic } from "~/lib/img.ts";

export const shopCols = [
  {
    title: "Shop",
    links: [
      "New arrivals",
      "Bestsellers",
      "Bags",
      "Home",
      "Gift cards",
      "Sale",
    ],
  },
  {
    title: "Help",
    links: [
      "Track an order",
      "Shipping",
      "Returns",
      "Size guide",
      "Contact us",
    ],
  },
  {
    title: "Company",
    links: ["Our story", "Stores", "Sustainability", "Careers", "Press"],
  },
];

export const pay = ["Visa", "Card", "Bank", "Wallet", "Pay later"];

export const social = [1, 2, 3, 4, 5, 6].map((i) =>
  pic(`footer-social-${i}`, 320, 320),
);

export const cols = [
  {
    title: "Product",
    links: ["Dashboards", "Funnels", "Retention", "Pricing"],
  },
  { title: "Company", links: ["About", "Customers", "Careers", "Blog"] },
  { title: "Resources", links: ["Docs", "Guides", "API", "Status"] },
];

// ---- the variants in footer-more.tscl ----

// locale: language, region and currency pickers
export const languages = [
  "English",
  "Deutsch",
  "Français",
  "Español",
  "日本語",
];
export const currencies = ["USD $", "EUR €", "GBP £", "JPY ¥"];

// sitemap: a dense map for large sites
export const sitemap = [
  {
    title: "Product",
    links: [
      "Dashboards",
      "Funnels",
      "Retention",
      "Cohorts",
      "Experiments",
      "Alerts",
    ],
  },
  {
    title: "Solutions",
    links: ["Startups", "Enterprise", "E-commerce", "Fintech", "Media"],
  },
  {
    title: "Developers",
    links: ["Docs", "API reference", "SDKs", "Status", "Changelog"],
  },
  {
    title: "Resources",
    links: ["Guides", "Templates", "Webinars", "Benchmarks"],
  },
  {
    title: "Company",
    links: ["About", "Customers", "Careers", "Press", "Contact"],
  },
  {
    title: "Legal",
    links: ["Terms", "Privacy", "Security", "DPA", "Subprocessors"],
  },
];

// legal: cookie categories you can switch
export const cookieKinds = [
  {
    id: "needed",
    label: "Strictly necessary",
    note: "Sign-in and security. Always on.",
    fixed: true,
  },
  {
    id: "analytics",
    label: "Analytics",
    note: "How the site is used, counted without names.",
    fixed: false,
  },
  {
    id: "marketing",
    label: "Marketing",
    note: "Measures our ads on other sites.",
    fixed: false,
  },
];

// contact: offices and hours
export const offices = [
  {
    city: "Berlin",
    addr: "Torstraße 140, 10119",
    hours: "Mon–Fri 09:00–18:00 CET",
  },
  {
    city: "New York",
    addr: "85 Broad St, NY 10004",
    hours: "Mon–Fri 09:00–18:00 ET",
  },
];

// trust: certifications
export const certs = [
  { name: "SOC 2 Type II", note: "Audited yearly" },
  { name: "ISO 27001", note: "Certified" },
  { name: "GDPR", note: "EU data residency" },
  { name: "HIPAA", note: "BAA on Business" },
];

// changelog: the latest release
export const release = {
  version: "4.12",
  date: "Dec 10",
  title: "AI summaries for every dashboard",
};
