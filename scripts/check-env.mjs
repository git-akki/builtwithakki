// Runs before every deploy. VITE_* values are baked in at build time, so a missing
// one would ship silently. Reads the same files Vite loads for a production build.
import { existsSync, readFileSync } from "node:fs";

const REQUIRED = ["VITE_TURNSTILE_SITE_KEY"];
// Optional: the site works without these, the feature just switches off.
const OPTIONAL = ["VITE_PUBLIC_POSTHOG_KEY", "VITE_PUBLIC_POSTHOG_HOST", "VITE_CAL_LINK"];

const values = { ...process.env };
for (const file of [".env", ".env.local", ".env.production", ".env.production.local"]) {
  if (!existsSync(file)) continue;
  for (const line of readFileSync(file, "utf8").split("\n")) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*"?([^"\n]*)"?\s*$/);
    if (m && m[2]) values[m[1]] = m[2];
  }
}

const missing = REQUIRED.filter((k) => !values[k]);
for (const k of OPTIONAL.filter((k) => !values[k])) {
  console.warn(`check:env: ${k} is not set; that feature is off in this build.`);
}
if (missing.length) {
  console.error(`check:env: missing ${missing.join(", ")}. Add it to .env.production.local.`);
  process.exit(1);
}
console.log("check:env: ok");
