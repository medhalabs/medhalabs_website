import { createElement, StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App";
import { EMAIL, SOCIALS } from "./content";
import { NOT_FOUND, ROUTES, SITE, type RouteInfo } from "./routes";

export { NOT_FOUND, ROUTES, SITE };

const escape = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const organisation = {
  "@type": "Organization",
  "@id": `${SITE}/#organization`,
  name: "Medhā Labs",
  alternateName: ["Medha Labs", "Medhalabs"],
  url: `${SITE}/`,
  logo: `${SITE}/medhalabs_logo.png`,
  email: EMAIL,
  slogan: "You bring the problem. We ship the product.",
  foundingDate: "2022-02-26",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bengaluru",
    addressRegion: "Karnataka",
    addressCountry: "IN",
  },
  areaServed: ["IN", "AU"],
  sameAs: SOCIALS.map((s) => s.href),
};

const structuredData = (route: RouteInfo) => {
  const graph: object[] = [
    organisation,
    {
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      url: `${SITE}/`,
      name: "Medhā Labs",
      publisher: { "@id": organisation["@id"] },
    },
  ];
  if (route.crumb) {
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: route.crumb, item: SITE + route.path },
      ],
    });
  }
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
};

const head = (route: RouteInfo) => {
  const title = escape(route.title);
  const description = escape(route.description);
  if (route.hidden) {
    return `<title>${title}</title>\n    <meta name="robots" content="noindex" />`;
  }
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${SITE}${route.path}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Medhā Labs" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${SITE}${route.path}" />`,
    `<meta property="og:image" content="${SITE}/og-image.jpg" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="Medhā Labs. You bring the problem. We ship the product." />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<script type="application/ld+json">${structuredData(route)}</script>`,
  ].join("\n    ");
};

export const render = (route: RouteInfo) => ({
  head: head(route),
  html: renderToString(createElement(StrictMode, null, createElement(App, { path: route.path }))),
});
