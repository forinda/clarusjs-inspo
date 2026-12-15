// Demo data for the team gallery section (src/components): the copy, lists and numbers its variants show.

export const people = [
  {
    name: "Maya Chen",
    role: "Co-founder & CEO",
    location: "Berlin",
    bio: "Ran operations at Northwind for eight years before starting Acme to fix the tools she used every day.",
  },
  {
    name: "Tomás Rivera",
    role: "Co-founder & Design",
    location: "Lisbon",
    bio: "Designs the parts you touch. Believes every screen should answer one question well.",
  },
  {
    name: "Aisha Bello",
    role: "Head of Customer Success",
    location: "Lagos",
    bio: "Leads the team that answers your messages, usually within the hour.",
  },
  {
    name: "Jonas Weber",
    role: "Head of Engineering",
    location: "Munich",
    bio: "Keeps Acme fast and boring in the best way. Previously at Globex.",
  },
  {
    name: "Priya Nair",
    role: "Product Lead",
    location: "Bengaluru",
    bio: "Turns customer calls into the roadmap. Talks to five customers every week.",
  },
  {
    name: "Sam Okafor",
    role: "Marketing Lead",
    location: "London",
    bio: "Writes the words on this page and tries to keep them plain.",
  },
  {
    name: "Lena Novak",
    role: "Operations",
    location: "Prague",
    bio: "Makes sure payroll, contracts and the coffee order all happen on time.",
  },
  {
    name: "Diego Alvarez",
    role: "Support Specialist",
    location: "Mexico City",
    bio: "Answers the tricky questions and writes the help articles that follow.",
  },
];

// ---- the variants in team-more.tscl ----

// each person's department, region and why they joined, by name
export const dept: Record<string, string> = {
  "Maya Chen": "Leadership",
  "Tomás Rivera": "Leadership",
  "Aisha Bello": "Customers",
  "Jonas Weber": "Engineering",
  "Priya Nair": "Product",
  "Sam Okafor": "Marketing",
  "Lena Novak": "Operations",
  "Diego Alvarez": "Customers",
};
export const depts = [
  "All",
  "Leadership",
  "Engineering",
  "Product",
  "Customers",
  "Marketing",
  "Operations",
];
export const region: Record<string, string> = {
  Berlin: "Europe",
  Lisbon: "Europe",
  Munich: "Europe",
  London: "Europe",
  Prague: "Europe",
  Lagos: "Africa",
  Bengaluru: "Asia",
  "Mexico City": "Americas",
};
export const whyJoined: Record<string, string> = {
  "Maya Chen":
    "I'd spent years rebuilding the same report every Monday. I wanted that hour back for everyone.",
  "Jonas Weber":
    "A small team where the boring, reliable choice is the celebrated one.",
  "Priya Nair":
    "I get to talk to customers every week and see their ideas ship a month later.",
  "Aisha Bello": "Support here is a team people want to join, not a queue.",
};

// advisors
export const advisors = [
  { name: "Ada Okafor", role: "ex-CTO, Globex", focus: "Infrastructure" },
  { name: "Ben Hart", role: "Founder, Hooli", focus: "Go-to-market" },
  { name: "Cleo Ruiz", role: "VP Product, Stark", focus: "Product" },
];

// open roles for the hiring card
export const openRoles = [
  "Senior Frontend Engineer",
  "Product Designer",
  "Customer Success Manager",
];

// rituals: the team's week
export const rituals = [
  {
    day: "Mon",
    title: "Planning",
    text: "Thirty minutes, one written doc, no slides.",
  },
  {
    day: "Wed",
    title: "Customer hour",
    text: "Everyone joins one customer call a week.",
  },
  {
    day: "Thu",
    title: "Demo",
    text: "Ship it, show it. Half-done is welcome.",
  },
  {
    day: "Fri",
    title: "No-meeting day",
    text: "Deep work, and an early finish.",
  },
];

// contact: the person a visitor will talk to
export const rep = {
  name: "Aisha Bello",
  role: "Head of Customer Success",
  replies: "within the hour",
  days: ["Mon", "Tue", "Wed", "Thu", "Fri"],
  hours: "09:00–18:00 WAT",
};

export const teamSize = 42;
