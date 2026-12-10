# Editor demos on @clarusjs/editor: plan (parked)

Status: parked until the current backlog is done. This branch only adds the dependency; no demo is rebuilt yet.
No package issues, epics or PRs have been filed.

## Dependencies added (this branch)

- `@clarusjs/editor@^0.1.8` (pnpm also added it and `@clarusjs/ui-primitives@0.4.4` to `minimumReleaseAgeExclude` in `pnpm-workspace.yaml`).
- ProseMirror modules pinned to the exact versions the package resolves, so there is one instance of each:
  `prosemirror-state@1.4.4`, `prosemirror-view@1.44.2`, `prosemirror-model@1.25.13`, `prosemirror-inputrules@1.7.0`,
  `prosemirror-commands@1.7.2`, plus `prosemirror-schema-list@^1.6.1` for list commands. The site needs them to write
  plugins, decorations and node views, because the package doesn't re-export ProseMirror (gap G1).
- `clarusjs check` printed "No errors." after the install. No library tag clash: package components are only added
  to templates when listed in `components.libraries`; without that, use `@import editorField from '@clarusjs/editor/components/field.tscl'`.

## Capability map (0.1.8, source: kview/packages/editor)

- **Core** `createEditor({ element, extensions, format: 'json'|'html', value | text+caret, editable, label, onSend,
  enterSends, maxLength, onFiles })` returns `value` (signal), `length`, `over`, `state` (signal of EditorState),
  `run(name, ...args)`, `can()`, `active(name)`, `addPlugin(spec)` (prepends a plugin at runtime, returns remove),
  `focus/clear/send/destroy`, `view`, `schema`. Enter sends (IME-safe), Shift+Enter is a hard break, Mod-Enter sends.
  Paste or drop of files goes to `onFiles`.
- **Extensions** are plain objects: `nodes`, `marks` (with a DOM-free `render` spec, sanitised by `safeSpec`),
  `commands(schema)`, `keys`, `inputRules`, `plugins`, `requires`, `conflicts`. `buildSchema()`, `defineExtension()`.
- **Built-ins:** `base` (doc, paragraph, text, hard_break), `bold`, `italic`, `code`, `link` (URL-checked; `link(href)`,
  `unlink()`), `codeBlock`, `mention` ({id,label} atom), `markdownShortcuts` (** * _ ` ```), `history`,
  `placeholder(text)` (data-empty/data-placeholder attributes only; CSS comes from @clarusjs/ui), and `composerExtensions()`.
  No headings, lists, blockquote, strike, hr, images or tasks.
- **Behaviours** (for `[use]`): `editor` + `editorOf`, `toolbar` (buttons with `data-command`, aria-pressed and
  disabled, roving focus; link uses `prompt()`), `suggestion` (char `'@'|'/'|':'`, debounced and aborted search,
  cache, combobox ARIA, positioned with ui-primitives `position()`; options render as text only), `content` (renders a
  value through the schema), `onEditor(id, wire)` registry.
- **Parts** (`.tscl`, prefix `editor`): `field` (a textarea with no JS, then the editor; fixed to
  `composerExtensions`), `toolbar`, `tool`, `suggestions`, `count`, `send`, `files` (a 📎 button).
- **Server** (`@clarusjs/editor/server`): `validate(value, extensions, { format, maxLength })`, `renderHTML()`,
  `length()`; over linkedom, no view code. `plainText()` handles json, html and text.
- **Emoji:** `loadEmoji()`, `searchEmoji()` (GitHub shortcodes, lazy chunk).

## Gaps found so far (to confirm while building; none filed)

1. **G1, extension API:** no re-export of ProseMirror (`Plugin`, `Decoration`, `NodeSelection`…). Apps must add
   prosemirror-* themselves, pinned to the package's versions, or risk two copies of the model.
2. **G2, extension API:** `Extension` has no `nodeViews`. The workaround is a plugin with `props.nodeViews`
   (todo checkbox, toggle chevron, callout emoji).
3. **G3, extension API:** `active(name)` can't be extended. It only knows marks and node type names, not attributes
   (heading level) or custom states, so a toolbar has to compute pressed state itself.
4. **G4, extension API:** no runtime `setEditable()`; `editable` is fixed at creation. The workaround is
   `addPlugin({ props: { editable: () => false } })` while an AI diff streams.
5. **G5, missing blocks:** no headings, lists, blockquote, strike, hr, image or task extensions for a rich-text or
   block editor (lists need prosemirror-schema-list).
6. **G6, suggestions:** `char` is typed `'@'|'/'|':'`, so `#` tags and `{{` variables don't type-check (the runtime
   regex would accept `#`).
7. **G7, suggestions:** options are `textContent` only, so there are no avatars, icons or hints. The workaround
   enriches the `li`s with a MutationObserver, or uses `char` as a glyph.
8. **G8, suggestions:** no ghost-text or inline-diff primitive (decorations plus Tab/Esc keymap). Both are needed for
   AI editors.
9. **G9, toolbar:** `toolbar()` runs zero-argument `data-command` only (no args, e.g. heading level), link is
   `prompt()` with no hook, and there's no overflow ("More") or bubble menu support.
10. **G10, parts:** `<editor-field>` is fixed to `composerExtensions()`. Islands can't take functions as props, so
    there's no way to give it custom extensions (tags, variables). It needs a named-extension registry or a similar
    design.
11. **G11, content I/O:** no Markdown serializer (Markdown output for the rich and block demos).
12. **G12, composer:** `<editor-files>` is an emoji button with no icon slot. Send/stop/regenerate states, voice and
    presence are all the app's to build. Enter while in a list item sends rather than splitting the item, unless a
    plugin is added in front.
13. **G13, styling and docs:** the placeholder and suggestion lists rely on @clarusjs/ui CSS. Without it you have to
    reverse-engineer the `data-part` hooks. The docs have no extension recipe for plugins, decorations or node views.

## Proposed epics (not filed; follow repo convention: label `epic`, title `epic: …`, task list `- [ ] 1. #N …`)

- **epic: editor extension API:** G1, G2, G3, G4, G5.
- **epic: editor suggestions and AI primitives:** G6, G7, G8.
- **epic: editor toolbar and menus:** G9 (args, link hook, overflow, bubble).
- **epic: editor content I/O and parts:** G10, G11.
- **epic: editor composer and styling:** G12, G13.

Child issues use the `editor: …` title style (e.g. #1035) and the labels `enhancement` / `bug` / `documentation`, with
`dx` and `needs design` where relevant. Each needs a use case, friction with a code pointer, an API sketch and
acceptance criteria.

## Rebuild plan per demo (not started)

- Rename the site's `editor-*.tscl` to `kit-*` and delete `lib/editor/{editor,rules,serialize}.ts`. Keep the
  provider, attachments, voice, overflow and diff modules.
- `lib/editor/kit.ts`: extensions for headings, lists, quote, strike, hr, todo, toggle, callout, image, tag and
  variable; `toMarkdown`; ghost and diff plugins via `addPlugin` and decorations; drag handle via NodeSelection plus
  `view.dragging`.
- **Rich:** `editor` behaviour with format html, the overflow toolbar on `ed.state`, a bubble menu, `suggestion('/')`.
- **Agentic:** `suggestion('@')` + mention, `suggestion('/')` for AI actions, a ghost plugin, a diff decoration, and
  read-only via plugin.
- **Chat:** `<editor-field>` imported from the package, `onEditor` for dictation, and our attachments, send/stop and
  presence.
- **Template:** a `variable` atom with an input rule `{{name}}`.
- **Blocks:** node views (todo, toggle, callout), a handle plugin, `suggestion('/')`.
- **Slack:** extensions plus `suggestion` for `@`, `#` and `:`, an Enter-in-list plugin, and `content()` for posted
  messages.
