# Ed Edirisooriya website

Next.js, Tailwind CSS and GSAP. Design rules are in `DESIGN.md`.

    npm install
    npm run dev      # http://localhost:3000
    npm run build && npm start

- `app/` pages, `components/` shared pieces, `lib/data.ts` all wording lists, contact details and sample homes.
- `app/globals.css` color tokens, type styles and the roofline hero.
- `components/PageMotion.tsx` scroll and load animation. Add `data-lines`, `data-rise`, `data-photo`, `data-person`, `data-fill`, `data-zoom`, `data-count`, `data-draw` or `data-pop` to an element to animate it.
- `components/Transition.tsx` page transition. Use its `Link` for links between pages.

## Before launch

1. Set `LEAD_WEBHOOK_URL` (see `.env.example`) so forms reach Ed. Add rate limiting or a CAPTCHA if spam appears.
2. Replace the sample homes in `lib/data.ts` and the drawn maps with the MLS feed and a map provider, then remove `robots: { index: false }` from both listings pages.
3. Move the privacy policy and terms into this site. The footer still links to the old ones.
4. Settle the open questions at the end of `DESIGN.md`.
