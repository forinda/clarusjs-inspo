// Copy text to the clipboard; resolves true only when the write went through (no clipboard, or permission denied,
// resolves false), so a "Copied" state is only shown when it's true.
export const copyText = (text: string): Promise<boolean> =>
  navigator.clipboard
    ? navigator.clipboard.writeText(text).then(
        () => true,
        () => false,
      )
    : Promise.resolve(false);
