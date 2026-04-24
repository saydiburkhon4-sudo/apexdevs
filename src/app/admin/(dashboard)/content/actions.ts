"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { auth } from "@/lib/auth";
import { SERVICE_ICON_KEYS } from "@/lib/icons";

async function requireAuth() {
  const session = await auth();
  if (!session) throw new Error("Unauthorized");
}

function s(fd: FormData, key: string): string {
  return String(fd.get(key) ?? "").trim();
}

async function upsertSettings(data: Partial<Parameters<typeof prisma.siteSettings.update>[0]["data"]>) {
  await prisma.siteSettings.upsert({
    where: { id: 1 },
    create: { id: 1, ...(data as object) },
    update: data,
  });
}

export async function saveHeroAndNav(fd: FormData) {
  await requireAuth();
  await upsertSettings({
    navCtaLabel: s(fd, "navCtaLabel"),
    heroEyebrow: s(fd, "heroEyebrow"),
    heroHeadline: s(fd, "heroHeadline"),
    heroSub: s(fd, "heroSub"),
    heroPrimaryLabel: s(fd, "heroPrimaryLabel"),
    heroSecondaryLabel: s(fd, "heroSecondaryLabel"),
    marqueeItems: s(fd, "marqueeItems"),
  });
  revalidatePath("/");
}

export async function saveServicesHeader(fd: FormData) {
  await requireAuth();
  await upsertSettings({
    servicesLabel: s(fd, "servicesLabel"),
    servicesTitle: s(fd, "servicesTitle"),
    servicesDesc: s(fd, "servicesDesc"),
  });
  revalidatePath("/");
}

export async function createService(fd: FormData) {
  await requireAuth();
  const last = await prisma.service.findFirst({ orderBy: { sortOrder: "desc" } });
  const nextOrder = (last?.sortOrder ?? -1) + 1;
  const iconKey = s(fd, "iconKey");
  await prisma.service.create({
    data: {
      sortOrder: nextOrder,
      number: s(fd, "number") || String(nextOrder + 1).padStart(2, "0"),
      iconKey: (SERVICE_ICON_KEYS as readonly string[]).includes(iconKey) ? iconKey : "web",
      name: s(fd, "name"),
      description: s(fd, "description"),
      tags: s(fd, "tags"),
    },
  });
  revalidatePath("/");
  revalidatePath("/admin/content/services");
}

export async function updateService(fd: FormData) {
  await requireAuth();
  const id = s(fd, "id");
  if (!id) return;
  const iconKey = s(fd, "iconKey");
  await prisma.service.update({
    where: { id },
    data: {
      number: s(fd, "number"),
      iconKey: (SERVICE_ICON_KEYS as readonly string[]).includes(iconKey) ? iconKey : "web",
      name: s(fd, "name"),
      description: s(fd, "description"),
      tags: s(fd, "tags"),
    },
  });
  revalidatePath("/");
  revalidatePath("/admin/content/services");
}

export async function deleteService(fd: FormData) {
  await requireAuth();
  const id = s(fd, "id");
  if (!id) return;
  await prisma.service.delete({ where: { id } });
  revalidatePath("/");
  revalidatePath("/admin/content/services");
}

export async function moveService(fd: FormData) {
  await requireAuth();
  const id = s(fd, "id");
  const direction = s(fd, "direction");
  if (!id || !["up", "down"].includes(direction)) return;

  const all = await prisma.service.findMany({ orderBy: { sortOrder: "asc" } });
  const idx = all.findIndex((x) => x.id === id);
  if (idx < 0) return;
  const swapIdx = direction === "up" ? idx - 1 : idx + 1;
  if (swapIdx < 0 || swapIdx >= all.length) return;

  const a = all[idx];
  const b = all[swapIdx];
  await prisma.$transaction([
    prisma.service.update({ where: { id: a.id }, data: { sortOrder: b.sortOrder } }),
    prisma.service.update({ where: { id: b.id }, data: { sortOrder: a.sortOrder } }),
  ]);
  revalidatePath("/");
  revalidatePath("/admin/content/services");
}

// --- Stats ---

export async function createStat(fd: FormData) {
  await requireAuth();
  const last = await prisma.stat.findFirst({ orderBy: { sortOrder: "desc" } });
  await prisma.stat.create({
    data: {
      sortOrder: (last?.sortOrder ?? -1) + 1,
      number: s(fd, "number"),
      label: s(fd, "label"),
    },
  });
  revalidatePath("/");
  revalidatePath("/admin/content/stats");
}

export async function updateStat(fd: FormData) {
  await requireAuth();
  const id = s(fd, "id");
  if (!id) return;
  await prisma.stat.update({
    where: { id },
    data: { number: s(fd, "number"), label: s(fd, "label") },
  });
  revalidatePath("/");
  revalidatePath("/admin/content/stats");
}

export async function deleteStat(fd: FormData) {
  await requireAuth();
  const id = s(fd, "id");
  if (!id) return;
  await prisma.stat.delete({ where: { id } });
  revalidatePath("/");
  revalidatePath("/admin/content/stats");
}

export async function moveStat(fd: FormData) {
  await requireAuth();
  const id = s(fd, "id");
  const direction = s(fd, "direction");
  if (!id || !["up", "down"].includes(direction)) return;
  const all = await prisma.stat.findMany({ orderBy: { sortOrder: "asc" } });
  const idx = all.findIndex((x) => x.id === id);
  if (idx < 0) return;
  const swapIdx = direction === "up" ? idx - 1 : idx + 1;
  if (swapIdx < 0 || swapIdx >= all.length) return;
  const [a, b] = [all[idx], all[swapIdx]];
  await prisma.$transaction([
    prisma.stat.update({ where: { id: a.id }, data: { sortOrder: b.sortOrder } }),
    prisma.stat.update({ where: { id: b.id }, data: { sortOrder: a.sortOrder } }),
  ]);
  revalidatePath("/");
  revalidatePath("/admin/content/stats");
}

// --- Portfolio ---

export async function savePortfolioHeader(fd: FormData) {
  await requireAuth();
  await upsertSettings({
    portfolioLabel: s(fd, "portfolioLabel"),
    portfolioTitle: s(fd, "portfolioTitle"),
  });
  revalidatePath("/");
}

export async function createPortfolioItem(fd: FormData) {
  await requireAuth();
  const last = await prisma.portfolioItem.findFirst({ orderBy: { sortOrder: "desc" } });
  const imageUrl = s(fd, "imageUrl");
  const linkUrl = s(fd, "linkUrl");
  await prisma.portfolioItem.create({
    data: {
      sortOrder: (last?.sortOrder ?? -1) + 1,
      title: s(fd, "title"),
      meta: s(fd, "meta"),
      imageUrl: imageUrl || null,
      linkUrl: linkUrl || null,
      featured: fd.get("featured") === "on",
    },
  });
  revalidatePath("/");
  revalidatePath("/admin/content/portfolio");
}

export async function updatePortfolioItem(fd: FormData) {
  await requireAuth();
  const id = s(fd, "id");
  if (!id) return;
  const imageUrl = s(fd, "imageUrl");
  const linkUrl = s(fd, "linkUrl");
  await prisma.portfolioItem.update({
    where: { id },
    data: {
      title: s(fd, "title"),
      meta: s(fd, "meta"),
      imageUrl: imageUrl || null,
      linkUrl: linkUrl || null,
      featured: fd.get("featured") === "on",
    },
  });
  revalidatePath("/");
  revalidatePath("/admin/content/portfolio");
}

export async function deletePortfolioItem(fd: FormData) {
  await requireAuth();
  const id = s(fd, "id");
  if (!id) return;
  await prisma.portfolioItem.delete({ where: { id } });
  revalidatePath("/");
  revalidatePath("/admin/content/portfolio");
}

export async function movePortfolioItem(fd: FormData) {
  await requireAuth();
  const id = s(fd, "id");
  const direction = s(fd, "direction");
  if (!id || !["up", "down"].includes(direction)) return;
  const all = await prisma.portfolioItem.findMany({ orderBy: { sortOrder: "asc" } });
  const idx = all.findIndex((x) => x.id === id);
  if (idx < 0) return;
  const swapIdx = direction === "up" ? idx - 1 : idx + 1;
  if (swapIdx < 0 || swapIdx >= all.length) return;
  const [a, b] = [all[idx], all[swapIdx]];
  await prisma.$transaction([
    prisma.portfolioItem.update({ where: { id: a.id }, data: { sortOrder: b.sortOrder } }),
    prisma.portfolioItem.update({ where: { id: b.id }, data: { sortOrder: a.sortOrder } }),
  ]);
  revalidatePath("/");
  revalidatePath("/admin/content/portfolio");
}

// --- Contact & Footer ---

export async function saveContactAndFooter(fd: FormData) {
  await requireAuth();
  await upsertSettings({
    contactLabel: s(fd, "contactLabel"),
    contactTitle: s(fd, "contactTitle"),
    contactSub: s(fd, "contactSub"),
    footerCopy: s(fd, "footerCopy"),
  });
  revalidatePath("/");
}

// --- Theme ---

export async function saveTheme(fd: FormData) {
  await requireAuth();
  await upsertSettings({
    accentColor: s(fd, "accentColor"),
    backgroundColor: s(fd, "backgroundColor"),
  });
  revalidatePath("/");
}

