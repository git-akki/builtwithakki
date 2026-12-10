import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { findGuide } from "../src/content/freebies";
import { metaFor, rewriteHead } from "./meta";

const INDEX = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const at = (path: string) => rewriteHead(INDEX, new URL(`https://www.buildwithakash.in${path}`));
const meta = (html: string, id: string) =>
  html.match(new RegExp(`<meta (?:name|property)="${id}" content="([^"]*)"`))?.[1];

describe("link preview tags", () => {
  it("gives a guide page its own title, description and URL", () => {
    const guide = findGuide("spam");
    const html = at("/free/spam");
    expect(html).toContain(`<title>${guide.title} | Free guide</title>`);
    expect(meta(html, "og:title")).toBe(`${guide.title} | Free guide`);
    expect(meta(html, "og:description")).toBe(guide.summary.replace(/&/g, "&amp;").replace(/"/g, "&quot;"));
    expect(meta(html, "description")).toBe(meta(html, "og:description"));
    expect(meta(html, "og:url")).toBe("https://www.buildwithakash.in/free/spam");
    expect(meta(html, "og:type")).toBe("article");
    expect(html).toContain('<link rel="canonical" href="https://www.buildwithakash.in/free/spam" />');
  });

  it("gives the guides index its own title", () => {
    expect(meta(at("/free/"), "og:title")).toBe("Free guides for founders | Akash Yadav");
    expect(meta(at("/free/"), "og:url")).toBe("https://www.buildwithakash.in/free");
  });

  it("uses an absolute image on every page", () => {
    for (const path of ["/", "/free", "/free/spam", "/free/not-a-guide"]) {
      expect(meta(at(path), "og:image")).toBe("https://www.buildwithakash.in/buildwithakash.png");
      expect(meta(at(path), "twitter:image")).toBe("https://www.buildwithakash.in/buildwithakash.png");
    }
  });

  it("leaves the homepage copy alone and keeps one tag of each", () => {
    const html = at("/");
    expect(meta(html, "og:title")).toBe("Akash Yadav | Web & AI Systems Engineer");
    expect(html.match(/property="og:title"/g)).toHaveLength(1);
    expect(at("/free/spam").match(/name="description"/g)).toHaveLength(1);
  });

  it("gives /audit its own title so LinkedIn can preview it", () => {
    expect(meta(at("/audit"), "og:title")).toBe("Free automation audit: 3 questions | Akash Yadav");
    expect(meta(at("/audit"), "og:url")).toBe("https://www.buildwithakash.in/audit");
  });

  it("gives /setup its own title and the desk photo as the share image", () => {
    expect(meta(at("/setup"), "og:title")).toBe("My desk setup | Akash Yadav");
    expect(meta(at("/setup"), "og:image")).toBe("https://www.buildwithakash.in/setup/og.jpg");
    expect(meta(at("/setup"), "og:image:width")).toBe("1200");
    expect(meta(at("/"), "og:image:width")).toBe("800");
  });

  it("matches keywords in any case and ignores unknown slugs", () => {
    expect(metaFor("/free/SPAM")).toEqual(metaFor("/free/spam"));
    expect(metaFor("/free/not-a-guide")).toBeUndefined();
    expect(metaFor("/free/%E0%A4%A")).toBeUndefined();
  });
});
