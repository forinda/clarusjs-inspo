// Demo data for the footer gallery section (src/components): the copy, lists and numbers its variants show.
import { pic } from "~/lib/img.ts";

export const shopCols = [
  {
    title: "Shop",
    links: [
      "New arrivals",
      "Bestsellers",
      "Bags",
      "Home",
      "Gift cards",
      "Sale",
    ],
  },
  {
    title: "Help",
    links: [
      "Track an order",
      "Shipping",
      "Returns",
      "Size guide",
      "Contact us",
    ],
  },
  {
    title: "Company",
    links: ["Our story", "Stores", "Sustainability", "Careers", "Press"],
  },
];

export const pay = ["Visa", "Card", "Bank", "Wallet", "Pay later"];

export const social = [1, 2, 3, 4, 5, 6].map((i) =>
  pic(`footer-social-${i}`, 320, 320),
);

export const cols = [
  {
    title: "Product",
    links: ["Dashboards", "Funnels", "Retention", "Pricing"],
  },
  { title: "Company", links: ["About", "Customers", "Careers", "Blog"] },
  { title: "Resources", links: ["Docs", "Guides", "API", "Status"] },
];
