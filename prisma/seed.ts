import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  // Default settings (id=1) — upsert with defaults from schema
  await prisma.siteSettings.upsert({
    where: { id: 1 },
    create: { id: 1 },
    update: {},
  });

  // Services — matches the design's 3 cards
  const services = [
    {
      sortOrder: 0,
      number: "01",
      iconKey: "web",
      name: "Web Development",
      description:
        "High-performance web applications built with modern frameworks. From marketing sites to complex SaaS platforms.",
      tags: "React|Next.js|Node.js|Postgres",
    },
    {
      sortOrder: 1,
      number: "02",
      iconKey: "mobile",
      name: "Mobile Apps",
      description:
        "Cross-platform and native mobile experiences that feel fast, fluid, and purposeful on every device.",
      tags: "React Native|iOS|Android|Expo",
    },
    {
      sortOrder: 2,
      number: "03",
      iconKey: "design",
      name: "UI / UX Design",
      description:
        "Interfaces that convert and delight. We design systems, not screens — with rigorous prototyping and user testing.",
      tags: "Figma|Design Systems|Prototyping",
    },
  ];

  for (const svc of services) {
    const existing = await prisma.service.findFirst({ where: { name: svc.name } });
    if (!existing) {
      await prisma.service.create({ data: svc });
    }
  }

  // Stats
  const stats = [
    { sortOrder: 0, number: "60+", label: "Projects Shipped" },
    { sortOrder: 1, number: "98%", label: "Client Satisfaction" },
    { sortOrder: 2, number: "5yr", label: "Industry Experience" },
    { sortOrder: 3, number: "12", label: "Expert Engineers" },
  ];
  for (const stat of stats) {
    const existing = await prisma.stat.findFirst({ where: { label: stat.label } });
    if (!existing) {
      await prisma.stat.create({ data: stat });
    }
  }

  // Portfolio
  const portfolio = [
    {
      sortOrder: 0,
      title: "Vantage — SaaS Dashboard",
      meta: "Web Development · UI/UX Design · 2024",
      featured: true,
    },
    {
      sortOrder: 1,
      title: "Meridian — Fintech App",
      meta: "Mobile · iOS & Android · 2024",
      featured: false,
    },
    {
      sortOrder: 2,
      title: "Forma — Design Platform",
      meta: "Web Development · 2023",
      featured: false,
    },
  ];
  for (const item of portfolio) {
    const existing = await prisma.portfolioItem.findFirst({ where: { title: item.title } });
    if (!existing) {
      await prisma.portfolioItem.create({ data: item });
    }
  }

  // Admin user
  const email = (process.env.ADMIN_EMAIL ?? "admin@apexdevs.local").toLowerCase();
  const password = process.env.ADMIN_PASSWORD ?? "changeme123";
  const existingAdmin = await prisma.adminUser.findUnique({ where: { email } });
  if (!existingAdmin) {
    const passwordHash = await bcrypt.hash(password, 10);
    await prisma.adminUser.create({ data: { email, passwordHash } });
    console.log(`Created admin user: ${email} / ${password}`);
  } else {
    console.log(`Admin user already exists: ${email}`);
  }

  console.log("Seed complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
