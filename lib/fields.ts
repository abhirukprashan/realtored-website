import { COUNTIES, money } from "./data.ts";
import { contactError } from "./validate.ts";

// The dashboard's forms. Each field here becomes an input, and parse() checks what comes back.
export type Field = {
  name: string; label: string; hint?: string; optional?: boolean; options?: readonly (readonly [string, string])[]; max?: number; wide?: boolean;
  type?: "text" | "area" | "number" | "select" | "check" | "photo" | "photos" | "sections" | "contact" | "date" | "youtube" | "time" | "zip" | "position";
};
type Data = Record<string, unknown>;
type Kind = { many: string; one: string; site: string; title: string; sub: (d: Data) => string; fields: Field[] };

const text = (d: Data, ...keys: string[]) => keys.map((k) => d[k]).filter(Boolean).join(", ");

export const KINDS: Record<string, Kind> = {
  listings: {
    many: "Listings", one: "listing", site: "/listings", title: "name", sub: (d) => `${money(d.price as number)}, ${text(d, "city", "tag")}${d.featured ? ", Featured" : ""}${d.sample ? ", Sample" : ""}`,
    fields: [
      { name: "photos", label: "Photos", type: "photos", hint: "The first photo is the main one.", wide: true },
      { name: "name", label: "Address or name", hint: "For example, 12 Oak Street" },
      { name: "price", label: "Price ($)", type: "number", max: 2e9 },
      { name: "city", label: "City" },
      { name: "zip", label: "ZIP", type: "zip" },
      { name: "county", label: "County", type: "select", options: COUNTIES.map((c) => [c, c] as const) },
      { name: "type", label: "Category", type: "select", options: [["House", "Residential"], ["Commercial", "Commercial"], ["Lot", "Empty lot"]] },
      { name: "beds", label: "Bedrooms", type: "number", max: 99, optional: true },
      { name: "baths", label: "Bathrooms", type: "number", max: 99, optional: true },
      { name: "sqft", label: "Square feet", type: "number", max: 1e7, optional: true },
      { name: "lot", label: "Lot size (acres)", type: "number", max: 1e5, optional: true },
      { name: "tag", label: "Label on the photo", type: "select", optional: true, options: [["", "None"], ["Just listed", "Just listed"], ["Price drop", "Price drop"], ["Sold", "Sold"]] },
      { name: "position", label: "Map position", type: "position", optional: true, hint: "Leave empty to use the middle of the ZIP. For the exact spot, right-click it in Google Maps and paste the two numbers." },
      { name: "take", label: "Ed’s take", type: "area", optional: true, wide: true, hint: "A few honest sentences about the home." },
      { name: "featured", label: "Featured", type: "check", optional: true },
      { name: "sample", label: "This is a sample, not a real home", type: "check", optional: true },
    ],
  },
  stories: {
    many: "Stories", one: "story", site: "/stories", title: "name", sub: (d) => text(d, "role"),
    fields: [
      { name: "quote", label: "What they said", type: "area", wide: true, max: 300, hint: "Use their exact words, without quote marks." },
      { name: "name", label: "Name" },
      { name: "role", label: "They were", type: "select", options: ["Buyer", "Buyers", "First-time buyer", "First-time buyers", "Seller", "Sellers"].map((r) => [r, r] as const) },
      { name: "photo", label: "Photo", type: "photo", optional: true, wide: true },
    ],
  },
  videos: {
    many: "Videos", one: "video", site: "/stories#videos", title: "title", sub: (d) => text(d, "kind"),
    fields: [
      { name: "id", label: "YouTube link", type: "youtube", wide: true, hint: "Paste the address of the video or Short." },
      { name: "title", label: "Title", wide: true },
      { name: "kind", label: "About", type: "select", options: ["Homes", "Clients", "Advice", "Community"].map((r) => [r, r] as const) },
      { name: "sec", label: "Length", type: "time", hint: "Minutes and seconds, like 1:45" },
      { name: "wide", label: "This is a wide video, not an upright Short", type: "check", optional: true },
    ],
  },
  lenders: {
    many: "Lenders", one: "lender", site: "/lenders", title: "name", sub: (d) => text(d, "role", "phone"),
    fields: [
      { name: "name", label: "Name" },
      { name: "role", label: "Job title" },
      { name: "nmls", label: "NMLS number" },
      { name: "phone", label: "Phone", type: "contact" },
      { name: "email", label: "Email", type: "contact" },
      { name: "photo", label: "Photo", type: "photo", optional: true, wide: true, hint: "Without a photo, the page shows initials." },
    ],
  },
  vendors: {
    many: "Vendors", one: "vendor", site: "/resources#pros", title: "name", sub: (d) => text(d, "service", "phone"),
    fields: [
      { name: "name", label: "Business name" },
      { name: "phone", label: "Phone", type: "contact" },
      { name: "group", label: "Filter", hint: "One word for the button, like Roof" },
      { name: "service", label: "What they do", hint: "For example, Termite and pest" },
    ],
  },
  blog: {
    many: "Blog", one: "article", site: "/blog", title: "title", sub: (d) => text(d, "date"),
    fields: [
      { name: "title", label: "Title", wide: true },
      { name: "date", label: "Date", type: "date" },
      { name: "intro", label: "Introduction", type: "area", wide: true, max: 600 },
      { name: "parts", label: "Article", type: "sections", wide: true },
    ],
  },
};

const PHOTO = /^\/media\/[\da-f]{8}(-[\da-f]{4}){3}-[\da-f]{12}$/;
const isText = (v: unknown, max: number): v is string => typeof v === "string" && !!v.trim() && v.length <= max;

const json = (raw: string): unknown => { try { return JSON.parse(raw); } catch { return null; } };

/** Turns one field's text into its stored value, or explains what is wrong. */
function read(f: Field, raw: string): { value?: unknown; error?: string } {
  const bad = (error: string) => ({ error });
  if (f.type === "check") return { value: raw === "on" || undefined };
  if (f.type === "photos") {
    const list = json(raw);
    if (!Array.isArray(list) || !list.length) return bad("Add at least one photo.");
    if (list.length > 40) return bad("Use 40 photos or fewer.");
    if (!list.every((p) => Array.isArray(p) && PHOTO.test(String(p[0])) && typeof p[1] === "string" && p[1].length <= 200)) return bad("Add the photos again.");
    return { value: list.map(([src, alt]) => [src, alt.trim()]) };
  }
  if (f.type === "sections") {
    const list = json(raw);
    if (!Array.isArray(list) || !list.length || list.length > 30) return bad("Add at least one section.");
    if (!list.every((s) => isText(s?.heading, 200) && Array.isArray(s.items) && s.items.length && s.items.length <= 50 && s.items.every((i: unknown) => Array.isArray(i) && isText(i[0], 300) && isText(i[1], 5000))))
      return bad("Give every section a heading, and every point a title and text.");
    return { value: list.map((s) => ({ heading: s.heading.trim(), items: s.items.map((i: string[]) => [i[0].trim(), i[1].trim()]) })) };
  }
  if (!raw) return f.optional ? { value: f.type === "number" ? 0 : undefined } : bad("Fill this in.");
  switch (f.type) {
    case "number": {
      const n = Number(raw.replace(/[$,\s]/g, ""));
      return n >= 0 && n <= f.max! ? (n || f.optional ? { value: n } : bad("Enter a number above 0.")) : bad("Enter a number, like 1250.");
    }
    case "select": return f.options!.some(([v]) => v === raw) ? { value: raw } : bad("Choose one.");
    case "photo": return PHOTO.test(raw) ? { value: raw } : bad("Add the photo again.");
    case "contact": {
      if (f.name === "email" && !raw.includes("@")) return bad("Enter a full email, like you@example.com.");
      if (f.name === "phone" && raw.includes("@")) return bad("Enter a 10-digit phone number, like 925-555-0100.");
      const e = contactError(raw);
      return e ? bad(e) : { value: raw };
    }
    case "zip": return /^\d{5}$/.test(raw) ? { value: raw } : bad("Enter 5 digits, like 94596.");
    case "date": return /^\d{4}-\d\d-\d\d$/.test(raw) && !isNaN(Date.parse(raw)) ? { value: raw } : bad("Choose a date.");
    case "time": { const m = /^(\d{1,3}):([0-5]\d)$/.exec(raw); return m ? { value: +m[1] * 60 + +m[2] } : bad("Enter minutes and seconds, like 1:45."); }
    case "youtube": { const m = /^(?:https?:\/\/)?(?:www\.|m\.)?(?:youtu\.be\/|youtube\.com\/(?:shorts\/|embed\/|watch\?(?:[^#]*&)?v=))([\w-]{11})(?![\w-])/.exec(raw) ?? /^([\w-]{11})$/.exec(raw); return m ? { value: m[1] } : bad("Paste a YouTube link, like https://youtu.be/…"); }
    case "position": { const m = /^\(?(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\)?$/.exec(raw); return m && Math.abs(+m[1]) <= 90 && Math.abs(+m[2]) <= 180 ? { value: [+m[1], +m[2]] } : bad("Paste two numbers, like 37.906, -122.065."); }
    default: { const max = f.max ?? (f.type === "area" ? 3000 : 160); return raw.length <= max ? { value: raw } : bad(`Use ${max} characters or fewer.`); }
  }
}

export function parse(fields: Field[], form: FormData) {
  const data: Data = {}, errors: Record<string, string> = {};
  for (const f of fields) {
    const { value, error } = read(f, String(form.get(f.name) ?? "").trim());
    if (error) errors[f.name] = error;
    else if (value !== undefined) data[f.name] = value;
  }
  return { data, errors };
}

export const slugify = (s: string) => s.normalize("NFKD").replace(/[\u0300-\u036f’']/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 80);
