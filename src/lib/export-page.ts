import { fontsHref } from "./type.ts";

// Turn the live preview into a standalone HTML file: the page markup with its theme
// variables inline, plus the stylesheet rules the app has loaded (Tailwind + primitives).
export function pageHtml(preview: Element, title = "Page"): string {
  const page = preview.cloneNode(true) as Element;
  page.className = "theme"; // drop the preview frame (border, radius, shadow)

  // Framework bookkeeping: hydration markers and data-cl-* attributes.
  const walker = document.createTreeWalker(page, NodeFilter.SHOW_COMMENT);
  const comments: Node[] = [];
  while (walker.nextNode()) comments.push(walker.currentNode);
  comments.forEach((c) => c.parentNode?.removeChild(c));
  for (const el of [page, ...page.querySelectorAll("*")]) {
    for (const a of [...el.attributes]) if (a.name.startsWith("data-cl")) el.removeAttribute(a.name);
  }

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
${page.outerHTML}
</body>
</html>
`;
}

export function download(name: string, text: string, type = "text/html") {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const a = Object.assign(document.createElement("a"), { href: url, download: name });
  a.click();
  URL.revokeObjectURL(url);
}
