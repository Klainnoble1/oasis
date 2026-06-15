import Navbar from "@/components/Navbar";
import StoreFooter from "@/components/StoreFooter";
import { getScholarProfileUrl, journalEntries } from "@/lib/journals";

export default function JournalPage() {
  const journalArticles = journalEntries.filter(
    (entry) => entry.type === "Journal article",
  );
  return (
    <>
      <Navbar />
      <main className="journal-page">
        <header className="container page-header">
          <p className="section-kicker">Adebayo Bamitale</p>
          <h1>Research journals &amp; publications.</h1>
          <p>
            A Scholar-sourced list of journal articles, conference papers,
            reports, and related publications connected to Adebayo Bamitale.
          </p>
        </header>

        <section className="container journal-summary">
          <div>
            <span>{journalEntries.length}</span>
            <p>Scholar-listed works</p>
          </div>
          <div>
            <span>{journalArticles.length}</span>
            <p>Journal articles</p>
          </div>
          <a href={getScholarProfileUrl()} target="_blank" rel="noreferrer">
            View Google Scholar profile
          </a>
        </section>

        <section className="container journal-list">
          {journalEntries.map((entry) => (
            <article className="journal-entry" key={entry.slug}>
              <div className="journal-entry-meta">
                <span>{entry.year}</span>
                <span>{entry.type}</span>
              </div>
              <div className="journal-entry-copy">
                <h2>{entry.title}</h2>
                <p>{entry.authors}</p>
                <p>{entry.venue}</p>
                <div className="journal-entry-actions">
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
        </section>
      </main>
      <StoreFooter />
    </>
  );
}
