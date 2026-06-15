import Link from "next/link";
import { BookCard } from "@/components/BookCard";
import Navbar from "@/components/Navbar";
import StoreFooter from "@/components/StoreFooter";
import { categories } from "@/lib/catalog";
import { getCatalogBooks } from "@/lib/catalog-db";

export default async function BooksPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const books = await getCatalogBooks();
  const bookCatalog = books.filter((book) => categories.includes(book.category));
  const filteredBooks = category
    ? bookCatalog.filter((book) => book.category === category)
    : bookCatalog;

  return (
    <>
      <Navbar />
      <main className="catalog-page">
        <header className="container page-header">
          <p className="section-kicker">Oasis catalog</p>
          <h1>Books &amp; printed matter.</h1>
          <p>
            Browse our current shelves: thoughtful books on place, practice,
            culture, and the everyday.
          </p>
        </header>
        <div className="category-strip">
          <div className="container category-list">
            <Link href="/books">All</Link>
            {categories.map((item) => (
              <Link
                className={category === item ? "active" : ""}
                href={`/books?category=${encodeURIComponent(item)}`}
                key={item}
              >
                {item}
              </Link>
            ))}
          </div>
        </div>
        <section className="container catalog-content">
          <div className="catalog-results">
            <p>{filteredBooks.length} titles</p>
            <span>Curated by Oasis Books</span>
          </div>
          <div className="book-grid catalog-grid">
            {filteredBooks.map((book) => (
              <BookCard book={book} key={book.slug} />
            ))}
          </div>
        </section>
      </main>
      <StoreFooter />
    </>
  );
}
