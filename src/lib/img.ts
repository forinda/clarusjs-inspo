// Placeholder photos from picsum.photos. A seed always returns the same image, so previews stay stable.
// Use with a token background behind it (bg-surface-2) so layout holds while it loads or offline.
export const pic = (seed: string, w: number, h: number, gray = false) =>
  `https://picsum.photos/seed/${encodeURIComponent(seed)}/${w}/${h}${gray ? "?grayscale" : ""}`;
