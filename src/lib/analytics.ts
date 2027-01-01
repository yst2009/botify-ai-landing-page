"use client";

import { track } from "@vercel/analytics";

/** Record a CTA click as a custom event. Safe when analytics is not enabled. */
export function trackCta(name: string, detail?: Record<string, string>) {
  try {
    track(name, detail);
  } catch {
    // Analytics is optional; never block a click.
  }
}
