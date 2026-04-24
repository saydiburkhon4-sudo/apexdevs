import { prisma } from "./db";

const DEFAULT_SETTINGS = {
  id: 1,
  navCtaLabel: "Start my project",
  heroEyebrow: "Software Development Agency",
  heroHeadline: "We build\n<em>digital products</em>\nthat scale.",
  heroSub:
    "From sleek web apps to enterprise mobile platforms — apexdevs turns ambitious ideas into refined, production-ready software.",
  heroPrimaryLabel: "Start a project",
  heroSecondaryLabel: "View our work",
  marqueeItems:
    "Web Development|Mobile Apps|UI / UX Design|Product Strategy|API Integration|Performance Engineering",
  servicesLabel: "What we do",
  servicesTitle: "End-to-end\nsoftware craft.",
  servicesDesc:
    "We work as an extension of your team — from early concept through launch and beyond. No hand-offs, no hand-waving.",
  portfolioLabel: "Selected work",
  portfolioTitle: "Built to last.",
  contactLabel: "Get in touch",
  contactTitle: "Ready to build\n<em>something great?</em>",
  contactSub:
    "Tell us about your project and we'll get back to you within 24 hours.",
  footerCopy: "© 2026 apexdevs.com",
  accentColor: "#01fefa",
  backgroundColor: "#0a0a0a",
};

export async function getSettings() {
  const row = await prisma.siteSettings.findUnique({ where: { id: 1 } });
  return row ?? DEFAULT_SETTINGS;
}

export async function getServices() {
  return prisma.service.findMany({ orderBy: { sortOrder: "asc" } });
}

export async function getStats() {
  return prisma.stat.findMany({ orderBy: { sortOrder: "asc" } });
}

export async function getPortfolioItems() {
  return prisma.portfolioItem.findMany({ orderBy: { sortOrder: "asc" } });
}

export function splitTags(str: string): string[] {
  return str
    .split("|")
    .map((s) => s.trim())
    .filter(Boolean);
}

export function renderHeadline(raw: string): string {
  // Allow <em>...</em> and newlines. Escape everything else.
  const escaped = raw
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    // Restore <em> and </em>
    .replace(/&lt;em&gt;/g, "<em>")
    .replace(/&lt;\/em&gt;/g, "</em>")
    .replace(/\n/g, "<br>");
  return escaped;
}
