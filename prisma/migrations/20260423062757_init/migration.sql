-- CreateTable
CREATE TABLE "AdminUser" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "email" TEXT NOT NULL,
    "passwordHash" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "SiteSettings" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT DEFAULT 1,
    "navCtaLabel" TEXT NOT NULL DEFAULT 'Start my project',
    "heroEyebrow" TEXT NOT NULL DEFAULT 'Software Development Agency',
    "heroHeadline" TEXT NOT NULL DEFAULT 'We build
<em>digital products</em>
that scale.',
    "heroSub" TEXT NOT NULL DEFAULT 'From sleek web apps to enterprise mobile platforms — apexdevs turns ambitious ideas into refined, production-ready software.',
    "heroPrimaryLabel" TEXT NOT NULL DEFAULT 'Start a project',
    "heroSecondaryLabel" TEXT NOT NULL DEFAULT 'View our work',
    "marqueeItems" TEXT NOT NULL DEFAULT 'Web Development|Mobile Apps|UI / UX Design|Product Strategy|API Integration|Performance Engineering',
    "servicesLabel" TEXT NOT NULL DEFAULT 'What we do',
    "servicesTitle" TEXT NOT NULL DEFAULT 'End-to-end
software craft.',
    "servicesDesc" TEXT NOT NULL DEFAULT 'We work as an extension of your team — from early concept through launch and beyond. No hand-offs, no hand-waving.',
    "portfolioLabel" TEXT NOT NULL DEFAULT 'Selected work',
    "portfolioTitle" TEXT NOT NULL DEFAULT 'Built to last.',
    "contactLabel" TEXT NOT NULL DEFAULT 'Get in touch',
    "contactTitle" TEXT NOT NULL DEFAULT 'Ready to build
<em>something great?</em>',
    "contactSub" TEXT NOT NULL DEFAULT 'Tell us about your project and we''ll get back to you within 24 hours.',
    "footerCopy" TEXT NOT NULL DEFAULT '© 2026 apexdevs.com',
    "accentColor" TEXT NOT NULL DEFAULT '#01fefa',
    "backgroundColor" TEXT NOT NULL DEFAULT '#0a0a0a',
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "Service" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "number" TEXT NOT NULL,
    "iconKey" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "tags" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "Stat" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "number" TEXT NOT NULL,
    "label" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "PortfolioItem" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "title" TEXT NOT NULL,
    "meta" TEXT NOT NULL,
    "featured" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "ContactSubmission" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "service" TEXT,
    "message" TEXT,
    "read" BOOLEAN NOT NULL DEFAULT false,
    "archived" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "AnalyticsEvent" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "type" TEXT NOT NULL,
    "path" TEXT NOT NULL DEFAULT '/',
    "meta" TEXT,
    "sessionId" TEXT NOT NULL,
    "referrer" TEXT,
    "userAgent" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateIndex
CREATE UNIQUE INDEX "AdminUser_email_key" ON "AdminUser"("email");

-- CreateIndex
CREATE INDEX "ContactSubmission_createdAt_idx" ON "ContactSubmission"("createdAt");

-- CreateIndex
CREATE INDEX "ContactSubmission_read_idx" ON "ContactSubmission"("read");

-- CreateIndex
CREATE INDEX "AnalyticsEvent_type_createdAt_idx" ON "AnalyticsEvent"("type", "createdAt");

-- CreateIndex
CREATE INDEX "AnalyticsEvent_sessionId_idx" ON "AnalyticsEvent"("sessionId");

-- CreateIndex
CREATE INDEX "AnalyticsEvent_createdAt_idx" ON "AnalyticsEvent"("createdAt");
