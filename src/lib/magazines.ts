export type MagazineEntry = {
  slug: string;
  title: string;
  issue: string;
  theme: string;
  description: string;
  season: string;
};

export const magazineEntries: MagazineEntry[] = [
  {
    slug: "oasis-reader-vol-01",
    title: "Oasis Reader Vol. 01",
    issue: "Volume 01",
    theme: "A place to begin",
    description:
      "Essays, interviews, and short notes on books, home, city life, and the rituals that make a reading practice.",
    season: "Spring / Summer",
  },
  {
    slug: "oasis-journal-reading-list-06",
    title: "Oasis Journal: Reading List 06",
    issue: "Reading List 06",
    theme: "On making a home",
    description:
      "A compact magazine issue gathering interiors, essays, and observations on the places we choose to call home.",
    season: "Current issue",
  },
  {
    slug: "field-notes-on-print",
    title: "Field Notes on Print",
    issue: "Field Notes 02",
    theme: "Books as objects",
    description:
      "A tactile look at independent publishing, cover design, paper choices, and the small decisions behind printed work.",
    season: "2026",
  },
  {
    slug: "city-shelves",
    title: "City Shelves",
    issue: "City Reader 01",
    theme: "Reading the street",
    description:
      "A magazine issue about public space, bookshops, neighborhood memory, and how cities shape what we read.",
    season: "2026",
  },
  {
    slug: "slow-pages",
    title: "Slow Pages",
    issue: "Journal 14",
    theme: "Attention and pace",
    description:
      "Short essays and visual notes on slowing down, rereading, and keeping a meaningful stack close at hand.",
    season: "2025",
  },
  {
    slug: "small-press-review",
    title: "Small Press Review",
    issue: "Review 03",
    theme: "Independent voices",
    description:
      "A curated survey of small-press titles, overlooked reissues, and independent publishers worth following.",
    season: "2025",
  },
];
