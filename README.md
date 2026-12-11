# Ed Edirisooriya website

Next.js, Tailwind CSS and GSAP. Design rules are in `DESIGN.md`.

    npm install
    neon link && neon deploy           # creates the services in neon.ts and writes .env.local
    npm run db:setup                   # tables and starting content, safe to run again
    npm run admin -- you@example.com "First name"   # add a dashboard sign-in, or set a new password
    npm run dev      # http://localhost:3000, dashboard at /admin
    npm run build && npm start

- `app/` pages, `components/` shared pieces, `lib/data.ts` wording lists, contact details and the starting content.
- `app/admin/` the dashboard: inquiries, listings, home page picks, stories, videos, lenders, vendors and blog. `lib/fields.ts` defines its forms and checks them. `lib/content.ts` is what the public pages read.
- `neon.ts` the Neon services: Postgres, and a private `uploads` bucket for dashboard photos. `lib/photos.ts` stores them and `/media/[id]` serves them.
- `.env.local` follows the branch you are on. `production` is the live data, so run `neon checkout dev --create` before trying things out.
- `prisma/schema.prisma` the tables, one for each kind of thing. After a change, run `npx prisma migrate dev --name what-changed` on a dev branch, then `npm run db:setup` against production. `lib/store.ts` turns rows into what pages and forms use. `prisma/seed.ts` loads the starting content and photos.
- `app/globals.css` color tokens, type styles and the roofline hero.
- `components/PageMotion.tsx` scroll and load animation. Add `data-lines`, `data-rise`, `data-photo`, `data-person`, `data-fill`, `data-zoom`, `data-count`, `data-draw` or `data-pop` to an element to animate it.
- `components/Transition.tsx` page transition. Use its `Link` for links between pages.

## Before launch

1. Give the host `DATABASE_URL` (the one with `-pooler`) and the four `AWS_` values from the production `.env.local`. Add a sign-in with `npm run admin`.
2. Inquiries appear in the dashboard. Set `LEAD_WEBHOOK_URL` as well if Ed wants an email or CRM entry for each one. Add a CAPTCHA if spam appears.
3. Delete the sample homes in the dashboard and add real ones. Sample homes are kept out of search engines. The maps are drawings until a map provider is added.
4. Move the privacy policy and terms into this site. The footer still links to the old ones.
5. Settle the open questions at the end of `DESIGN.md`.
