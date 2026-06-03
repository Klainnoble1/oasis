# Supabase setup

1. Open the Supabase SQL Editor for the target project.
2. Run `supabase/migrations/202606020001_storefront.sql`.
3. Restart the Next.js development server after editing `.env.local`.

The migration creates the storefront tables and seeds the nine catalog books.
It is idempotent, so it can be run again to refresh the catalog seed data.

The storefront uses the service-role credential only inside server API routes.
Customer orders and newsletter subscriptions are not directly readable or
writable through the browser key.

The admin catalog is available at `/admin/login`. Credentials are configured
with `ADMIN_USERNAME`, `ADMIN_PASSWORD`, and `ADMIN_SESSION_SECRET` in
`.env.local`. Cover images are uploaded to the public `book-covers` Storage
bucket through authenticated server routes.

CSV imports support these columns:

```text
slug,title,author,price,category,cover,eyebrow,coverTitle,coverImageUrl,description,format,pages,published,featured,newArrival
```

Only `slug`, `title`, `author`, `price`, and `category` are required. For cover
image files, use the single-book form in the admin. CSV imports can reference
existing hosted images with `coverImageUrl`.
