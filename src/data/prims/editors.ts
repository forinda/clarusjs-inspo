// Demo data for the prims/editors gallery section (src/components): the copy, lists and numbers its variants show.
import { type AiAction } from "~/lib/editor/provider.ts";
import { fake } from "~/lib/fake.ts";
import { fakeList } from "~/lib/fake.ts";

export const aiIcon: Record<AiAction, string> = {
  rewrite: "wand-sparkles",
  shorten: "minimize-2",
  grammar: "spell-check",
  translate: "languages",
};

export const people = fakeList(420, 6, (f) => {
  const first = f.person.firstName();
  const name = `${first} ${f.person.lastName()}`;
  return {
    id: name.toLowerCase().replace(/\W+/g, "-"),
    label: name,
    first,
    role: f.person.jobTitle(),
  };
});

export const seeds = [
  `<h2>Why we rebuilt onboarding</h2><p>Last quarter i dont think teh first-run flow was really doing its job. People signed up, looked around, and then they just left without ever creating a project.</p><p>So we started over with one goal</p>`,
  `<p>Hi ${people[0].first},</p><p>Thanks for flagging the invoice totals. We fixed the rounding bug yesterday and</p>`,
];

export const bubbleItems = [
  { id: "STRONG", label: "Bold", icon: "bold", keys: "⌘B" },
  { id: "EM", label: "Italic", icon: "italic", keys: "⌘I" },
  { id: "S", label: "Strikethrough", icon: "strikethrough" },
  { id: "CODE", label: "Inline code", icon: "code", keys: "⌘E" },
  { id: "b1", label: "", icon: "", sep: true },
  { id: "H2", label: "Heading", icon: "heading-2" },
  { id: "TODO", label: "To-do", icon: "square-check" },
  { id: "CALLOUT", label: "Callout", icon: "lightbulb" },
];

export const models = [
  {
    id: "swift-2",
    label: "Swift 2",
    hint: "Fast answers for everyday tasks",
  },
  { id: "atlas-pro", label: "Atlas Pro", hint: "Balanced quality and speed" },
  {
    id: "atlas-deep",
    label: "Atlas Deep (reasoning)",
    hint: "Thinks before it answers",
  },
  { id: "atlas-code", label: "Atlas Code", hint: "Tuned for code and tools" },
];

export const agentLines = fakeList(430, 4, (f) =>
  f.helpers.arrayElement([
    `Thanks, I can see that. I've updated the record and sent a corrected copy to your inbox.`,
    `Got it. Could you share the order number? It starts with ${f.string.alpha({ length: 2, casing: "upper" })}-.`,
    `That's fixed on our side now. It can take up to ${f.number.int({ min: 5, max: 20 })} minutes to show.`,
    `I've passed this to our ${f.commerce.department().toLowerCase()} team and will follow up by email today.`,
  ]),
);

export const emojis = [
  "😀",
  "😂",
  "🙂",
  "😍",
  "🤔",
  "😅",
  "😎",
  "🥳",
  "👍",
  "👏",
  "🙏",
  "💪",
  "🎉",
  "🔥",
  "✨",
  "💡",
  "✅",
  "❌",
  "⚠️",
  "📌",
  "📝",
  "📅",
  "🚀",
  "🐛",
  "❤️",
  "👀",
  "☕",
  "🌱",
  "📈",
  "🧪",
  "🎯",
  "🗂️",
];

export const p = fake(410, (f) => ({
  a: f.person.firstName(),
  b: `${f.person.firstName()} ${f.person.lastName()}`,
  me: `${f.person.firstName()} ${f.person.lastName()}`,
  co: f.company.name(),
}));

export const knownTags = [
  "launch",
  "bug",
  "design-review",
  "q3-planning",
  "customer-feedback",
  "infra",
];

export const icons = ["hash"];

export const sample = fake(440, (f) => ({
  product: "Acme Cloud",
  customer: f.person.firstName(),
  issue: "a double charge on their last invoice",
  words: "120",
  tone: "warm",
  first_name: f.person.firstName(),
  plan: "Team",
  renewal_date: "March 3",
  amount: "$48.00",
  card_last4: String(f.number.int({ min: 1000, max: 9999 })),
}));

export const hint = "{{name}}";

export const open = "{{";
