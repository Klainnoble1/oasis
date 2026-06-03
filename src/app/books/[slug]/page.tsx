import { notFound } from "next/navigation";
import AddToCartButton from "@/components/AddToCartButton";
import { BookCover } from "@/components/BookCard";
import Navbar from "@/components/Navbar";
import StoreFooter from "@/components/StoreFooter";
import { books, formatPrice } from "@/lib/catalog";
import { getCatalogBook } from "@/lib/catalog-db";

export function generateStaticParams() {
  return books.map((book) => ({ slug: book.slug }));
}

export default async function BookPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const book = await getCatalogBook(slug);
  if (!book) notFound();

  return (
    <>
      <Navbar />
      <main className="container product-page">
        <div className="product-visual">
          <BookCover book={book} />
        </div>
        <section className="product-copy">
          <p className="section-kicker">{book.category}</p>
          <h1>{book.title}</h1>
          <p className="product-author">By {book.author}</p>
          <p className="product-price">{formatPrice(book.price)}</p>
          <p className="product-description">{book.description}</p>
          <AddToCartButton slug={book.slug} />
          <dl className="product-details">
            <div>
              <dt>Format</dt>
              <dd>{book.format}</dd>
            </div>
            <div>
              <dt>Pages</dt>
              <dd>{book.pages}</dd>
            </div>
            <div>
              <dt>Published</dt>
              <dd>{book.published}</dd>
            </div>
          </dl>
        </section>
      </main>
      <StoreFooter />
    </>
  );
}
