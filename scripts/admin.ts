// Run with: npm run admin -- you@example.com "First name"
// Adds someone to the dashboard. For someone already there, it sets a new password and signs them out everywhere.
import { createInterface } from "node:readline/promises";
import { Writable } from "node:stream";
import { db } from "../lib/db.ts";
import { hashPassword } from "../lib/password.ts";

const name = (process.argv[3] ?? "").trim();
const email = (process.argv[2] ?? "").trim().toLowerCase();
if (!/^\S+@\S+\.\S+$/.test(email)) { console.error('Add an email and a name: npm run admin -- you@example.com "First name"'); process.exit(1); }
if (!name && !(await db.admin.count({ where: { email } }))) { console.error('Add their first name at the end: npm run admin -- you@example.com "First name"'); process.exit(1); }
process.stdout.write(`New password for ${email} (12 characters or more, hidden while you type): `);
const rl = createInterface({ input: process.stdin, output: new Writable({ write: (_c, _e, done) => done() }), terminal: process.stdin.isTTY });
const password = await rl.question("");
rl.close();
console.log();
if (password.length < 12) { console.error("Use 12 characters or more."); process.exit(1); }

const hash = await hashPassword(password);
await db.admin.upsert({ where: { email }, create: { email, name, password: hash }, update: { password: hash, ...(name && { name }) } });
await db.session.deleteMany({ where: { email } });
await db.$disconnect();
console.log(`Done. Sign in at /admin as ${email}.`);
