import Link from "next/link";
import { BookCard } from "@/components/BookCard";
import Navbar from "@/components/Navbar";
import NewsletterForm from "@/components/NewsletterForm";
import StoreFooter from "@/components/StoreFooter";
import { categories } from "@/lib/catalog";
import { getCatalogBooks } from "@/lib/catalog-db";

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d="M5 12h13m-5-5 5 5-5 5" />
    </svg>
  );
}

export default async function Home() {
  const books = await getCatalogBooks();
  const featuredBooks = books.filter((book) => book.featured);
  const newArrivals = books.filter((book) => book.newArrival);
  return (
    <>
      <Navbar />
      <main>
        <section className="announcement">
          <p>Free domestic shipping on orders over $75</p>
        </section>

        <section className="hero container">
          <div className="hero-copy">
            <p className="section-kicker">Independent bookseller / Est. 2024</p>
            <h1>Books for curious minds and considered living.</h1>
            <p className="hero-description">
              A thoughtful collection of books, magazines, and printed matter
              spanning art, culture, place, and the everyday.
            </p>
            <Link href="/books" className="text-link">
              Browse the catalog <ArrowIcon />
            </Link>
          </div>
          <div className="hero-feature">
            <div className="hero-cover">
              <div className="hero-cover-copy">
                <span>Oasis Reader Vol. 01</span>
                <strong>
                  A place
                  <br />
                  to begin
                </strong>
                <em>Spring / Summer</em>
              </div>
              <div className="hero-cover-sun" />
              <div className="hero-cover-shape" />
            </div>
            <div className="hero-caption">
              <span>Featured reading</span>
              <p>Oasis Reader Vol. 01</p>
            </div>
          </div>
        </section>

        <section className="category-strip">
          <div className="container category-list">
            {categories.map((category) => (
              <Link href="/books" key={category}>
                {category}
              </Link>
            ))}
          </div>
        </section>

        <section className="content-section container">
          <div className="section-header">
            <div>
              <p className="section-kicker">The selection</p>
              <h2>Featured books</h2>
            </div>
            <Link href="/books" className="text-link">
              View all <ArrowIcon />
            </Link>
          </div>
          <div className="book-grid featured-grid">
            {featuredBooks.map((book) => (
              <BookCard book={book} key={book.title} />
            ))}
          </div>
        </section>

        <section className="editorial-section">
          <div className="container editorial-grid">
            <div className="editorial-visual">
              <span>Oasis Journal</span>
              <div className="editorial-orb" />
              <div className="editorial-card">
                <small>Reading list / 06</small>
                <strong>ON MAKING A HOME</strong>
              </div>
            </div>
            <div className="editorial-copy">
              <p className="section-kicker">From the journal</p>
              <h2>Reading as a way of paying attention.</h2>
              <p>
                Every month, we select books around a simple theme. Our latest
                list gathers essays, interiors, and observations on the places
                we choose to call home.
              </p>
              <Link href="/journal" className="text-link">
                Read the journal <ArrowIcon />
              </Link>
            </div>
          </div>
        </section>

        <section className="content-section container">
          <div className="section-header">
            <div>
              <p className="section-kicker">Recently shelved</p>
              <h2>New arrivals</h2>
            </div>
            <Link href="/books" className="text-link">
              See what is new <ArrowIcon />
            </Link>
          </div>
          <div className="book-grid arrival-grid">
            {newArrivals.map((book) => (
              <BookCard book={book} compact key={book.title} />
            ))}
          </div>
        </section>

        <section className="newsletter">
          <div className="container newsletter-inner">
            <div>
              <p className="section-kicker">Oasis dispatch</p>
              <h2>Notes from the shelves.</h2>
            </div>
            <NewsletterForm />
          </div>
        </section>
      </main>

      <StoreFooter />
    </>
  );
}
