import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import worker, { validate, type Env } from "./index";
import { escapeHtml } from "./email";

/* Runs in Node, not workerd. D1, Turnstile and Resend are fakes, so a green run says
   nothing about the live providers: that is what the workers.dev QA pass is for. */

interface Row {
  id: number;
  form: string;
  email: string;
  created_at: string;
  [key: string]: unknown;
}

function fakeDb(opts: { failInsert?: boolean } = {}) {
  const rows: Row[] = [];
  const db = {
    rows,
    prepare(sql: string) {
      return {
        bind(...args: unknown[]) {
          return {
            async first() {
              if (sql.startsWith("INSERT")) {
                if (opts.failInsert) throw new Error("D1 down");
                const cols = sql.match(/\(form, ([^)]+)\)/)[1].split(", ");
                const row: Row = {
                  id: rows.length + 1,
                  form: sql.includes("'audit'") ? "audit" : "contact",
                  email: "",
                  created_at: new Date().toISOString(),
                };
                cols.forEach((c, i) => (row[c] = args[i]));
                rows.push(row);
                return { id: row.id };
              }
              if (sql.startsWith("SELECT COUNT")) {
                const [email, id] = args;
                return { n: rows.filter((r) => r.email === email && r.id !== id).length };
              }
              throw new Error(`unexpected sql: ${sql}`);
            },
          };
        },
      };
    },
  };
  return db;
}

function makeEnv(overrides: Partial<Env> = {}, db = fakeDb()) {
  return {
    ASSETS: { fetch: vi.fn(async () => new Response("<html>spa</html>")) },
    DB: db,
    TO_EMAIL: "owner@example.com",
    FROM_EMAIL: "onboarding@resend.dev",
    RESEND_API_KEY: "re_test",
    TURNSTILE_SECRET_KEY: "secret",
    ...overrides,
  } as unknown as Env & { DB: ReturnType<typeof fakeDb> };
}

function makeCtx() {
  const pending: Promise<unknown>[] = [];
  return {
    ctx: { waitUntil: (p: Promise<unknown>) => pending.push(p), passThroughOnException() {} } as unknown as ExecutionContext,
    settle: () => Promise.all(pending),
  };
}

/* Mirrors exactly what src/components/Contact.tsx posts. */
const contactBody = {
  name: "Priya Shah",
  email: "priya@example.com",
  message: "We need help automating order intake.",
  company: "",
  source: "instagram/bio/profile/portfolio-form",
  turnstileToken: "tok",
};

const auditBody = {
  name: "Ravi",
  email: "ravi@example.com",
  business: "Salon in Lucknow",
  task: "Confirming bookings on WhatsApp",
  hours: "5-10",
  company: "",
  source: "instagram/bio/profile/ig-audit",
  turnstileToken: "tok",
};

let resendCalls: { to: string[]; html: string; subject: string; from: string }[];
let turnstileOk: boolean;
let resendFails: boolean;

beforeEach(() => {
  resendCalls = [];
  turnstileOk = true;
  resendFails = false;
  vi.stubGlobal(
    "fetch",
    vi.fn(async (url: string, init: RequestInit) => {
      if (url.includes("turnstile")) return Response.json({ success: turnstileOk });
      if (url.includes("resend.com")) {
        if (resendFails) return new Response("boom", { status: 500 });
        resendCalls.push(JSON.parse(init.body as string));
        return Response.json({ id: "email_1" });
      }
      throw new Error(`unexpected fetch ${url}`);
    }),
  );
  vi.spyOn(console, "error").mockImplementation(() => {});
});

afterEach(() => vi.unstubAllGlobals());

const post = (path: string, body: unknown, host = "buildwithakash.in") =>
  new Request(`https://${host}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });

describe("routing", () => {
  it("redirects www to the apex with path and query kept", async () => {
    const { ctx } = makeCtx();
    const res = await worker.fetch(
      new Request("https://www.buildwithakash.in/ai?utm_source=instagram&utm_medium=bio"),
      makeEnv(),
      ctx,
    );
    expect(res.status).toBe(301);
    expect(res.headers.get("Location")).toBe("https://buildwithakash.in/ai?utm_source=instagram&utm_medium=bio");
  });

  it("serves pages from static assets", async () => {
    const env = makeEnv();
    const { ctx } = makeCtx();
    const res = await worker.fetch(new Request("https://buildwithakash.in/ai-automation"), env, ctx);
    expect(await res.text()).toContain("spa");
    expect(env.ASSETS.fetch).toHaveBeenCalledOnce();
  });

  it("rejects GET on a form endpoint with 405", async () => {
    const { ctx } = makeCtx();
    const res = await worker.fetch(new Request("https://buildwithakash.in/api/contact"), makeEnv(), ctx);
    expect(res.status).toBe(405);
  });

  it("returns 404 for an unknown api path", async () => {
    const { ctx } = makeCtx();
    const res = await worker.fetch(post("/api/nope", {}), makeEnv(), ctx);
    expect(res.status).toBe(404);
  });
});

describe("/api/contact (contract used by Contact.tsx)", () => {
  it("saves the lead, returns 200 {success}, and notifies the owner", async () => {
    const env = makeEnv();
    const { ctx, settle } = makeCtx();
    const res = await worker.fetch(post("/api/contact", contactBody), env, ctx);
    await settle();
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ success: true });
    expect(env.DB.rows).toHaveLength(1);
    expect(env.DB.rows[0]).toMatchObject({ form: "contact", email: "priya@example.com", source: contactBody.source });
    expect(resendCalls).toHaveLength(1);
    expect(resendCalls[0].to).toEqual(["owner@example.com"]);
  });

  it("returns 400 {error} when name or email is missing", async () => {
    const env = makeEnv();
    const { ctx } = makeCtx();
    const res = await worker.fetch(post("/api/contact", { ...contactBody, name: "" }), env, ctx);
    expect(res.status).toBe(400);
    expect(await res.json()).toHaveProperty("error");
    expect(env.DB.rows).toHaveLength(0);
  });

  it("returns 400 on malformed JSON", async () => {
    const { ctx } = makeCtx();
    const res = await worker.fetch(post("/api/contact", "{not json"), makeEnv(), ctx);
    expect(res.status).toBe(400);
  });

  it("treats a filled honeypot as success without saving or emailing", async () => {
    const env = makeEnv();
    const { ctx, settle } = makeCtx();
    const res = await worker.fetch(post("/api/contact", { ...contactBody, company: "Bots Inc" }), env, ctx);
    await settle();
    expect(res.status).toBe(200);
    expect(env.DB.rows).toHaveLength(0);
    expect(resendCalls).toHaveLength(0);
  });

  it("rejects a failed Turnstile check with 400 and saves nothing", async () => {
    turnstileOk = false;
    const env = makeEnv();
    const { ctx } = makeCtx();
    const res = await worker.fetch(post("/api/contact", contactBody), env, ctx);
    expect(res.status).toBe(400);
    expect(env.DB.rows).toHaveLength(0);
  });

  it("rejects a missing Turnstile token when the check is configured", async () => {
    const env = makeEnv();
    const { ctx } = makeCtx();
    const { turnstileToken, ...noToken } = contactBody;
    const res = await worker.fetch(post("/api/contact", noToken), env, ctx);
    expect(res.status).toBe(400);
    expect(env.DB.rows).toHaveLength(0);
  });

  it("rejects a field over its length cap", async () => {
    const env = makeEnv();
    const { ctx } = makeCtx();
    const res = await worker.fetch(post("/api/contact", { ...contactBody, message: "x".repeat(2001) }), env, ctx);
    expect(res.status).toBe(400);
    expect(env.DB.rows).toHaveLength(0);
  });

  it("returns 500 when the database insert fails", async () => {
    const env = makeEnv({}, fakeDb({ failInsert: true }));
    const { ctx } = makeCtx();
    const res = await worker.fetch(post("/api/contact", contactBody), env, ctx);
    expect(res.status).toBe(500);
    expect(await res.json()).toHaveProperty("error");
  });

  it("still returns 200 when the email fails after the lead is saved", async () => {
    resendFails = true;
    const env = makeEnv();
    const { ctx, settle } = makeCtx();
    const res = await worker.fetch(post("/api/contact", contactBody), env, ctx);
    await settle();
    expect(res.status).toBe(200);
    expect(env.DB.rows).toHaveLength(1);
    expect(console.error).toHaveBeenCalled();
  });

  it("escapes visitor input in the notification email", async () => {
    const env = makeEnv();
    const { ctx, settle } = makeCtx();
    await worker.fetch(post("/api/contact", { ...contactBody, name: '<script>alert("x")</script>' }), env, ctx);
    await settle();
    expect(resendCalls[0].html).not.toContain("<script>");
    expect(resendCalls[0].html).toContain("&lt;script&gt;");
  });
});

describe("/api/audit", () => {
  it("saves all audit answers and notifies the owner", async () => {
    const env = makeEnv();
    const { ctx, settle } = makeCtx();
    const res = await worker.fetch(post("/api/audit", auditBody), env, ctx);
    await settle();
    expect(res.status).toBe(200);
    expect(env.DB.rows[0]).toMatchObject({
      form: "audit",
      business: "Salon in Lucknow",
      task: "Confirming bookings on WhatsApp",
      hours: "5-10",
    });
    expect(resendCalls.map((c) => c.subject)).toEqual(["New Ops Audit Request"]);
  });

  it("requires the business, task and hours answers", async () => {
    const env = makeEnv();
    const { ctx } = makeCtx();
    const res = await worker.fetch(post("/api/audit", { ...auditBody, hours: "" }), env, ctx);
    expect(res.status).toBe(400);
    expect(env.DB.rows).toHaveLength(0);
  });

  it("skips the confirmation email when no verified sender is configured", async () => {
    const env = makeEnv();
    const { ctx, settle } = makeCtx();
    await worker.fetch(post("/api/audit", auditBody), env, ctx);
    await settle();
    expect(resendCalls.some((c) => c.to[0] === "ravi@example.com")).toBe(false);
  });

  it("sends one confirmation per address per day when a sender is configured", async () => {
    const env = makeEnv({ CONFIRMATION_FROM: "hello@buildwithakash.in" });
    const first = makeCtx();
    await worker.fetch(post("/api/audit", auditBody), env, first.ctx);
    await first.settle();
    const second = makeCtx();
    await worker.fetch(post("/api/audit", auditBody), env, second.ctx);
    await second.settle();
    const confirmations = resendCalls.filter((c) => c.to[0] === "ravi@example.com");
    expect(confirmations).toHaveLength(1);
    expect(confirmations[0].from).toBe("hello@buildwithakash.in");
  });
});

describe("helpers", () => {
  it("escapeHtml covers the five HTML-significant characters", () => {
    expect(escapeHtml(`<a href="x">'&'</a>`)).toBe("&lt;a href=&quot;x&quot;&gt;&#39;&amp;&#39;&lt;/a&gt;");
  });

  it("validate rejects a malformed email", () => {
    expect(validate({ name: "A", email: "nope" }, { name: { max: 10, required: true }, email: { max: 50, email: true } }).error).toBeTruthy();
  });
});
