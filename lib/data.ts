export const SITE = {
  name: "Ed Edirisooriya",
  url: "https://www.realtored.net",
  phone: "925-818-0848",
  phone2: "707-741-1365",
  email: "ed@strategyinre.com",
  license: "REALTOR®, DRE 02187575",
  office: "Strategy in Real Estate",
  street: "201 N Civic Dr, Ste 130",
  city: "Walnut Creek, CA 94596",
};

// Links from the current site. Add the Google and Yelp review pages here once Ed sends them.
export const SOCIAL = [
  ["Facebook", "https://www.facebook.com/profile.php?id=100083564192437"],
  ["Instagram", "https://www.instagram.com/ed.edirisooriya/"],
  ["LinkedIn", "https://www.linkedin.com/in/ed-edirisooriya-a52a07117/"],
  ["YouTube", "https://www.youtube.com/@Realtor-Ed"],
  ["TikTok", "https://www.tiktok.com/@ed.edirisooriya"],
] as const;

export const COUNTIES = ["Contra Costa", "Alameda", "Solano"] as const;
export const countyLink = (c: string) => `/listings?county=${encodeURIComponent(c)}`;

// [label, address, drop-down links]. Add a line to add a menu item. An "alert:" address opens the form in ALERTS.
export const MENU: [string, string, [string, string][]?][] = [
  ["Home", "/"],
  ["Listings", "/listings", [["Featured", "/listings?show=featured"], ["Residential", "/listings?type=House"], ["Commercial", "/listings?type=Commercial"], ["Empty lots", "/listings?type=Lot"]]],
  ["Buy", "/buy", [["I’m a buyer", "/buy"], ["Price drop alert", "alert:price"], ["Just listed", "/listings?show=just-listed"], ["Buyers daily email alerts", "alert:buyers"], ["Mortgage calculator", "/buy#calculator"], ["Foreclosure alert", "alert:foreclosure"], ["Buying tips", "/blog"], ["90 ways we serve buyers", "/buy#ways"]]],
  ["Sell", "/sell", [["I’m a seller", "/sell"], ["What’s my home worth", "/sell#value"], ["Bid this property", "https://bidthisproperty.com/"], ["Sellers daily email alerts", "alert:sellers"], ["Mortgage calculator", "/resources#calculator"], ["Selling tips", "/resources#guides"], ["90 ways we serve sellers", "/sell#tasks"]]],
  ["Stories", "/stories"],
  ["Blog", "/blog"],
  ["Resources", "/resources", [["Free guides", "/resources#guides"], ["Vendor list", "/resources#pros"], ["Preferred lenders", "/lenders"]]],
  ["About", "/about"],
];

export const ALERTS: Record<string, { kind: string; title: string; text: string }> = {
  "alert:price": { kind: "Price drop alert", title: "Hear about price drops", text: "Ed gets in touch when a home drops in price. He will ask which areas suit you." },
  "alert:buyers": { kind: "Buyer email alerts", title: "Buyers daily email alerts", text: "Ed sets these up for you. He will ask about area, price and bedrooms." },
  "alert:foreclosure": { kind: "Foreclosure alert", title: "Looking for a great deal?", text: "Ed gets in touch when a foreclosure comes up. He will ask which areas suit you." },
  "alert:sellers": { kind: "Seller email alerts", title: "Sellers daily email alerts", text: "See what sells near you. Ed sets these up and will ask for your area." },
};

export type Listing = {
  slug: string; photos: [src: string, alt: string][]; price: number; name: string; city: string; zip: string; county: (typeof COUNTIES)[number];
  beds: number; baths: number; sqft: number; lot: number; tag?: "Just listed" | "Price drop" | "Sold";
  featured?: boolean; type: "House" | "Commercial" | "Lot"; lon: number; lat: number; take?: string; sample?: boolean;
  /** [latitude, longitude], only when someone set the exact spot */
  position?: [number, number];
};
export type Story = { photo?: string; quote: string; name: string; role: string };
export type Vendor = { group: string; service: string; name: string; phone: string };
export type Lender = { name: string; role: string; nmls: string; phone: string; email: string; photo?: string };

// SAMPLE DATA. These are not real homes. The lists in this file fill an empty database; after that, edit them at /admin.
const HOMES: (Omit<Listing, "photos"> & { image: string })[] = [
  { slug: "shingle-farmhouse-walnut-creek", image: "farm", price: 1295000, name: "Shingle farmhouse", city: "Walnut Creek", zip: "94596", county: "Contra Costa", beds: 4, baths: 3, sqft: 2410, lot: 0.21, tag: "Just listed", featured: true, type: "House", lon: -122.065, lat: 37.906, take: "A wraparound porch, a kitchen that opens to the garden, and three bedrooms on one floor. Ask about the age of the roof before you offer." },
  { slug: "mid-century-ranch-danville", image: "mid", price: 1480000, name: "Mid-century ranch", city: "Danville", zip: "94526", county: "Contra Costa", beds: 3, baths: 2, sqft: 1980, lot: 0.28, featured: true, type: "House", lon: -121.999, lat: 37.822, take: "Everything is on one level and the rooms get good light. Check whether the windows have been replaced." },
  { slug: "gabled-family-home-pleasant-hill", image: "gable", price: 985000, name: "Gabled family home", city: "Pleasant Hill", zip: "94523", county: "Contra Costa", beds: 4, baths: 2.5, sqft: 2130, lot: 0.16, tag: "Price drop", type: "House", lon: -122.067, lat: 37.948, take: "A practical layout at a lower price than before. Find out why it was reduced, then decide what it is worth to you." },
  { slug: "stone-front-two-story-concord", image: "stone", price: 1120000, name: "Stone-front two-story", city: "Concord", zip: "94520", county: "Contra Costa", beds: 5, baths: 3, sqft: 2760, lot: 0.19, type: "House", lon: -122.02, lat: 37.978, take: "Five bedrooms give you room to grow. Budget for heating and cooling a house this size." },
  { slug: "glass-pavilion-alamo", image: "glass", price: 2350000, name: "Glass pavilion with pool", city: "Alamo", zip: "94507", county: "Contra Costa", beds: 4, baths: 3.5, sqft: 3320, lot: 0.52, tag: "Just listed", featured: true, type: "House", lon: -122.032, lat: 37.85, take: "The view through the house is the reason to buy it. Have the pool inspected separately." },
  { slug: "brick-home-martinez", image: "brick", price: 899000, name: "Brick home on a corner lot", city: "Martinez", zip: "94553", county: "Contra Costa", beds: 3, baths: 2, sqft: 1870, lot: 0.18, type: "House", lon: -122.134, lat: 38.013, take: "The corner lot brings light on two sides and traffic on two streets. Visit at rush hour. Ask what is known about the brickwork and earthquakes." },
  { slug: "terraced-modern-lafayette", image: "terra", price: 1875000, name: "Terraced modern", city: "Lafayette", zip: "94549", county: "Contra Costa", beds: 4, baths: 3, sqft: 2890, lot: 0.31, type: "House", lon: -122.118, lat: 37.886, take: "Outdoor space on every level. Ask how the terraces drain and when they were last sealed." },
  { slug: "timber-house-orinda", image: "timber", price: 1640000, name: "Timber house in the hills", city: "Orinda", zip: "94563", county: "Contra Costa", beds: 3, baths: 2.5, sqft: 2240, lot: 0.44, type: "House", lon: -122.18, lat: 37.877, take: "Quiet and private. Get a fire insurance quote before you offer, not after." },
  { slug: "modern-two-story-castro-valley", image: "dusk", price: 1390000, name: "Modern two-story", city: "Castro Valley", zip: "94546", county: "Alameda", beds: 4, baths: 3, sqft: 2350, lot: 0.17, type: "House", lon: -122.08, lat: 37.695, take: "Big windows make the evenings here. Ask what it costs to heat, and stand outside after dark to judge the street." },
  { slug: "white-modern-benicia", image: "white", price: 875000, name: "White modern", city: "Benicia", zip: "94510", county: "Solano", beds: 3, baths: 2, sqft: 1790, lot: 0.14, type: "House", lon: -122.158, lat: 38.09, take: "Clean lines and little to maintain. Check the drive to work over the bridge at the time you would make it." },
];
export const LISTINGS: Listing[] = HOMES.map(({ image, ...l }) => ({ ...l, sample: true, photos: [[`/images/${image}.jpg`, `Front of the ${l.name.toLowerCase()}`], ["/images/kitchen.jpg", "Kitchen"], ["/images/living.jpg", "Living room"], ["/images/room.jpg", "Sitting room"]] }));

// Homes on the home page. Put slugs in to choose them by hand; empty places fill themselves each week.
// Confirm the ZIP and highest price with Ed.
export const HOME_PICK = { zip: "94596", maxPrice: 1500000, slugs: [] as string[] };

export const money = (n: number) => "$" + Math.round(n).toLocaleString("en-US");
/** The line under a price. Lots have no rooms, so empty facts are left out. */
export const facts = (l: Listing) => [l.beds && `${l.beds} bd`, l.baths && `${l.baths} ba`, l.sqft && `${l.sqft.toLocaleString("en-US")} sq ft`].filter(Boolean).join(", ") || (l.lot ? `${l.lot} acre lot` : "");
export const shortMoney = (n: number) =>
  n >= 1e6 ? `$${(Math.floor(n / 1e4) / 100).toFixed(2)}m` : `$${Math.round(n / 1e3)}k`;

export type Group = { name: string; count: number; text?: string; tasks?: string[] };

// Ed's own list, from the "90 ways we serve sellers" page of the current site.
export const SELLER: Group[] = [
  ["Preparing the home", ["Detailed walk-through before listing", "Staging advice or professional staging", "Trusted contractors for repairs", "Curb appeal tips", "Professional cleaning", "Professional listing photos", "Drone photos, where they help", "Video tour of the property", "Advice on a pre-listing inspection", "Help with decluttering", "Storage referral during the move", "Virtual staging if the home is empty", "Checklist to use before showings"]],
  ["Pricing and market strategy", ["Comparative market analysis", "Current conditions and trends explained", "A competitive, strategic list price", "Pros and cons of each pricing strategy", "Price reviewed if the home sits too long", "Advice on when to sell", "Updates when conditions change"]],
  ["Marketing the property", ["MLS listing", "Listing sent to top real estate sites", "Custom property website", "Social media promotion", "Digital campaign with targeted ads", "Email to local agents and buyers", "Open houses, virtual and in person", "Yard and directional signs", "Direct contact with buyer agents", "Brochures and flyers", "Shared with past clients", "Standout features highlighted", "3D and VR tours", "Real estate groups and forums", "Translated materials for international buyers"]],
  ["Expert guidance and advice", ["The full selling process explained", "Guidance on disclosures and forms", "Advice on which offers to accept, counter or reject", "Strong negotiation on your behalf", "Contingencies explained", "Net sheets and estimated proceeds", "Red flags in offers identified", "Advice on warranties and incentives", "Contracts understood before you sign"]],
  ["Managing the listing", ["Showings coordinated and confirmed", "Feedback from buyer agents", "Regular updates on interest", "Weekly performance reports", "Marketing adjusted as needed", "Inquiries handled and buyers screened", "Privacy and safety during showings", "Informed at every step"]],
  ["Communication and support", ["Responsive, clear communication", "Updates by text, call or email", "Available for questions", "Details handled to reduce stress", "Your goals kept in view", "Empathy and patience", "Plans adjusted to your concerns", "Milestones celebrated with you"]],
  ["Transaction management", ["Paperwork and documents managed", "Title, escrow and lenders coordinated", "Deadlines tracked", "Appraisals and inspections scheduled", "Post-inspection repairs negotiated", "Closing disclosure explained", "Final walk-through coordinated", "At closing with you, if needed", "Copies of every document"]],
  ["Going above and beyond", ["Moving and relocation help", "Referrals to CPAs, attorneys and planners", "Utilities transfer checklist", "Check-ins after the sale", "Thank you gift after closing", "Memory book of the home", "Help buying your next property", "Access to vendor discounts", "In touch for future needs", "Client appreciation events", "Your feedback, to improve"]],
  ["Long-term value", ["Market updates after the sale", "Property tax resources", "Capital gains considerations", "Investment property strategies", "Offers weighed against long-term goals", "Real estate in your financial plan", "Neighborhood development news", "Equity and value tracking", "Your interests beyond the sale", "An adviser for life"]],
].map(([name, tasks]) => ({ name: name as string, tasks: tasks as string[], count: tasks.length }));

// Ed's own list, from the "90 ways we serve buyers" page of the current site.
export const BUYER: Group[] = [
  { name: "Plan", count: 19, tasks: ["Strategy session scheduled", "Guide and educational presentation prepared", "Goals and non-negotiables discussed", "Agency relationships explained", "Types of financing compared", "Help finding a mortgage lender", "Pre-approval letter from your lender", "Resources to research neighborhoods and schools", "Overview of current market conditions", "What the company offers you, explained", "Earnest money deposits explained", "Home inspection process explained", "Local neighborhoods introduced", "Foreclosures and short sales explained", "Needs and wants for your next home listed", "How school districts affect home values", "Recording devices during showings explained", "All goals turned into a plan", "Your file set up for our records"], text: "Strategy session, financing options, pre-approval letter, neighborhoods and schools." },
  { name: "Tour", count: 26, tasks: ["Homes sent that meet your criteria", "Showings started as you request them", "All showings scheduled and organized", "Showing instructions gathered for each listing", "Showing schedule sent to you", "Early arrival to prepare each first showing", "Possible repairs spotted while showing", "Your feedback gathered after each showing", "Updates when new homes hit the market", "Knowledge and insight about each home", "Support through an emotional journey", "Listening and learning at each showing", "Records kept of all showings", "Listing agents updated with feedback", "Homeowners associations explained", "Expected utility costs estimated", "Water source and status confirmed", "Transferable warranties discussed", "Property appraisal process explained", "Multiple-offer situations discussed", "Practice offer written to prepare you", "Updated housing market data", "Weekly report on showing activity", "Updates on any price drops", "MLS data discussed at showings", "The right home found"], text: "Every showing scheduled, possible repairs spotted on the spot, feedback after each visit." },
  { name: "Offer", count: 12, tasks: ["Inclusions and exclusions settled", "Sales contract prepared when you are ready", "Sales contract options explained", "Need for a lead-based paint disclosure checked", "Home warranty options explained", "Pre-approval letter updated with each new offer", "Loan objection deadlines discussed", "Closing date chosen", "Listing data verified", "Comparable sales reviewed to judge value", "Offer prepared and sent to the listing agent", "Offer negotiated with the listing agent"], text: "Comparable sales reviewed, contract explained, offer prepared, submitted and negotiated." },
  { name: "Escrow", count: 17, tasks: ["Sales contract and disclosures signed", "Contract sent to the escrow company", "Earnest money wire transfer coordinated", "Copies delivered to your mortgage lender", "Seller disclosures obtained", "Contract and addendum copies delivered", "Copy of the HOA bylaws obtained", "Copies tracked for the office file", "Inspections coordinated", "Home inspector met at the property", "Home inspection reviewed", "Inspection objections negotiated", "All agreed repairs put in writing", "Existing lease agreements verified", "Loan status checked with your lender", "Appraisal date checked", "Unsatisfactory appraisals negotiated"], text: "Inspections, appraisal and lender tracked. Repairs agreed in writing." },
  { name: "Close", count: 16, tasks: ["Closing times and location coordinated", "All documents checked for signatures", "Escrow company has everything it needs", "Reminder to transfer utilities", "Everyone told of the closing times", "Title problems solved before closing", "Closing documents received and reviewed", "Closing figures reviewed", "Seller repairs confirmed", "Final walk-through done", "Last-minute issues resolved", "Commission paperwork signed by the brokerage", "At the closing with you", "Home warranty paperwork provided", "Keys and accessories handed over", "File closed out"], text: "Final walk-through, closing figures checked, keys handed over." },
];

export const STORIES: Story[] = [
  { photo: "/images/client-subir.jpg", quote: "Professional, attentive, and went above and beyond.", name: "Subir Ghosh and Kirtika Thapa", role: "Buyers" },
  { photo: "/images/client-mary.jpg", quote: "They made the whole transaction very smooth and easy.", name: "Mary Heath", role: "First-time buyer" },
  { photo: "/images/client-tiffany.jpg", quote: "Ed and his team are the GOAT!!", name: "Tiffany Simpson", role: "Buyer" },
  { photo: "/images/client-nadeesha.jpg", quote: "He truly took the time to listen.", name: "Nadeesha Dias", role: "Buyer" },
  { photo: "/images/client-maria.jpg", quote: "You guys made everything so easy.", name: "Maria Cristina Feria", role: "Buyer" },
  { photo: "/images/client-shammika.jpg", quote: "He guided us through every step.", name: "Shammika and Nalin Jayagoda", role: "First-time buyers" },
  { photo: "/images/client-luis.jpg", quote: "I felt that he had my best interest at heart.", name: "Luis Lopton", role: "Seller" },
];

export const GUIDES = ["10 helpful home buying secrets", "10 questions to ask when hiring a Realtor", "8 common home selling mistakes", "Considering for sale by owner", "Guide to finding the right home", "How to get more for your home", "Renting vs. buying", "Return on renovations guide", "Tips for an easier move", "Top 10 reasons to move"];

export const VENDORS: Vendor[] = [
  ["Inspection", "Home inspection", "Bay Area Home Inspections", "(415) 515-3355"],
  ["Inspection", "Home inspection", "Sequoia Home Inspections", "(415) 295-2277"],
  ["Pest", "Termite and pest", "Greater Bay Area Termite", "(925) 825-8527"],
  ["Pest", "Termite and pest", "Omega Termite & Pest Control", "(800) 257-3636"],
  ["Roof", "Roof", "Cert-A-Roof", "(888) 766-3800"],
  ["Insurance", "Insurance", "TWFG Insurance Services", "(650) 218-9461"],
  ["Escrow", "Escrow and title", "Chicago Title Company", "(925) 288-8300"],
].map(([group, service, name, phone]) => ({ group, service, name, phone }));

export const LENDERS: Lender[] = [
  { name: "Parti Pathmanathan", role: "Senior mortgage loan originator", nmls: "283103", phone: "510-435-9986", email: "parti@thehomeloanstore.com", photo: "/images/lender-parti.jpg" },
  { name: "Brian Reeg", role: "Loan officer", nmls: "251085", phone: "925-303-0915", email: "breeg@cmghomeloans.com", photo: "/images/lender-brian.jpg" },
  { name: "Agustin Gaxiola", role: "Loan officer", nmls: "2155260", phone: "415-871-6855", email: "agustin@singularityfunding.com", photo: "/images/lender-agustin.jpg" },
];
