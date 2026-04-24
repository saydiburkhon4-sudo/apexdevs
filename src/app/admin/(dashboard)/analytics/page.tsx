import { prisma } from "@/lib/db";
import { Card, PageHeader } from "@/components/admin/ui";
import { TrafficChart } from "./TrafficChart";

export const dynamic = "force-dynamic";

type Range = "7d" | "30d" | "90d";

const RANGE_DAYS: Record<Range, number> = { "7d": 7, "30d": 30, "90d": 90 };

export default async function AnalyticsPage({
  searchParams,
}: {
  searchParams: Promise<{ range?: string }>;
}) {
  const { range: rangeParam } = await searchParams;
  const range: Range = (["7d", "30d", "90d"] as const).includes(rangeParam as Range)
    ? (rangeParam as Range)
    : "7d";
  const days = RANGE_DAYS[range];
  const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000);

  const events = await prisma.analyticsEvent.findMany({
    where: { createdAt: { gte: since } },
    select: { type: true, createdAt: true, sessionId: true, referrer: true, meta: true },
  });

  // Totals
  const totals = {
    pageviews: 0,
    ctaClicks: 0,
    formViews: 0,
    formSubmits: 0,
    uniqueSessions: new Set<string>(),
  };
  for (const e of events) {
    if (e.type === "pageview") totals.pageviews++;
    if (e.type === "cta_click") totals.ctaClicks++;
    if (e.type === "form_view") totals.formViews++;
    if (e.type === "form_submit") totals.formSubmits++;
    if (e.type === "pageview") totals.uniqueSessions.add(e.sessionId);
  }
  const conversion =
    totals.formViews > 0
      ? ((totals.formSubmits / totals.formViews) * 100).toFixed(1)
      : "0.0";

  // Daily buckets
  const byDay = new Map<string, { date: string; pageviews: number; uniques: Set<string>; ctaClicks: number; formSubmits: number }>();
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(Date.now() - i * 24 * 60 * 60 * 1000);
    const key = d.toISOString().slice(0, 10);
    byDay.set(key, { date: key, pageviews: 0, uniques: new Set(), ctaClicks: 0, formSubmits: 0 });
  }
  for (const e of events) {
    const key = e.createdAt.toISOString().slice(0, 10);
    const bucket = byDay.get(key);
    if (!bucket) continue;
    if (e.type === "pageview") {
      bucket.pageviews++;
      bucket.uniques.add(e.sessionId);
    }
    if (e.type === "cta_click") bucket.ctaClicks++;
    if (e.type === "form_submit") bucket.formSubmits++;
  }
  const dailyData = Array.from(byDay.values()).map((b) => ({
    date: b.date,
    pageviews: b.pageviews,
    uniques: b.uniques.size,
    ctaClicks: b.ctaClicks,
    formSubmits: b.formSubmits,
  }));

  // Top referrers
  const refCount = new Map<string, number>();
  for (const e of events) {
    if (e.type !== "pageview") continue;
    let ref = e.referrer || "(direct)";
    try {
      if (ref !== "(direct)") {
        const u = new URL(ref);
        ref = u.hostname;
      }
    } catch {
      // leave as-is
    }
    refCount.set(ref, (refCount.get(ref) ?? 0) + 1);
  }
  const topRefs = Array.from(refCount.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8);

  // CTA clicks breakdown
  const ctaCount = new Map<string, number>();
  for (const e of events) {
    if (e.type !== "cta_click") continue;
    let label = "Unknown";
    if (e.meta) {
      try {
        const m = JSON.parse(e.meta) as { label?: string; location?: string };
        label = `${m.label ?? "(unlabeled)"}${m.location ? ` · ${m.location}` : ""}`;
      } catch {
        // ignore
      }
    }
    ctaCount.set(label, (ctaCount.get(label) ?? 0) + 1);
  }
  const topCtas = Array.from(ctaCount.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8);

  return (
    <div>
      <PageHeader title="Analytics" description="Self-hosted traffic and conversion stats." />

      <div className="mb-6 flex gap-2">
        {(["7d", "30d", "90d"] as const).map((r) => (
          <a
            key={r}
            href={`/admin/analytics?range=${r}`}
            className={`rounded-md border px-3 py-1.5 text-sm transition ${
              range === r
                ? "border-[#01fefa] bg-[#01fefa]/10 text-[#01fefa]"
                : "border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-white"
            }`}
          >
            Last {r}
          </a>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <Metric label="Page views" value={totals.pageviews} />
        <Metric label="Unique visitors" value={totals.uniqueSessions.size} />
        <Metric label="CTA clicks" value={totals.ctaClicks} />
        <Metric label="Form conversion" value={`${conversion}%`} sub={`${totals.formSubmits} / ${totals.formViews}`} />
      </div>

      <div className="mt-8">
        <Card>
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-zinc-400">
            Traffic over time
          </h2>
          <TrafficChart data={dailyData} />
        </Card>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        <Card>
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-zinc-400">
            Top referrers
          </h2>
          {topRefs.length === 0 ? (
            <p className="text-sm text-zinc-500">No traffic yet.</p>
          ) : (
            <ul className="space-y-2">
              {topRefs.map(([ref, count]) => (
                <li key={ref} className="flex items-center justify-between text-sm">
                  <span className="truncate text-zinc-300">{ref}</span>
                  <span className="font-mono text-zinc-500">{count}</span>
                </li>
              ))}
            </ul>
          )}
        </Card>
        <Card>
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-zinc-400">
            Top CTA clicks
          </h2>
          {topCtas.length === 0 ? (
            <p className="text-sm text-zinc-500">No CTA clicks yet.</p>
          ) : (
            <ul className="space-y-2">
              {topCtas.map(([label, count]) => (
                <li key={label} className="flex items-center justify-between text-sm">
                  <span className="truncate text-zinc-300">{label}</span>
                  <span className="font-mono text-zinc-500">{count}</span>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
}

function Metric({
  label,
  value,
  sub,
}: {
  label: string;
  value: string | number;
  sub?: string;
}) {
  return (
    <Card>
      <div className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
        {label}
      </div>
      <div className="mt-2 text-3xl font-bold tracking-tight text-white">
        {typeof value === "number" ? value.toLocaleString() : value}
      </div>
      {sub && <div className="mt-1 text-xs text-zinc-500">{sub}</div>}
    </Card>
  );
}
