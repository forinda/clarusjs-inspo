// Demo data for the process gallery section (src/components): the copy, lists and numbers its variants show.

export const steps = [
  {
    title: "Book a call",
    phase: "Day 1",
    desc: "Tell us what you need in a free 20-minute call. No forms, no pressure.",
  },
  {
    title: "Make a plan",
    phase: "Week 1",
    desc: "We agree on goals, timing and cost up front, so there are no surprises.",
  },
  {
    title: "Get it done",
    phase: "Weeks 2–4",
    desc: "Our team does the work and keeps you posted at every step.",
  },
  {
    title: "Review together",
    phase: "Ongoing",
    desc: "We check the results with you and fine-tune until it’s right.",
  },
];

// dates: steps in working days, scheduled from one start or launch date (Asana templates)
export const plan = [
  {
    title: "Kick-off",
    days: 1,
    desc: "Goals, owners and the one number we'll judge it by.",
  },
  {
    title: "Discovery",
    days: 5,
    desc: "Interviews and an audit of what you have today.",
  },
  {
    title: "Design",
    days: 10,
    desc: "Two rounds of reviews, then a signed-off prototype.",
  },
  {
    title: "Build",
    days: 15,
    desc: "Weekly demos on a staging link you can share.",
  },
  {
    title: "Launch",
    days: 2,
    desc: "Go live, watch the numbers, fix what shows up.",
  },
];
// ponytail: fixed "today" so server and browser render the same; swap for new Date() in a real page
export const planToday = "2026-12-15";
export const planDefault = "2027-01-11";

// duration: steps with minutes; some can be skipped
export const timed = [
  { title: "Sign up", mins: 1, skip: "" },
  { title: "Import your clients", mins: 6, skip: "I'm starting fresh" },
  { title: "Set your hours", mins: 3, skip: "" },
  { title: "Connect payments", mins: 5, skip: "I'll take cash for now" },
  { title: "Publish your page", mins: 1, skip: "" },
];

// media: what each step looks like in the product
export const shots = [
  {
    title: "Pick a template",
    desc: "Start from a layout made for your trade.",
    lines: ["Salon", "Clinic", "Studio", "Tutor"],
  },
  {
    title: "Make it yours",
    desc: "Your logo, colours and services, filled in for you.",
    lines: ["Logo uploaded", "Accent: forest", "6 services added"],
  },
  {
    title: "Go live",
    desc: "Share one link. Bookings start arriving.",
    lines: ["acme.page/linden", "3 bookings today", "Next: 10:30 Priya"],
  },
];

// roles: who does what at each step
export const duties = [
  {
    step: "Kick-off",
    you: "Share access to your current tools",
    us: "Audit your setup and agree the plan",
  },
  {
    step: "Migration",
    you: "Check a sample of imported records",
    us: "Move clients, history and services",
  },
  {
    step: "Training",
    you: "Join one 45-minute session",
    us: "Train your team and record it",
  },
  {
    step: "Launch",
    you: "Switch your booking link",
    us: "Watch the first week with you",
  },
];

// cycle: a loop, not a line
export const loop = [
  {
    title: "Plan",
    desc: "Set this month's goal and the one number that shows it.",
  },
  {
    title: "Build",
    desc: "Ship the smallest change that could move that number.",
  },
  { title: "Measure", desc: "Read the number weekly, not daily." },
  {
    title: "Learn",
    desc: "Keep what worked, drop what didn't, and plan again.",
  },
];

// gantt: phases across eight weeks
export const weeks = 8;
export const phases = [
  {
    title: "Discovery",
    start: 0,
    len: 2,
    gets: ["Goals doc", "Current-state audit"],
  },
  {
    title: "Design",
    start: 1,
    len: 3,
    gets: ["Wireframes", "Visual design", "Prototype"],
  },
  { title: "Build", start: 3, len: 4, gets: ["Staging site", "Weekly demos"] },
  {
    title: "Launch",
    start: 7,
    len: 1,
    gets: ["Go-live", "Handover call", "30-day support"],
  },
];

// compare: the old way against the new one
export const oldWay = [
  "Customer calls during a session",
  "You call back between clients",
  "Phone tag for two days",
  "Write it in the paper diary",
  "Text a reminder the night before",
  "Chase the no-show for payment",
];
export const newWay = [
  "Customer books a free slot online",
  "Deposit taken, reminder sent for you",
  "You show up",
];

// chat: the process told as a conversation
export const chat = [
  {
    from: "you",
    text: "Hi! How does switching from my current booking app work?",
  },
  {
    from: "us",
    text: "Send us an export, any format. We import clients, history and services within a day.",
  },
  { from: "you", text: "Do my clients need to do anything?" },
  {
    from: "us",
    text: "No. Your link changes, nothing else. We'll draft the email telling them.",
  },
  { from: "you", text: "And if something breaks in week one?" },
  {
    from: "us",
    text: "You get a named person on chat for 30 days. Average reply: 4 minutes.",
  },
];

// tracker: an order moving through its states (fixed times, no live clock)
export const track = [
  { title: "Order placed", at: "Mon 09:02" },
  { title: "Printed", at: "Mon 15:40" },
  { title: "Packed", at: "Tue 08:15" },
  { title: "Out for delivery", at: "Wed 07:30" },
  { title: "Delivered", at: "Wed 13:05" },
];

// paths: different steps for new and switching customers
export const paths = [
  {
    label: "I'm new to booking software",
    steps: [
      "Answer five questions about your business",
      "We set up your page from the answers",
      "Share your link and take bookings",
    ],
  },
  {
    label: "I'm switching from another tool",
    steps: [
      "Export your data from the old tool",
      "We import and check it within a day",
      "Swap your link; old bookings carry over",
    ],
  },
];
