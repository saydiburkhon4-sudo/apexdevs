# apexdevs

Landing page + admin panel for the apexdevs agency site.

**Stack:** Next.js 16 (App Router) · Prisma · SQLite · Auth.js v5 · Tailwind v4 · Recharts

## Quick start

```bash
npm install
npm run db:migrate        # creates dev.db + applies migrations
npm run db:seed           # seeds content + creates admin user
npm run dev               # http://localhost:3000
```

Admin panel: <http://localhost:3000/admin>

Default credentials (from `.env`):

- Email: `admin@apexdevs.local`
- Password: `changeme123`

Change `ADMIN_EMAIL` / `ADMIN_PASSWORD` in `.env` before seeding for a custom user, or edit the password later via Prisma Studio (`npm run db:studio`).

## Project structure

```
src/
  app/
    page.tsx                       # public landing page
    layout.tsx                     # root layout + Space Grotesk font
    globals.css                    # full landing-page design tokens + styles
    api/
      analytics/route.ts           # event ingest
      contact/route.ts             # form submissions
      auth/[...nextauth]/route.ts  # Auth.js handlers
    admin/
      login/                       # public login page
      (dashboard)/                 # all protected admin pages
        page.tsx                   # overview
        layout.tsx                 # sidebar shell + auth guard
        content/
          hero/ services/ stats/
          portfolio/ contact/ theme/
          actions.ts               # all content server actions
        submissions/               # inbox + row actions
        analytics/                 # charts + breakdowns
  components/
    site/                          # landing-page client components
    admin/ui.tsx                   # shared admin inputs/cards/buttons
  lib/
    db.ts          # Prisma singleton
    auth.ts        # Auth.js config (credentials provider + bcrypt)
    content.ts     # DB content queries + headline renderer
    analytics.ts   # sessionId hashing + recordEvent
    icons.tsx      # service-card SVG icons
  proxy.ts         # admin route guard (Next.js 16 replacement for middleware.ts)
prisma/
  schema.prisma
  seed.ts
```

## Admin features

**Content editing**
- Hero & nav — eyebrow, headline (supports `<em>` + newlines), subheadline, button labels, marquee items, nav CTA.
- Services — section header + CRUD for service cards (number, icon, name, description, tags, reorder).
- Stats — CRUD for the 4-up accent band.
- Portfolio — section header + CRUD for case-study cards (title, meta, featured flag, reorder).
- Contact & Footer — section copy + footer line.
- Theme — accent color + background.

**Submissions**
- Inbox / Unread / Archived tabs.
- Mark read/unread, archive, delete.

**Analytics (self-hosted, no cookies)**
- 7d / 30d / 90d views of: page views, unique visitors, CTA clicks, form conversion rate.
- Traffic-over-time chart (pageviews + unique visitors).
- Top referrers, top CTA clicks.

The tracking pipeline is:
- `/api/analytics` accepts `pageview`, `cta_click`, `form_view`, `form_submit`.
- Session IDs are a daily-rotating SHA-256 of `ip|userAgent|day|ANALYTICS_SALT` — no persistent identifier, no cookies.

## Environment

| Var | Purpose |
| --- | --- |
| `DATABASE_URL` | SQLite path (default `file:./dev.db`) |
| `AUTH_SECRET` | Auth.js JWT secret — generate with `openssl rand -base64 32` |
| `AUTH_TRUST_HOST` | Set `true` for dev / reverse-proxy hosting |
| `ANALYTICS_SALT` | Salt for hashed session IDs |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` | Used by `npm run db:seed` to bootstrap the first admin |

## Production notes

Swap SQLite for Postgres by changing the `datasource` provider in `prisma/schema.prisma` and setting `DATABASE_URL`. Set `AUTH_SECRET` and `ANALYTICS_SALT` to real random values and remove the default admin credentials before going live.
