import adima from "./assets/logos/adima.png";
import advika from "./assets/logos/advika.png";
import awf from "./assets/logos/awf.png";
import billinator from "./assets/logos/billinator.png";
import desalt from "./assets/logos/desalt.png";
import educore from "./assets/logos/educore.png";
import nesara from "./assets/logos/nesara.png";
import newVedha from "./assets/logos/newvedha.jpg";
import purnayi from "./assets/logos/purnayi.png";
import sync from "./assets/logos/sync.png";
import technosys from "./assets/logos/technosys.png";
import encore from "./assets/encoresheetmetallogo.svg";
import venmox from "./assets/venmox_fintech_logo.png";

export const EMAIL = "medhalabs04@gmail.com";

export const SOCIALS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/medhalabs-in" },
  { label: "Instagram", href: "https://www.instagram.com/medhalabs04/" },
  { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61582037759045" },
];

export type Client = { name: string; logo: string; tile: "paper" | "white" | "night" | "full" | "green" };

export const CLIENTS: Client[] = [
  { name: "Encore Sheet Metal", logo: encore, tile: "paper" },
  { name: "Technosys India", logo: technosys, tile: "white" },
  { name: "Venmox Fintech", logo: venmox, tile: "night" },
  { name: "New Vedha", logo: newVedha, tile: "white" },
  { name: "Nesara Organics", logo: nesara, tile: "full" },
  { name: "AWF Sheetmetal", logo: awf, tile: "white" },
  { name: "Adima Cultural Centre", logo: adima, tile: "paper" },
  { name: "Purnayi Organics", logo: purnayi, tile: "green" },
  { name: "Desalt Encore Sheetmetal", logo: desalt, tile: "paper" },
  { name: "Advika Fashion Academy", logo: advika, tile: "paper" },
];

export type Project = { title: string; kind: string; text: string; link?: string };

export const MORE_WORK: Project[] = [
  {
    title: "Technosys India",
    kind: "Website",
    text: "Product catalogue for a Bengaluru machinery manufacturer: 11 category pages with WhatsApp and call enquiries.",
    link: "https://www.technosysindia-bangalore.com/",
  },
  {
    title: "New Vedha",
    kind: "Website",
    text: "Franchise recruitment for a Karnataka education brand, with five learning modules, three plans and consultation booking.",
    link: "https://newvedha.com/",
  },
  {
    title: "Desalt Encore Sheetmetal",
    kind: "Website",
    text: "One site for a Bengaluru company’s fabrication, IT support and customer care, with call and consultation buttons up front.",
    link: "https://www.desalt.co.in/",
  },
  {
    title: "Adima Cultural Centre",
    kind: "Website",
    text: "Cultural programmes, events and heritage initiatives, on a site the centre can run itself.",
    link: "https://adimaculturalcentre.in/",
  },
  {
    title: "Advika Fashion Academy",
    kind: "Website",
    text: "Courses, curriculum and admissions for a fashion design and tailoring academy.",
    link: "https://advikafashion.in/",
  },
  {
    title: "Nesara & Purnayi Organics",
    kind: "Brand, store and marketing",
    text: "Brand identity and marketing for two organic product companies, plus Nesara's website and its upkeep.",
  },
];

export type Service = { title: string; text: string; includes: string[]; href?: string; linkLabel?: string };

export const SERVICES: Service[] = [
  {
    title: "Web apps and the systems behind them",
    text: "Internal tools, customer portals and first versions of new products, built to be extended rather than thrown away.",
    includes: ["React and TypeScript apps", "APIs and integrations", "Cloud backends", "MVPs", "Ongoing development"],
    href: "/web-development-bangalore/",
    linkLabel: "Web development",
  },
  {
    title: "Systems that read, count and answer",
    text: "Software that takes over the retyping and checking, using AI where it earns its place, trained on your documents, photos, video and records.",
    includes: ["Document and drawing reading", "Computer vision", "Ask-your-data assistants"],
    href: "/ai-development/",
    linkLabel: "AI development",
  },
  {
    title: "Websites that bring enquiries",
    text: "Fast, searchable sites with a clear next step, whether that is a call, a WhatsApp message or a form.",
    includes: ["Business websites", "Product catalogues", "Online stores", "SEO"],
    href: "/web-development-bangalore/",
    linkLabel: "Website projects",
  },
  {
    title: "Brand and marketing",
    text: "The name, look and message, then the campaigns that put them in front of the right people.",
    includes: ["Brand strategy", "Content and SEO", "Social and ads", "Analytics"],
  },
];

export type Product = { name: string; icon?: string; text: string; status: string; live: boolean; link?: string };

export const PRODUCTS: Product[] = [
  {
    name: "Billinator",
    icon: billinator,
    text: "Open source GST billing and stock management, with inventory, CRM and automated tax compliance.",
    status: "Live",
    live: true,
    link: "https://www.billinator.in/",
  },
  {
    name: "Medhā Sync",
    icon: sync,
    text: "A shared inbox for customer support, with an AI copilot and two-way Outlook sync.",
    status: "Live",
    live: true,
    link: "https://www.medhasync.in",
  },
  {
    name: "Medhā EduCore",
    icon: educore,
    text: "School management in one place: admissions, students, teachers, attendance and fees.",
    status: "Live",
    live: true,
    link: "https://www.meducore.in/",
  },
  {
    name: "AdMedha",
    text: "Facebook, Instagram, WhatsApp, Google and YouTube ads, managed from one dashboard.",
    status: "In beta",
    live: true,
    link: "https://admedha.com",
  },
];

export const PRINCIPLES = [
  "Understand the business goal before writing features",
  "Simple, maintainable code over clever hacks",
  "Branding that says what the product is worth",
  "Long-term relationships, not one-off projects",
];

export type Milestone = {
  year: string;
  period?: string;
  title: string;
  text: string;
  tags?: string[];
};

export const MILESTONES: Milestone[] = [
  {
    year: "2022",
    period: "26 Feb",
    title: "Medhā Labs is born",
    text:
      "Started as a small studio with zero projects in hand — just a laptop, a name, and the conviction that we could build things people would pay for.",
    tags: ["Day one"],
  },
  {
    year: "2022",
    period: "The first year",
    title: "Learning the craft",
    text:
      "Flyers, visiting cards, brand collateral and WordPress websites. Small jobs, done properly — every one of them taught us how to work with clients.",
    tags: ["Graphic design", "WordPress"],
  },
  {
    year: "2022",
    period: "Year end",
    title: "First real client — Technosys India",
    text:
      "Our first proper engagement: website design plus digital marketing. The moment the studio turned into a business.",
    tags: ["Web design", "Digital marketing"],
  },
  {
    year: "2023",
    period: "Early",
    title: "Nesara Organics goes online",
    text:
      "Built and launched a full e-commerce store, then ran the digital marketing behind it. Our first taste of owning a client's entire online presence.",
    tags: ["E-commerce", "Digital marketing"],
  },
  {
    year: "2023",
    period: "Mid",
    title: "Billinator begins",
    text:
      "We stopped only building for others and started building for ourselves — the first lines of Billinator, our billing platform.",
    tags: ["Product", "Billinator"],
  },
  {
    year: "2023",
    period: "Year end",
    title: "Adima Cultural Centre",
    text:
      "Designed and delivered the Adima Cultural Centre website on WordPress — a brief that was as much about culture as it was about code.",
    tags: ["WordPress"],
  },
  {
    year: "2024",
    period: "Early",
    title: "Billinator, free for our clients",
    text:
      "We handed Billinator to our clients at no cost. Real businesses, real invoices, real feedback — the fastest way to make the product sharp.",
    tags: ["Billinator", "Adoption"],
  },
  {
    year: "2024",
    period: "Mid → year end",
    title: "Medhā Sync takes shape",
    text:
      "Started building Medhā Sync mid-year and finished it before the year closed. Two products in the house now.",
    tags: ["Product", "Medhā Sync"],
  },
  {
    year: "2025",
    period: "The building year",
    title: "Heads down on Medhā Educore",
    text:
      "A year spent building. Medhā Educore was born, and by year end all three applications were live, with AI woven into Billinator.",
    tags: ["Medhā Educore", "3 apps live", "AI"],
  },
  {
    year: "2026",
    period: "Early",
    title: "Advika Fashions",
    text:
      "Designed and shipped the Advika Fashions web presence — back to client work, with a much stronger toolkit behind us.",
    tags: ["Web design"],
  },
  {
    year: "2026",
    period: "Going global",
    title: "Encore Sheet Metal — Australia",
    text:
      "Our first international client. We built an AI Drawing Matcher for their fabrication workflow and took it all the way to production.",
    tags: ["AI", "Australia", "In production"],
  },
  {
    year: "2026",
    period: "Going global",
    title: "AWF Analytics — Australia",
    text:
      "A business-intelligence platform for AWF Sheetmetal, Seymour, Australia. Nine role-based dashboards powered by a daily Airflow ETL, and a read-only AI assistant that answers questions in plain English with every query shown.",
    tags: ["AI", "Analytics", "Australia"],
  },
  {
    year: "2026",
    period: "AI on the move",
    title: "SmartLED Command Center — Bengaluru",
    text:
      "Built for Nivon Technologies: a YOLO model fine-tuned on 128 GB of Indian road data counts real viewers of LED ad vehicles, with a live fleet map, campaign scheduling, and proof-of-performance reports.",
    tags: ["Computer vision", "AI", "Bengaluru"],
  },
  {
    year: "2026",
    period: "AI pipeline",
    title: "iSwot Tech — AI Ad Analytics",
    text:
      "iSwot AdHub, a workspace for iSwot Tech's Facebook, Instagram, WhatsApp, Google and YouTube ads, with plain-English answers about results. It runs on our own AdMedha platform.",
    tags: ["AI", "AdMedha", "Analytics"],
  },
  {
    year: "2026",
    period: "Fintech",
    title: "Venmox Fintech — Trading technology",
    text:
      "Built and launched the Venmox platform: live crypto market analytics, option Greeks, order flow, a paper trading account, billing and a staff panel. It is live at venmoxfintec.com.",
    tags: ["Fintech", "Live"],
  },
  {
    year: "2026",
    period: "Now",
    title: "Our own AI model for Encore Sheet Metal",
    text:
      "We trained our first in-house AI for Encore Sheet Metal, Australia. Fine-tuned from Microsoft's open Florence-2 vision-language model, it reads hand-drawn sheet metal sketches (lengths, bends, folds and all) and runs on our own hardware.",
    tags: ["AI", "Florence-2", "Trained in-house"],
  },
];
