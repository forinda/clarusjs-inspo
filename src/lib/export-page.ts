import { fontsHref } from "./type.ts";

/** A rendered preview's markup without framework bookkeeping (hydration comments, data-cl-* attributes). */
export function cleanMarkup(preview: Element): string {
  const page = preview.cloneNode(true) as Element;
  page.className = "theme"; // drop the preview frame (border, radius, shadow)
  page.removeAttribute("style"); // theme tokens travel separately (CSS variables)
  const walker = document.createTreeWalker(page, NodeFilter.SHOW_COMMENT);
  const comments: Node[] = [];
  while (walker.nextNode()) comments.push(walker.currentNode);
  comments.forEach((c) => c.parentNode?.removeChild(c));
  for (const el of [page, ...page.querySelectorAll("*")]) {
    for (const a of [...el.attributes])
      if (a.name.startsWith("data-cl")) el.removeAttribute(a.name);
  }
  // Heroes render their headline as <h2 data-page-title> so the site's own pages keep one h1 each; an exported
  // page is the real page, so its headline becomes the h1 again.
  for (const el of [...page.querySelectorAll("[data-page-title]")]) {
    const h1 = document.createElement("h1");
    for (const a of [...el.attributes])
      if (a.name !== "data-page-title") h1.setAttribute(a.name, a.value);
    h1.append(...el.childNodes);
    el.replaceWith(h1);
  }
  return page.outerHTML;
}

/** Markup for an agent brief: island wrappers unwrapped, framework class markers and blank lines dropped. */
export function agentMarkup(preview: Element): string {
  const box = document.createElement("div");
  box.innerHTML = cleanMarkup(preview);
  for (const island of [...box.querySelectorAll("cl-island")])
    island.replaceWith(...island.childNodes);
  return box.innerHTML
    .replace(/ ?\bcl-c-[\w-]+/g, "")
    .replace(/ class=""/g, "")
    .replace(/\n\s*\n/g, "\n");
}

// Turn the live preview into a standalone HTML file: the page markup with its theme
// variables inline, plus the stylesheet rules the app has loaded (Tailwind + primitives).
export function pageHtml(preview: Element, title = "Page"): string {
  const style = preview.getAttribute("style") ?? "";
  const markup = cleanMarkup(preview).replace(
    'class="theme"',
    `class="theme" style="${style.replace(/"/g, "&quot;")}"`,
  );

  // ponytail: ships every loaded rule (~tens of KB), not just the ones the page uses; prune if size matters.
  const css = [...document.styleSheets]
    .flatMap((sheet) => {
      try {
        return [...sheet.cssRules].map((r) => r.cssText);
      } catch {
        return []; // cross-origin sheet
      }
    })
    .join("\n");

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${fontsHref.replace(/&/g, "&amp;")}">
<style>
${css}
body { margin: 0; }
</style>
</head>
<body>
${markup}
</body>
</html>
`;
}

export function download(name: string, text: string, type = "text/html") {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const a = Object.assign(document.createElement("a"), {
    href: url,
    download: name,
  });
  a.click();
  URL.revokeObjectURL(url);
}
