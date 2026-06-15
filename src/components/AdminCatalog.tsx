"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import type { Book } from "@/lib/catalog";

const categories = [
  "Biography", "Children's", "Culture", "Fiction", "Poetry", "Self Help",
];

export default function AdminCatalog() {
  const router = useRouter();
  const [books, setBooks] = useState<Book[]>([]);
  const [message, setMessage] = useState("");

  async function loadBooks() {
    const response = await fetch("/api/admin/books");
    const result = (await response.json()) as { books?: Book[]; error?: string };
    if (response.ok) setBooks(result.books ?? []);
    else setMessage(result.error ?? "Unable to load catalog.");
  }

  useEffect(() => {
    queueMicrotask(() => void loadBooks());
  }, []);

  async function saveBook(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const response = await fetch("/api/admin/books", {
      method: "POST",
      body: new FormData(event.currentTarget),
    });
    const result = (await response.json()) as { message?: string; error?: string };
    setMessage(result.message ?? result.error ?? "Unable to save book.");
    if (response.ok) {
      event.currentTarget.reset();
      void loadBooks();
    }
  }

  async function importCsv(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const file = new FormData(event.currentTarget).get("csv");
    if (!(file instanceof File)) return;
    const response = await fetch("/api/admin/books/import", {
      method: "POST",
      headers: { "Content-Type": "text/csv" },
      body: await file.text(),
    });
    const result = (await response.json()) as { message?: string; error?: string };
    setMessage(result.message ?? result.error ?? "Unable to import CSV.");
    if (response.ok) void loadBooks();
  }

  async function importAmazon(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const response = await fetch("/api/admin/books/amazon", {
      method: "POST",
      body: new FormData(event.currentTarget),
    });
    const result = (await response.json()) as { message?: string; error?: string };
    setMessage(result.message ?? result.error ?? "Unable to import Amazon book.");
    if (response.ok) {
      event.currentTarget.reset();
      void loadBooks();
    }
  }

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <main className="container admin-page">
      <header className="admin-header">
        <div>
          <p className="section-kicker">Oasis back office</p>
          <h1>Catalog admin.</h1>
        </div>
        <button type="button" className="secondary-button" onClick={logout}>
          Sign out
        </button>
      </header>
      {message && <p className="admin-message">{message}</p>}
      <div className="admin-grid">
        <section className="admin-panel">
          <h2>Add or update a book</h2>
          <form className="admin-book-form" onSubmit={saveBook}>
            <label>Title<input name="title" required /></label>
            <label>Slug<input name="slug" placeholder="Generated from title" /></label>
            <label>Author<input name="author" required /></label>
            <label>Price<input name="price" type="number" min="0" step="0.01" required /></label>
            <label>Category<select name="category" required>{categories.map((category) => <option key={category}>{category}</option>)}</select></label>
            <label>Format<input name="format" placeholder="Paperback" required /></label>
            <label>Pages<input name="pages" type="number" min="1" required /></label>
            <label>Published<input name="published" placeholder="2026" required /></label>
            <label>Cover label<input name="eyebrow" placeholder="Oasis catalog" /></label>
            <label>Cover title<input name="coverTitle" placeholder="Defaults to title" /></label>
            <label className="admin-wide">Description<textarea name="description" required /></label>
            <label className="admin-wide">Cover image URL<input name="coverImageUrl" type="url" placeholder="https://..." /></label>
            <label className="admin-wide">Cover image<input name="image" type="file" accept="image/jpeg,image/png,image/webp" /></label>
            <label className="admin-checkbox"><input name="featured" type="checkbox" /> Featured</label>
            <label className="admin-checkbox"><input name="newArrival" type="checkbox" /> New arrival</label>
            <button className="primary-button admin-wide" type="submit">Save book</button>
          </form>
        </section>
        <section className="admin-panel">
          <h2>Amazon import</h2>
          <form className="admin-book-form" onSubmit={importAmazon}>
            <label className="admin-wide">Amazon product URL<input name="amazonUrl" type="url" required placeholder="https://www.amazon.com/dp/..." /></label>
            <label>Category<select name="category" required>{categories.map((category) => <option key={category}>{category}</option>)}</select></label>
            <label className="admin-checkbox"><input name="featured" type="checkbox" /> Featured</label>
            <label className="admin-checkbox"><input name="newArrival" type="checkbox" defaultChecked /> New arrival</label>
            <button className="primary-button admin-wide" type="submit">Import book</button>
          </form>
          <h2>CSV import</h2>
          <p className="admin-help">Import catalog rows in bulk. Required columns: <code>slug,title,author,price,category</code>.</p>
          <form className="admin-import-form" onSubmit={importCsv}>
            <input name="csv" type="file" accept=".csv,text/csv" required />
            <button className="secondary-button" type="submit">Import CSV</button>
          </form>
          <h2 className="admin-catalog-title">Current catalog</h2>
          <div className="admin-book-list">
            {books.map((book) => (
              <article key={book.slug}>
                <div><strong>{book.title}</strong><p>{book.author}</p></div>
                <span>${Number(book.price).toFixed(2)}</span>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
