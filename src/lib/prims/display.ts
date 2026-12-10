import type { Prim } from "./types.ts";

const g = "display" as const;

export const display: Prim[] = [
  {
    id: "accordion",
    ui: "https://ui.clarusjs.com/components/accordion/",
    name: "Accordion",
    group: g,
    summary: "A stack of headings that each show or hide a section of content.",
    uses: [
      "FAQ on a pricing or support page",
      "Grouped settings where only a few sections matter at a time",
      "Product details: shipping, returns, materials",
      "Filter groups in a search sidebar",
    ],
    avoid: [
      "Content people need to compare side by side: use Tabs or a table",
      "A single show/hide toggle: use Collapsible",
      "Short pages with 2–3 sections: just show everything",
    ],
    keys: [
      ["Enter / Space", "Open or close the focused section"],
      ["↑ ↓", "Move between section headings"],
      ["Home / End", "First / last heading"],
    ],
    demos: ["FAQ (one open)", "Settings (several open)"],
  },
  {
    id: "collapsible",
    ui: "https://ui.clarusjs.com/components/collapsible/",
    name: "Collapsible",
    group: g,
    summary: "One trigger that shows or hides one region.",
    uses: [
      '"Show 3 more replies" in a comment thread',
      "Collapsing a sidebar section (Projects, Favourites)",
      "Advanced options under a form",
      'Long description truncated with "Read more"',
    ],
    avoid: [
      "Several related sections: use Accordion",
      "Content that floats over the page: use Popover",
    ],
    keys: [["Enter / Space", "Toggle the region"]],
    demos: ["More replies", "Sidebar section"],
  },
  {
    id: "tabs",
    ui: "https://ui.clarusjs.com/components/tabs/",
    name: "Tabs",
    group: g,
    summary:
      "Switch between sibling panels of one view, one visible at a time.",
    uses: [
      "Project page: Overview, Activity, Settings",
      "Billing period switch on a pricing table",
      "Code sample in several languages",
      "Profile sections in a dashboard",
    ],
    avoid: [
      "Steps that must happen in order: use a stepper",
      "Changing the page or URL: use NavigationLinks",
      "Content people compare across panels: show it together",
    ],
    keys: [
      ["← →", "Move to and select the previous / next tab"],
      ["Home / End", "First / last tab"],
      ["Tab", "Move into the panel"],
    ],
    demos: ["Underline: project page", "Pill: billing period"],
  },
  {
    id: "menubar",
    ui: "https://ui.clarusjs.com/components/menubar/",
    name: "Menubar",
    group: g,
    summary:
      "A persistent row of menus, as in a desktop app: File, Edit, View.",
    uses: [
      "Document or spreadsheet editor",
      "Design tools with many commands",
      "Web-based IDE or mail client",
    ],
    avoid: [
      "Site navigation: use NavigationMenu or NavigationLinks",
      "Fewer than ~8 commands: use a Toolbar or one dropdown menu",
    ],
    keys: [
      ["← →", "Move between menus (switches the open menu)"],
      ["↓ / Enter / Space", "Open the menu, focus its first item"],
      ["↑ ↓", "Move between items"],
      ["Esc", "Close and return focus to the menu title"],
    ],
    demos: ["Document editor", "Mail app (checkable items)"],
  },
  {
    id: "navigation-links",
    name: "NavigationLinks",
    group: g,
    summary: "A list of links with the current page marked (aria-current).",
    uses: [
      "Top navigation in an app header",
      "Docs or settings sidebar",
      "Section links in a footer",
    ],
    avoid: [
      "Switching panels without changing the URL: use Tabs",
      "Many grouped destinations: use NavigationMenu",
    ],
    keys: [["Tab", "Move between links (native links, no arrow keys)"]],
    demos: ["Header (horizontal)", "Docs sidebar (vertical)"],
  },
  {
    id: "navigation-menu",
    ui: "https://ui.clarusjs.com/components/nav-menu/",
    name: "NavigationMenu",
    group: g,
    summary: "Site header whose items open larger panels of grouped links.",
    uses: [
      "Marketing site with Products / Solutions / Resources",
      "Store header with category mega-menus",
      "Docs portal with many products",
    ],
    avoid: [
      "Under ~6 destinations: use NavigationLinks",
      "App commands (not links): use Menubar or a dropdown menu",
    ],
    keys: [
      ["Enter / Space", "Open the panel"],
      ["Tab", "Move into and through the panel's links"],
      ["Esc", "Close and return to the trigger"],
    ],
    demos: ["Mega menu (hover + click)", "Click to open (touch-friendly)"],
  },
  {
    id: "toolbar",
    ui: "https://ui.clarusjs.com/components/toolbar/",
    name: "Toolbar",
    group: g,
    summary: "A group of controls with one tab stop; arrows move inside it.",
    uses: [
      "Text-editor formatting bar",
      "Bulk actions above a table",
      "Canvas tools in a drawing app",
    ],
    avoid: [
      "Just 1–2 buttons: plain buttons",
      "Navigation between pages: use NavigationLinks",
    ],
    keys: [
      ["← →", "Move between controls"],
      ["Home / End", "First / last control"],
      ["Space / Enter", "Press the focused control"],
    ],
    demos: ["Text formatting", "Table bulk actions"],
  },
  {
    id: "avatar",
    ui: "https://ui.clarusjs.com/components/avatar/",
    name: "Avatar",
    group: g,
    summary:
      "A person's photo, with initials when there is no photo or it fails to load.",
    uses: [
      "Account button in an app header",
      "Comment authors and assignees",
      '"Who\'s here" presence group with +N overflow',
    ],
    avoid: [
      "Brand or company logos: use a logo tile",
      "Decorative people photos: use a regular image",
    ],
    keys: [],
    demos: ["Sizes and status", "Stacked group +N", "Image fallback"],
  },
  {
    id: "meter",
    ui: "https://ui.clarusjs.com/components/meter/",
    name: "Meter",
    group: g,
    summary:
      "A static measurement in a known range, coloured by low/high/optimum thresholds.",
    uses: [
      "Storage or seat usage on a plan",
      "Password strength",
      "Disk, CPU or quota health",
    ],
    avoid: [
      "Task completion over time: use Progress",
      "A value people set: use a slider",
    ],
    keys: [],
    demos: ["Storage used", "Password strength", "Server health"],
  },
  {
    id: "progress",
    ui: "https://ui.clarusjs.com/components/progress/",
    name: "Progress",
    group: g,
    summary: "How far a task has got; indeterminate when the end is unknown.",
    uses: [
      "File uploads",
      "Multi-step import or setup",
      "Generating a report or export",
    ],
    avoid: [
      "Static amounts (storage, strength): use Meter",
      "Short waits under ~1s: show nothing or a spinner",
    ],
    keys: [],
    demos: ["File upload", "Import steps", "Indeterminate"],
  },
  {
    id: "scroll-area",
    ui: "https://ui.clarusjs.com/components/scroll-area/",
    name: "ScrollArea",
    group: g,
    summary:
      "A scrolling region with a thin scrollbar and fading edges showing more content.",
    uses: [
      "Chat or activity list in a fixed-height panel",
      "Horizontal row of tags or filters",
      "Long dropdown lists",
    ],
    avoid: [
      "The whole page: let the page scroll",
      "Content people must see all of: don't hide it in a scroller",
    ],
    keys: [
      ["↑ ↓ / ← →", "Scroll when the area has focus"],
      ["PgUp / PgDn", "Scroll by a page"],
    ],
    demos: ["Chat list", "Tag row (horizontal)"],
  },
  {
    id: "separator",
    ui: "https://ui.clarusjs.com/components/separator/",
    name: "Separator",
    group: g,
    summary:
      "A thin rule dividing content, horizontal or vertical, optionally labelled.",
    uses: [
      '"or" between sign-in methods',
      "Between groups in a menu or toolbar",
      "Between metadata items (date · author · read time)",
    ],
    avoid: [
      "Separating whole sections: use spacing or headings",
      "Every list item: use spacing or zebra rows",
    ],
    keys: [],
    demos: ['Sign-in with "or"', "Vertical in meta and toolbars"],
  },
  {
    id: "direction-provider",
    ui: "https://ui.clarusjs.com/components/direction/",
    name: "DirectionProvider",
    group: g,
    summary:
      "Sets left-to-right or right-to-left for a subtree; logical spacing flips with it.",
    uses: [
      "Arabic, Hebrew, Persian or Urdu interfaces",
      "Mixed-language user content",
      "Testing that layout uses ms-/me-/ps-/pe-, not ml-/mr-",
    ],
    avoid: [
      "Mirroring numbers, media controls, or logos: keep those LTR",
      'Per-element text: use dir="auto" or <bdi> instead',
    ],
    keys: [],
    demos: ["Checkout form", "Breadcrumbs and menu"],
  },
];
