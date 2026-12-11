// Run with: npm test
import assert from "node:assert/strict";
import { pickHomes } from "./pick.ts";

const home = (slug, zip, price, lon, type = "House") => ({ slug, zip, price, lon, lat: 37.9, type });
const all = [
  ...Array.from({ length: 8 }, (_, i) => home(`in${i}`, "94596", 9e5, -122)),
  home("dear", "94596", 9e6, -122), home("shop", "94596", 5e5, -122, "Commercial"),
  home("far", "94510", 8e5, -123), home("near", "94523", 8e5, -122.1),
];
const rule = { zip: "94596", maxPrice: 1e6, slugs: [] };
const names = (r, w = 1, from = all) => pickHomes(from, r, w).map((l) => l.slug);

assert.equal(names(rule).length, 4);
assert.ok(names(rule).every((s) => s.startsWith("in")), "stays inside ZIP, price and homes only");
assert.deepEqual(names(rule), names(rule), "same all week");
assert.ok(new Set([1, 2, 3, 4, 5].map((w) => names(rule, w).join())).size > 1, "changes between weeks");
assert.equal(names({ ...rule, slugs: ["far", "gone"] })[0], "far", "Ed's pick leads, a sold home is skipped");
assert.deepEqual(names(rule, 1, all.slice(7)), ["in7", "near", "far"], "fills from the nearest homes");
