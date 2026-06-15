import Navbar from "@/components/Navbar";
import StoreFooter from "@/components/StoreFooter";
import { journalEntries } from "@/lib/journals";

export default function JournalPage() {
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
              <article className="journal-card" key={entry.slug}>
                <a
                  className="book-card-image"
                  href={entry.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={entry.title}
                >
                  <div className="journal-cover">
                    <span>{entry.type}</span>
                    <strong>{entry.title}</strong>
                    <em>{entry.year}</em>
                  </div>
                </a>
                <div className="journal-card-meta">
                  <h2>{entry.title}</h2>
                  <p>{entry.authors}</p>
                  <p>{entry.venue}</p>
                  <div>
                    {typeof entry.citations === "number" && (
                      <span>{entry.citations} citations</span>
                    )}
                    <a href={entry.sourceUrl} target="_blank" rel="noreferrer">
                      Scholar record
                    </a>
                  </div>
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
