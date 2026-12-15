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

// The section previews (.theme) are full of demo links to "#". Following one would empty the URL's hash, which holds
// a Composer page or the gallery's section, so those clicks go nowhere. Real links are untouched.
const demoLinks = `<script>addEventListener("click",function(e){var a=e.target.closest&&e.target.closest('.theme a[href="#"]');if(a)e.preventDefault()})</script>`;

export function transformHead(head: string): string {
  return `${head}<meta name="generator" content="clarusjs">${demoLinks}${process.env.NO_ANALYTICS ? "" : gtm}`;
}
