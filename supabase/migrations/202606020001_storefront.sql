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
  description, format, pages, published, featured, new_arrival
) values
  (
    'rooms-for-living', 'Rooms for Living', 'Ayo Akinola', 42.00,
    'cover-sand', 'Field Notes 01', E'ROOMS\nFOR\nLIVING', 'Architecture',
    'An intimate study of the rooms that hold our daily rituals, from shared kitchens to quiet corners. Akinola pairs concise essays with warm observations on light, objects, and belonging.',
    'Hardcover', 192, '2026', true, false
  ),
  (
    'the-shape-of-water', 'The Shape of Water', 'Marin Cole', 28.00,
    'cover-blue', 'New Ecology', E'THE SHAPE\nOF WATER', 'Nature',
    'A visual field guide to rivers, rainfall, and the changing edges of the coast. Cole traces the relationship between water, memory, and the built environment.',
    'Paperback', 144, '2026', true, false
  ),
  (
    'small-garden', 'Small Garden', 'Kemi Fatoba', 34.00,
    'cover-green', 'Oasis Editions', E'SMALL\nGARDEN', 'Nature',
    'Practical and reflective notes for growing in limited space. Fatoba offers an unhurried guide to balconies, windowsills, courtyards, and the seasons between.',
    'Hardcover', 176, '2025', true, false
  ),
  (
    'a-quiet-saturday', 'A Quiet Saturday', 'Osei Mensah', 19.00,
    'cover-ink', 'No. 08', E'A QUIET\nSATURDAY', 'Fiction',
    'A compact collection of stories about errands, chance meetings, and the small shifts that alter an ordinary weekend.',
    'Paperback', 128, '2025', true, false
  ),
  (
    'common-ground', 'Common Ground', 'Arlo Parks', 31.00,
    'cover-rust', 'Places / People', E'COMMON\nGROUND', 'Culture',
    'A collection of conversations about public space, neighborhood memory, and the places that bring us together.',
    'Paperback', 168, '2026', false, true
  ),
  (
    'ways-of-seeing-lagos', 'Ways of Seeing Lagos', 'Tade Adekunle', 45.00,
    'cover-yellow', 'City Reader', E'WAYS OF\nSEEING\nLAGOS', 'Photography',
    'A photographic walk through Lagos, attentive to movement, improvisation, color, and the layered life of the street.',
    'Hardcover', 224, '2026', false, true
  ),
  (
    'the-listening-room', 'The Listening Room', 'Sara Ajayi', 24.00,
    'cover-lilac', 'Journal 14', E'THE\nLISTENING\nROOM', 'Culture',
    'Essays on music, domestic space, and the private rituals that turn a room into a place of attention.',
    'Paperback', 152, '2026', false, true
  ),
  (
    'natural-forms', 'Natural Forms', 'Studio Nami', 38.00,
    'cover-clay', 'Object Studies', E'NATURAL\nFORMS', 'Design',
    'A studio notebook exploring organic shapes in ceramics, furniture, and everyday tools.',
    'Hardcover', 208, '2026', false, true
  ),
  (
    'after-the-rain', 'After the Rain', 'Mira Okafor', 17.00,
    'cover-mint', 'Short Stories', E'AFTER\nTHE RAIN', 'Fiction',
    'Tender, precise stories of return, missed trains, wet pavements, and conversations that arrive a little late.',
    'Paperback', 112, '2026', false, true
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
  featured = excluded.featured,
  new_arrival = excluded.new_arrival,
  updated_at = now();
