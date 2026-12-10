/* One free guide per Instagram keyword. Reels end with "Comment KEYWORD", the DM links to
   buildwithakash.in/free/<slug>. Content is plain strings: no markdown, no HTML. */

export type GuideCategory = "fix" | "story" | "changed" | "take";

export interface GuideStep {
  title: string;
  /* One or two short paragraphs. Separate paragraphs with a blank line ("\n\n"). */
  body: string;
  /* Something to copy exactly: a DNS record, a search query, a prompt, a link format. */
  code?: string;
}

export interface Guide {
  /* URL part, lowercase keyword: "spam" -> /free/spam */
  slug: string;
  /* The word people comment on the reel, uppercase: "SPAM" */
  keyword: string;
  title: string;
  /* One sentence: shown on the index card and as the page description. */
  summary: string;
  category: GuideCategory;
  /* e.g. "10 minutes" */
  time?: string;
  /* e.g. "Free", "Free (Zoho Forever Free plan)", "About USD 1,400 a year" */
  cost?: string;
  /* What to have open before starting. */
  youNeed?: string[];
  steps: GuideStep[];
  /* Honest caveats: limits, what is not free, what can change. */
  watchOut?: string[];
  /* Our own receipt, if the guide comes from client work. No client names. */
  proof?: string;
  /* Primary sources the steps were checked against. */
  sources: { label: string; url: string }[];
  /* YYYY-MM-DD the sources were last checked. */
  checked: string;
}
