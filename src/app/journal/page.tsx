import { BookCard } from "@/components/BookCard";
import Navbar from "@/components/Navbar";
import StoreFooter from "@/components/StoreFooter";
import { getCatalogBooks } from "@/lib/catalog-db";

export default async function JournalPage() {
  const journalEntries = (await getCatalogBooks()).filter(
    (book) => book.category === "Journals",
  );

  return (
    <>
      <Navbar />
      <main className="journal-page">
        <header className="container page-header">
          <p className="section-kicker">Journal catalog</p>
          <h1>Journals &amp; publications.</h1>
          <p>
            Browse journal articles, conference papers, reports, and related
            publications from the current research catalog.
          </p>
        </header>

        <section className="container catalog-content">
          <div className="catalog-results">
            <p>{journalEntries.length} titles</p>
            <span>Scholar-sourced records</span>
          </div>
          <div className="book-grid catalog-grid">
            {journalEntries.map((entry) => (
              <BookCard book={entry} key={entry.slug} />
            ))}
          </div>
        </section>
      </main>
      <StoreFooter />
    </>
  );
}
