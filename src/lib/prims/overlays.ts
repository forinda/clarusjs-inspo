import type { Prim } from "./types.ts";

export const overlays: Prim[] = [
  {
    id: "dialog",
    ui: "https://ui.clarusjs.com/components/dialog/",
    name: "Dialog",
    group: "overlays",
    summary:
      "A modal window that blocks the page until the user finishes or cancels a focused task.",
    uses: [
      "Editing a profile without leaving the page",
      "Inviting teammates by email from a settings screen",
      "Creating a new project with a few required fields",
      "Showing keyboard shortcuts on demand",
    ],
    avoid: [
      "The task is long or needs the page behind it: use a Drawer or a full page",
      "Confirming a destructive action: use AlertDialog",
      "A small, non-blocking choice next to a button: use Popover",
    ],
    keys: [
      ["Tab / ⇧Tab", "Move focus inside the dialog (the page behind is inert)"],
      ["Esc", "Close and return focus to the trigger"],
      ["Enter", "Submit the form"],
    ],
    demos: ["Edit profile", "Invite teammates"],
  },
  {
    id: "alert-dialog",
    ui: "https://ui.clarusjs.com/components/alert-dialog/",
    name: "AlertDialog",
    group: "overlays",
    summary:
      "A modal that interrupts to confirm a destructive or irreversible action.",
    uses: [
      "Deleting a project or workspace",
      "Discarding unsaved changes when leaving an editor",
      "Revoking an API key that live integrations use",
    ],
    avoid: [
      "The action can be undone: do it and show a Toast with Undo",
      "Non-destructive tasks or forms: use Dialog",
    ],
    keys: [
      ["Tab / ⇧Tab", "Move between the actions (the page behind is inert)"],
      ["Esc", "Cancel"],
      ["Enter", "Activate the focused button (Cancel by default)"],
    ],
    demos: ["Delete project", "Discard changes"],
  },
  {
    id: "drawer",
    ui: "https://ui.clarusjs.com/components/sheet/",
    name: "Drawer",
    group: "overlays",
    summary:
      "A panel that slides in from an edge for detail or secondary tasks while keeping context.",
    uses: [
      "Order or ticket details opened from a table row",
      "Filters on a mobile product list (bottom sheet)",
      "A cart or checkout summary",
      "Navigation on small screens",
    ],
    avoid: [
      "A short confirmation: use AlertDialog",
      "Content people compare side by side for long: use a split view",
    ],
    keys: [
      ["Tab / ⇧Tab", "Cycle focus inside the sheet"],
      ["Esc", "Close and return focus to the row"],
    ],
    demos: ["Order details (side)", "Mobile filters (bottom)"],
  },
  {
    id: "popover",
    ui: "https://ui.clarusjs.com/components/popover/",
    name: "Popover",
    group: "overlays",
    summary:
      "A non-modal floating panel anchored to a trigger, holding interactive content.",
    uses: [
      "Share settings next to a Share button",
      "A notifications inbox under a bell icon",
      "Quick filters or a colour picker beside a toolbar button",
    ],
    avoid: [
      "Text-only hints: use Tooltip",
      "A list of commands: use Menu",
      "Blocking tasks with several steps: use Dialog",
    ],
    keys: [
      ["Enter / Space", "Open from the trigger"],
      ["Esc", "Close and return focus to the trigger"],
      ["Tab", "Move through the content; leaving closes it"],
    ],
    demos: ["Share link", "Notifications"],
  },
  {
    id: "positioning",
    name: "Positioning",
    group: "overlays",
    summary:
      "How floating layers place themselves: side, alignment, offset, and flipping away from edges.",
    uses: [
      "Choosing where a tooltip or popover appears relative to its anchor",
      "Keeping a menu inside the viewport near the screen edge",
      "Aligning a dropdown to the start or end of a wide trigger",
    ],
    avoid: [
      "Layers that are not tied to an element (toasts, page banners): use fixed regions",
      "Full-screen tasks: use Dialog or Drawer",
    ],
    keys: [["← ↑ → ↓", "Nudge the focused anchor toward an edge"]],
    demos: ["Side and align", "Collision flip"],
  },
  {
    id: "preview-card",
    ui: "https://ui.clarusjs.com/components/preview-card/",
    name: "PreviewCard",
    group: "overlays",
    summary:
      "A hover or focus card that previews what a link points to before you follow it.",
    uses: [
      "Previewing an external URL in docs or chat",
      "Showing a teammate's profile from an @mention",
      "Peeking at a linked issue's status",
    ],
    avoid: [
      "Touch-first screens (no hover): link to the page or use a Popover on tap",
      "Essential information: put it on the page, previews are optional extras",
    ],
    keys: [
      ["Tab", "Focus the link to open the card"],
      ["Esc", "Close the card"],
    ],
    demos: ["Link in an article", "@mention in chat"],
  },
  {
    id: "tooltip",
    ui: "https://ui.clarusjs.com/components/tooltip/",
    name: "Tooltip",
    group: "overlays",
    summary:
      "A short text label shown on hover or focus, after a delay, describing a control.",
    uses: [
      "Naming icon-only toolbar buttons and their shortcuts",
      "Explaining why a button is disabled",
      "Showing the full text of a truncated label",
    ],
    avoid: [
      "Interactive content (links, buttons): use Popover",
      "Information needed to complete a task: write it on the page",
    ],
    keys: [
      ["Tab", "Focus a control to show its tooltip"],
      ["Esc", "Hide the tooltip"],
    ],
    demos: ["Icon toolbar", "Disabled reason"],
  },
  {
    id: "toast",
    ui: "https://ui.clarusjs.com/components/toast/",
    name: "Toast",
    group: "overlays",
    summary:
      "A brief, non-blocking message in a corner stack that dismisses itself.",
    uses: [
      "Confirming an archive with an Undo action",
      "Reporting a background export finished, with Download",
      "Showing a failed upload with Retry",
    ],
    avoid: [
      "Errors the user must fix: show them inline next to the field",
      "Destructive confirmation: use AlertDialog",
    ],
    keys: [
      ["Tab", "Reach the toast's action"],
      ["Esc", "Dismiss the focused toast"],
    ],
    demos: ["Archive with Undo", "Background export"],
  },
  {
    id: "menu",
    ui: "https://ui.clarusjs.com/components/menu/",
    name: "Menu",
    group: "overlays",
    summary:
      "A list of commands under a button, with groups, shortcuts, submenus and checkable items.",
    uses: [
      "An app's Edit menu with shortcuts",
      "Row actions behind a ⋯ button in a table",
      "View options with checkbox and radio items",
    ],
    avoid: [
      "Choosing a value for a form field: use Select",
      "Searching many commands: use a command palette",
      "Two or three actions: show them as buttons",
    ],
    keys: [
      ["Enter / Space / ↓", "Open from the button"],
      ["↑ ↓", "Move between items"],
      ["Home / End", "First / last item"],
      ["→ / ←", "Open / close a submenu"],
      ["A–Z", "Jump to the item starting with that letter"],
      ["Esc", "Close and return focus to the button"],
    ],
    demos: ["Edit menu", "Row actions"],
  },
  {
    id: "context-menu",
    ui: "https://ui.clarusjs.com/components/context-menu/",
    name: "ContextMenu",
    group: "overlays",
    summary:
      "A menu opened by right-click (or Shift+F10) at the pointer, with actions for the thing under it.",
    uses: [
      "Actions for a file in a file browser",
      "Arranging shapes on a design canvas",
      "Power-user shortcuts in a list that also has visible buttons",
    ],
    avoid: [
      "The only way to reach an action: also offer a visible Menu or button",
      "Touch devices: use a long-press or a ⋯ Menu",
    ],
    keys: [
      ["⇧F10 / Menu key", "Open for the focused item"],
      ["↑ ↓", "Move between items"],
      ["Enter", "Run the item"],
      ["Esc", "Close"],
    ],
    demos: ["Files", "Canvas"],
  },
  {
    id: "dismissal",
    name: "Dismissal",
    group: "overlays",
    summary:
      "The shared rules for closing layers: Esc, outside click, and focus leaving; nested layers close one at a time.",
    uses: [
      "Making every popover, menu and dialog close the same way",
      "A popover opened from inside a dialog: Esc closes only the popover",
      "Deciding which layers ignore outside clicks (modal forms)",
    ],
    avoid: [
      "Unsaved input inside the layer: confirm first with AlertDialog instead of closing on outside click",
    ],
    keys: [
      ["Esc", "Close the topmost layer only"],
      ["Tab", "Moving focus out closes a non-modal layer"],
    ],
    demos: ["One layer", "Nested layers"],
  },
];

// ── Small DOM helpers shared by the prim-overlays-* demos ──────────────────
const FOCUSABLE =
  'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';
export const focusables = (root: Element) =>
  [...root.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(
    (el) => !el.closest("[inert]"),
  );

/** [use] on a layer: focus its [data-autofocus] element, else the first focusable. */
export const focusIn = (el: HTMLElement) =>
  requestAnimationFrame(() =>
    (
      el.querySelector<HTMLElement>("[data-autofocus]") ?? focusables(el)[0]
    )?.focus(),
  );

/** (keydown) on a modal: keep Tab inside the nearest [aria-modal=true]. */
export function trapTab(e: KeyboardEvent) {
  if (e.key !== "Tab") return;
  const box = (e.target as HTMLElement).closest<HTMLElement>(
    '[aria-modal="true"]',
  );
  if (!box) return;
  const f = focusables(box);
  const i = f.indexOf(document.activeElement as HTMLElement);
  if (e.shiftKey && i <= 0) {
    e.preventDefault();
    f[f.length - 1]?.focus();
  } else if (!e.shiftKey && i === f.length - 1) {
    e.preventDefault();
    f[0]?.focus();
  }
}

/** (keydown) on a [role=menu]: ↑↓ Home End and typeahead over its own items. Returns true when handled. */
export function roveMenu(e: KeyboardEvent): boolean {
  const menu = (e.target as HTMLElement).closest<HTMLElement>("[role=menu]");
  if (!menu) return false;
  const items = [
    ...menu.querySelectorAll<HTMLElement>("[role^=menuitem]"),
  ].filter(
    (el) =>
      el.closest("[role=menu]") === menu &&
      el.getAttribute("aria-disabled") !== "true",
  );
  const n = items.length;
  const i = items.indexOf(document.activeElement as HTMLElement);
  let to = -1;
  if (e.key === "ArrowDown") to = (i + 1) % n;
  else if (e.key === "ArrowUp") to = (i - 1 + n) % n;
  else if (e.key === "Home") to = 0;
  else if (e.key === "End") to = n - 1;
  else if (e.key.length === 1 && /\S/.test(e.key) && !e.metaKey && !e.ctrlKey) {
    const k = e.key.toLowerCase();
    const order = [...items.slice(i + 1), ...items.slice(0, i + 1)];
    to = items.indexOf(
      order.find((el) => el.textContent!.trim().toLowerCase().startsWith(k))!,
    );
  }
  if (to < 0) return false;
  e.preventDefault();
  items[to]?.focus();
  return true;
}

/**
 * [use] on a non-modal layer: calls close() on a pointerdown or focus outside the layer's parent
 * (the parent wraps the trigger too, so clicking the trigger toggles instead of close-then-reopen).
 * `self`: only the layer counts as inside (context menus, whose parent is the whole area).
 */
export const dismissable =
  (close: (why: string) => void, self = false) =>
  (el: HTMLElement) => {
    const scope = self ? el : el.parentElement!;
    const down = (e: Event) =>
      !scope.contains(e.target as Node) && close("outside click");
    const focus = (e: Event) =>
      !scope.contains(e.target as Node) && close("focus left");
    document.addEventListener("pointerdown", down, true);
    document.addEventListener("focusin", focus);
    return () => {
      document.removeEventListener("pointerdown", down, true);
      document.removeEventListener("focusin", focus);
    };
  };
