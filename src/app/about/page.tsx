import Link from "next/link";
import Navbar from "@/components/Navbar";
import StoreFooter from "@/components/StoreFooter";

const values = [
  {
    title: "Publishing with purpose",
    body:
      "Oasis turns Bayonson's work across technology, training, mentoring, and research into books, journals, magazines, and practical learning materials.",
  },
  {
    title: "Knowledge made accessible",
    body:
      "Bayonson's training culture is built around sharing knowledge. Oasis carries that same idea into publishing: clear, useful material for readers, learners, and organizations.",
  },
  {
    title: "Built from consulting practice",
    body:
      "Bayonson brings more than 20 years of software and business consulting experience. Oasis gives that experience a dedicated editorial and publishing home.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="about-page">
        <header className="container page-header about-hero">
          <p className="section-kicker">About Oasis</p>
          <h1>The publishing arm of Bayonson.</h1>
          <p>
            Oasis Books &amp; Print is a Bayonson publishing imprint for books,
            journals, magazines, research, and learning materials. We exist to
            make useful knowledge easier to publish, discover, and share.
          </p>
          <Link className="text-link" href="/contact">
            Contact the publishing team
          </Link>
        </header>

        <section className="about-band">
          <div className="container about-band-grid">
            <div>
              <p className="section-kicker">Bayonson foundation</p>
              <h2>Consulting, mentoring, training, and software experience.</h2>
            </div>
            <div>
              <p>
                Bayonson is a software consulting agency focused on helping
                individuals and organizations grow through consultancy,
                business development, operations, project management, training,
                mentoring, and software development.
              </p>
              <p>
                Oasis extends that mission into publishing. It gives Bayonson a
                dedicated platform for printed and digital work: practical
                guides, research publications, journals, magazines, and books
                shaped for readers who want substance and clarity.
              </p>
            </div>
          </div>
        </section>

        <section className="container about-values">
          {values.map((value) => (
            <article key={value.title}>
              <h2>{value.title}</h2>
              <p>{value.body}</p>
            </article>
          ))}
        </section>

        <section className="container about-contact-strip">
          <div>
            <p className="section-kicker">Registered office</p>
            <h2>86-90 Paul Street, London, EC2A 4NE</h2>
            <p>Admin@Bayonson.com | +44 7425 064830</p>
          </div>
          <Link className="primary-button" href="/contact">
            Contact us
          </Link>
        </section>
      </main>
      <StoreFooter />
    </>
  );
}
