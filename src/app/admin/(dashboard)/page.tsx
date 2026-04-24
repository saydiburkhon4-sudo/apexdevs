import Link from "next/link";
import { prisma } from "@/lib/db";
import { PageHeader, Card } from "@/components/admin/ui";

export const dynamic = "force-dynamic";

export default async function AdminOverview() {
  const since = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);

  const [pageviews7d, submissionsTotal, unreadSubs, uniqueSessions7d] = await Promise.all([
    prisma.analyticsEvent.count({ where: { type: "pageview", createdAt: { gte: since } } }),
    prisma.contactSubmission.count(),
    prisma.contactSubmission.count({ where: { read: false, archived: false } }),
    prisma.analyticsEvent
      .findMany({
        where: { type: "pageview", createdAt: { gte: since } },
        distinct: ["sessionId"],
        select: { sessionId: true },
      })
      .then((r) => r.length),
  ]);

  return (
    <div>
      <PageHeader title="Overview" description="Landing page health at a glance." />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Metric label="Page views · 7d" value={pageviews7d} />
        <Metric label="Unique visitors · 7d" value={uniqueSessions7d} />
        <Metric label="Submissions · total" value={submissionsTotal} />
        <Metric label="Unread submissions" value={unreadSubs} highlight={unreadSubs > 0} />
      </div>

      <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
        <Card>
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-zinc-400">
            Quick actions
          </h2>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/admin/content/hero" className="text-[#01fefa] hover:underline">
                → Edit hero &amp; nav
              </Link>
            </li>
            <li>
              <Link href="/admin/content/services" className="text-[#01fefa] hover:underline">
                → Manage services
              </Link>
            </li>
            <li>
              <Link href="/admin/content/portfolio" className="text-[#01fefa] hover:underline">
                → Manage portfolio
              </Link>
            </li>
            <li>
              <Link href="/admin/submissions" className="text-[#01fefa] hover:underline">
                → Review submissions
              </Link>
            </li>
          </ul>
        </Card>
        <Card>
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-zinc-400">
            Tips
          </h2>
          <ul className="space-y-2 text-sm text-zinc-400">
            <li>Use the theme page to change accent color and background.</li>
            <li>Hero &amp; contact headlines support <code className="rounded bg-zinc-800 px-1 text-xs">&lt;em&gt;</code> and newlines.</li>
            <li>Analytics is self-hosted — no third parties, no cookies.</li>
          </ul>
        </Card>
      </div>
    </div>
  );
}

function Metric({
  label,
  value,
  highlight = false,
}: {
  label: string;
  value: number;
  highlight?: boolean;
}) {
  return (
    <Card>
      <div className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
        {label}
      </div>
      <div
        className={`mt-2 text-3xl font-bold tracking-tight ${
          highlight ? "text-[#01fefa]" : "text-white"
        }`}
      >
        {value.toLocaleString()}
      </div>
    </Card>
  );
}
