// Run with: npm test
import assert from "node:assert/strict";
import { KINDS, parse, slugify } from "./fields.ts";
import { csvLine } from "./csv.ts";
import { checkPassword, hashPassword } from "./password.ts";
import { HOME_PICK, LENDERS, LISTINGS, STORIES, VENDORS } from "./data.ts";
import { POSTS } from "./posts.ts";
import { VIDEOS } from "./videos.ts";

const form = (o) => { const f = new FormData(); for (const [k, v] of Object.entries(o)) f.set(k, v); return f; };
const one = (type, value, more = {}) => { const r = parse([{ name: "x", label: "", type, max: 1e9, ...more }], form({ x: value })); return r.errors.x ? "error" : r.data.x; };

assert.equal(one("number", "$1,295,000"), 1295000);
for (const v of ["-1", "abc", "0", "", "1e99"]) assert.equal(one("number", v), "error", v);
assert.equal(one("number", "", { optional: true }), 0);
for (const v of ["https://www.youtube.com/watch?v=EWoylnqrUGk&t=4s", "https://youtu.be/EWoylnqrUGk?si=a", "youtube.com/shorts/EWoylnqrUGk", "https://www.youtube.com/watch?app=desktop&v=EWoylnqrUGk", "EWoylnqrUGk"]) assert.equal(one("youtube", v), "EWoylnqrUGk", v);
for (const v of ["https://evil.example/watch?v=EWoylnqrUGk", "https://youtu.be/../../x", "javascript:alert(1)"]) assert.equal(one("youtube", v), "error", v);
assert.equal(one("time", "1:45"), 105);
assert.equal(one("time", "1:75"), "error");
assert.deepEqual(one("position", "37.906, -122.065"), [37.906, -122.065]);
assert.equal(one("position", "-122.065, 37.906"), "error", "swapped numbers are caught");
for (const v of ["https://evil.example/a.jpg", "/media/../api/lead", "//evil.example/a"]) assert.equal(one("photo", v), "error", v);
assert.equal(one("photos", "[]"), "error");
assert.equal(one("photos", "not json"), "error");
assert.equal(one("sections", '[{"heading":"Do","items":[["a",""]]}]'), "error");
assert.equal(one("select", "Moon", { options: [["House", ""]] }), "error");
assert.equal(slugify("Ed’s 12 Oak St. — Élan"), "eds-12-oak-st-elan");

// Everything the site starts with can be opened and saved again in the dashboard
const asStored = (d) => JSON.parse(JSON.stringify(d).replace(/"\/(images|videos)\/[^"]+"/g, '"/media/00000000-0000-4000-8000-000000000000"'));
const write = (f, v) => Array.isArray(v) ? JSON.stringify(v) : v === true ? "on" : f.type === "time" ? `${Math.floor(v / 60)}:${String(v % 60).padStart(2, "0")}` : v === undefined ? "" : String(v);
for (const [kind, items] of Object.entries({ listings: LISTINGS, stories: STORIES, videos: VIDEOS, lenders: LENDERS, vendors: VENDORS, blog: POSTS }))
  for (const d of asStored(items)) {
    const { data, errors } = parse(KINDS[kind].fields, form(Object.fromEntries(KINDS[kind].fields.map((f) => [f.name, write(f, d[f.name])]))));
    assert.deepEqual(errors, {}, `${kind} ${d.name ?? d.title}`);
    for (const f of KINDS[kind].fields) assert.deepEqual(data[f.name], d[f.name], `${kind} ${f.name}`);
  }
assert.ok(HOME_PICK.zip);

assert.equal(csvLine(["=HYPERLINK(1)", 'say "hi"', "a,b"]), `"'=HYPERLINK(1)","say ""hi""","a,b"`);

const stored = await hashPassword("a long test phrase");
assert.ok(await checkPassword("a long test phrase", stored));
assert.ok(!(await checkPassword("a long test phrasE", stored)));
console.log("fields ok");
