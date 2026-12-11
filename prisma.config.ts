import { defineConfig } from "prisma/config";

try { process.loadEnvFile(".env.local"); } catch {} // not there on a host, which sets the values itself

const url = process.env.DATABASE_URL_UNPOOLED ?? process.env.DATABASE_URL;

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: { seed: "node prisma/seed.ts" },
  // Migrations need Neon's direct address, not the pooled one the site uses. The default wait of 5 seconds is too short on a slow connection
  datasource: { url: url && `${url}${url.includes("?") ? "&" : "?"}connect_timeout=30` },
});
