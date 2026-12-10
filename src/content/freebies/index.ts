import type { Guide, GuideCategory } from "./types";
import { fixes1 } from "./fixes-1";
import { fixes2 } from "./fixes-2";
import { stories } from "./stories";
import { changes, takes } from "./changes-and-takes";

export type { Guide, GuideCategory, GuideStep } from "./types";

export const GUIDES: Guide[] = [...fixes1, ...fixes2, ...stories, ...changes, ...takes];

export const CATEGORY_LABELS: Record<GuideCategory, { title: string; intro: string }> = {
  fix: { title: "Free fixes", intro: "Tools you already have, set up properly. Most take under 15 minutes." },
  story: { title: "How we built it", intro: "Systems we built for clients, explained so you can build a simple version." },
  changed: { title: "Just changed", intro: "Recent tool changes and what to do about them this week." },
  take: { title: "How to think about it", intro: "Short frameworks from our own client work." },
};

export const CATEGORY_ORDER: GuideCategory[] = ["fix", "story", "changed", "take"];

const BY_SLUG = new Map(GUIDES.map((g) => [g.slug, g]));

/* Accepts the slug or the keyword in any case: /free/SPAM and /free/spam both work. */
export function findGuide(slugOrKeyword: string | undefined): Guide | undefined {
  if (!slugOrKeyword) return undefined;
  return BY_SLUG.get(slugOrKeyword.trim().toLowerCase());
}

/* Reading order used by the sidebar and the previous / next links. */
export const ORDERED_GUIDES: Guide[] = CATEGORY_ORDER.flatMap((c) => GUIDES.filter((g) => g.category === c));
export { guidePrompt } from "./prompt";
