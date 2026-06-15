import Link from "next/link";
import Navbar from "@/components/Navbar";
import StoreFooter from "@/components/StoreFooter";

const contactMethods = [
  {
    label: "Email",
    primary: "Admin@Bayonson.com",
    href: "mailto:Admin@Bayonson.com",
    secondary: "bayonson.co.ltd@gmail.com",
  },
  {
    label: "Phone",
    primary: "+44 7425 064830",
    href: "tel:+447425064830",
    secondary: "Publishing, orders, and general enquiries",
  },
  {
    label: "Address",
    primary: "86-90 Paul Street",
    href: "https://www.google.com/maps/search/?api=1&query=86-90%20Paul%20Street%2C%20London%2C%20EC2A%204NE",
    secondary: "London, EC2A 4NE",
  },
];

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="contact-page">
        <header className="container page-header">
          <p className="section-kicker">Contact Oasis</p>
          <h1>Publishing enquiries, orders, and support.</h1>
          <p>
            Oasis is the publishing arm of Bayonson. Use the Bayonson contact
            details below for publishing enquiries, catalog questions,
            magazine and journal listings, orders, partnerships, and general
            support.
          </p>
        </header>

        <section className="container contact-layout">
          <div className="contact-card-list">
            {contactMethods.map((method) => (
              <article className="contact-card" key={method.label}>
                <p>{method.label}</p>
                <a
                  href={method.href}
                  target={method.label === "Address" ? "_blank" : undefined}
                  rel={method.label === "Address" ? "noreferrer" : undefined}
                >
                  {method.primary}
                </a>
                <span>{method.secondary}</span>
              </article>
            ))}
          </div>

          <aside className="contact-panel">
            <p className="section-kicker">How we can help</p>
            <h2>Send the publishing team a clear note.</h2>
            <p>
              Include the title or project you are asking about, whether your
              enquiry concerns books, journals, magazines, orders, or
              publishing support, and the best way to reach you.
            </p>
            <div className="contact-actions">
              <Link className="primary-button" href="mailto:Admin@Bayonson.com">
                Email Oasis
              </Link>
              <Link className="secondary-button" href="/books">
                Browse catalog
              </Link>
            </div>
          </aside>
        </section>
      </main>
      <StoreFooter />
    </>
  );
}
