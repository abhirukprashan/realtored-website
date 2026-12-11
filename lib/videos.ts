export type Video = { id: string; title: string; kind: "Homes" | "Clients" | "Advice" | "Community"; sec: number; wide?: boolean; cover: string };

// Every video on the current site's Videos page, all from Ed's YouTube channel. Covers are in public/videos.
// These fill an empty database; after that, edit videos at /admin.
const ALL: Omit<Video, "cover">[] = [
  { id: "EWoylnqrUGk", title: "How we sold 940 Juanita Dr, El Sobrante", kind: "Homes", sec: 59, wide: true },
  { id: "h3Zpx9mBccg", title: "Inside Valeria, Fairfield", kind: "Homes", sec: 61 },
  { id: "yn77k1mO51U", title: "Michael and Kathleen on working with Ed", kind: "Clients", sec: 122 },
  { id: "5dgwN_9lYpI", title: "Lower your monthly payment with a buydown, with Brian Reeg", kind: "Advice", sec: 124 },
  { id: "7GCNjsQbnZI", title: "Welcome to Wallace Circle, Moraga", kind: "Homes", sec: 52 },
  { id: "O1FERbqSlus", title: "Eric Kogge on working with Ed", kind: "Clients", sec: 84 },
  { id: "BQ5Ny4hDe40", title: "Coming soon: your next home might be this one", kind: "Homes", sec: 57 },
  { id: "_iIaLpSHCmw", title: "Keller Williams RED Day", kind: "Community", sec: 30 },
  { id: "7J0B-kIHr2I", title: "Hidden gems in El Sobrante", kind: "Homes", sec: 116 },
  { id: "_kcPmpgrJeo", title: "Rash on working with Ed", kind: "Clients", sec: 83 },
  { id: "83P6kbjK93s", title: "Thinking of buying a home in 2026?", kind: "Advice", sec: 50 },
  { id: "LaKxsoz8gfg", title: "A home in Oakland", kind: "Homes", sec: 214 },
  { id: "ItpsLAqIG3c", title: "Your real estate partner, from start to sold", kind: "Advice", sec: 81 },
  { id: "UyMPxoDWMIg", title: "A unique custom property", kind: "Homes", sec: 291 },
  { id: "pacoxu104wI", title: "A home in Napa", kind: "Homes", sec: 207 },
  { id: "K_NtHOnDHk0", title: "Listen to experts: the best time to buy", kind: "Advice", sec: 40 },
  { id: "XAf8XjBzf3U", title: "A starter condo in El Sobrante", kind: "Homes", sec: 69 },
  { id: "H3qsVhm0EpE", title: "A townhouse in Hercules", kind: "Homes", sec: 183 },
  { id: "aeSwZe1ZC-Y", title: "A price improvement", kind: "Homes", sec: 81 },
  { id: "-U9TLoyGGO0", title: "A low-priced detached home in the Bay Area", kind: "Homes", sec: 108 },
];
export const VIDEOS: Video[] = ALL.map((v) => ({ ...v, cover: `/videos/${v.id}.jpg` }));
