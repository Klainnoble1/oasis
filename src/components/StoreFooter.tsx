import Link from "next/link";

export default function StoreFooter() {
  return (
    <footer>
      <div className="container footer-grid">
        <Link href="/" className="footer-brand">
          OASIS
          <span>BOOKS &amp; PRINT</span>
        </Link>
        <div>
          <p className="footer-title">Shop</p>
          <Link href="/books">All books</Link>
          <Link href="/books">New arrivals</Link>
          <Link href="/magazines">Magazines</Link>
        </div>
        <div>
          <p className="footer-title">Oasis</p>
          <Link href="/about">About us</Link>
          <Link href="/journal">Journal</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <div>
          <p className="footer-title">Contact</p>
          <p>86-90 Paul Street</p>
          <p>London, EC2A 4NE</p>
          <p>Admin@Bayonson.com</p>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>&copy; 2026 Oasis Books</span>
        <span>Independent booksellers</span>
      </div>
    </footer>
  );
}
