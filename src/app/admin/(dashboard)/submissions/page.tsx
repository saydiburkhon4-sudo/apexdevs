import Link from "next/link";
import { prisma } from "@/lib/db";
import { Button, Card, PageHeader } from "@/components/admin/ui";
import { archiveSubmission, deleteSubmission, toggleRead } from "./actions";

export const dynamic = "force-dynamic";

export default async function SubmissionsPage({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string }>;
}) {
  const { filter } = await searchParams;
  const mode = filter === "archived" ? "archived" : filter === "unread" ? "unread" : "inbox";

  const where =
    mode === "archived"
      ? { archived: true }
      : mode === "unread"
      ? { read: false, archived: false }
      : { archived: false };

  const [submissions, counts] = await Promise.all([
    prisma.contactSubmission.findMany({
      where,
      orderBy: { createdAt: "desc" },
      take: 200,
    }),
    prisma.$transaction([
      prisma.contactSubmission.count({ where: { archived: false } }),
      prisma.contactSubmission.count({ where: { read: false, archived: false } }),
      prisma.contactSubmission.count({ where: { archived: true } }),
    ]),
  ]);

  const [inboxCount, unreadCount, archivedCount] = counts;

  return (
    <div>
      <PageHeader
        title="Submissions"
        description="Contact form entries from the landing page."
      />

      <div className="mb-6 flex gap-2 text-sm">
        <FilterLink active={mode === "inbox"} href="/admin/submissions" label={`Inbox (${inboxCount})`} />
        <FilterLink active={mode === "unread"} href="/admin/submissions?filter=unread" label={`Unread (${unreadCount})`} />
        <FilterLink active={mode === "archived"} href="/admin/submissions?filter=archived" label={`Archived (${archivedCount})`} />
      </div>

      {submissions.length === 0 ? (
        <Card>
          <p className="text-sm text-zinc-400">No submissions in this view yet.</p>
        </Card>
      ) : (
        <div className="space-y-3">
          {submissions.map((sub) => (
            <Card key={sub.id} className={sub.read ? "" : "border-[#01fefa]/40"}>
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span className="font-semibold text-white">{sub.name}</span>
                    <a
                      href={`mailto:${sub.email}`}
                      className="text-sm text-[#01fefa] hover:underline"
                    >
                      {sub.email}
                    </a>
                    {sub.service && (
                      <span className="rounded-full border border-zinc-800 px-2 py-0.5 text-xs text-zinc-400">
                        {sub.service}
                      </span>
                    )}
                    {!sub.read && (
                      <span className="rounded-full bg-[#01fefa] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-zinc-950">
                        New
                      </span>
                    )}
                  </div>
                  {sub.message && (
                    <p className="mt-2 whitespace-pre-wrap text-sm text-zinc-300">
                      {sub.message}
                    </p>
                  )}
                  <div className="mt-3 text-xs text-zinc-500">
                    {sub.createdAt.toLocaleString()}
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <form action={toggleRead}>
                    <input type="hidden" name="id" value={sub.id} />
                    <input type="hidden" name="read" value={sub.read ? "false" : "true"} />
                    <Button variant="secondary" type="submit">
                      {sub.read ? "Mark unread" : "Mark read"}
                    </Button>
                  </form>
                  {!sub.archived && (
                    <form action={archiveSubmission}>
                      <input type="hidden" name="id" value={sub.id} />
                      <Button variant="secondary" type="submit">
                        Archive
                      </Button>
                    </form>
                  )}
                  <form action={deleteSubmission}>
                    <input type="hidden" name="id" value={sub.id} />
                    <Button variant="danger" type="submit">
                      Delete
                    </Button>
                  </form>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

function FilterLink({
  active,
  href,
  label,
}: {
  active: boolean;
  href: string;
  label: string;
}) {
  return (
    <Link
      href={href}
      className={`rounded-md border px-3 py-1.5 text-sm transition ${
        active
          ? "border-[#01fefa] bg-[#01fefa]/10 text-[#01fefa]"
          : "border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-white"
      }`}
    >
      {label}
    </Link>
  );
}

