import type { Prim } from "./types.ts";

export const pickers: Prim[] = [
  {
    id: "select",
    ui: "https://ui.clarusjs.com/components/select/",
    name: "Select",
    group: "pickers",
    summary:
      "A button that opens a list of fixed options and shows the one chosen.",
    uses: [
      "Choosing a deploy region in a project settings form",
      "Rows per page in a table footer",
      "Ticket priority or status where the options are known and few",
      "Sorting a list (Newest, Oldest, Most popular)",
    ],
    avoid: [
      "2–5 options that should all be visible: use RadioGroup or SegmentedControl",
      "More than ~15 options people know by name: use Combobox so they can type",
      "Several values at once: use a multi-select or CheckboxGroup",
    ],
    keys: [
      ["Enter / Space / ↓", "Open the list"],
      ["↑ ↓", "Move the highlight"],
      ["Enter", "Choose and close"],
      ["Esc", "Close without changing"],
      ["A–Z", "Jump to the next option starting with that letter"],
    ],
    demos: ["Deploy region", "Rows per page", "Required field"],
  },
  {
    id: "combobox",
    ui: "https://ui.clarusjs.com/components/combobox/",
    name: "Combobox",
    group: "pickers",
    summary:
      "A text input that filters a list as you type; the value must be one of the options.",
    uses: [
      "Assigning a ticket to one teammate out of dozens",
      "Picking a timezone or country from a long list",
      "Choosing a customer account on an invoice",
      "Linking a task to an existing project",
    ],
    avoid: [
      "Under ~10 options: use Select",
      "Any typed text is a valid answer: use Autocomplete",
      "Several values: use a multi-select with chips",
    ],
    keys: [
      ["Type", "Filter the options"],
      ["↑ ↓", "Move the highlight"],
      ["Enter", "Choose the highlighted option"],
      ["Esc", "Close and restore the last value"],
    ],
    demos: ["Assign a teammate", "Timezone"],
  },
  {
    id: "autocomplete",
    ui: "https://ui.clarusjs.com/components/autocomplete/",
    name: "Autocomplete",
    group: "pickers",
    summary:
      "A free text input that suggests completions; whatever you type is still allowed.",
    uses: [
      "A site search box with recent and popular queries",
      "A shipping city field that suggests known cities but accepts new ones",
      "Completing the domain of an email address",
      "Tag or label names where new ones are fine",
    ],
    avoid: [
      "The value must be one of the options: use Combobox",
      "Fewer than ~10 fixed options: use Select",
    ],
    keys: [
      ["Type", "Show matching suggestions"],
      ["↑ ↓", "Move through suggestions"],
      ["Enter", "Use the highlighted suggestion, or the typed text"],
      ["Esc", "Close suggestions, keep the text"],
    ],
    demos: ["Site search", "Shipping city", "Email address"],
  },
  {
    id: "calendar",
    ui: "https://ui.clarusjs.com/components/calendar/",
    name: "Calendar",
    group: "pickers",
    summary:
      "A month grid for choosing one date, with unavailable days shown as disabled.",
    uses: [
      "Booking an appointment on an open weekday",
      "Choosing a delivery day inside a shipping window",
      "Picking a day to view in a schedule or log",
    ],
    avoid: [
      "Dates people already know, like a birthday: use DateField",
      "A start and an end: use RangeCalendar",
      "Inside a form row with little space: use DatePicker",
    ],
    keys: [
      ["← → ↑ ↓", "Move one day / one week"],
      ["PageUp / PageDown", "Previous / next month"],
      ["Home / End", "Start / end of the week"],
      ["Enter / Space", "Choose the focused day"],
    ],
    demos: ["Book an appointment", "Delivery day"],
  },
  {
    id: "range-calendar",
    ui: "https://ui.clarusjs.com/components/calendar/",
    name: "RangeCalendar",
    group: "pickers",
    summary:
      "A month grid for choosing a start and an end date, with the band between them.",
    uses: [
      "Check-in and check-out for a stay",
      "A custom date range for a report",
      "Out-of-office or leave dates",
    ],
    avoid: [
      "One date: use Calendar",
      "Common ranges only (Last 7 days, This month): use Select with presets",
    ],
    keys: [
      ["← → ↑ ↓", "Move one day / one week"],
      ["PageUp / PageDown", "Previous / next month"],
      ["Enter / Space", "Set the start, then the end"],
    ],
    demos: ["Hotel stay", "Report range"],
  },
  {
    id: "date-field",
    ui: "https://ui.clarusjs.com/components/date-field/",
    name: "DateField",
    group: "pickers",
    summary: "A typed date input split into month, day and year segments.",
    uses: [
      "Date of birth at sign-up",
      "A card or document expiry date",
      "Any date the person already knows and would rather type than browse",
    ],
    avoid: [
      "People need to see the weekday or what is free: use Calendar or DatePicker",
      "Only month and year matter: use two Selects",
    ],
    keys: [
      ["0–9", "Type the segment; moves on when full"],
      ["↑ ↓", "Increase / decrease the focused segment (wraps)"],
      ["PageUp PageDown", "Step the segment by ten"],
      ["Home End", "Lowest / highest value of the segment"],
      ["← →", "Move between segments"],
      ["Backspace", "Clear the segment"],
    ],
    demos: ["Date of birth", "Document expiry"],
  },
  {
    id: "date-picker",
    ui: "https://ui.clarusjs.com/components/date-picker/",
    name: "DatePicker",
    group: "pickers",
    summary: "A DateField with a button that opens a Calendar in a popover.",
    uses: [
      "Scheduling a post or a send time",
      "A due date in a task form",
      "Filtering a list from a given date",
    ],
    avoid: [
      "Birthdays and other far-away known dates: use DateField alone",
      "Choosing a date is the main task of the screen: show the Calendar inline",
    ],
    keys: [
      ["0–9 / ↑ ↓", "Edit the field as in DateField"],
      ["Enter / Space on the button", "Open the calendar"],
      ["← → ↑ ↓ / Enter", "Move and choose in the calendar"],
      ["Esc", "Close the calendar"],
    ],
    demos: ["Schedule a post", "Task due date"],
  },
  {
    id: "slider",
    ui: "https://ui.clarusjs.com/components/slider/",
    name: "Slider",
    group: "pickers",
    summary:
      "A handle on a track for choosing a value, or two handles for a range.",
    uses: [
      "Volume, brightness and other settings where the feel matters more than the number",
      "A price range filter in a shop",
      "Choosing a plan size in fixed steps (seats, storage)",
    ],
    avoid: [
      "An exact number matters: use a NumberField (or pair the slider with one)",
      "Under 5 discrete choices: use SegmentedControl",
    ],
    keys: [
      ["← → / ↑ ↓", "One step"],
      ["PageUp / PageDown", "A big step"],
      ["Home / End", "Minimum / maximum"],
    ],
    demos: ["Sound settings", "Price filter", "Plan size"],
  },
  {
    id: "file-drop",
    ui: "https://ui.clarusjs.com/components/file-upload/",
    name: "FileDrop",
    group: "pickers",
    summary:
      "A drop zone for files that also opens the file browser, with a list of uploads.",
    uses: [
      "Attachments on a support ticket or message",
      "Importing a CSV of contacts",
      "Uploading documents during onboarding",
    ],
    avoid: [
      "A single small file in a dense form: a plain file input button is enough",
      "A profile photo: use an avatar picker with crop",
    ],
    keys: [
      ["Tab", "Focus the drop zone"],
      ["Enter / Space", "Open the file browser"],
    ],
    demos: ["Ticket attachments", "Import a CSV"],
  },
  {
    id: "list-navigation",
    name: "ListNavigation",
    group: "pickers",
    summary:
      "A list with one active row you move with the keyboard and open with Enter.",
    uses: [
      "An email or support inbox",
      "A file or document list",
      "Search results you scan and open",
    ],
    avoid: [
      "Rows with several actions or columns: use a data table with row focus",
      "Choosing a form value: use Select or a listbox",
    ],
    keys: [
      ["↑ ↓", "Previous / next row"],
      ["Home / End", "First / last row"],
      ["A–Z", "Jump to the next row starting with that letter"],
      ["Enter", "Open the active row"],
    ],
    demos: ["Inbox", "Files"],
  },
];
