import { contactError } from "@/lib/validate";

// Sends each enquiry to LEAD_WEBHOOK_URL (a CRM, Zapier, Make or similar) as JSON.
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

  const url = process.env.LEAD_WEBHOOK_URL;
  if (!url) {
    // Never claim a message was sent when there is nowhere to send it.
    if (process.env.NODE_ENV !== "production") return Response.json({ ok: true, preview: true });
    return Response.json({ error: "Not connected" }, { status: 503 });
  }
  const lead = { kind: s("kind"), details: s("details"), name: s("name"), contact: s("contact"), message: s("message"), consent: true, at: new Date().toISOString() };
  try {
    const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(lead), signal: AbortSignal.timeout(8000) });
    if (!r.ok) throw new Error(String(r.status));
    return Response.json({ ok: true });
  } catch (e) {
    console.error("Lead delivery failed", e);
    return Response.json({ error: "Delivery failed" }, { status: 502 });
  }
}
