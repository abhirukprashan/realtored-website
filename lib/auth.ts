import { cache } from "react";
import { createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "./db";

const COOKIE = "ed_admin", DAYS = 14;
const hash = (token: string) => createHash("sha256").update(token).digest("hex"); // a leaked table cannot be used to sign in

export async function startSession(email: string) {
  const token = randomBytes(32).toString("base64url");
  await db.session.deleteMany({ where: { expires: { lt: new Date() } } });
  await db.session.create({ data: { token: hash(token), email, expires: new Date(Date.now() + DAYS * 864e5) } });
  (await cookies()).set(COOKIE, token, { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/admin", maxAge: DAYS * 86400 });
}

export async function endSession() {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (token) await db.session.deleteMany({ where: { token: hash(token) } });
  jar.delete({ name: COOKIE, path: "/admin" });
}

export async function signedIn() {
  return (await session())?.email ?? null;
}

/** Looked up once per page, however many parts of it ask. */
const session = cache(async () => {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  return (await db.session.findUnique({ where: { token: hash(token), expires: { gt: new Date() } }, select: { email: true, admin: { select: { name: true } } } }));
});

export async function currentAdmin() {
  return (await session())?.admin ?? redirect("/admin/login");
}

/** Call first in every dashboard page and action. */
export async function requireAdmin() {
  return (await signedIn()) ?? redirect("/admin/login");
}
