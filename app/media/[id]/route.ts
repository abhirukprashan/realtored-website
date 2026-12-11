import { readPhoto } from "@/lib/photos";

/** The bucket is private, so photos are read here and cached by browsers for good: a photo's address never gets new content. */
export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const p = /^[\da-f]{8}(-[\da-f]{4}){3}-[\da-f]{12}$/.test(id) ? await readPhoto(id) : null;
  if (!p) return new Response("Not found", { status: 404 });
  return new Response(p.body, { headers: { "Content-Type": p.type, "Cache-Control": "public, max-age=31536000, immutable", "X-Content-Type-Options": "nosniff" } });
}
