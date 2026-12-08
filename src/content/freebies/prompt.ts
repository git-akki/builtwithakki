import type { Guide } from "./types";

const SITE = "https://www.buildwithakash.in";

/* The text behind "Copy for ChatGPT / Claude": the whole guide plus instructions that make
   the assistant walk the reader through it one step at a time. Plain markdown. */
export function guidePrompt(guide: Guide): string {
  const lines: string[] = [
    "I want to follow the step-by-step guide below. Please walk me through it one step at a time.",
    "",
    "- Before we start, ask me which tools I use (for example my domain provider, mail provider or website platform) and adjust the steps to my setup.",
    "- Give me one step, then wait. I will tell you when it is done or paste what I see on my screen. Help me check it before we move on.",
    "- If a menu or button on my screen has a different name, help me find the closest match.",
    "- Keep it simple. I am a business owner, not a developer.",
    "",
    `# ${guide.title}`,
    "",
    guide.summary,
  ];

  const meta = [guide.time && `Time: ${guide.time}`, guide.cost && `Cost: ${guide.cost}`].filter(Boolean);
  if (meta.length) lines.push("", meta.join(". "));

  if (guide.youNeed?.length) {
    lines.push("", "## You need", ...guide.youNeed.map((item) => `- ${item}`));
  }

  lines.push("", "## Steps");
  guide.steps.forEach((step, i) => {
    lines.push("", `### ${i + 1}. ${step.title}`, "", step.body);
    if (step.code) lines.push("", "```", step.code, "```");
  });

  if (guide.watchOut?.length) {
    lines.push("", "## Watch out", ...guide.watchOut.map((item) => `- ${item}`));
  }

  lines.push(
    "",
    `## Sources (checked ${guide.checked})`,
    ...guide.sources.map((s) => `- ${s.label}: ${s.url}`),
    "",
    `Guide from ${SITE}/free/${guide.slug}`,
  );

  return lines.join("\n");
}
