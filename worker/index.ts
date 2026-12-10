import * as contact from "./contact";
import * as audit from "./audit";
import { rewriteHead } from "./meta";

export interface Env {
  ASSETS: Fetcher;
  DB: D1Database;
  TO_EMAIL: string;
  FROM_EMAIL: string;
  RESEND_API_KEY: string;
  TURNSTILE_SECRET_KEY?: string;
  CONFIRMATION_FROM?: string;
  /* "false" while the apex is not attached yet, so www serves the site instead of
     bouncing visitors to an apex that still points elsewhere. */
  REDIRECT_WWW?: string;
}

export type FieldRules = Record<string, { max: number; required?: boolean; email?: boolean }>;
export type Lead = Record<string, string | undefined>;

interface Form {
  fields: FieldRules;
  save(lead: Lead, env: Env, ctx: ExecutionContext): Promise<void>;
}

const FORMS: Record<string, Form> = {
  "/api/contact": contact,
  "/api/audit": audit,
};

const CANONICAL_HOST = "buildwithakash.in";
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });

/* Keeps only the declared fields, trimmed, and returns the first rule a value breaks. */
export function validate(body: Record<string, unknown>, rules: FieldRules): { lead?: Lead; error?: string } {
  const lead: Lead = {};
  for (const [key, rule] of Object.entries(rules)) {
    const raw = body[key];
    const value = typeof raw === "string" ? raw.trim() : raw == null ? "" : String(raw).trim();
    if (!value) {
      if (rule.required) return { error: "Missing fields" };
      continue;
    }
    if (value.length > rule.max) return { error: `${key} is too long` };
    if (rule.email && !EMAIL_PATTERN.test(value)) return { error: "Enter a valid email address" };
    lead[key] = value;
  }
  return { lead };
}

/* Cloudflare Turnstile server-side check. Without a secret configured (local dev and
   tests that opt out) the check is skipped. */
async function passesBotCheck(request: Request, env: Env, token: unknown): Promise<boolean> {
  if (!env.TURNSTILE_SECRET_KEY) return true;
  if (typeof token !== "string" || !token) return false;
  const form = new FormData();
  form.append("secret", env.TURNSTILE_SECRET_KEY);
  form.append("response", token);
  const ip = request.headers.get("CF-Connecting-IP");
  if (ip) form.append("remoteip", ip);
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body: form,
  });
  const outcome = (await res.json()) as { success?: boolean };
  return outcome.success === true;
}

async function handleForm(request: Request, env: Env, ctx: ExecutionContext, form: Form): Promise<Response> {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return json({ error: "Invalid request" }, 400);
  }
  if (!body || typeof body !== "object") return json({ error: "Invalid request" }, 400);

  /* Honeypot: a hidden field only bots fill. Pretend it worked. */
  if (body.company) return json({ success: true });

  if (!(await passesBotCheck(request, env, body.turnstileToken))) {
    return json({ error: "Bot check failed. Refresh the page and try again." }, 400);
  }

  const { lead, error } = validate(body, form.fields);
  if (error) return json({ error }, 400);

  try {
    await form.save(lead, env, ctx);
  } catch (err) {
    console.error("lead save failed", err);
    return json({ error: "Could not save your message. Please try again." }, 500);
  }
  return json({ success: true });
}

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);

    if (url.hostname === `www.${CANONICAL_HOST}` && env.REDIRECT_WWW !== "false") {
      url.hostname = CANONICAL_HOST;
      return Response.redirect(url.toString(), 301);
    }

    if (url.pathname.startsWith("/api/")) {
      const form = FORMS[url.pathname];
      if (!form) return json({ error: "Not found" }, 404);
      if (request.method !== "POST") return json({ error: "Method not allowed" }, 405);
      return handleForm(request, env, ctx, form);
    }

    const res = await env.ASSETS.fetch(request);
    if (request.method !== "GET" || !res.headers.get("Content-Type")?.includes("text/html")) return res;
    const headers = new Headers(res.headers);
    headers.delete("Content-Length");
    headers.delete("ETag");
    return new Response(rewriteHead(await res.text(), url), { status: res.status, headers });
  },
} satisfies ExportedHandler<Env>;
