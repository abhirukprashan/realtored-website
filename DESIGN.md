# Design: Ed Edirisooriya, REALTOR®

The working design reference for this website. It condenses the design guidelines PDF, which is kept outside this repository. Revised after the client meeting of December 10, 2026; where this file and the PDF differ, this file is right.

## Idea

**One word. One roofline. One clear action.**

Each main page opens with a single giant word standing behind a real building, or behind Ed. A short line above completes the sentence. Below the hero, pages go quiet: white space, large type, plain words.

| Page | Line | Word | Word color |
|---|---|---|---|
| Home | Buy or sell with | Realtor**ed** | White to pale blue, "ed" in flat white |
| Buy | Let's find your way | Home. | White to pale blue |
| Sell | Prepared, priced and | Sold. | White to pale blue |
| About | Hello, I'm | Ed. | White on royal, Ed stands in front |

## Color

| Token | Hex | Use |
|---|---|---|
| `ink` | `#0B1B33` | Text, panels, footer, secondary buttons |
| `royal` | `#16338F` | The main action, the background behind Ed, hero skies |
| `navy` | `#10256B` | Large blocks, hover on royal |
| `mist` | `#F3F4F7` | Quiet sections and cards |
| `white` | `#FFFFFF` | Most of every page |
| `gold` | `#E3B341` | Featured homes only |
| `slate` | `#4A5B70` | Secondary text |
| `steel` | `#9AA5B8` | Chart lines |
| `line` | `#C9D4E0` | Dividers |
| `field` | `#8394A8` | Field and chip borders |
| `haze` | `#B9C7D8` | Secondary text on ink or navy |

- No yellow or light blue palettes. The site is royal dark blue, white and ink.
- The accent is royal on light areas and white on dark ones. `.on-dark` switches it.
- Show one main button in view at a time. Other buttons are ink or outlined.
- Text on royal is white (11:1). Text on gold is ink (8.7:1).
- Royal also marks the chosen map pin and the chosen group of lines.
- Gold means "Featured" and nothing else.
- Strategy in Real Estate green `#053b21` (`forest`) appears only in the brokerage band on Home and About, laid out like his For Sale sign: gold frame, swallowtail ribbon, gold phone number, no photo of Ed. Everything else stays Ed’s blue, gold and white.

## Type

Host Grotesk, self-hosted, weights 400 and 500 only. Sentence case everywhere.

| Style | Desktop | Phone | Tracking |
|---|---|---|---|
| Realtored | 24.1vw | 23.4vw | -5.5% |
| Other hero words | 34 to 49vw | 36 to 78vw | -6.5% |
| Page title | 72 to 120 px | 46 to 60 px | -4.5% |
| Heading | 60 / 1.04 | 40 / 1.04 | -4% |
| Subheading | 28 / 1.18 | 24 / 1.18 | -2.5% |
| Lead | 22 / 1.48 | 19 / 1.48 | -1% |
| Body | 18 / 1.55 | 17 / 1.55 | 0 |
| Label, button | 15 to 16, weight 500 | same | 0 |
| Legal | 14 / 1.5 | same | 0 |

Keep reading text to about 70 characters a line. Nothing is smaller than 13 px.

## Shape

- **People are ovals.** Ed always sits on royal.
- **Places are square.** Photos of homes have sharp corners.
- **Actions are pills.** Small tags on photos are the one exception.
- Form fields have an 8 px radius.

## Layout

| | Desktop | Phone |
|---|---|---|
| Columns | 12 | 1 |
| Column gap | 24 px | 14 px |
| Page margin | 56 px | 20 px |
| Between sections | 136 px | 84 px |
| Heading to content | 44 to 56 px | 32 to 44 px |
| Touch target | 44 px or more | 46 px or more |

The phone layout runs up to 800 px. Between 801 and 1199 px, the desktop grid scales down; that range was never drawn in the PDF.

## Logo

- Ed’s logo from December 2026: the ED letters inside their oval, always together. Its thin lines are strengthened so they survive at menu size. Only the browser-tab icon shows the letters alone.
- `ed-oval-light.png` (cream) goes on royal and other dark backgrounds. `ed-oval-dark.png` (navy `#282E68`) goes on white and mist.
- `strategy-logo.svg` (gold) goes on forest and ink only. `strategy-mark.svg`, its hexagon alone, also works on white.
- The header shows Ed’s logo, a thin line, then the Strategy hexagon and name. Both logos are 48 px high. The footer pairs them with Ed's name and "REALTOR®, DRE 02187575".
- Smallest width is 35 px. Leave half its width clear on every side.

## The roofline hero

Four layers, back to front:

1. **Sky.** A photo with clear sky. On Buy and Sell it is multiplied over royal, so any sky turns royal blue.
2. **Word.** Shaded toward the sky color where it meets the roof.
3. **Roof.** The same photo, clipped along the roofline with CSS `clip-path`. Home is different: `hero-stone.webp` is a traditional family home already cut out of its sky, over a CSS gradient, with the neighbours behind the word and the main house in front. It covers up to a third of any letter. "ed" stays fully clear.
4. **Controls.** The line, menu, search bar and one white proof card. None may touch the word.

The word is decoration. Screen readers get the full sentence from one `h1`. Photos need a clean roofline with no trees across it.

## Components

- **Buttons:** 52 px high (44 small). Royal for the main action (white on dark areas), ink for secondary, outline for tertiary.
- **Chips:** 46 px high. Selected is ink with white text.
- **Listing card:** 4:3 photo, then price, facts, name and city. The whole card is one link. On hover the photo scales to 103%.
- **The 90 lines:** ninety bars for ninety tasks, grouped by stage. The chosen group grows and takes the accent color. Arrow keys move between groups.
- **Fields:** 56 px high, label always above. Errors say how to fix the problem.
- **Menu:** Home, Listings, Buy, Sell, Stories, Blog, Resources, About, at 17 px and weight 500. Listings, Buy, Sell and Resources open a drop-down; Buy ends with "Search homes". Add items in `MENU` in `lib/data.ts`. Fixed on every page. Clear over a hero, then white with navy letters once the page scrolls. On Listings, the filters stay fixed with it on desktop. That page shows no title, only a hidden one for screen readers.
- **Hero search bar:** frosted glass. An ink tint of at least 54% over a 22 px blur, with a thin white edge. It is the only glass on the site.
- **Video tile:** a tall cover with 20 px corners, the one photo shape that is rounded. Play button, title and length sit on an ink fade at the top. Sentence case, no emoji. YouTube loads only after a press.
- **Video carousel:** on mist, under a centered heading and one ink button. Cards run off both edges of the screen. Their height follows the screen, so heading, cards and controls show in one view.
- **Proof card:** Ed's face, then "90 ways we help our clients" as a plain line. No oversized number.
- **Listing on a phone:** "See it with Ed" sits under the price and jumps to the booking panel.
- **Dashboard (/admin, "Staff login" at the bottom of the footer):** Same fields, pills and type as the site. Photo header behind ribbed glass with the greeting and tabs, then white cards with rounded corners (the only place cards are rounded). Charts use royal, gold only for Sold and Featured. Every number comes from the database. No scroll animation. Errors sit under their field and say how to fix it. Deleting asks first.
- **Listings bar:** On phones and tablets the categories scroll sideways in one row. Categories sit above the search fields, which are 48 px high and carry no label above: each names itself ("Any beds"). Featured comes first, in gold, then All, Residential, Commercial and Empty lots.
- **Homes to see this week:** four homes. Ed's own picks come first; the rest are shuffled weekly from one ZIP and price limit, then filled from the nearest towns. Set in `HOME_PICK`.
- **Lender:** photo in an oval, name, NMLS number, phone and email.
- **Article:** date, title, short intro, then grouped points. Add to `lib/posts.ts`.

## Motion

Motion explains the idea, then gets out of the way. It is built with GSAP.

| Moment | Behavior |
|---|---|
| Hero, on load | The word rises 60 px from behind the roof in 900 ms, easing out. The house settles from 107% to full size, then the line rises word by word and the controls follow. |
| Hero, on scroll | The word moves at 85% of scroll speed, the roof at 100%. This is the only parallax. |
| Key statements | Words go from 45% to full as the reader scrolls through them. One or two per page. |
| Large photos | Ease from 118% to full size inside their frame while scrolling. |
| Figures | Count up once to prices and facts. |
| Footer | The hero roofline is drawn in white as the reader reaches it. |
| Video carousel | Cards rise in once, then drift sideways at 36 px a second without end. It stops for a pointer, keyboard focus or the pause button, and can be swiped, dragged or moved with arrows. |
| Map pin | Drops into place once. |
| Page change | An ink panel cut to the roofline rises, then clears upward. |
| Headings | Lines rise into place once as they enter view. |
| Photos of places | Uncovered from the bottom edge up, once. |
| People | The oval scales up slightly, once. |
| The 90 lines | Grow from the baseline on entry. A chosen group grows in 400 ms. |
| Calculator | Figures and bars move to the new value. |
| Buttons and links | 150 ms. Buttons lean up to 5 px toward a mouse. |

With "reduce motion" on, everything appears in place and pages change at once. Content must never depend on an animation to become visible.

## Voice

Ed sounds like a person who will tell you the truth about a house. Short sentences, plain numbers, no pressure.

| Write | Instead of |
|---|---|
| Get my value | Submit |
| You get a short list, not a feed. | We leverage cutting-edge search tools. |
| Enter a 10-digit phone number. | Invalid input |

Never invent figures, reviews or sales. Testimonials use exact words and real names, with written permission.

## Required wording

- **Every page:** Ed's name, REALTOR®, DRE 02187575, Strategy in Real Estate, office address, Equal Housing Opportunity, and privacy, terms and accessibility links.
- **Forms:** the consent wording, with an unticked box.
- **Lenders and vendors:** "Listed for convenience, not as an endorsement."
- **Calculator:** "An estimate, not a loan offer", with assumptions shown. Property tax is 1.25% of price a year.
- **Listings:** MLS source, broker credit and update time, once the feed is connected.

## Access and speed

- WCAG 2.2 AA. Text contrast is at least 4.5:1.
- Focus is a 3 px ink ring with a 3 px gap, or white on dark areas.
- The map always has a matching list.
- Largest content visible within 2.5 seconds on a mid-range phone. Hero photo under 300 KB as AVIF or WebP.
- Old addresses redirect to their new pages.

## Still needed from Ed

1. The brokerage’s own DRE license number, and its approval of how its logo is used.
2. The web address: realtored.net or edrealty.ca.
3. The towns he covers in Contra Costa, Alameda and Solano counties.
4. The MLS feed and its display rules. Current homes, prices and maps are samples.
5. Vector files of the ED letters.
6. Written permission from each client quoted or pictured.
7. Approval to use "Realtored", given the REALTOR® trademark rules.
8. Approval of all new wording, including "Ed's take" and the blog articles.
9. The ZIP and highest price for the home page picks. Now 94596 and $1.5m.
10. His final lender list, with permission to use each photo.
11. Anyone on his new team to show, with a photo, role and license number.
12. The addresses of his Google and Yelp review pages.
