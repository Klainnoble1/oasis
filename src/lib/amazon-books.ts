export type AmazonBookDraft = {
  slug: string;
  title: string;
  author: string;
  price: number;
  cover: string;
  eyebrow: string;
  coverTitle: string;
  category: string;
  description: string;
  format: string;
  pages: number;
  published: string;
  coverImageUrl: string;
};

const amazonImageBaseUrl = "https://images-na.ssl-images-amazon.com/images/P";

function decodeHtml(value: string) {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

function cleanText(value?: string) {
  return decodeHtml(value ?? "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function slugifyBook(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function titleCaseAuthor(value: string) {
  const trimmed = value.trim();
  const reversed = trimmed.match(/^([^,]+),\s*(.+)$/);
  if (!reversed) return trimmed;
  return `${reversed[2]} ${reversed[1]}`;
}

function extract(pattern: RegExp, html: string) {
  return cleanText(pattern.exec(html)?.[1]);
}

function extractJsonString(key: string, html: string) {
  const match = new RegExp(`"${key}"\\s*:\\s*"((?:\\\\.|[^"\\\\])*)"`, "i").exec(html);
  if (!match) return "";
  try {
    return cleanText(JSON.parse(`"${match[1]}"`) as string);
  } catch {
    return cleanText(match[1]);
  }
}

function extractAsin(url: string, html: string) {
  const fromUrl = /\/(?:dp|gp\/product)\/([A-Z0-9]{10})(?:[/?]|$)/i.exec(url)?.[1];
  return [
    fromUrl,
    extractJsonString("asin", html),
    /name=["']ASIN["']\s+value=["']([A-Z0-9]{10})["']/i.exec(html)?.[1],
  ].find(Boolean) ?? "";
}

function extractTitle(html: string) {
  const productTitle = extract(/id=["']productTitle["'][^>]*>([\s\S]*?)<\/[^>]+>/i, html);
  if (productTitle) return productTitle;

  const ogTitle = extract(/<meta\s+property=["']og:title["']\s+content=["']([^"']+)["']/i, html);
  if (ogTitle) return ogTitle.replace(/\s*:\s*Amazon\..*$/i, "");

  return extract(/<title>([\s\S]*?)<\/title>/i, html)
    .replace(/\s*:\s*Amazon\..*$/i, "")
    .replace(/\s+- Kindle edition.*$/i, "");
}

function extractAuthor(html: string, title: string) {
  const byline = extract(/id=["']bylineInfo["'][^>]*>([\s\S]*?)<\/[^>]+>/i, html)
    .replace(/^by\s+/i, "");
  if (byline) return titleCaseAuthor(byline);

  const contributor = extract(/class=["'][^"']*contributorNameID[^"']*["'][^>]*>([\s\S]*?)<\/a>/i, html);
  if (contributor) return titleCaseAuthor(contributor);

  const pageTitle = extract(/<title>([\s\S]*?)<\/title>/i, html);
  const kindleAuthor = /\bby\s+(.+?)\.\s/i.exec(pageTitle)?.[1];
  if (kindleAuthor) return titleCaseAuthor(kindleAuthor);

  const afterTitle = pageTitle.startsWith(`${title}:`)
    ? pageTitle.slice(title.length + 1).split(":")[0]
    : "";
  return titleCaseAuthor(afterTitle || "Unknown author");
}

function parsePrice(value: string) {
  const normalized = cleanText(value);
  const dollar = /\$\s*([0-9,]+(?:\.[0-9]{2})?)/.exec(normalized)?.[1];
  if (dollar) return Number(dollar.replace(/,/g, ""));

  const numeric = /([0-9][0-9,]*(?:\.[0-9]{2})?)/.exec(normalized)?.[1];
  if (!numeric) return 0;
  return Number(numeric.replace(/,/g, ""));
}

function extractPrice(html: string) {
  const candidates = [
    extractJsonString("displayPrice", html),
    extract(/class=["']a-offscreen["'][^>]*>([^<]+)<\/span>/i, html),
    extract(/id=["']kindle-price["'][^>]*>[\s\S]*?class=["']a-size-base[^"']*["'][^>]*>([^<]+)<\/span>/i, html),
  ].filter(Boolean);
  return candidates.map(parsePrice).find((price) => price > 0) ?? 0;
}

function extractDescription(html: string, title: string, author: string) {
  const bookDescription = extract(
    /id=["']bookDescription_feature_div["'][\s\S]*?<noscript>([\s\S]*?)<\/noscript>/i,
    html,
  );
  if (bookDescription) return bookDescription;

  const meta = extract(/<meta\s+name=["']description["']\s+content=["']([^"']+)["']/i, html);
  if (meta) {
    return meta
      .replace(/\s*\[[^\]]+\]\s+on Amazon\..*$/i, "")
      .replace(/\s*Download it once.*$/i, "")
      .trim();
  }

  return `${title} by ${author}.`;
}

function extractDetail(label: string, html: string) {
  const plain = cleanText(html);
  const pattern = new RegExp(`${label}\\s*:?\\s*([^|]{1,80})`, "i");
  return pattern.exec(plain)?.[1]?.trim() ?? "";
}

function extractPages(html: string) {
  const details = extractDetail("Print length", html);
  const pages = /([0-9]+)/.exec(details)?.[1] ?? /([0-9]+)\s+pages/i.exec(html)?.[1];
  return pages ? Number(pages) : 1;
}

function extractPublished(html: string) {
  const details = extractDetail("Publication date", html);
  return /([0-9]{4})/.exec(details)?.[1] ?? String(new Date().getFullYear());
}

function extractFormat(html: string) {
  const title = extract(/<title>([\s\S]*?)<\/title>/i, html);
  if (/kindle/i.test(title)) return "Kindle";
  if (/hardcover/i.test(html)) return "Hardcover";
  return "Paperback";
}

function makeCoverTitle(title: string) {
  const words = title
    .replace(/[:()].*$/g, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 4);
  return words.join("\n").toUpperCase();
}

export async function importAmazonBook(
  amazonUrl: string,
  category: string,
): Promise<AmazonBookDraft> {
  const response = await fetch(amazonUrl, {
    headers: {
      "Accept-Language": "en-US,en;q=0.9",
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/125 Safari/537.36",
    },
  });
  if (!response.ok) {
    throw new Error(`Amazon returned ${response.status}.`);
  }

  const html = await response.text();
  const asin = extractAsin(amazonUrl, html);
  const title = extractTitle(html);
  if (!asin || !title) {
    throw new Error("Could not read the Amazon book title or ASIN.");
  }

  const author = extractAuthor(html, title);
  return {
    slug: slugifyBook(title),
    title,
    author,
    price: extractPrice(html),
    cover: "cover-sand",
    eyebrow: category,
    coverTitle: makeCoverTitle(title),
    category,
    description: extractDescription(html, title, author),
    format: extractFormat(html),
    pages: extractPages(html),
    published: extractPublished(html),
    coverImageUrl: `${amazonImageBaseUrl}/${asin}.01._SX450_SY635_SCLZZZZZZZ_.jpg`,
  };
}
