import { signedIn } from "@/lib/auth";
import { MAX_PHOTO, savePhoto } from "@/lib/photos";

export async function POST(req: Request) {
  if (!(await signedIn())) return Response.json({ error: "Your sign-in ran out. Sign in again in another tab, then retry." }, { status: 401 });
  if (Number(req.headers.get("content-length") ?? Infinity) > MAX_PHOTO) return Response.json({ error: "That photo is too large." }, { status: 413 });
  try {
    const src = await savePhoto(Buffer.from(await req.arrayBuffer()));
    return src ? Response.json({ src }) : Response.json({ error: "Use a JPG, PNG or WebP photo." }, { status: 400 });
  } catch (e) {
    console.error("Photo was not stored", e);
    return Response.json({ error: "The photo could not be stored. Try again in a minute." }, { status: 502 });
  }
}
