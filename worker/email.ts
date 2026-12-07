import type { Env } from "./index";

/* Every value a visitor typed goes through this before it reaches an email body. */
export function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

interface Email {
  from: string;
  to: string;
  subject: string;
  html: string;
  replyTo?: string;
}

/* Resend's REST API directly: one fetch, no SDK in the Worker bundle. Throws on a
   non-2xx so callers decide what a failed send means. */
export async function sendEmail(env: Env, email: Email): Promise<void> {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: email.from,
      to: [email.to],
      subject: email.subject,
      html: email.html,
      ...(email.replyTo ? { reply_to: email.replyTo } : {}),
    }),
  });
  if (!res.ok) {
    throw new Error(`Resend ${res.status}: ${await res.text()}`);
  }
}

/* Notification to Akash: one row per field, all escaped. */
export function notifyOwner(
  env: Env,
  subject: string,
  rows: Record<string, unknown>,
  replyTo: string,
): Promise<void> {
  const table = Object.entries(rows)
    .map(([label, value]) => `<p><b>${escapeHtml(label)}:</b> ${escapeHtml(value || "-")}</p>`)
    .join("\n");
  return sendEmail(env, {
    from: env.FROM_EMAIL,
    to: env.TO_EMAIL,
    subject,
    html: `<h3>${escapeHtml(subject)}</h3>\n${table}`,
    replyTo,
  });
}

/* Runs a send after the response has gone out. A failure is logged with the lead id
   and never changes what the visitor saw: the lead is already saved. */
export function sendLater(ctx: ExecutionContext, leadId: number, label: string, send: () => Promise<void>) {
  ctx.waitUntil(
    send().catch((err) => console.error(`email failed: ${label} for lead ${leadId}`, err)),
  );
}
