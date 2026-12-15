// Demo data for the blog gallery section (src/components): the copy, lists and numbers its variants show.

export const posts = [
  {
    title: "How we plan a quarter in one afternoon",
    excerpt:
      "The simple ritual our team uses to pick three priorities and say no to the rest.",
    cat: "Guides",
    author: "Maya Chen",
    date: "Dec 2, 2026",
    read: "6 min",
    seed: "blog-quarter-planning",
  },
  {
    title: "What’s new in Acme: shared workspaces",
    excerpt:
      "Invite your whole team, set roles in a click and keep every project in one place.",
    cat: "Product",
    author: "Tomás Rivera",
    date: "Nov 26, 2026",
    read: "4 min",
    seed: "blog-shared-workspaces",
  },
  {
    title: "How Northwind doubled repeat bookings",
    excerpt:
      "A small change to their follow-up emails brought customers back twice as often.",
    cat: "Stories",
    author: "Aisha Bello",
    date: "Nov 18, 2026",
    read: "8 min",
    seed: "blog-northwind-bookings",
  },
  {
    title: "Writing onboarding emails people actually read",
    excerpt:
      "Five patterns from a year of testing subject lines, timing and tone.",
    cat: "Guides",
    author: "Jonas Weber",
    date: "Nov 9, 2026",
    read: "7 min",
    seed: "blog-onboarding-emails",
  },
  {
    title: "We’re opening an office in Lisbon",
    excerpt:
      "Why we picked Lisbon, who’s moving and the roles we’re hiring for next.",
    cat: "Company",
    author: "Priya Nair",
    date: "Oct 30, 2026",
    read: "3 min",
    seed: "blog-lisbon-office",
  },
  {
    title: "Globex on running a team across six time zones",
    excerpt:
      "Async updates, one shared calendar and the meeting they refuse to cancel.",
    cat: "Stories",
    author: "Sam Okafor",
    date: "Oct 21, 2026",
    read: "5 min",
    seed: "blog-globex-time-zones",
  },
];

// categories filter
export const cats = ["All", "Guides", "Product", "Stories", "Company"];

// ---- the variants in blog-more.tscl ----

// more posts, for the archive, load more and search
export const olderPosts = [
  {
    title: "The four dashboards every product team needs",
    excerpt:
      "Start with these and add more only when a question keeps coming back.",
    cat: "Guides",
    author: "Priya Nair",
    date: "Oct 12, 2026",
    read: "9 min",
    seed: "blog-four-dashboards",
  },
  {
    title: "Funnels now show time between steps",
    excerpt: "See where people stall, not just where they leave.",
    cat: "Product",
    author: "Jonas Weber",
    date: "Oct 3, 2026",
    read: "2 min",
    seed: "blog-funnel-timing",
  },
  {
    title: "Initech found a $40k bug in a funnel",
    excerpt: "One browser, one address field, and a month of lost checkouts.",
    cat: "Stories",
    author: "Aisha Bello",
    date: "Sep 24, 2026",
    read: "6 min",
    seed: "blog-initech-bug",
  },
  {
    title: "How we write release notes",
    excerpt: "Lead with what changed for you, then how, then the fine print.",
    cat: "Company",
    author: "Sam Okafor",
    date: "Sep 15, 2026",
    read: "4 min",
    seed: "blog-release-notes",
  },
  {
    title: "Cohorts without SQL",
    excerpt: "Build a retention cohort in two minutes, then share it.",
    cat: "Guides",
    author: "Maya Chen",
    date: "Sep 4, 2026",
    read: "5 min",
    seed: "blog-cohorts-no-sql",
  },
  {
    title: "Dark mode, finally",
    excerpt: "Every chart, recoloured for contrast in both themes.",
    cat: "Product",
    author: "Tomás Rivera",
    date: "Aug 27, 2026",
    read: "3 min",
    seed: "blog-dark-mode",
  },
];

// tags per post title
export const tagsOf: Record<string, string[]> = {
  "How we plan a quarter in one afternoon": ["planning", "teams"],
  "What’s new in Acme: shared workspaces": ["release", "teams"],
  "How Northwind doubled repeat bookings": ["case study", "email"],
  "Writing onboarding emails people actually read": ["email", "onboarding"],
  "We’re opening an office in Lisbon": ["hiring"],
  "Globex on running a team across six time zones": [
    "case study",
    "teams",
    "remote",
  ],
};
export const tags = [
  "teams",
  "email",
  "case study",
  "release",
  "planning",
  "onboarding",
  "hiring",
  "remote",
];

// series: one topic in parts
export const series = {
  title: "Metrics that matter",
  parts: [
    { title: "Picking a north-star metric", read: "6 min", done: true },
    { title: "Leading and lagging indicators", read: "7 min", done: true },
    { title: "Setting targets people believe", read: "5 min", done: false },
    { title: "Reviewing metrics without blame", read: "6 min", done: false },
  ],
};
