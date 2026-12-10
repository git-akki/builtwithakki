import { describe, expect, it } from "vitest";
import { GUIDES, findGuide } from "./index";

/* Every keyword a batch-01 reel tells people to comment (AUDIT goes to the audit form,
   not a guide). Source: content/inbox/batch-01-founder-reels/topics.md. */
const REEL_KEYWORDS = [
  "AGENTS", "CALLS", "CHAT", "CHATGPT", "CLARITY", "DOWN", "EMAIL", "ENGINE", "FAST",
  "FORM", "FORMULA", "GMAIL", "GOOGLE", "HOSTING", "INBOX", "INDEX", "INVOICE", "LEADS",
  "LISTING", "LOGO", "MAPS", "NOTES", "ORDERS", "PDF", "PING", "PLUGIN", "PROFILE",
  "PROJECT", "RECOVER", "REVIEWS", "SHOPIFY", "SOP", "SPAM", "START", "VISIBLE", "VOICE",
  "WHATSAPP",
];

/* Client names and brands must never appear on a public guide. */
const FORBIDDEN = /pablo|hair\s*mastery|wig\s*shop|dalia|apexman|jason milne|sendpookie/i;

const allText = (g: (typeof GUIDES)[number]) =>
  JSON.stringify(g);

describe("free guides", () => {
  it("has one guide for every reel keyword, and nothing else", () => {
    const keywords = GUIDES.map((g) => g.keyword).sort();
    expect(keywords).toEqual([...REEL_KEYWORDS].sort());
  });

  it("uses unique slugs equal to the lowercase keyword", () => {
    const slugs = new Set<string>();
    for (const g of GUIDES) {
      expect(g.slug).toBe(g.keyword.toLowerCase());
      expect(g.slug).toMatch(/^[a-z0-9-]+$/);
      expect(slugs.has(g.slug)).toBe(false);
      slugs.add(g.slug);
    }
  });

  it("finds a guide by slug or keyword in any case", () => {
    expect(findGuide("SPAM")?.slug).toBe("spam");
    expect(findGuide(" spam ")?.slug).toBe("spam");
    expect(findGuide("nope")).toBeUndefined();
    expect(findGuide(undefined)).toBeUndefined();
  });

  it("gives every guide a title, summary, steps, https sources and a valid checked date", () => {
    for (const g of GUIDES) {
      expect(g.title.trim(), g.slug).not.toBe("");
      expect(g.summary.trim(), g.slug).not.toBe("");
      expect(g.steps.length, g.slug).toBeGreaterThanOrEqual(3);
      for (const s of g.steps) {
        expect(s.title.trim(), g.slug).not.toBe("");
        expect(s.body.trim(), g.slug).not.toBe("");
      }
      expect(g.sources.length, g.slug).toBeGreaterThan(0);
      for (const s of g.sources) expect(s.url, g.slug).toMatch(/^https:\/\//);
      expect(g.checked, g.slug).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });

  it("follows the writing rules: no em dashes, no client names", () => {
    for (const g of GUIDES) {
      const text = allText(g);
      expect(text.includes("—"), `${g.slug} has an em dash`).toBe(false);
      expect(FORBIDDEN.test(text), `${g.slug} names a client`).toBe(false);
    }
  });
});

describe("guidePrompt", () => {
  it("holds every step and code block, links back, and has no em dashes", async () => {
    const { guidePrompt, GUIDES } = await import("./index");
    for (const g of GUIDES) {
      const p = guidePrompt(g);
      expect(p).toContain(`# ${g.title}`);
      g.steps.forEach((s, i) => expect(p).toContain(`### ${i + 1}. ${s.title}`));
      g.steps.filter((s) => s.code).forEach((s) => expect(p).toContain(s.code!));
      expect(p).toContain(`/free/${g.slug}`);
      expect(p).not.toContain("—");
    }
  });
});
