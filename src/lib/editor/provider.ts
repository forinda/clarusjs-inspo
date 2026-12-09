// AI provider contract for the editor kit, plus a local mock. A real model client implements
// EditorProvider and is passed in its place; nothing here calls the network.
import { faker } from "@faker-js/faker/locale/en";

export type AiAction = "rewrite" | "shorten" | "grammar" | "translate";
export type ChatMessage = { role: "user" | "assistant"; text: string };
export type ChatOptions = {
  model?: string;
  temperature?: number;
  effort?: "low" | "medium" | "high";
  tools?: string[];
  signal?: AbortSignal;
};

export interface EditorProvider {
  /** Ghost-text continuation for the text before the caret, streamed. */
  suggest(ctx: { before: string; signal?: AbortSignal }): AsyncIterable<string>;
  /** Rewrite `text` with an action, streamed. */
  transform(
    text: string,
    action: AiAction,
    opts?: { signal?: AbortSignal },
  ): AsyncIterable<string>;
  /** Assistant reply to a conversation, streamed. */
  chat(messages: ChatMessage[], opts?: ChatOptions): AsyncIterable<string>;
}

export const actions: { id: AiAction; label: string; hint: string }[] = [
  { id: "rewrite", label: "Rewrite", hint: "Same meaning, fresher wording" },
  { id: "shorten", label: "Shorten", hint: "Cut filler, keep the point" },
  { id: "grammar", label: "Fix grammar", hint: "Spelling, caps, punctuation" },
  { id: "translate", label: "Translate to Spanish", hint: "Word-by-word demo" },
];

const hash = (s: string) =>
  [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
const sleep = (ms: number, signal?: AbortSignal) =>
  new Promise<void>((ok, no) => {
    const t = setTimeout(ok, ms);
    signal?.addEventListener(
      "abort",
      () => (clearTimeout(t), no(new DOMException("Aborted", "AbortError"))),
      { once: true },
    );
  });

/** Stream `text` word by word with a delay; stops quietly on abort. */
export async function* stream(
  text: string,
  delay = 35,
  signal?: AbortSignal,
): AsyncGenerator<string> {
  for (const w of text.match(/\s*\S+/g) ?? []) {
    try {
      await sleep(delay + (hash(w) % delay), signal);
    } catch {
      return;
    }
    yield w;
  }
}

const synonyms: Record<string, string> = {
  use: "rely on",
  help: "support",
  quick: "fast",
  big: "large",
  get: "receive",
  show: "demonstrate",
  make: "create",
  start: "begin",
  need: "require",
  important: "key",
  improve: "strengthen",
  buy: "purchase",
  fix: "resolve",
  hard: "tricky",
  team: "group",
  plan: "roadmap",
  think: "believe",
  good: "strong",
  bad: "weak",
  also: "as well",
  but: "yet",
  many: "plenty of",
};
const fillers =
  /\b(really|very|just|actually|basically|quite|simply|totally|kind of|sort of|in order|that)\s+/gi;
const typos: [RegExp, string][] = [
  [/\bteh\b/g, "the"],
  [/\brecieve/g, "receive"],
  [/\bdont\b/g, "don't"],
  [/\bcant\b/g, "can't"],
  [/\bwont\b/g, "won't"],
  [/\balot\b/g, "a lot"],
  [/\bi\b/g, "I"],
  [/\bim\b/g, "I'm"],
  [/\bthier\b/g, "their"],
  [/\bseperate/g, "separate"],
  [/\bdefinately\b/g, "definitely"],
  [/\buntill\b/g, "until"],
  [/\s+([,.!?])/g, "$1"],
  [/ {2,}/g, " "],
  [/\bits a\b/g, "it's a"],
];
// ponytail: word-by-word dictionary "translation", unknown words pass through; a real provider translates
const es: Record<string, string> = {
  the: "el",
  a: "un",
  and: "y",
  or: "o",
  we: "nosotros",
  you: "tú",
  is: "es",
  are: "son",
  will: "vamos a",
  to: "a",
  of: "de",
  in: "en",
  for: "para",
  with: "con",
  this: "este",
  that: "ese",
  our: "nuestro",
  team: "equipo",
  next: "próxima",
  week: "semana",
  plan: "plan",
  new: "nuevo",
  customers: "clientes",
  release: "lanzamiento",
  thanks: "gracias",
  hello: "hola",
  hi: "hola",
  please: "por favor",
  update: "actualización",
  meeting: "reunión",
  today: "hoy",
  tomorrow: "mañana",
  it: "lo",
  be: "ser",
  need: "necesitamos",
  help: "ayuda",
  data: "datos",
  report: "informe",
  page: "página",
  price: "precio",
  launch: "lanzar",
};
const sentenceCase = (s: string) =>
  s.replace(/(^|[.!?]\s+)([a-z])/g, (_, a, b) => a + b.toUpperCase());
const endStop = (s: string) =>
  /[.!?]$/.test(s.trim()) ? s.trim() : s.trim() + ".";
const swapWords = (s: string, dict: Record<string, string>) =>
  s.replace(/[A-Za-z']+/g, (w) => {
    const t = dict[w.toLowerCase()];
    return t
      ? w[0] === w[0].toUpperCase()
        ? t[0].toUpperCase() + t.slice(1)
        : t
      : w;
  });

/** Pure, deterministic transforms behind the mock (exported for the self-check). */
export function mockTransform(text: string, action: AiAction): string {
  if (action === "grammar")
    return endStop(
      sentenceCase(typos.reduce((s, [re, to]) => s.replace(re, to), text)),
    );
  if (action === "shorten") {
    const short = text
      .replace(/\s*\([^)]*\)/g, "")
      .replace(fillers, "")
      .split(/(?<=[.!?])\s+/)
      .map((s) => s.split(/,\s*/)[0].replace(/[.!?]?$/, "."))
      .slice(0, 2)
      .join(" ");
    return sentenceCase(short);
  }
  if (action === "translate") return swapWords(text, es);
  return sentenceCase(swapWords(text, synonyms));
}

const openers = ["so that", "which means", "and then", "because", "while"];
/** Pure: the continuation the mock offers for some text (exported for the self-check). */
export function mockContinuation(before: string, seed = 1): string {
  const tail = before.slice(-60);
  if (!tail.trim()) return "";
  faker.seed(seed + hash(tail.replace(/\s+$/, "")));
  const lead = /[.!?]\s*$/.test(tail)
    ? faker.helpers.arrayElement([
        "Next, ",
        "In practice, ",
        "The upshot: ",
        "For now, ",
      ])
    : faker.helpers.arrayElement(openers) + " ";
  const body = faker.helpers.arrayElement([
    () =>
      `the ${faker.company.buzzNoun()} stays on track for ${faker.date.month()}.`,
    () =>
      `we can ${faker.company.buzzVerb()} the ${faker.company.buzzNoun()} without extra work.`,
    () =>
      `${faker.number.int({ min: 12, max: 48 })}% of customers see the change in their first week.`,
    () =>
      `the ${faker.commerce.department().toLowerCase()} team owns the follow-up.`,
  ])();
  const sep = /\s$/.test(before) ? "" : " ";
  return sep + lead + body;
}

export function mockReply(
  messages: ChatMessage[],
  opts: ChatOptions = {},
  seed = 1,
): string {
  const last = messages.filter((m) => m.role === "user").at(-1)?.text ?? "";
  faker.seed(seed + hash(last + (opts.model ?? "")) + messages.length);
  const topic =
    last
      .split(/\s+/)
      .filter((w) => w.length > 3)
      .slice(0, 3)
      .join(" ") || "that";
  const lines = [
    `Here is a quick take on ${topic.toLowerCase().replace(/[?.!]$/, "")}.`,
    "",
    `1. Start with the ${faker.company.buzzNoun()}: it decides most of the outcome.`,
    `2. ${sentenceCase(faker.company.buzzVerb())} the ${faker.company.buzzNoun()} next, in small steps.`,
    `3. Check the result against ${faker.number.int({ min: 2, max: 6 })} real examples before rolling it out.`,
  ];
  if (opts.tools?.includes("code"))
    lines.push(
      "",
      "```ts",
      `const ${faker.word.noun()} = await load("${faker.word.noun()}");`,
      "```",
    );
  if (opts.tools?.includes("web"))
    lines.push(
      "",
      `Sources: ${faker.internet.domainName()}, ${faker.internet.domainName()}`,
    );
  if (opts.effort === "high")
    lines.unshift(
      `(Reasoned for ${faker.number.int({ min: 4, max: 19 })}s)`,
      "",
    );
  return lines.join("\n");
}

/** Local stand-in for a model: seeded Faker text, streamed with a small delay. */
export function mockProvider({ seed = 1, delay = 35 } = {}): EditorProvider {
  return {
    suggest: ({ before, signal }) =>
      stream(mockContinuation(before, seed), delay, signal),
    transform: (text, action, opts) =>
      stream(mockTransform(text, action), delay, opts?.signal),
    chat: (messages, opts) =>
      stream(mockReply(messages, opts, seed), delay, opts?.signal),
  };
}
