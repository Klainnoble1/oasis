export type Book = {
  slug: string;
  title: string;
  author: string;
  price: number;
  cover: string;
  eyebrow: string;
  coverTitle: string;
  category: string;
  description: string;
  format: string;
  pages: number;
  published: string;
  coverImageUrl?: string;
  featured?: boolean;
  newArrival?: boolean;
};

export const books: Book[] = [
  {
    slug: "rooms-for-living",
    title: "Rooms for Living",
    author: "Ayo Akinola",
    price: 42,
    cover: "cover-sand",
    eyebrow: "Field Notes 01",
    coverTitle: "ROOMS\nFOR\nLIVING",
    category: "Architecture",
    description:
      "An intimate study of the rooms that hold our daily rituals, from shared kitchens to quiet corners. Akinola pairs concise essays with warm observations on light, objects, and belonging.",
    format: "Hardcover",
    pages: 192,
    published: "2026",
    featured: true,
  },
  {
    slug: "the-shape-of-water",
    title: "The Shape of Water",
    author: "Marin Cole",
    price: 28,
    cover: "cover-blue",
    eyebrow: "New Ecology",
    coverTitle: "THE SHAPE\nOF WATER",
    category: "Nature",
    description:
      "A visual field guide to rivers, rainfall, and the changing edges of the coast. Cole traces the relationship between water, memory, and the built environment.",
    format: "Paperback",
    pages: 144,
    published: "2026",
    featured: true,
  },
  {
    slug: "small-garden",
    title: "Small Garden",
    author: "Kemi Fatoba",
    price: 34,
    cover: "cover-green",
    eyebrow: "Oasis Editions",
    coverTitle: "SMALL\nGARDEN",
    category: "Nature",
    description:
      "Practical and reflective notes for growing in limited space. Fatoba offers an unhurried guide to balconies, windowsills, courtyards, and the seasons between.",
    format: "Hardcover",
    pages: 176,
    published: "2025",
    featured: true,
  },
  {
    slug: "a-quiet-saturday",
    title: "A Quiet Saturday",
    author: "Osei Mensah",
    price: 19,
    cover: "cover-ink",
    eyebrow: "No. 08",
    coverTitle: "A QUIET\nSATURDAY",
    category: "Fiction",
    description:
      "A compact collection of stories about errands, chance meetings, and the small shifts that alter an ordinary weekend.",
    format: "Paperback",
    pages: 128,
    published: "2025",
    featured: true,
  },
  {
    slug: "common-ground",
    title: "Common Ground",
    author: "Arlo Parks",
    price: 31,
    cover: "cover-rust",
    eyebrow: "Places / People",
    coverTitle: "COMMON\nGROUND",
    category: "Culture",
    description:
      "A collection of conversations about public space, neighborhood memory, and the places that bring us together.",
    format: "Paperback",
    pages: 168,
    published: "2026",
    newArrival: true,
  },
  {
    slug: "ways-of-seeing-lagos",
    title: "Ways of Seeing Lagos",
    author: "Tade Adekunle",
    price: 45,
    cover: "cover-yellow",
    eyebrow: "City Reader",
    coverTitle: "WAYS OF\nSEEING\nLAGOS",
    category: "Photography",
    description:
      "A photographic walk through Lagos, attentive to movement, improvisation, color, and the layered life of the street.",
    format: "Hardcover",
    pages: 224,
    published: "2026",
    newArrival: true,
  },
  {
    slug: "the-listening-room",
    title: "The Listening Room",
    author: "Sara Ajayi",
    price: 24,
    cover: "cover-lilac",
    eyebrow: "Journal 14",
    coverTitle: "THE\nLISTENING\nROOM",
    category: "Culture",
    description:
      "Essays on music, domestic space, and the private rituals that turn a room into a place of attention.",
    format: "Paperback",
    pages: 152,
    published: "2026",
    newArrival: true,
  },
  {
    slug: "natural-forms",
    title: "Natural Forms",
    author: "Studio Nami",
    price: 38,
    cover: "cover-clay",
    eyebrow: "Object Studies",
    coverTitle: "NATURAL\nFORMS",
    category: "Design",
    description:
      "A studio notebook exploring organic shapes in ceramics, furniture, and everyday tools.",
    format: "Hardcover",
    pages: 208,
    published: "2026",
    newArrival: true,
  },
  {
    slug: "after-the-rain",
    title: "After the Rain",
    author: "Mira Okafor",
    price: 17,
    cover: "cover-mint",
    eyebrow: "Short Stories",
    coverTitle: "AFTER\nTHE RAIN",
    category: "Fiction",
    description:
      "Tender, precise stories of return, missed trains, wet pavements, and conversations that arrive a little late.",
    format: "Paperback",
    pages: 112,
    published: "2026",
    newArrival: true,
  },
];

export const categories = [
  "Art",
  "Architecture",
  "Culture",
  "Design",
  "Fiction",
  "Food",
  "Magazines",
  "Nature",
  "Photography",
  "Travel",
];

export function formatPrice(price: number) {
  return `$${price.toFixed(2)}`;
}

export function getBook(slug: string) {
  return books.find((book) => book.slug === slug);
}

export function getBooksBySlugs(slugs: string[]) {
  return slugs
    .map((slug) => getBook(slug))
    .filter((book): book is Book => Boolean(book));
}
