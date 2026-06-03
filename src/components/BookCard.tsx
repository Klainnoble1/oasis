import Link from "next/link";
import { formatPrice, type Book } from "@/lib/catalog";

export function BookCover({
  book,
  compact = false,
}: {
  book: Book;
  compact?: boolean;
}) {
  if (book.coverImageUrl) {
    return (
      <div
        className="book-cover uploaded-cover"
        style={{ backgroundImage: `url("${book.coverImageUrl}")` }}
        role="img"
        aria-label={`${book.title} cover`}
      />
    );
  }
  return (
    <div className={`book-cover ${book.cover}${compact ? " compact" : ""}`}>
      <span className="cover-eyebrow">{book.eyebrow}</span>
      <strong>{book.coverTitle}</strong>
      <span className="cover-mark">O</span>
    </div>
  );
}

export function BookCard({
  book,
  compact = false,
}: {
  book: Book;
  compact?: boolean;
}) {
  return (
    <article className="book-card">
      <Link
        href={`/books/${book.slug}`}
        className="book-card-image"
        aria-label={book.title}
      >
        <BookCover book={book} compact={compact} />
      </Link>
      <div className="book-card-meta">
        <div>
          <h3>
            <Link href={`/books/${book.slug}`}>{book.title}</Link>
          </h3>
          <p>{book.author}</p>
        </div>
        <span>{formatPrice(book.price)}</span>
      </div>
    </article>
  );
}
