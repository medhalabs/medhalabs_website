export const SITE = "https://medhalabs.in";

export type RouteInfo = {
  path: string;
  title: string;
  description: string;
  /** Name shown in breadcrumbs, for pages below the homepage. */
  crumb?: string;
  hidden?: boolean;
};

export const ROUTES: RouteInfo[] = [
  {
    path: "/",
    title: "Medhā Labs | Software Products and Web Development, Bangalore",
    description:
      "Medhā Labs turns business problems into working products, in any field: trading platforms, school software, GST billing and systems for clients in India and Australia.",
  },
  {
    path: "/ai-for-sheet-metal/",
    crumb: "AI for sheet metal",
    title: "AI That Reads Hand-Drawn Flashing Sketches | Medhā Labs",
    description:
      "We build AI for sheet metal and roofing fabricators. It reads lengths, bends and folds from hand-drawn sketches and fills in your production data.",
  },
  {
    path: "/awf-analytics/",
    crumb: "AWF Analytics",
    title: "Business Dashboards You Can Check | AWF Analytics by Medhā Labs",
    description:
      "Click a figure and see the records behind it. How we built AWF Analytics for an Australian manufacturer, with a working demo and a test of 77 figures.",
  },
  {
    path: "/iswot-adhub/",
    crumb: "iSwot AdHub",
    title: "Run Your Ad Accounts From One Place | iSwot AdHub by Medhā Labs",
    description:
      "How we built iSwot AdHub: one workspace for Facebook, Instagram, WhatsApp, Google and YouTube ads, where nothing spends until you approve it. Try the demo.",
  },
  {
    path: "/ai-development/",
    crumb: "AI development",
    title: "AI Development Company in Bangalore | Medhā Labs",
    description:
      "Computer vision, document reading and plain-English data assistants for businesses in any field. See what we have built in Bengaluru, and how we tested it.",
  },
  {
    path: "/web-development-bangalore/",
    crumb: "Web development",
    title: "Web Development Company in Bangalore | Medhā Labs",
    description:
      "Business websites, product catalogues and custom web apps from a Bengaluru studio. See the sites and products we have already shipped.",
  },
  {
    path: "/privacy/",
    crumb: "Privacy",
    title: "Privacy Policy | Medhā Labs",
    description: "What Medhā Labs collects when you contact us through this website, why, and how to have it removed.",
  },
];

export const NOT_FOUND: RouteInfo = {
  path: "/404",
  title: "Page not found | Medhā Labs",
  description: "This page does not exist.",
  hidden: true,
};

/** Treat /about and /about/ as the same page. */
export const normalisePath = (path: string) =>
  path === "/" || path.endsWith("/") ? path : `${path}/`;
