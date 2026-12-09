// Editor kit entry: contenteditable core, input rules, serialisers, AI provider contract + mock,
// voice and attachment helpers. Framework-free; the editor-*.tscl components are one UI on top.
export { createEditor, ZW, type Editor, type EditorOptions } from "./editor.ts";
export {
  matchBlock,
  matchInline,
  matchTrigger,
  type BlockTag,
  type MarkTag,
} from "./rules.ts";
export { toHtml, toMarkdown, plainText } from "./serialize.ts";
export { wordDiff, type DiffPart } from "./diff.ts";
export {
  actions,
  mockProvider,
  stream,
  type AiAction,
  type ChatMessage,
  type ChatOptions,
  type EditorProvider,
} from "./provider.ts";
export {
  canDictate,
  canRecord,
  dictate,
  record,
  voiceMessage,
  type VoiceError,
} from "./voice.ts";
export {
  toAttachment,
  filesFrom,
  tickUploads,
  uploading,
  release,
  fmtSize,
  kindOf,
  type Attachment,
} from "./attachments.ts";
export { fitCount, watchOverflow } from "./overflow.ts";
