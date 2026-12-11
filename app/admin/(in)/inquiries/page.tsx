import Link from "next/link";
import { removeLead, setLeadDone } from "@/app/admin/actions";
import Confirm from "@/components/admin/Confirm";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";

const SHOW = [["", "All"], ["new", "New"], ["done", "Done"]];

export default async function Inquiries({ searchParams }: { searchParams: Promise<{ show?: string }> }) {
  await requireAdmin();
  const { show = "" } = await searchParams;
  // shortcut: shows the newest 200, add pages when Ed keeps more than that. The CSV has them all.
  const leads = await db.lead.findMany({ where: show === "new" || show === "done" ? { done: show === "done" } : {}, orderBy: [{ done: "asc" }, { createdAt: "desc" }], take: 200 });
  return <div className="panel">
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4"><h1 className="t-h2">Inquiries</h1><a href="/admin/export" download className="btn btn-small btn-ink">Export CSV</a></div>
    <nav aria-label="Show" className="mb-7 flex flex-wrap gap-2">{SHOW.map(([v, t]) => <Link key={v} href={v ? `/admin/inquiries?show=${v}` : "/admin/inquiries"} aria-current={show === v ? "page" : undefined} className={`chip ${show === v ? "border-ink bg-ink text-white" : ""}`}>{t}</Link>)}</nav>
    {!leads.length && <p className="rounded-[14px] bg-mist p-7">{show ? "Nothing here." : "When someone fills in a form on the site, their details appear here."}</p>}
    <ul>{leads.map((l) => <li key={l.id} className={`grid gap-x-8 gap-y-4 border-t border-line py-6 md:grid-cols-[1fr_auto] ${l.done ? "text-slate" : ""}`}>
      <div className="min-w-0">
        <p className="t-sm text-slate">{l.kind || "Message"}, {l.createdAt.toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short", timeZone: "America/Los_Angeles" })}</p>
        <h2 className="t-h3 mt-1 break-words">{l.name || "No name given"}</h2>
        <a href={l.contact.includes("@") ? `mailto:${l.contact}` : `tel:${l.contact.replace(/[^\d+]/g, "")}`} className="inline-block py-1.5 break-all underline">{l.contact}</a>
        {l.details && <p className="mt-1 break-words">{l.details}</p>}{l.message && <p className="mt-2 max-w-[640px] break-words whitespace-pre-line">{l.message}</p>}
      </div>
      <div className="flex items-start gap-4"><form action={setLeadDone.bind(null, l.id, !l.done)}><button className="btn btn-small btn-outline">{l.done ? "Mark as new" : "Mark as done"}</button></form><Confirm action={removeLead.bind(null, l.id)} ask="Delete this person’s details? You cannot undo this.">Delete</Confirm></div>
    </li>)}</ul>
  </div>;
}
