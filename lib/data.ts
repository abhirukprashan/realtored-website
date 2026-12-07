export const SITE = {
  name: "Ed Edirisooriya",
  url: "https://www.realtored.net",
  // Confirm with Ed: other numbers also appear on the old site and flyers.
  phone: "925-818-0848",
  email: "Ed.Edirisooriya@kw.com",
  license: "REALTOR®, DRE 02187575",
  office: "KW Realty East Bay",
  street: "201 N Civic Dr, Ste 130",
  city: "Walnut Creek, CA 94596",
};

export const MENU = [
  ["Listings", "/listings"],
  ["Buy", "/buy"],
  ["Sell", "/sell"],
  ["Stories", "/stories"],
  ["Resources", "/resources"],
  ["About", "/about"],
] as const;

export type Listing = {
  slug: string; image: string; price: number; name: string; city: string; zip: string;
  beds: number; baths: number; sqft: number; lot: number; tag?: "Just listed" | "Price drop";
  featured?: boolean; type: "House" | "Commercial"; lon: number; lat: number; take: string;
};

// SAMPLE DATA. These are not real homes. Replace with the MLS feed before launch.
export const LISTINGS: Listing[] = [
  { slug: "shingle-farmhouse-walnut-creek", image: "farm", price: 1295000, name: "Shingle farmhouse", city: "Walnut Creek", zip: "94596", beds: 4, baths: 3, sqft: 2410, lot: 0.21, tag: "Just listed", featured: true, type: "House", lon: -122.065, lat: 37.906, take: "A wraparound porch, a kitchen that opens to the garden, and three bedrooms on one floor. Ask about the age of the roof before you offer." },
  { slug: "mid-century-ranch-danville", image: "mid", price: 1480000, name: "Mid-century ranch", city: "Danville", zip: "94526", beds: 3, baths: 2, sqft: 1980, lot: 0.28, featured: true, type: "House", lon: -121.999, lat: 37.822, take: "Everything is on one level and the rooms get good light. Check whether the windows have been replaced." },
  { slug: "gabled-family-home-pleasant-hill", image: "gable", price: 985000, name: "Gabled family home", city: "Pleasant Hill", zip: "94523", beds: 4, baths: 2.5, sqft: 2130, lot: 0.16, tag: "Price drop", type: "House", lon: -122.067, lat: 37.948, take: "A practical layout at a lower price than before. Find out why it was reduced, then decide what it is worth to you." },
  { slug: "stone-front-two-story-concord", image: "stone", price: 1120000, name: "Stone-front two-story", city: "Concord", zip: "94520", beds: 5, baths: 3, sqft: 2760, lot: 0.19, type: "House", lon: -122.02, lat: 37.978, take: "Five bedrooms give you room to grow. Budget for heating and cooling a house this size." },
  { slug: "glass-pavilion-alamo", image: "glass", price: 2350000, name: "Glass pavilion with pool", city: "Alamo", zip: "94507", beds: 4, baths: 3.5, sqft: 3320, lot: 0.52, tag: "Just listed", featured: true, type: "House", lon: -122.032, lat: 37.85, take: "The view through the house is the reason to buy it. Have the pool inspected separately." },
  { slug: "brick-home-martinez", image: "brick", price: 899000, name: "Brick home on a corner lot", city: "Martinez", zip: "94553", beds: 3, baths: 2, sqft: 1870, lot: 0.18, type: "House", lon: -122.134, lat: 38.013, take: "The corner lot brings light on two sides and traffic on two streets. Visit at rush hour. Ask what is known about the brickwork and earthquakes." },
  { slug: "terraced-modern-lafayette", image: "terra", price: 1875000, name: "Terraced modern", city: "Lafayette", zip: "94549", beds: 4, baths: 3, sqft: 2890, lot: 0.31, type: "House", lon: -122.118, lat: 37.886, take: "Outdoor space on every level. Ask how the terraces drain and when they were last sealed." },
  { slug: "timber-house-orinda", image: "timber", price: 1640000, name: "Timber house in the hills", city: "Orinda", zip: "94563", beds: 3, baths: 2.5, sqft: 2240, lot: 0.44, type: "House", lon: -122.18, lat: 37.877, take: "Quiet and private. Get a fire insurance quote before you offer, not after." },
];

export const money = (n: number) => "$" + Math.round(n).toLocaleString("en-US");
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

export const BUYER: Group[] = [
  { name: "Plan", count: 19, text: "Strategy session, financing options, pre-approval letter, neighborhoods and schools." },
  { name: "Tour", count: 26, text: "Every showing scheduled, possible repairs spotted on the spot, feedback after each visit." },
  { name: "Offer", count: 12, text: "Comparable sales reviewed, contract explained, offer prepared, submitted and negotiated." },
  { name: "Escrow", count: 17, text: "Inspections, appraisal and lender tracked. Repairs agreed in writing." },
  { name: "Close", count: 16, text: "Final walk-through, closing figures checked, keys handed over." },
];

export const STORIES = [
  { photo: "subir", quote: "Professional, attentive, and went above and beyond.", name: "Subir Ghosh and Kirtika Thapa", role: "Buyers" },
  { photo: "mary", quote: "They made the whole transaction very smooth and easy.", name: "Mary Heath", role: "First-time buyer" },
  { photo: "tiffany", quote: "Ed and his team are the GOAT!!", name: "Tiffany Simpson", role: "Buyer" },
  { photo: "nadeesha", quote: "He truly took the time to listen.", name: "Nadeesha Dias", role: "Buyer" },
  { photo: "maria", quote: "You guys made everything so easy.", name: "Maria Cristina Feria", role: "Buyer" },
  { photo: "shammika", quote: "He guided us through every step.", name: "Shammika and Nalin Jayagoda", role: "First-time buyers" },
  { photo: "luis", quote: "I felt that he had my best interest at heart.", name: "Luis Lopton", role: "Seller" },
];

export const TEAM = [
  { name: "Ed Edirisooriya", role: "REALTOR®, DRE 02187575", text: "Guidance, strategy and negotiation.", src: "/images/ed-cutout.png", bg: "var(--color-poppy)", pos: "50% 0" },
  { name: "Bob Winegarner", role: "Broker-Associate, DRE 01164446", text: "Supports the team and checks that every transaction meets compliance standards.", src: "/images/bob.jpg", bg: "#222", pos: "50% 20%" },
  { name: "Lovely Joy Espinido", role: "Executive Assistant", text: "Keeps paperwork moving and clients supported at each step.", src: "/images/lovely.jpg", bg: "#ddd", pos: "55% 0" },
];

export const GUIDES = ["10 helpful home buying secrets", "10 questions to ask when hiring a Realtor", "8 common home selling mistakes", "Considering for sale by owner", "Guide to finding the right home", "How to get more for your home", "Renting vs. buying", "Return on renovations guide", "Tips for an easier move", "Top 10 reasons to move"];

export const VENDORS = [
  ["Inspection", "Home inspection", "Bay Area Home Inspections", "(415) 515-3355"],
  ["Inspection", "Home inspection", "Sequoia Home Inspections", "(415) 295-2277"],
  ["Pest", "Termite and pest", "Greater Bay Area Termite", "(925) 825-8527"],
  ["Pest", "Termite and pest", "Omega Termite & Pest Control", "(800) 257-3636"],
  ["Roof", "Roof", "Cert-A-Roof", "(888) 766-3800"],
  ["Insurance", "Insurance", "TWFG Insurance Services", "(650) 218-9461"],
  ["Escrow", "Escrow and title", "Chicago Title Company", "(925) 288-8300"],
] as const;

export const LENDERS = ["Parti Pathmanathan, NMLS 283103", "Brian Reeg, NMLS 251085", "Agustin Gaxiola, NMLS 2155260"];
