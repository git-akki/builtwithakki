/**
 * Product analytics.
 *
 * The site had none before this: only @vercel/speed-insights, which measures
 * how fast pages load and nothing about what people do on them. Every design
 * decision was therefore a guess, and the redesign this instruments would have
 * shipped with no way to tell whether it helped.
 *
 * Three rules this module holds to:
 *
 * 1. Nothing fires without consent. Initialisation is gated on the same
 *    getConsentStatus() the attribution capture already uses, so declining the
 *    banner means no script, no requests, no identifiers.
 * 2. No person profiles and no autocapture. We record named events we chose
 *    on purpose, not a recording of everything a visitor touches.
 * 3. Missing key means silently disabled, never broken. A fork or a preview
 *    deploy without the env var behaves exactly like a visitor who declined.
 *
 * The library is loaded through a dynamic import so that declining means the
 * code is never fetched at all, rather than shipped in the main bundle and
 * left switched off. The privacy page promises "no script, no requests, no
 * identifiers", and a static import would have made the first third of that
 * sentence untrue for every visitor.
 */

import type { PostHog } from "posthog-js";
import { getConsentStatus } from "./attribution";

const KEY = import.meta.env.VITE_PUBLIC_POSTHOG_KEY as string | undefined;
const HOST =
  (import.meta.env.VITE_PUBLIC_POSTHOG_HOST as string | undefined) ??
  "https://eu.i.posthog.com";

let client: PostHog | null = null;
let starting = false;

/* Events fired between accepting the banner and the library finishing its
   download would otherwise be lost. Held here and flushed on ready, capped so
   a failed load cannot grow this without bound. */
const pending: Array<[string, Record<string, unknown> | undefined]> = [];
const PENDING_LIMIT = 50;

/** mobile / tablet / desktop, attached to every event as a property. */
function deviceClass(): "mobile" | "tablet" | "desktop" {
  const w = window.innerWidth;
  if (w < 768) return "mobile";
  if (w < 1024) return "tablet";
  return "desktop";
}

/**
 * Safe to call as often as you like. Returns without doing anything unless
 * consent has been given and a key is configured.
 */
export function startAnalytics(): void {
  if (client || starting) return;
  if (typeof window === "undefined") return;
  if (getConsentStatus() !== "accepted") return;
  if (!KEY) return;

  starting = true;

  void import("posthog-js")
    .then(({ default: posthog }) => {
      posthog.init(KEY, {
        api_host: HOST,
        /* Anonymous events only. We never build a profile of a named person. */
        person_profiles: "never",
        /* Named events only, chosen deliberately. No blanket click recording. */
        autocapture: false,
        disable_session_recording: true,
        capture_pageview: true,
        capture_pageleave: false,
      });

      client = posthog;
      for (const [event, props] of pending.splice(0)) {
        posthog.capture(event, { device: deviceClass(), ...props });
      }
    })
    .catch(() => {
      /* Blocked, offline, or the CDN is down. Analytics is never load-bearing,
         so drop what queued up and leave the site working. */
      pending.length = 0;
      starting = false;
    });
}

export function track(event: string, props?: Record<string, unknown>): void {
  if (typeof window === "undefined") return;
  if (getConsentStatus() !== "accepted") return;

  if (!client) {
    if (pending.length < PENDING_LIMIT) pending.push([event, props]);
    return;
  }

  client.capture(event, { device: deviceClass(), ...props });
}

/**
 * Fires once per page load, at 25/50/75/100 percent of document height.
 * Returns a cleanup function.
 */
export function trackScrollQuartiles(): () => void {
  const seen = new Set<number>();
  let frame = 0;

  const measure = () => {
    frame = 0;
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollable <= 0) return;
    const pct = (window.scrollY / scrollable) * 100;
    for (const mark of [25, 50, 75, 100]) {
      if (pct >= mark && !seen.has(mark)) {
        seen.add(mark);
        track("scroll_quartile", { quartile: mark });
      }
    }
  };

  const onScroll = () => {
    if (!frame) frame = requestAnimationFrame(measure);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  return () => {
    window.removeEventListener("scroll", onScroll);
    if (frame) cancelAnimationFrame(frame);
  };
}
