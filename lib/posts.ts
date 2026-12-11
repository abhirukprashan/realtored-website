export type Post = { slug: string; title: string; date: string; intro: string; parts: { heading: string; items: [string, string][] }[] };

// These fill an empty database; after that, edit articles at /admin. Ed approves wording before launch.
export const POSTS: Post[] = [
  {
    slug: "dos-and-donts-when-you-are-buying", title: "Dos and don’ts when you are buying a home", date: "2026-12-11",
    intro: "Your lender checks your finances again before closing. What you do between pre-approval and the keys can change your loan, so keep things steady.",
    parts: [
      { heading: "Do", items: [
        ["Keep paying every bill on time", "One late payment can lower your credit score while your loan is being reviewed."],
        ["Keep your paperwork close", "Save pay stubs, bank statements and tax returns. Your lender may ask for new copies."],
        ["Write down where large deposits came from", "Lenders ask about money that appears suddenly. A gift usually needs a signed letter."],
        ["Tell your lender about any change early", "A new job, a raise or a change in hours is easier to handle before it is found."],
      ] },
      { heading: "Don’t", items: [
        ["Don’t buy a car", "A new loan raises your monthly debt and can reduce what you are able to borrow."],
        ["Don’t open new credit cards or store accounts", "Each application can affect your score, even for a small discount on furniture."],
        ["Don’t change jobs without asking first", "Lenders look for steady income. Call your lender before you give notice."],
        ["Don’t move money around", "Transfers between accounts create a trail you will have to explain."],
      ] },
    ],
  },
  {
    slug: "questions-to-ask-a-lender", title: "Questions to ask before you choose a lender", date: "2026-12-11",
    intro: "Two loans with the same rate can cost different amounts. Ask each lender the same questions on the same day, then compare the answers side by side.",
    parts: [
      { heading: "About the cost", items: [
        ["What is the APR, not only the rate?", "The APR includes certain fees, so it is a fairer way to compare."],
        ["Which fees are yours, and which belong to others?", "Lender fees can be compared. Title, escrow and recording costs are charged by other companies."],
        ["Does this rate include points?", "Points are paid up front to lower the rate. Ask how long it takes to earn them back."],
      ] },
      { heading: "About the timing", items: [
        ["How long is the rate lock, and what does it cost to extend?", "A lock that ends before closing can be expensive."],
        ["How long do your loans take to close?", "Your offer will promise the seller a date. Your lender has to be able to meet it."],
        ["Who do I call when something is urgent?", "Get a name and a direct number, not a general line."],
      ] },
    ],
  },
];

export const postDate = (d: string) => new Date(d + "T12:00:00Z").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
