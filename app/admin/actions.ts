"use server";
import { randomBytes } from "node:crypto";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { endSession, requireAdmin, startSession } from "@/lib/auth";
import { db, tooMany, visitorIp } from "@/lib/db";
import { KINDS, parse, slugify } from "@/lib/fields";
import { Prisma } from "@/lib/generated/prisma/client";
import { checkPassword, hashPassword } from "@/lib/password";
import { clearPhotos, savePhoto } from "@/lib/photos";
import { firstPosition, getItem, table, write, type KindName } from "@/lib/store";
import { ZIPS } from "@/lib/zips";

export type Result = { errors?: Record<string, string>; message?: string } | null;

function known(kind: string): KindName {
  return Object.hasOwn(KINDS, kind) ? (kind as KindName) : notFound();
}

export async function login(_: Result, form: FormData): Promise<Result> {
  const email = String(form.get("email") ?? "").trim().toLowerCase().slice(0, 200), password = String(form.get("password") ?? "").slice(0, 500);
  const limited = await Promise.all([tooMany(`login:${visitorIp(await headers())}`, 10, 15), tooMany(`login:${email}`, 20, 15)]);
  if (limited.includes(true)) return { message: "Too many tries. Wait 15 minutes, then try again." };
  const admin = await db.admin.findUnique({ where: { email } });
  // An unknown email takes as long as a wrong password, so neither gives the other away
  const ok = admin ? await checkPassword(password, admin.password) : (await hashPassword(password), false);
  if (!ok) return { message: "That email and password do not match. Check both and try again." };
  await startSession(email);
  redirect("/admin");
}

export async function logout() {
  await endSession();
  redirect("/admin/login");
}

/** Shows the change on the site at once, and clears photos that nothing uses any more. */
async function publish() {
  revalidatePath("/", "layout");
  await clearPhotos().catch((e) => console.error("Unused photos were not cleared", e)); // tried again on the next save
}

export async function save(name: string, id: string | null, _: Result, form: FormData): Promise<Result> {
  await requireAdmin();
  const kind = known(name);
  const { data, errors } = parse(KINDS[kind].fields, form);
  const old = id ? await getItem(kind, id) : null;
  if (id && !old) return { message: "This was deleted in another window. Go back and add it again." };

  if (kind === "listings" && !errors.zip && !errors.position && !data.position && !ZIPS[data.zip as string]) errors.position = "We have no map position for this ZIP. Paste one here.";
  if (Object.keys(errors).length) return { errors, message: "Nothing was saved. Fix the fields marked in red." };

  if (kind === "videos") {
    const was = old?.data;
    if (was && was.id === data.id && was.wide === !!data.wide) data.cover = was.cover;
    else {
      const cover = await videoCover(data.id as string, !!data.wide);
      if (!cover) return { errors: { id: "YouTube has no cover picture for this link. Check that the video is public." }, message: "Nothing was saved." };
      data.cover = cover;
    }
  }
  if (!old && (kind === "listings" || kind === "blog")) {
    // Set once. The address of a page never changes, so links people have shared keep working
    const slug = slugify(kind === "listings" ? `${data.name} ${data.city}` : String(data.title)) || kind;
    const taken = kind === "listings" ? await db.listing.count({ where: { slug } }) : await db.article.count({ where: { slug } });
    data.slug = taken ? `${slug}-${randomBytes(3).toString("hex")}` : slug;
  }

  const published = form.get("published") === "on";
  try {
    // parse() checked every field against this kind's form, which TypeScript cannot follow
    await write[kind](id, data as never, id ? { published } : { published, position: await firstPosition(kind) });
  } catch (e) {
    const code = e instanceof Prisma.PrismaClientKnownRequestError ? e.code : "";
    if (code === "P2002") return { message: "Nothing was saved. This is already on the list." };
    if (code === "P2003") return { message: "Nothing was saved. A photo is no longer stored, so add it again." };
    throw e;
  }
  await publish();
  redirect(`/admin/${kind}?done=${published ? "live" : "hidden"}`);
}

/** Copies the cover from YouTube, so visitors load nothing from there until they press play. */
async function videoCover(id: string, wide: boolean) {
  for (const name of wide ? ["maxresdefault", "hqdefault"] : ["oardefault", "hq720", "hqdefault"]) {
    try {
      const r = await fetch(`https://i.ytimg.com/vi/${id}/${name}.jpg`, { signal: AbortSignal.timeout(6000) });
      const src = r.ok ? await savePhoto(Buffer.from(await r.arrayBuffer())) : null;
      if (src) return src;
    } catch (e) { console.error("Video cover failed", e); }
  }
  return null;
}

export async function toTop(name: string, id: string) {
  await requireAdmin();
  const kind = known(name);
  await table(kind).update({ where: { id }, data: { position: await firstPosition(kind) } });
  await publish();
}

export async function remove(name: string, id: string) {
  await requireAdmin();
  const kind = known(name);
  await table(kind).deleteMany({ where: { id } });
  await publish();
  redirect(`/admin/${kind}?done=deleted`);
}

export async function saveHome(_: Result, form: FormData): Promise<Result> {
  await requireAdmin();
  const { data, errors } = parse([{ name: "zip", label: "", type: "zip" }, { name: "maxPrice", label: "", type: "number", max: 2e9 }], form);
  if (Object.keys(errors).length) return { errors, message: "Nothing was saved. Fix the fields marked in red." };
  const slugs = [...new Set(form.getAll("slug").map(String).filter(Boolean))].slice(0, 4);
  const homes = await db.listing.findMany({ where: { slug: { in: slugs } }, select: { id: true, slug: true } });
  const picks = slugs.flatMap((s) => homes.find((h) => h.slug === s)?.id ?? []).map((listingId, i) => ({ slot: i + 1, listingId }));
  const rule = { zip: data.zip as string, maxPrice: Math.round(data.maxPrice as number) };
  await db.$transaction([db.homeRule.upsert({ where: { id: 1 }, create: rule, update: rule }), db.homePick.deleteMany(), db.homePick.createMany({ data: picks })]);
  await publish();
  return { message: "Saved. The home page is up to date." };
}

async function setListing(id: string, data: Prisma.ListingUncheckedUpdateManyInput) {
  await requireAdmin();
  await db.listing.updateMany({ where: { id }, data });
  await publish();
}
export const setFeatured = async (id: string, featured: boolean) => setListing(id, { featured });
export const setSold = async (id: string, sold: boolean) => setListing(id, { tagName: sold ? "Sold" : null });

export async function setLeadDone(id: string, done: boolean) {
  await requireAdmin();
  await db.lead.updateMany({ where: { id }, data: { done } });
  revalidatePath("/admin", "layout");
}

export async function removeLead(id: string) {
  await requireAdmin();
  await db.lead.deleteMany({ where: { id } });
  revalidatePath("/admin", "layout");
}
