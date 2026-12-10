import type { Env, FieldRules, Lead } from "./index";
import { notifyOwner, sendLater } from "./email";

/* Same body the site's Contact form has always sent (src/components/Contact.tsx). */
export const fields: FieldRules = {
  name: { max: 100, required: true },
  email: { max: 254, required: true, email: true },
  message: { max: 2000 },
  source: { max: 300 },
};

export async function save(lead: Lead, env: Env, ctx: ExecutionContext): Promise<void> {
  const row = await env.DB.prepare(
    "INSERT INTO leads (form, name, email, message, source) VALUES ('contact', ?, ?, ?, ?) RETURNING id",
  )
    .bind(lead.name, lead.email, lead.message ?? null, lead.source ?? "portfolio-form")
    .first<{ id: number }>();

  sendLater(ctx, row.id, "contact notification", () =>
    notifyOwner(
      env,
      "New Portfolio Lead",
      { Name: lead.name, Email: lead.email, Message: lead.message, Source: lead.source },
      lead.email,
    ),
  );
}
