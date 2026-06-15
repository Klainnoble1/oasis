import { BookCard } from "@/components/BookCard";
import Navbar from "@/components/Navbar";
import StoreFooter from "@/components/StoreFooter";
import { getCatalogBooks } from "@/lib/catalog-db";

export default async function MagazinesPage() {
  const magazineEntries = (await getCatalogBooks()).filter(
    (book) => book.category === "Magazines",
  );

  return (
    <>
      <Navbar />
      <main className="journal-page">
        <header className="container page-header">
          <p className="section-kicker">Magazine catalog</p>
          <h1>Magazines &amp; periodicals.</h1>
          <p>
            Browse current and archived magazine issues, reading lists, and
            printed periodicals from Oasis.
          </p>
        </header>

        <section className="container catalog-content">
          <div className="catalog-results">
            <p>{magazineEntries.length} issues</p>
            <span>Oasis magazine shelf</span>
          </div>
          <div className="book-grid catalog-grid">
            {magazineEntries.map((entry) => (
              <BookCard book={entry} key={entry.slug} />
            ))}
          </div>
        </section>
      </main>
      <StoreFooter />
    </>
  );
}
