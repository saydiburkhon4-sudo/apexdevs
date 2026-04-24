import Link from "next/link";
import { redirect } from "next/navigation";
import { auth, signOut } from "@/lib/auth";

export default async function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  if (!session) redirect("/admin/login");

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <aside className="fixed inset-y-0 left-0 flex w-60 flex-col border-r border-zinc-800 bg-zinc-950 px-4 py-6">
        <Link href="/admin" className="mb-8 block text-lg font-bold tracking-tight">
          apex<span style={{ color: "#01fefa" }}>devs</span>
          <span style={{ color: "#01fefa" }}>.</span>
        </Link>
        <nav className="flex flex-col gap-0.5 text-sm">
          <NavLink href="/admin">Overview</NavLink>
          <SectionLabel>Content</SectionLabel>
          <NavLink href="/admin/content/hero">Hero &amp; Nav</NavLink>
          <NavLink href="/admin/content/services">Services</NavLink>
          <NavLink href="/admin/content/stats">Stats</NavLink>
          <NavLink href="/admin/content/portfolio">Portfolio</NavLink>
          <NavLink href="/admin/content/contact">Contact &amp; Footer</NavLink>
          <NavLink href="/admin/content/theme">Theme</NavLink>
          <SectionLabel>Inbox</SectionLabel>
          <NavLink href="/admin/submissions">Submissions</NavLink>
          <SectionLabel>Analytics</SectionLabel>
          <NavLink href="/admin/analytics">Dashboard</NavLink>
        </nav>
        <div className="mt-auto space-y-2 border-t border-zinc-800 pt-4">
          <div className="px-3 text-xs text-zinc-500">{session.user?.email}</div>
          <form
            action={async () => {
              "use server";
              await signOut({ redirectTo: "/admin/login" });
            }}
          >
            <button
              type="submit"
              className="w-full rounded px-3 py-2 text-left text-xs text-zinc-400 transition hover:bg-zinc-900 hover:text-white"
            >
              Sign out
            </button>
          </form>
          <Link
            href="/"
            target="_blank"
            className="block rounded px-3 py-2 text-xs text-zinc-400 transition hover:bg-zinc-900 hover:text-white"
          >
            View site ↗
          </Link>
        </div>
      </aside>
      <main className="ml-60 min-h-screen px-10 py-10">{children}</main>
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-4 mb-1 px-3 text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
      {children}
    </div>
  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="rounded px-3 py-1.5 text-zinc-300 transition hover:bg-zinc-900 hover:text-white"
    >
      {children}
    </Link>
  );
}
