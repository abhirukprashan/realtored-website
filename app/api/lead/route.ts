import { db, tooMany, visitorIp } from "@/lib/db";
import { contactError } from "@/lib/validate";

// Saves each enquiry for the dashboard, and sends it to LEAD_WEBHOOK_URL (a CRM, Zapier, Make or similar) when that is set.
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    const raw = await req.text();
    if (raw.length > 10_000) return Response.json({ error: "Too long" }, { status: 413 });
    body = JSON.parse(raw);
    if (!body || typeof body !== "object") throw new Error();
  } catch {
    return Response.json({ error: "Bad request" }, { status: 400 });
  }
  const s = (k: string) => (typeof body[k] === "string" ? (body[k] as string).trim().slice(0, 2000) : "");
  if (s("company")) return Response.json({ ok: true }); // hidden field, only bots fill it in
  if (contactError(s("contact")) || body.consent !== true) return Response.json({ error: "Check the form" }, { status: 400 });

  const lead = { kind: s("kind"), details: s("details"), name: s("name"), contact: s("contact"), message: s("message") };
  const url = process.env.LEAD_WEBHOOK_URL;
  let saved = false;
  try {
    if (await tooMany(`lead:${visitorIp(req.headers)}`, 10, 10)) return Response.json({ error: "Too many messages" }, { status: 429 });
    await db.lead.create({ data: lead });
    saved = true;
  } catch (e) { console.error("Lead was not saved", e); }
  // Never claim a message was sent when it was not saved
  if (!url) return saved ? Response.json({ ok: true }) : Response.json({ error: "Not saved" }, { status: 503 });
  try {
    const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...lead, consent: true, at: new Date().toISOString() }), signal: AbortSignal.timeout(8000) });
    if (!r.ok) throw new Error(String(r.status));
    return Response.json({ ok: true });
  } catch (e) {
    console.error("Lead delivery failed", e);
    if (saved) return Response.json({ ok: true }); // it is waiting in the dashboard
    return Response.json({ error: "Delivery failed" }, { status: 502 });
  }
}
