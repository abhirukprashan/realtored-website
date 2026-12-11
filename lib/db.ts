import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "./generated/prisma/client.ts";

const g = globalThis as { db?: PrismaClient };

function connect() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error('DATABASE_URL is missing. Run "neon env pull" to get it.');
  // Same full certificate check the driver does today, written out because a later version of it will do less for "require"
  return new PrismaClient({
    adapter: new PrismaPg({ connectionString: url.replace("sslmode=require", "sslmode=verify-full"), max: 5, idleTimeoutMillis: 60_000 }),
    // Opening a connection far from the database, or waking it up, can take longer than the default 2 seconds
    transactionOptions: { maxWait: 15_000, timeout: 30_000 },
  });
}

export const db = (g.db ??= connect());

/** True once a key has been used more than `max` times within the last minutes. Counts this use. */
export async function tooMany(key: string, max: number, minutes: number) {
  await db.hit.deleteMany({ where: { at: { lt: new Date(Date.now() - 864e5) } } });
  await db.hit.create({ data: { key } });
  return (await db.hit.count({ where: { key, at: { gt: new Date(Date.now() - minutes * 6e4) } } })) > max;
}

/** The address added by the nearest proxy. Earlier ones in the list can be made up by the visitor. */
export const visitorIp = (h: Headers) => h.get("x-forwarded-for")?.split(",").pop()?.trim() || "unknown";
