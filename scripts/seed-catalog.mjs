import fs from "fs";
import path from "path";

const products = [
  { asin: "B005985WSK", slug: "ticket-to-ride", title: "Ticket to Ride", category: "strategy", budgetTier: 50, audiences: ["ages-8", "all-ages"], ratingMin: 4.7, tags: ["train", "family"], featured: true },
  { asin: "B00U26V4VQ", slug: "catan", title: "CATAN", category: "strategy", budgetTier: 50, audiences: ["teens", "adults"], ratingMin: 4.7, tags: ["settlers", "classic"], featured: true },
  { asin: "B014QO8X6W", slug: "codenames", title: "Codenames", category: "party", budgetTier: 25, audiences: ["teens", "adults"], ratingMin: 4.8, tags: ["word", "party"], featured: true },
  { asin: "B00IOSFRI0", slug: "splendor", title: "Splendor", category: "strategy", budgetTier: 50, audiences: ["teens", "adults"], ratingMin: 4.7, tags: ["engine-building"], featured: true },
  { asin: "B077ZVD9X3", slug: "azul", title: "Azul", category: "strategy", budgetTier: 50, audiences: ["ages-8", "all-ages"], ratingMin: 4.8, tags: ["tiles", "abstract"], featured: true },
  { asin: "B00200KMEQ", slug: "carcassonne", title: "Carcassonne", category: "strategy", budgetTier: 50, audiences: ["ages-8", "all-ages"], ratingMin: 4.7, tags: ["tile-laying"], featured: false },
  { asin: "B00ARHG9Z0", slug: "pandemic", title: "Pandemic", category: "cooperative", budgetTier: 50, audiences: ["teens", "adults"], ratingMin: 4.7, tags: ["co-op"], featured: true },
  { asin: "B010TQY7A0", slug: "exploding-kittens", title: "Exploding Kittens", category: "party", budgetTier: 25, audiences: ["teens", "adults"], ratingMin: 4.6, tags: ["humor", "cards"], featured: false },
  { asin: "B00A3LMM4Q", slug: "uno-classic", title: "UNO Classic", category: "card-games", budgetTier: 10, audiences: ["ages-6", "all-ages"], ratingMin: 4.8, tags: ["cards", "classic"], featured: true },
  { asin: "B076K4AFW7", slug: "wingspan", title: "Wingspan", category: "strategy", budgetTier: 100, audiences: ["adults"], ratingMin: 4.8, tags: ["birds", "engine"], featured: true },
  { asin: "B013HDUA4G", slug: "sushi-go", title: "Sushi Go!", category: "card-games", budgetTier: 10, audiences: ["ages-8", "all-ages"], ratingMin: 4.7, tags: ["drafting", "family"], featured: true },
  { asin: "B00I6ZLCBQ", slug: "qwixx", title: "Qwixx", category: "family-classics", budgetTier: 10, audiences: ["ages-8", "all-ages"], ratingMin: 4.7, tags: ["dice", "quick"], featured: false },
  { asin: "B00FBYBFRW", slug: "game-of-life", title: "The Game of Life", category: "family-classics", budgetTier: 25, audiences: ["ages-6", "all-ages"], ratingMin: 4.6, tags: ["classic"], featured: false },
  { asin: "B00A63Q5MC", slug: "clue", title: "Clue", category: "family-classics", budgetTier: 25, audiences: ["ages-8", "all-ages"], ratingMin: 4.7, tags: ["mystery"], featured: false },
  { asin: "B00FBY8ARK", slug: "monopoly-classic", title: "Monopoly Classic", category: "family-classics", budgetTier: 25, audiences: ["ages-8", "all-ages"], ratingMin: 4.6, tags: ["classic"], featured: false },
  { asin: "B00004WXOZ", slug: "scrabble", title: "Scrabble", category: "family-classics", budgetTier: 25, audiences: ["teens", "adults"], ratingMin: 4.7, tags: ["word"], featured: false },
  { asin: "B00000IV7S", slug: "sequence", title: "Sequence", category: "family-classics", budgetTier: 25, audiences: ["ages-8", "all-ages"], ratingMin: 4.8, tags: ["cards", "strategy"], featured: true },
  { asin: "B0001HAI30", slug: "blokus", title: "Blokus", category: "family-classics", budgetTier: 25, audiences: ["ages-6", "all-ages"], ratingMin: 4.7, tags: ["abstract"], featured: false },
  { asin: "B00E64O0CU", slug: "connect-4", title: "Connect 4", category: "kids-starter", budgetTier: 10, audiences: ["ages-6", "all-ages"], ratingMin: 4.8, tags: ["kids"], featured: false },
  { asin: "B084DKHD3L", slug: "guess-who", title: "Guess Who?", category: "kids-starter", budgetTier: 25, audiences: ["ages-6", "all-ages"], ratingMin: 4.6, tags: ["kids"], featured: false },
  { asin: "B00476CMH4", slug: "apples-to-apples", title: "Apples to Apples", category: "party", budgetTier: 25, audiences: ["teens", "adults"], ratingMin: 4.7, tags: ["party", "humor"], featured: false },
  { asin: "B00000W2MI", slug: "taboo", title: "Taboo", category: "party", budgetTier: 25, audiences: ["teens", "adults"], ratingMin: 4.7, tags: ["party"], featured: false },
  { asin: "B00005N8C6", slug: "pictionary", title: "Pictionary", category: "party", budgetTier: 25, audiences: ["ages-8", "all-ages"], ratingMin: 4.6, tags: ["drawing"], featured: false },
  { asin: "B00E5MMGTC", slug: "camel-up", title: "Camel Up", category: "party", budgetTier: 50, audiences: ["ages-8", "all-ages"], ratingMin: 4.7, tags: ["betting", "family"], featured: false },
  { asin: "B00IL59AFI", slug: "king-of-tokyo", title: "King of Tokyo", category: "party", budgetTier: 50, audiences: ["ages-8", "all-ages"], ratingMin: 4.7, tags: ["dice", "monsters"], featured: true },
  { asin: "B014DMSTKI", slug: "7-wonders-duel", title: "7 Wonders Duel", category: "two-player", budgetTier: 50, audiences: ["teens", "adults"], ratingMin: 4.8, tags: ["two-player"], featured: false },
  { asin: "B003IMESB4", slug: "hanabi", title: "Hanabi", category: "cooperative", budgetTier: 10, audiences: ["teens", "adults"], ratingMin: 4.6, tags: ["co-op", "cards"], featured: false },
  { asin: "B00GAUDNZ4", slug: "love-letter", title: "Love Letter", category: "two-player", budgetTier: 10, audiences: ["teens", "adults"], ratingMin: 4.6, tags: ["micro", "two-player"], featured: false },
  { asin: "B007GE75HY", slug: "coup", title: "Coup", category: "party", budgetTier: 10, audiences: ["teens", "adults"], ratingMin: 4.6, tags: ["bluffing"], featured: false },
  { asin: "B07VK9R7SM", slug: "the-crew", title: "The Crew", category: "cooperative", budgetTier: 25, audiences: ["teens", "adults"], ratingMin: 4.8, tags: ["co-op", "trick-taking"], featured: true },
  { asin: "B0095YTAH0", slug: "dominion", title: "Dominion", category: "strategy", budgetTier: 50, audiences: ["teens", "adults"], ratingMin: 4.7, tags: ["deck-building"], featured: false },
  { asin: "B00000ISD4", slug: "lost-cities", title: "Lost Cities", category: "two-player", budgetTier: 25, audiences: ["ages-8", "all-ages"], ratingMin: 4.7, tags: ["two-player", "cards"], featured: false },
  { asin: "B00NW2OSY0", slug: "patchwork", title: "Patchwork", category: "two-player", budgetTier: 25, audiences: ["teens", "adults"], ratingMin: 4.7, tags: ["two-player", "abstract"], featured: false },
  { asin: "B000MVKFVO", slug: "hive", title: "Hive", category: "two-player", budgetTier: 25, audiences: ["teens", "adults"], ratingMin: 4.7, tags: ["two-player", "no-board"], featured: false },
  { asin: "B019IW0E96", slug: "bears-vs-babies", title: "Bears vs Babies", category: "party", budgetTier: 25, audiences: ["teens", "adults"], ratingMin: 4.5, tags: ["humor"], featured: false },
  { asin: "B01MY4MHVP", slug: "terraforming-mars", title: "Terraforming Mars", category: "strategy", budgetTier: 100, audiences: ["adults"], ratingMin: 4.7, tags: ["heavy", "strategy"], featured: false },
];

const blurbs = {
  default: (title) =>
    `${title} earns a spot on our list because it plays fast, teaches quickly, and keeps both kids and adults at the table without a rulebook marathon.`,
};

const enriched = products.map((p, i) => ({
  id: String(i + 1),
  ...p,
  blurb: blurbs.default(p.title),
  whyWeLoveIt: `We picked ${p.title} after checking Amazon ratings, shelf-life (people still buy it years later), and whether it fits a real "${p.budgetTier === 10 ? "stocking stuffer" : `under $${p.budgetTier}`}" gift budget.`,
  active: true,
  addedAt: "2026-12-02",
  updatedAt: "2026-12-02",
}));

const taxonomy = {
  name: "BoardUnder",
  niche: "Family board games",
  budgetTiers: [10, 25, 50, 100, 150],
  categories: [
    { slug: "family-classics", label: "Family classics" },
    { slug: "strategy", label: "Strategy" },
    { slug: "party", label: "Party games" },
    { slug: "cooperative", label: "Cooperative" },
    { slug: "kids-starter", label: "Kids & starters" },
    { slug: "two-player", label: "Two-player" },
    { slug: "card-games", label: "Card games" },
  ],
  audiences: [
    { slug: "ages-6", label: "Ages 6+" },
    { slug: "ages-8", label: "Ages 8+" },
    { slug: "teens", label: "Teens" },
    { slug: "adults", label: "Adults" },
    { slug: "all-ages", label: "All ages" },
  ],
};

const pillars = [
  {
    slug: "best-board-games-by-age",
    title: "Best board games by age",
    pageType: "pillar",
    metaDescription: "Hand-picked board games sorted by age band — from first family nights to strategy-heavy teen tables.",
    intro: "Age labels on boxes lie. We sort by **real table tolerance**: reading level, turn length, and how mad Uncle Dave gets when he loses.",
    quickAnswer:
      "Ages 6–8: UNO, Connect 4, Qwixx. Ages 8–12: Ticket to Ride, Azul, King of Tokyo. Teens+: Codenames, Wingspan, Pandemic.",
    faqs: [
      { q: "What is the best first strategy game for kids?", a: "Ticket to Ride or Azul — clear goals, minimal take-that, and adults still want to play." },
      { q: "How long should a family game take?", a: "Under 45 minutes for weeknights; save Terraforming Mars for birthdays." },
    ],
    filters: {},
    relatedGuideSlugs: ["birthday-board-game-gifts", "family-game-night-starters"],
  },
  {
    slug: "birthday-board-game-gifts",
    title: "Birthday board game gifts that always land",
    pageType: "pillar",
    metaDescription: "Budget-sorted birthday picks for kids, teens, and game-night hosts — no random Amazon roulette.",
    intro: "Birthday gifts need **low regret** and **high play rate**. These are the titles we would wrap ourselves.",
    quickAnswer: "Under $25: Codenames, Sushi Go!, Sequence. Under $50: Ticket to Ride, Pandemic, Azul.",
    faqs: [
      { q: "Is Wingspan too advanced for a 10-year-old?", a: "Many 10-year-olds handle it with one teaching game; for easier wins pick Azul or King of Tokyo." },
      { q: "Do I need expansions?", a: "Base games only for gifts — expansions are for people who already love the box." },
    ],
    filters: { featured: true },
    relatedGuideSlugs: ["best-board-games-by-age"],
  },
  {
    slug: "family-game-night-starters",
    title: "Family game night starters",
    pageType: "pillar",
    metaDescription: "The shortest path from 'what should we play?' to a box everyone agrees on.",
    intro: "Game night dies in the **rules explanation**. Start with these teach-fast titles before you graduate to Catan negotiations.",
    quickAnswer: "Start with Sushi Go!, Qwixx, or King of Tokyo — one round in, everyone gets it.",
    faqs: [
      { q: "How many players do I need?", a: "Most of our picks shine at 3–5; check the product page player count before you buy." },
      { q: "Co-op or competitive?", a: "Pandemic and The Crew for cooperative; Codenames for team vs team." },
    ],
    filters: { categories: ["party", "family-classics"] },
    relatedGuideSlugs: ["best-board-games-by-age"],
  },
];

const programmatic = [];
const audiences = ["ages-6", "ages-8", "teens", "all-ages"];
const budgets = [10, 25, 50];

for (const budget of budgets) {
  for (const aud of audiences) {
    const slug = `board-games-under-${budget}-for-${aud.replace("ages-", "").replace("all-ages", "families")}`;
    programmatic.push({
      slug,
      title: `Board games under $${budget} for ${aud.replace("-", " ")}`,
      pageType: "programmatic",
      metaDescription: `Curated board games under $${budget} for ${aud.replace("-", " ")} — real picks, not SEO fluff.`,
      intro: `Shopping for **under $${budget}** keeps birthday and holiday lists sane. These boxes fit ${aud.replace("-", " ")} tables without hiding a 90-minute rulebook.`,
      filters: { budgetTier: budget, audiences: [aud] },
      faqs: [
        { q: `Can I find good games under $${budget}?`, a: "Yes — card games, quick fillers, and classics regularly sit at this tier on Amazon." },
        { q: "Why not show Amazon prices here?", a: "Prices move daily. We link out so you see today's price and availability." },
      ],
      relatedGuideSlugs: ["best-board-games-by-age", "birthday-board-game-gifts"],
    });
  }
}

const root = path.join(process.cwd());
fs.mkdirSync(path.join(root, "data"), { recursive: true });
fs.mkdirSync(path.join(root, "data", "guides"), { recursive: true });
fs.writeFileSync(path.join(root, "data", "products.json"), JSON.stringify(enriched, null, 2));
fs.writeFileSync(path.join(root, "data", "taxonomy.json"), JSON.stringify(taxonomy, null, 2));
fs.writeFileSync(path.join(root, "data", "guides-index.json"), JSON.stringify([...pillars, ...programmatic], null, 2));
fs.writeFileSync(path.join(root, "data", "programmatic-guides.json"), JSON.stringify(programmatic, null, 2));

console.log(`Wrote ${enriched.length} products, ${pillars.length} pillars, ${programmatic.length} programmatic guides`);