/// <reference types="node" />
// Runs on every page's <head> (clarusjs transformHead hook). Google Tag Manager (inspo container):
// fragment navigation keeps the head, so it loads once per full page load. Set NO_ANALYTICS=1 to leave it out
// (test builds that shouldn't depend on the network or count as visits).
const gtm = `<script async src="https://www.googletagmanager.com/gtm.js?id=GTM-TMK9VLL2"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
</script>`;

export function transformHead(head: string): string {
  return `${head}<meta name="generator" content="clarusjs">${process.env.NO_ANALYTICS ? "" : gtm}`;
}
