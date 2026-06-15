"use client";

import Link from "next/link";
import { useCart } from "@/components/CartProvider";
import "./Navbar.css";

function SearchIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <circle cx="10.5" cy="10.5" r="5.5" />
      <path d="m15 15 5 5" />
    </svg>
  );
}

export default function Navbar() {
  const { count } = useCart();
  return (
    <header className="navbar">
      <div className="container navbar-container">
        <Link href="/" className="logo">
          OASIS
          <span>BOOKS &amp; PRINT</span>
        </Link>
        <nav className="nav-links">
          <Link href="/books" className="nav-link">Books</Link>
          <Link href="/magazines" className="nav-link">Magazines</Link>
          <Link href="/journal" className="nav-link">Journal</Link>
          <Link href="/about" className="nav-link">About</Link>
        </nav>
        <div className="nav-actions">
          <button className="search-button" type="button" aria-label="Search">
            <SearchIcon />
          </button>
          <Link href="/cart" className="cart-link">Cart <span>{count}</span></Link>
        </div>
      </div>
    </header>
  );
}
