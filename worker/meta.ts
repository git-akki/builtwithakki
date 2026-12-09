import { findGuide } from "../src/content/freebies";

/* Link previews (WhatsApp, Instagram DMs, LinkedIn, X) read the raw HTML and never run
   the SPA, so every /free URL used to preview as the homepage. The Worker rewrites the
   head tags of the served index.html for the /free pages, and makes the image and page
   URLs absolute everywhere (scrapers ignore a relative og:image). */

export interface PageMeta {
  title: string;
  description: string;
}

const FREE_INDEX: PageMeta = {
  title: "Free guides for founders | Akash Yadav",
  description:
    "Step-by-step guides from our reels: free fixes, systems we built for clients, and tool changes worth knowing. Each one takes minutes.",
};

/* /audit is the homepage opened at the audit form, a link for places that drop
   #audit (LinkedIn Featured, some DM apps). It must be a real 200 page: LinkedIn's
   preview fetcher gives up on a redirect. */
const AUDIT: PageMeta = {
  title: "Free automation audit: 3 questions | Akash Yadav",
  description:
    "Answer 3 short questions and get a written list of the first 3 things I would automate in your business. Free.",
};

export function metaFor(pathname: string): PageMeta | undefined {
  const path = pathname.replace(/\/+$/, "") || "/";
  if (path === "/free") return FREE_INDEX;
  if (path === "/audit") return AUDIT;
  const match = path.match(/^\/free\/([^/]+)$/);
  if (!match) return undefined;
  let slug: string;
  try {
    slug = decodeURIComponent(match[1]);
  } catch {
    return undefined;
  }
  const guide = findGuide(slug);
  if (!guide) return undefined;
  return { title: `${guide.title} | Free guide`, description: guide.summary };
}

const attr = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/* Replaces the content of one meta tag, matched by its name or property attribute. */
function setMeta(html: string, key: "name" | "property", id: string, value: string): string {
  const tag = new RegExp(`<meta\\s+${key}="${id}"\\s+content="[^"]*"\\s*/?>`);
  const next = `<meta ${key}="${id}" content="${attr(value)}" />`;
  return tag.test(html) ? html.replace(tag, next) : html.replace("</head>", `  ${next}\n</head>`);
}

export function rewriteHead(html: string, url: URL): string {
  const page = metaFor(url.pathname);
  /* Always https: some scrapers drop an http image, and the site only serves https. */
  const origin = `https://${url.host}`;
  const pageUrl = `${origin}${url.pathname.replace(/\/+$/, "") || "/"}`;
  const image = `${origin}/buildwithakash.png`;

  let out = html;
  if (page) {
    out = out.replace(/<title>[^<]*<\/title>/, `<title>${attr(page.title)}</title>`);
    out = setMeta(out, "name", "description", page.description);
    out = setMeta(out, "property", "og:title", page.title);
    out = setMeta(out, "property", "og:description", page.description);
    out = setMeta(out, "property", "og:type", url.pathname.startsWith("/free/") ? "article" : "website");
    out = setMeta(out, "name", "twitter:title", page.title);
    out = setMeta(out, "name", "twitter:description", page.description);
  }
  out = setMeta(out, "property", "og:url", pageUrl);
  out = setMeta(out, "property", "og:image", image);
  out = setMeta(out, "name", "twitter:image", image);
  if (!out.includes('rel="canonical"')) {
    out = out.replace("</head>", `  <link rel="canonical" href="${attr(pageUrl)}" />\n</head>`);
  }
  return out;
}
