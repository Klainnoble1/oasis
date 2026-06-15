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
    slug: "the-adventures-of-tortoise",
    title: "The Adventures of Tortoise",
    author: "Adebayo Bamitale",
    price: 12,
    cover: "cover-sand",
    eyebrow: "Folktales",
    coverTitle: "THE\nADVENTURES\nOF TORTOISE",
    category: "Children's",
    description:
      "A children's story collection built around the classic trickster figure. The listing invites readers into stories that move slowly but stay with them long after the book is closed.",
    format: "Paperback",
    pages: 146,
    published: "2025",
    coverImageUrl:
      "https://images-na.ssl-images-amazon.com/images/P/B0GV8NDWYV.01._SX450_SY635_SCLZZZZZZZ_.jpg",
    featured: true,
  },
  {
    slug: "the-gods-that-kill",
    title: "The gods That Kill",
    author: "Adebayo Bamitale",
    price: 11,
    cover: "cover-blue",
    eyebrow: "Fiction",
    coverTitle: "THE GODS\nTHAT KILL",
    category: "Fiction",
    description:
      "A compact work by Adebayo Bamitale, available on Amazon in paperback and Kindle editions, exploring the force and consequences of beliefs powerful enough to destroy.",
    format: "Paperback",
    pages: 132,
    published: "2024",
    coverImageUrl:
      "https://images-na.ssl-images-amazon.com/images/P/B0DBWSFQZ1.01._SX450_SY635_SCLZZZZZZZ_.jpg",
    featured: true,
  },
  {
    slug: "reparation-and-psychological-rehabilitation",
    title: "Reparation and Psychological Rehabilitation",
    author: "Adebayo Bamitale",
    price: 12,
    cover: "cover-green",
    eyebrow: "Africa",
    coverTitle: "REPARATION\nAND\nPSYCHOLOGICAL\nREHABILITATION",
    category: "Culture",
    description:
      "Subtitled The New Struggle for the Emancipation of Africa, this nonfiction work examines reparation and psychological rehabilitation as part of a wider conversation about African emancipation.",
    format: "Paperback",
    pages: 152,
    published: "2024",
    coverImageUrl:
      "https://images-na.ssl-images-amazon.com/images/P/1522950850.01._SX450_SY635_SCLZZZZZZZ_.jpg",
    featured: true,
  },
  {
    slug: "the-kings-feast-and-other-poems",
    title: "The King's Feast: And Other Poems",
    author: "Adebayo, Adekunle, and Ayodeji Bamitale",
    price: 7.78,
    cover: "cover-ink",
    eyebrow: "Poetry",
    coverTitle: "THE KING'S\nFEAST",
    category: "Poetry",
    description:
      "A family poetry collection written by Adebayo, Ayodeji, and Adekunle Bamitale. Each poem is marked by author, gathering old and new pieces around feeling, yearning, laughter, philosophy, and the human spirit.",
    format: "Paperback",
    pages: 130,
    published: "2015",
    coverImageUrl:
      "https://images-na.ssl-images-amazon.com/images/P/1522956182.01._SX450_SY635_SCLZZZZZZZ_.jpg",
    featured: true,
  },
  {
    slug: "power-attitudes-that-get-you-faster-to-your-goals",
    title: "Power Attitudes That Get You Faster To Your Goals",
    author: "Adebayo Bamitale",
    price: 10,
    cover: "cover-rust",
    eyebrow: "Goals",
    coverTitle: "POWER\nATTITUDES",
    category: "Self Help",
    description:
      "A training guide focused on spiritual and mental principles for personal transformation, goal setting, and faster progress toward the outcomes readers want.",
    format: "Paperback",
    pages: 120,
    published: "2015",
    coverImageUrl:
      "https://images-na.ssl-images-amazon.com/images/P/1522959904.01._SX450_SY635_SCLZZZZZZZ_.jpg",
    newArrival: true,
  },
  {
    slug: "chief-obafemi-awolowo-a-pillar-of-guiding-light",
    title: "Chief Obafemi Awolowo (1909-1987): A Pillar Of Guiding Light",
    author: "Adebayo Bamitale",
    price: 4.99,
    cover: "cover-yellow",
    eyebrow: "Biography",
    coverTitle: "CHIEF\nOBAFEMI\nAWOLOWO",
    category: "Biography",
    description:
      "A Kindle biography of Chief Obafemi Awolowo, presenting the Nigerian statesman as a politician whose work centered political economy and popular empowerment.",
    format: "Kindle",
    pages: 68,
    published: "2020",
    coverImageUrl:
      "https://images-na.ssl-images-amazon.com/images/P/B08419F2YV.01._SX450_SY635_SCLZZZZZZZ_.jpg",
    newArrival: true,
  },
];

export const categories = [
  "Biography",
  "Children's",
  "Culture",
  "Fiction",
  "Poetry",
  "Self Help",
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
