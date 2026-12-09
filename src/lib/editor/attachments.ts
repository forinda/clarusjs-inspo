// Composer attachments: File -> chip model, paste/drop extraction, simulated upload progress.
export type Attachment = {
  id: number;
  name: string;
  size: number;
  kind: "image" | "doc" | "code" | "audio" | "file";
  /** Object URL for image thumbnails and voice notes; revoke on remove. */
  url?: string;
  progress: number;
  error?: string;
};

let next = 1;
export const kindOf = (name: string, type = ""): Attachment["kind"] =>
  type.startsWith("image/") || /\.(png|jpe?g|gif|webp|avif|svg)$/i.test(name)
    ? "image"
    : type.startsWith("audio/") || /\.(webm|mp3|wav|m4a|ogg)$/i.test(name)
      ? "audio"
      : /\.(pdf|docx?|txt|md|rtf)$/i.test(name)
        ? "doc"
        : /\.(tsx?|jsx?|py|rb|go|rs|java|json|ya?ml|css|html|sh)$/i.test(name)
          ? "code"
          : "file";

export const fmtSize = (n: number) =>
  n >= 1048576
    ? (n / 1048576).toFixed(1) + " MB"
    : Math.max(1, Math.round(n / 1024)) + " KB";

export function toAttachment(
  f: File | Blob,
  name = (f as File).name ?? "file",
  { maxBytes = 10 * 1024 * 1024, block = /\.(exe|bat|cmd|msi|dmg)$/i } = {},
): Attachment {
  const kind = kindOf(name, f.type);
  const error = block.test(name)
    ? "This file type isn't allowed"
    : f.size > maxBytes
      ? `Over the ${fmtSize(maxBytes)} limit`
      : undefined;
  const url =
    !error &&
    (kind === "image" || kind === "audio") &&
    typeof URL !== "undefined"
      ? URL.createObjectURL(f)
      : undefined;
  return { id: next++, name, size: f.size, kind, url, progress: 0, error };
}

/** Files from a paste or drop event (DataTransfer). */
export const filesFrom = (dt: DataTransfer | null | undefined): File[] =>
  dt ? [...dt.files] : [];

// ponytail: simulated upload, a step per tick; a real one reads XMLHttpRequest upload progress
export const tickUploads = (list: Attachment[]) =>
  list.map((a) =>
    a.error || a.progress >= 100
      ? a
      : { ...a, progress: Math.min(100, a.progress + 9 + (a.id % 4) * 5) },
  );

export const uploading = (list: Attachment[]) =>
  list.some((a) => !a.error && a.progress < 100);

export const release = (a: Attachment) => a.url && URL.revokeObjectURL(a.url);
