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

export const bookCategories = [
  "Biography",
  "Children's",
  "Culture",
  "Fiction",
  "Poetry",
  "Self Help",
  "Technology",
];

export const adminCategories = [
  ...bookCategories,
  "Journals",
  "Magazines",
];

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
  {
    slug: "python-simplified-a-gentle-introduction-to-python-programming-language",
    title: "Python Simplified: A Gentle Introduction to Python Programming Language",
    author: "Adebayo Bamitale PhD",
    price: 18.38,
    cover: "cover-mint",
    eyebrow: "Programming",
    coverTitle: "PYTHON\nSIMPLIFIED",
    category: "Technology",
    description:
      "A beginner-friendly Python tutorial that builds a solid programming foundation through clear explanations, hands-on exercises, and practical examples. The book introduces syntax, data types, variables, control structures, functions, standard data structures, libraries, object-oriented programming, file handling, exceptions, web development with Flask and Django, API work, and clean coding practices such as PEP 8.",
    format: "Paperback",
    pages: 245,
    published: "2026",
    coverImageUrl:
      "https://images-na.ssl-images-amazon.com/images/P/B0GZ7XZXJ6.01._SX450_SY635_SCLZZZZZZZ_.jpg",
    newArrival: true,
  },
  {
    slug: "road-safety-ai-enabled-pothole-detection-system",
    title: "Road Safety for Everyone: An AI-enabled Pothole Detection System",
    author: "A. Bamitale, P. Kumar, C. Maple, A. Khalid, M. Duffy, A. Lambert",
    price: 9,
    cover: "cover-blue",
    eyebrow: "Conference paper",
    coverTitle: "ROAD\nSAFETY\nFOR EVERYONE",
    category: "Journals",
    description:
      "A 2026 IEEE conference paper on AI-enabled pothole detection and roadway condition assessment.",
    format: "Digital paper",
    pages: 5,
    published: "2026",
  },
  {
    slug: "demand-support-enterprise-applications-integration-nigeria",
    title: "Demand and support for enterprise applications integration in Nigeria",
    author: "F. A. Ehikhamenor, A. A. Bamitale, O. Owens-Ibie",
    price: 8,
    cover: "cover-green",
    eyebrow: "Journal article",
    coverTitle: "DEMAND\nAND\nSUPPORT",
    category: "Journals",
    description:
      "A journal article from Information Development, 30(1), 80-94, examining enterprise applications integration in Nigeria.",
    format: "Journal article",
    pages: 15,
    published: "2014",
  },
  {
    slug: "survey-of-ict-and-education-in-africa-volume-one",
    title: "Survey of ICT and Education In Africa (Vol. 1)",
    author: "G. Farrell, S. Isaacs, M. Network",
    price: 11,
    cover: "cover-yellow",
    eyebrow: "Report",
    coverTitle: "SURVEY\nOF ICT\nAND EDUCATION",
    category: "Journals",
    description:
      "A report in the Survey of ICT and Education in Africa series, volume 1.",
    format: "Report",
    pages: 80,
    published: "2008",
  },
  {
    slug: "evaluation-of-ethioinfo-utilization-in-ethiopia",
    title: "Report of the Evaluation Of EthioInfo Utilization in Ethiopia",
    author: "A. A. Bamitale",
    price: 7,
    cover: "cover-rust",
    eyebrow: "Evaluation report",
    coverTitle: "ETHIOINFO\nUTILIZATION",
    category: "Journals",
    description:
      "An evaluation report on EthioInfo utilization in Ethiopia.",
    format: "Report",
    pages: 40,
    published: "2009",
  },
  {
    slug: "guru-and-wizard-intelligent-interfaces",
    title:
      "The guru and the wizard: psychological issues in the development and use of intelligent interfaces",
    author: "A. A. Bamitale",
    price: 8,
    cover: "cover-lilac",
    eyebrow: "Book chapter",
    coverTitle: "THE GURU\nAND THE\nWIZARD",
    category: "Journals",
    description:
      "A chapter in The Internet Society II: Advances in Education, Commerce & Governance, 36, 177.",
    format: "Book chapter",
    pages: 20,
    published: "2006",
  },
  {
    slug: "object-oriented-approach-developing-information-systems",
    title: "Object-oriented Approach to Developing Information Systems",
    author: "A. A. Bamitale",
    price: 8,
    cover: "cover-clay",
    eyebrow: "Book chapter",
    coverTitle: "OBJECT\nORIENTED\nAPPROACH",
    category: "Journals",
    description:
      "A chapter in Information Science: Concepts, Models and Applications.",
    format: "Book chapter",
    pages: 24,
    published: "2005",
  },
  {
    slug: "ict-in-academics-university-of-ibadan",
    title:
      "Information and Communication Technology in Academics: An Initiative at the University of Ibadan, Nigeria.",
    author: "R. O. Agbonlahor, A. A. Bamitale, E. U. Okike",
    price: 8,
    cover: "cover-mint",
    eyebrow: "Journal article",
    coverTitle: "ICT IN\nACADEMICS",
    category: "Journals",
    description:
      "A Journal of Digital Content article, 1(1), 56-61, on ICT in academics at the University of Ibadan.",
    format: "Journal article",
    pages: 6,
    published: "2003",
  },
  {
    slug: "computer-aided-coaching-university-of-ibadan-chess-team",
    title:
      "Athletes Perception of the Effectiveness of Computer Aided Coaching Technique: Case Study of the University of Ibadan Chess Team",
    author: "A. Bamitale, O. Adeyemi",
    price: 7,
    cover: "cover-ink",
    eyebrow: "Conference paper",
    coverTitle: "COMPUTER\nAIDED\nCOACHING",
    category: "Journals",
    description:
      "A conference paper from the Proceedings of NUGA Forum 2002.",
    format: "Conference paper",
    pages: 12,
    published: "2002",
  },
  {
    slug: "reparation-and-psychological-rehabilitation-africa",
    title:
      "Reparation and Psychological Rehabilitation: The New Struggle for the Emancipation of Africa",
    author: "A. Bamitale",
    price: 12,
    cover: "cover-sand",
    eyebrow: "Book",
    coverTitle: "REPARATION\nAND\nPSYCHOLOGICAL\nREHABILITATION",
    category: "Journals",
    description:
      "A research catalog listing for Reparation and Psychological Rehabilitation: The New Struggle for the Emancipation of Africa.",
    format: "Book",
    pages: 152,
    published: "1995",
  },
  {
    slug: "oasis-reader-vol-01",
    title: "Oasis Reader Vol. 01",
    author: "Oasis Books",
    price: 14,
    cover: "cover-yellow",
    eyebrow: "Volume 01",
    coverTitle: "OASIS\nREADER\nVOL. 01",
    category: "Magazines",
    description:
      "Essays, interviews, and short notes on books, home, city life, and the rituals that make a reading practice.",
    format: "Magazine",
    pages: 72,
    published: "Spring / Summer",
  },
  {
    slug: "oasis-journal-reading-list-06",
    title: "Oasis Journal: Reading List 06",
    author: "Oasis Books",
    price: 9,
    cover: "cover-green",
    eyebrow: "Reading List 06",
    coverTitle: "OASIS\nJOURNAL",
    category: "Magazines",
    description:
      "A compact magazine issue gathering interiors, essays, and observations on the places we choose to call home.",
    format: "Magazine",
    pages: 48,
    published: "Current issue",
  },
  {
    slug: "field-notes-on-print",
    title: "Field Notes on Print",
    author: "Oasis Books",
    price: 12,
    cover: "cover-clay",
    eyebrow: "Field Notes 02",
    coverTitle: "FIELD\nNOTES\nON PRINT",
    category: "Magazines",
    description:
      "A tactile look at independent publishing, cover design, paper choices, and the small decisions behind printed work.",
    format: "Magazine",
    pages: 64,
    published: "2026",
  },
  {
    slug: "city-shelves",
    title: "City Shelves",
    author: "Oasis Books",
    price: 12,
    cover: "cover-blue",
    eyebrow: "City Reader 01",
    coverTitle: "CITY\nSHELVES",
    category: "Magazines",
    description:
      "A magazine issue about public space, bookshops, neighborhood memory, and how cities shape what we read.",
    format: "Magazine",
    pages: 60,
    published: "2026",
  },
  {
    slug: "slow-pages",
    title: "Slow Pages",
    author: "Oasis Books",
    price: 10,
    cover: "cover-rust",
    eyebrow: "Journal 14",
    coverTitle: "SLOW\nPAGES",
    category: "Magazines",
    description:
      "Short essays and visual notes on slowing down, rereading, and keeping a meaningful stack close at hand.",
    format: "Magazine",
    pages: 54,
    published: "2025",
  },
  {
    slug: "small-press-review",
    title: "Small Press Review",
    author: "Oasis Books",
    price: 11,
    cover: "cover-mint",
    eyebrow: "Review 03",
    coverTitle: "SMALL\nPRESS\nREVIEW",
    category: "Magazines",
    description:
      "A curated survey of small-press titles, overlooked reissues, and independent publishers worth following.",
    format: "Magazine",
    pages: 58,
    published: "2025",
  },
];

export const categories = bookCategories;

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
