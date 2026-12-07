import type { Env, FieldRules, Lead } from "./index";
import { escapeHtml, notifyOwner, sendEmail, sendLater } from "./email";

/* The free ops audit form (src/components/AuditForm.tsx), same three questions as
   the Instagram "AUDIT" DM reply. */
export const fields: FieldRules = {
  name: { max: 100, required: true },
  email: { max: 254, required: true, email: true },
  business: { max: 300, required: true },
  task: { max: 2000, required: true },
  hours: { max: 40, required: true },
  source: { max: 300 },
};

export async function save(lead: Lead, env: Env, ctx: ExecutionContext): Promise<void> {
  const row = await env.DB.prepare(
    "INSERT INTO leads (form, name, email, business, task, hours, source) VALUES ('audit', ?, ?, ?, ?, ?, ?) RETURNING id",
  )
    .bind(lead.name, lead.email, lead.business, lead.task, lead.hours, lead.source ?? "audit-form")
    .first<{ id: number }>();

  sendLater(ctx, row.id, "audit notification", () =>
    notifyOwner(
      env,
      "New Ops Audit Request",
      {
        Name: lead.name,
        Email: lead.email,
        Business: lead.business,
        "Task that eats the most time": lead.task,
        "Hours a week": lead.hours,
        Source: lead.source,
      },
      lead.email,
    ),
  );

  /* The confirmation goes to an address the visitor typed, so it needs a sender on a
     verified domain and at most one per address per day (stops the form being used
     to mail strangers). */
  if (!env.CONFIRMATION_FROM) return;
  const earlier = await env.DB.prepare(
    "SELECT COUNT(*) AS n FROM leads WHERE email = ? AND id != ? AND created_at > datetime('now', '-1 day')",
  )
    .bind(lead.email, row.id)
    .first<{ n: number }>();
  if (earlier.n > 0) return;

  sendLater(ctx, row.id, "audit confirmation", () =>
    sendEmail(env, {
      from: env.CONFIRMATION_FROM,
      to: lead.email,
      subject: "We got your ops audit request",
      html: `<p>Hi ${escapeHtml(lead.name)},</p>
<p>Thanks for asking for an ops audit. We will look at what you told us and send you a short audit within 48 hours, with what we would automate first.</p>
<p>The audit is free. You pay only if you want us to build it.</p>
<p>Akash and team<br>buildwithakash.in</p>`,
      replyTo: env.TO_EMAIL,
    }),
  );
}
