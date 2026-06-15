import Navbar from "@/components/Navbar";
import StoreFooter from "@/components/StoreFooter";
import { magazineEntries } from "@/lib/magazines";

export default function MagazinesPage() {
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
              <article className="journal-card" key={entry.slug}>
                <div className="book-card-image">
                  <div className="journal-cover magazine-cover">
                    <span>{entry.issue}</span>
                    <strong>{entry.title}</strong>
                    <em>{entry.season}</em>
                  </div>
                </div>
                <div className="journal-card-meta">
                  <h2>{entry.title}</h2>
                  <p>{entry.theme}</p>
                  <p>{entry.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <StoreFooter />
    </>
  );
}
