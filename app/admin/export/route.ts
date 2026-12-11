import { signedIn } from "@/lib/auth";
import { csvLine } from "@/lib/csv";
import { db } from "@/lib/db";

export async function GET() {
  if (!(await signedIn())) return new Response("Sign in first", { status: 401 });
  const leads = await db.lead.findMany({ orderBy: { createdAt: "desc" } });
  const rows = leads.map((l) => csvLine([l.createdAt.toISOString(), l.kind, l.name, l.contact, l.details, l.message, l.done ? "Done" : "New"]));
  // The first character tells Excel the file is UTF-8
  return new Response("\uFEFF" + [csvLine(["Date", "About", "Name", "Contact", "Details", "Message", "Status"]), ...rows].join("\r\n"), { headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": 'attachment; filename="inquiries.csv"', "Cache-Control": "no-store" } });
}
