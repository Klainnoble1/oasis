create extension if not exists pgcrypto;

create table if not exists public.books (
  slug text primary key,
  title text not null,
  author text not null,
  price numeric(10, 2) not null check (price >= 0),
  cover text not null,
  eyebrow text not null,
  cover_title text not null,
  category text not null,
  description text not null,
  format text not null,
  pages integer not null check (pages > 0),
  published text not null,
  cover_image_url text,
  featured boolean not null default false,
  new_arrival boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.books add column if not exists cover_image_url text;

create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  subscribed_at timestamptz not null default now()
);

create table if not exists public.orders (
  id text primary key,
  customer_name text not null,
  customer_email text not null,
  delivery_address text not null,
  subtotal numeric(10, 2) not null check (subtotal >= 0),
  shipping numeric(10, 2) not null check (shipping >= 0),
  total numeric(10, 2) not null check (total >= 0),
  status text not null default 'received',
  created_at timestamptz not null default now()
);

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id text not null references public.orders(id) on delete cascade,
  book_slug text not null,
  title text not null,
  author text not null,
  unit_price numeric(10, 2) not null check (unit_price >= 0),
  quantity integer not null check (quantity between 1 and 10),
  line_total numeric(10, 2) not null check (line_total >= 0)
);

alter table public.books enable row level security;
alter table public.newsletter_subscribers enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;

revoke all on public.books from anon, authenticated;
revoke all on public.newsletter_subscribers from anon, authenticated;
revoke all on public.orders from anon, authenticated;
revoke all on public.order_items from anon, authenticated;

grant select on public.books to anon, authenticated;
grant all on public.newsletter_subscribers to service_role;
grant all on public.orders to service_role;
grant all on public.order_items to service_role;

insert into storage.buckets (id, name, public)
values ('book-covers', 'book-covers', true)
on conflict (id) do update set public = true;

drop policy if exists "Book cover images are publicly readable" on storage.objects;
create policy "Book cover images are publicly readable"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'book-covers');

drop policy if exists "Public catalog is readable" on public.books;
create policy "Public catalog is readable"
  on public.books
  for select
  to anon, authenticated
  using (true);

insert into public.books (
  slug, title, author, price, cover, eyebrow, cover_title, category,
  description, format, pages, published, cover_image_url, featured, new_arrival
) values
  (
    'the-adventures-of-tortoise', 'The Adventures of Tortoise', 'Adebayo Bamitale', 12.00,
    'cover-sand', 'Folktales', E'THE\nADVENTURES\nOF TORTOISE', 'Children''s',
    'A children''s story collection built around the classic trickster figure. The listing invites readers into stories that move slowly but stay with them long after the book is closed.',
    'Paperback', 146, '2025',
    'https://images-na.ssl-images-amazon.com/images/P/B0GV8NDWYV.01._SX450_SY635_SCLZZZZZZZ_.jpg',
    true, false
  ),
  (
    'the-gods-that-kill', 'The gods That Kill', 'Adebayo Bamitale', 11.00,
    'cover-blue', 'Fiction', E'THE GODS\nTHAT KILL', 'Fiction',
    'A compact work by Adebayo Bamitale, available on Amazon in paperback and Kindle editions, exploring the force and consequences of beliefs powerful enough to destroy.',
    'Paperback', 132, '2024',
    'https://images-na.ssl-images-amazon.com/images/P/B0DBWSFQZ1.01._SX450_SY635_SCLZZZZZZZ_.jpg',
    true, false
  ),
  (
    'reparation-and-psychological-rehabilitation', 'Reparation and Psychological Rehabilitation', 'Adebayo Bamitale', 12.00,
    'cover-green', 'Africa', E'REPARATION\nAND\nPSYCHOLOGICAL\nREHABILITATION', 'Culture',
    'Subtitled The New Struggle for the Emancipation of Africa, this nonfiction work examines reparation and psychological rehabilitation as part of a wider conversation about African emancipation.',
    'Paperback', 152, '2024',
    'https://images-na.ssl-images-amazon.com/images/P/1522950850.01._SX450_SY635_SCLZZZZZZZ_.jpg',
    true, false
  ),
  (
    'the-kings-feast-and-other-poems', 'The King''s Feast: And Other Poems', 'Adebayo, Adekunle, and Ayodeji Bamitale', 7.78,
    'cover-ink', 'Poetry', E'THE KING''S\nFEAST', 'Poetry',
    'A family poetry collection written by Adebayo, Ayodeji, and Adekunle Bamitale. Each poem is marked by author, gathering old and new pieces around feeling, yearning, laughter, philosophy, and the human spirit.',
    'Paperback', 130, '2015',
    'https://images-na.ssl-images-amazon.com/images/P/1522956182.01._SX450_SY635_SCLZZZZZZZ_.jpg',
    true, false
  ),
  (
    'power-attitudes-that-get-you-faster-to-your-goals', 'Power Attitudes That Get You Faster To Your Goals', 'Adebayo Bamitale', 10.00,
    'cover-rust', 'Goals', E'POWER\nATTITUDES', 'Self Help',
    'A training guide focused on spiritual and mental principles for personal transformation, goal setting, and faster progress toward the outcomes readers want.',
    'Paperback', 120, '2015',
    'https://images-na.ssl-images-amazon.com/images/P/1522959904.01._SX450_SY635_SCLZZZZZZZ_.jpg',
    false, true
  ),
  (
    'chief-obafemi-awolowo-a-pillar-of-guiding-light', 'Chief Obafemi Awolowo (1909-1987): A Pillar Of Guiding Light', 'Adebayo Bamitale', 4.99,
    'cover-yellow', 'Biography', E'CHIEF\nOBAFEMI\nAWOLOWO', 'Biography',
    'A Kindle biography of Chief Obafemi Awolowo, presenting the Nigerian statesman as a politician whose work centered political economy and popular empowerment.',
    'Kindle', 68, '2020',
    'https://images-na.ssl-images-amazon.com/images/P/B08419F2YV.01._SX450_SY635_SCLZZZZZZZ_.jpg',
    false, true
  )
on conflict (slug) do update set
  title = excluded.title,
  author = excluded.author,
  price = excluded.price,
  cover = excluded.cover,
  eyebrow = excluded.eyebrow,
  cover_title = excluded.cover_title,
  category = excluded.category,
  description = excluded.description,
  format = excluded.format,
  pages = excluded.pages,
  published = excluded.published,
  cover_image_url = excluded.cover_image_url,
  featured = excluded.featured,
  new_arrival = excluded.new_arrival,
  updated_at = now();
