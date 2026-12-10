import type { Prim } from "./types.ts";

export const forms: Prim[] = [
  {
    id: "button",
    ui: "https://ui.clarusjs.com/components/button/",
    name: "Button",
    group: "forms",
    summary:
      "Triggers an action: submit, save, delete, open. One primary per view.",
    uses: [
      "Confirming a deploy or a payment",
      "Saving a settings page, with a pending state while it saves",
      "Icon-only toolbar actions (with an accessible label)",
      "Destructive actions like deleting a project",
    ],
    avoid: [
      "Navigating to another page: use a link",
      "An on/off setting: use Switch or Toggle",
    ],
    keys: [
      ["Enter", "Activate"],
      ["Space", "Activate"],
    ],
    demos: ["Dialog actions", "Save with pending state", "Icon toolbar"],
  },
  {
    id: "input",
    ui: "https://ui.clarusjs.com/components/input/",
    name: "Input",
    group: "forms",
    summary:
      "Single-line text entry, with optional prefix, suffix and inline actions.",
    uses: [
      "Searching a list with a clear button",
      "Entering a URL or handle with a fixed prefix",
      "Passwords with show/hide",
    ],
    avoid: [
      "Multi-line text: use a textarea",
      "Picking from known values: use Select or Combobox",
      "Numbers with limits: use NumberField",
    ],
    keys: [["Esc", "Clear search (where offered)"]],
    demos: ["Search with clear", "URL with prefix", "Password reveal"],
  },
  {
    id: "field",
    ui: "https://ui.clarusjs.com/components/field/",
    name: "Field",
    group: "forms",
    summary:
      "Label, control, help text and error message wired together; validates when you leave it.",
    uses: [
      "Email at sign-up, checked on blur",
      "Username with format rules",
      "Bio with a character limit",
    ],
    avoid: [
      "Validating on every keystroke before the user is done: validate on blur",
      "Grouped controls under one label: use Fieldset",
    ],
    keys: [["Tab", "Leave the field (runs validation)"]],
    demos: ["Email on blur", "Username rules", "Bio with counter"],
  },
  {
    id: "fieldset",
    ui: "https://ui.clarusjs.com/components/fieldset/",
    name: "Fieldset",
    group: "forms",
    summary:
      "Groups related fields under a legend; disabling it disables every control inside.",
    uses: [
      "Shipping address that copies billing",
      "Settings locked behind a plan upgrade",
      "A set of related radios or checkboxes",
    ],
    avoid: [
      "A single control: use Field",
      "Visual grouping only, with no shared meaning: use a heading",
    ],
    keys: [],
    demos: ["Same as billing", "Locked by plan"],
  },
  {
    id: "form",
    ui: "https://ui.clarusjs.com/components/form/",
    name: "Form",
    group: "forms",
    summary:
      "Submits a set of fields: validation summary on error, pending while sending, success after.",
    uses: [
      "Contact or support request",
      "Inviting a teammate",
      "Any multi-field submit that can fail",
    ],
    avoid: [
      "A single instant setting: save it on change (Switch)",
      "Long multi-step flows: split into steps",
    ],
    keys: [["Enter", "Submit from a text field"]],
    demos: ["Contact form", "Invite teammate"],
  },
  {
    id: "checkbox",
    ui: "https://ui.clarusjs.com/components/checkbox/",
    name: "Checkbox",
    group: "forms",
    summary:
      "An independent yes/no choice; can show a mixed (indeterminate) state.",
    uses: [
      "Accepting terms at sign-up",
      "Opting into emails, one item each",
      "Select-all in a table header (indeterminate)",
    ],
    avoid: [
      "A setting that applies immediately: use Switch",
      "One choice out of several: use RadioGroup",
    ],
    keys: [["Space", "Toggle"]],
    demos: ["Accept terms", "Email preferences", "Bulk select rows"],
  },
  {
    id: "checkbox-group",
    ui: "https://ui.clarusjs.com/components/checkbox-group/",
    name: "CheckboxGroup",
    group: "forms",
    summary:
      "Several related checkboxes with a parent that selects all, showing mixed when partial.",
    uses: [
      "Role permissions with a select-all parent",
      "Filter facets with counts",
      "Choosing which data to export",
    ],
    avoid: [
      "More than ~10 options: use a searchable multiselect",
      "Only one may be chosen: use RadioGroup",
    ],
    keys: [
      ["Tab", "Move between boxes"],
      ["Space", "Toggle (parent toggles all)"],
    ],
    demos: ["Permissions", "Filter facets"],
  },
  {
    id: "radio-group",
    ui: "https://ui.clarusjs.com/components/radio-group/",
    name: "RadioGroup",
    group: "forms",
    summary:
      "Exactly one choice from a small visible set; arrows move and select.",
    uses: [
      "Shipping speed with prices",
      "Billing interval",
      "Account type at sign-up",
    ],
    avoid: [
      "More than ~6 options: use Select",
      "Choices that toggle a view: use ToggleGroup",
    ],
    keys: [
      ["Tab", "Enter the group at the selected option"],
      ["↑ ↓ ← →", "Move and select"],
    ],
    demos: ["Shipping speed", "Billing interval"],
  },
  {
    id: "switch",
    ui: "https://ui.clarusjs.com/components/switch/",
    name: "Switch",
    group: "forms",
    summary: "An on/off setting that applies immediately, no save button.",
    uses: [
      "Notification channels",
      "Feature flags per environment",
      "Dark mode or privacy toggles",
    ],
    avoid: [
      "A choice submitted later with a form: use Checkbox",
      "A pressed tool state (Bold): use Toggle",
    ],
    keys: [
      ["Space", "Toggle"],
      ["Enter", "Toggle"],
    ],
    demos: ["Notifications", "Feature flags"],
  },
  {
    id: "toggle",
    ui: "https://ui.clarusjs.com/components/toggle/",
    name: "Toggle",
    group: "forms",
    summary: "A button that stays pressed: Bold, Pin, Mute, Follow.",
    uses: [
      "Bold or italic in an editor toolbar",
      "Pinning a message or note",
      "Following or starring an item",
    ],
    avoid: [
      "A setting described by a label: use Switch",
      "Several mutually exclusive options: use ToggleGroup",
    ],
    keys: [
      ["Space", "Press / release"],
      ["Enter", "Press / release"],
    ],
    demos: ["Pin a note", "Follow and star"],
  },
  {
    id: "toggle-group",
    name: "ToggleGroup",
    group: "forms",
    summary: "A row of toggles in single (one pressed) or multiple mode.",
    uses: [
      "Text alignment (single)",
      "Bold / italic / underline (multiple)",
      "List / grid / board view switcher",
    ],
    avoid: [
      "Choices inside a submitted form: use RadioGroup",
      "More than ~5 options: use Select",
    ],
    keys: [
      ["← →", "Move focus between items"],
      ["Home End", "First / last item"],
      ["Space / Enter", "Press"],
    ],
    demos: ["Text formatting", "View switcher"],
  },
  {
    id: "number-field",
    ui: "https://ui.clarusjs.com/components/number-field/",
    name: "NumberField",
    group: "forms",
    summary:
      "Numeric entry with stepper buttons, arrow keys, min/max and units.",
    uses: [
      "Cart quantity (1–10)",
      "Price in a currency",
      "Temperature or dimensions with units",
    ],
    avoid: [
      "Approximate values in a range: use Slider",
      "Codes or IDs that only look numeric: use Input",
    ],
    keys: [
      ["↑ ↓", "Step up / down"],
      ["PageUp PageDown", "Step ×10"],
      ["Home End", "Min / max"],
    ],
    demos: ["Cart quantity", "Price", "Thermostat"],
  },
  {
    id: "otp-field",
    ui: "https://ui.clarusjs.com/components/otp-input/",
    name: "OTPField",
    group: "forms",
    summary:
      "One box per digit for verification codes: auto-advance, backspace back, paste fills all.",
    uses: [
      "Email verification at sign-up",
      "Two-factor sign-in",
      "Confirming a phone number",
    ],
    avoid: [
      "Long or alphanumeric tokens: use a single Input",
      "Passwords: use a password Input",
    ],
    keys: [
      ["0–9", "Fill and advance"],
      ["Backspace", "Clear and go back"],
      ["← →", "Move between boxes"],
      ["Ctrl/⌘ + V", "Paste the whole code"],
    ],
    demos: ["Verify email", "Two-factor sign-in"],
  },
];
