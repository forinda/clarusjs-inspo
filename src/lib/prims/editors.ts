import type { Prim } from "./types.ts";

// Editor varieties; demos in components/prim-editors.tscl, built on @clarusjs/editor + lib/editor/kit.ts.
export const editors: Prim[] = [
  {
    id: "rich-text",
    ui: "https://ui.clarusjs.com/components/editor/",
    name: "RichTextEditor",
    group: "editors",
    summary:
      "A rich text editor with a toolbar, a bubble menu on selection, markdown shortcuts and a / block menu.",
    uses: [
      "Writing docs, wiki pages and release notes",
      "Formatted comments on tickets and pull requests",
      "Composing emails or newsletters with links and lists",
      "Any field where people already type markdown out of habit",
    ],
    avoid: [
      "Short single-line values: use a text Input",
      "Plain messages with no formatting: use a growing Textarea (see ChatComposer)",
      "Pixel layout or tables: use a page or block builder",
    ],
    keys: [
      ["⌘B / ⌘I / ⌘E", "Bold, italic, inline code"],
      ["⌘K", "Add or edit a link"],
      ["⌘Z / ⇧⌘Z", "Undo, redo"],
      ["# ␣  ## ␣  - ␣  1. ␣  > ␣  ```", "Heading, list, quote, code block"],
      ["**x**  _x_  `x`", "Bold, italic, code as you type"],
      ["/", "Block menu; ↑↓ Enter to insert, Esc to close"],
    ],
    demos: ["Doc", "Comment", "Email"],
  },
  {
    id: "agentic-editor",
    name: "AgenticEditor",
    group: "editors",
    summary:
      "An editor with AI ghost-text completion, @mentions and AI actions that stream in as an inline diff.",
    uses: [
      "Drafting long-form text with inline completions",
      "Rewriting or shortening a paragraph without leaving the page",
      "Fixing grammar or translating a selection in place",
      "Mentioning teammates while writing a brief",
    ],
    avoid: [
      "Conversational back-and-forth: use ChatComposer",
      "Content that must stay word-for-word (legal, quotes): turn suggestions off",
    ],
    keys: [
      ["Tab", "Accept the ghost suggestion"],
      ["Esc", "Dismiss the suggestion or menu"],
      ["@", "Mention a person; ↑↓ Enter to pick"],
      ["/", "AI action on the current paragraph"],
      ["⌘Enter / Esc", "Accept / reject a pending AI change"],
    ],
    demos: ["Blog draft", "Reply email"],
  },
  {
    id: "chat-composer",
    ui: "https://ui.clarusjs.com/blocks/chat-composer/",
    name: "ChatComposer",
    group: "editors",
    summary:
      "A prompt box that grows as you type, with attachments, voice input, model controls and live status.",
    uses: [
      "AI assistant chat with model and tool settings",
      "Customer support chat with screenshots and typing indicators",
      "A code assistant prompt with files and a reasoning model",
      "Voice notes or dictation on mobile",
    ],
    avoid: [
      "Long documents with structure: use RichTextEditor",
      "One-shot forms with fixed fields: use a Form",
    ],
    keys: [
      ["Enter", "Send"],
      ["⇧Enter", "New line"],
      ["Esc", "Stop a streaming reply, close a menu"],
      ["⌘V", "Paste images or files as attachments"],
    ],
    demos: ["AI assistant", "Support chat", "Code assistant"],
  },
  {
    id: "prompt-template",
    name: "PromptTemplate",
    group: "editors",
    summary:
      "A template editor where {{variables}} become chips, with a form to fill them and a live preview.",
    uses: [
      "Reusable AI prompts with inputs",
      "Email and notification templates with merge fields",
      "Canned support replies with customer fields",
    ],
    avoid: [
      "Free text with no repeated structure: use RichTextEditor",
      "Logic in templates (loops, conditions): use a code editor",
    ],
    keys: [
      ["{{name}}", "Type to create a variable chip"],
      ["Backspace", "Remove a chip"],
    ],
    demos: ["AI prompt", "Notification email"],
  },
  {
    id: "block-editor",
    name: "BlockEditor",
    group: "editors",
    summary:
      "A Notion-style page: cover, icon and title over blocks you insert with /, drag by a handle and turn into other kinds.",
    uses: [
      "Meeting notes with to-dos and collapsible sections",
      "Project briefs and specs with callouts and images",
      "Wiki and knowledge-base pages people restructure often",
    ],
    avoid: [
      "Short formatted text in a form: use RichTextEditor",
      "Chat-like messages: use MessageComposer or ChatComposer",
      "Fixed layouts or data tables: use a page builder or a table",
    ],
    keys: [
      ["/", "Insert a block (↑↓ Enter)"],
      ["[] ␣  ! ␣  ---", "To-do, callout, divider"],
      ["⌥⇧↑ / ⌥⇧↓", "Move the current block"],
      ["Enter on an empty to-do", "Back to text"],
      ["⋮⋮", "Drag to move, click for turn-into"],
    ],
    demos: ["Meeting notes", "Project brief"],
  },
  {
    id: "message-composer",
    name: "MessageComposer",
    group: "editors",
    summary:
      "A Slack-style message box: formatting toolbar, @mentions, #tags, emoji, attachments and send options.",
    uses: [
      "Team chat channels and direct messages",
      "Thread replies with an option to post to the channel",
      "Comment boxes that need light formatting and files",
    ],
    avoid: [
      "Talking to an AI model: use ChatComposer (model controls, voice)",
      "Long documents: use RichTextEditor or BlockEditor",
    ],
    keys: [
      ["Enter", "Send"],
      ["⇧Enter", "New line"],
      ["@ / #", "Mention a person, add a tag (↑↓ Enter)"],
      ["⌘B / ⌘I / ⌘K", "Bold, italic, link"],
    ],
    demos: ["Channel message", "Thread reply"],
  },
];
