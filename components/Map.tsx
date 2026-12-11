"use client";
/* Illustrative maps in the brand style. Swap for a live map provider, using the same colors, with the MLS feed. */
import { shortMoney, type Listing } from "@/lib/data";

type Pt = [number, number];
const TOWNS: [string, number, number][] = [["Walnut Creek", -122.065, 37.906], ["Lafayette", -122.118, 37.886], ["Orinda", -122.18, 37.877], ["Pleasant Hill", -122.067, 37.948], ["Concord", -122.02, 37.978], ["Martinez", -122.134, 38.013], ["Alamo", -122.032, 37.85], ["Danville", -121.999, 37.822], ["San Ramon", -121.985, 37.766], ["Dublin", -121.94, 37.703], ["Castro Valley", -122.08, 37.695], ["Benicia", -122.158, 38.09]];
const ROADS: Pt[][] = [[[-122.11, 38.1], [-122.12, 38.03], [-122.07, 37.985], [-122.062, 37.94], [-122.066, 37.9], [-122.04, 37.86], [-122, 37.82], [-121.97, 37.77], [-121.935, 37.7], [-121.92, 37.63]], [[-122.066, 37.897], [-122.12, 37.892], [-122.18, 37.88], [-122.26, 37.85]], [[-122.28, 38.02], [-122.18, 38.01], [-122.12, 38.003], [-122.04, 38.0], [-121.96, 38.02], [-121.8, 38.0]], [[-122.22, 37.77], [-122.15, 37.7], [-122.09, 37.64]], [[-122.1, 37.69], [-122.0, 37.7], [-121.8, 37.7]]];
const MINOR: Pt[][] = [[[-122.066, 37.905], [-122.03, 37.925], [-121.98, 37.945], [-121.93, 37.98]], [[-122.062, 37.94], [-122.03, 37.975], [-122.02, 38.01]], [[-122.11, 37.885], [-122.13, 37.84], [-122.12, 37.8]], [[-122.066, 37.94], [-122.1, 37.96], [-122.134, 38.01]], [[-122, 37.82], [-121.95, 37.81], [-121.92, 37.76]]];
const HILLS: Pt[][] = [[[-121.97, 37.93], [-121.87, 37.96], [-121.8, 37.9], [-121.82, 37.82], [-121.94, 37.84]], [[-122.24, 37.87], [-122.14, 37.84], [-122.06, 37.77], [-122.02, 37.72], [-122.1, 37.72], [-122.19, 37.79]]];
const WATER: Pt[] = [[-122.4, 38.07], [-122.16, 38.035], [-122.1, 38.045], [-121.98, 38.06], [-121.8, 38.04], [-121.8, 38.075], [-122, 38.095], [-122.12, 38.07], [-122.4, 38.12]];
const W = 1000, H = 1200, S = 2000;
const X = (lon: number) => +((lon + 122.085) * S + W / 2).toFixed(1), Y = (lat: number) => +((38.06 - lat) * S * 1.265).toFixed(1);
const pts = (a: Pt[]) => a.map(([x, y]) => `${X(x)},${Y(y)}`).join(" ");

export function AreaMap({ homes, active, onPick }: { homes: Listing[]; active: string; onPick: (slug: string) => void }) {
  // Centered on the homes shown, so a county filter brings its pins into view
  const mean = (f: (l: Listing) => number, none: number) => homes.length ? homes.reduce((n, l) => n + f(l), 0) / homes.length : none;
  const shift = { translate: `${500 - mean((l) => X(l.lon), 500)}px ${350 - mean((l) => Y(l.lat), 350)}px` };
  return <div className="relative h-full overflow-hidden bg-[#e3eaf1]"><div style={shift} className="absolute top-0 left-1/2 -ml-[500px] h-[1200px] w-[1000px] origin-top scale-[.82] min-[1900px]:scale-100">
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} aria-hidden="true" overflow="visible">
      {HILLS.map((h, i) => <polygon key={i} points={pts(h)} fill="#D5E3D6" />)}<polygon points={pts(WATER)} fill="#B5D0EA" />
      {MINOR.map((r, i) => <polyline key={i} points={pts(r)} fill="none" stroke="#fff" strokeWidth="4" />)}
      {ROADS.map((r, i) => <g key={i} fill="none" strokeLinejoin="round"><polyline points={pts(r)} stroke="#fff" strokeWidth="10" /><polyline points={pts(r)} stroke="#9DB2C9" strokeWidth="2" /></g>)}
      {TOWNS.map(([n, x, y]) => <text key={n} x={X(x)} y={Y(y) + 38} textAnchor="middle" fontSize="16" fill="#35506F" stroke="#E3EAF1" strokeWidth="5" paintOrder="stroke">{n}</text>)}
      <text x={X(-121.93)} y={Y(37.885)} textAnchor="middle" fontSize="15" fill="#45694A">Mount Diablo</text>
    </svg>
    {homes.map((l) => <button key={l.slug} type="button" aria-label={`${l.name}, ${l.city}, ${shortMoney(l.price)}`} aria-pressed={active === l.slug} onClick={() => onPick(l.slug)} style={{ left: X(l.lon), top: Y(l.lat) }} className={`absolute -translate-1/2 rounded-full border-2 border-white px-3.5 py-2.5 text-[15px] leading-none font-medium whitespace-nowrap transition-colors duration-150 ${active === l.slug ? "z-10 bg-royal text-white" : "bg-white text-ink hover:bg-mist"}`}>{shortMoney(l.price)}</button>)}
  </div></div>;
}

export function StreetMap({ label, className = "h-[420px]" }: { label: string; className?: string }) {
  const w = 1920, h = 460;
  return <div role="img" aria-label={`Illustrated map marking ${label}`} className={`relative overflow-hidden bg-[#e3eaf1] ${className}`}>
    <svg className="absolute top-0 left-1/2 h-full w-auto min-w-full -translate-x-1/2" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="xMidYMid slice" fill="none">
      <path d={`M${w * .62} 0L${w * .9} 0L${w * .84} ${h * .5}L${w * .66} ${h * .42}Z`} fill="#D5E3D6" />
      {Array.from({ length: 48 }, (_, k) => k - 14).map((i) => <path key={i} d={`M${i * 92 - 200} -100L${i * 92 + 170} ${h + 120}`} stroke="#fff" strokeWidth={i % 4 ? 7 : 15} />)}
      {Array.from({ length: 23 }, (_, k) => k - 9).map((i) => <path key={i} d={`M-100 ${i * 84 + 320}L${w + 100} ${i * 84 - 120}`} stroke="#fff" strokeWidth={i % 3 ? 7 : 15} />)}
      <path d={`M-20 ${h * .78}C${w * .2} ${h * .7} ${w * .3} ${h * 1.02} ${w * .46} ${h + 30}`} stroke="#B5D0EA" strokeWidth="20" />
    </svg>
    <span data-pop className="absolute top-[48%] left-1/2 -translate-1/2 rounded-full border-2 border-white bg-royal px-3.5 text-white py-2.5 text-[15px] leading-none font-medium whitespace-nowrap">{label}</span>
  </div>;
}
