import posthog from "posthog-js";

// PostHog is only turned on when VITE_POSTHOG_KEY is set, so local dev and
// deployments without a key send nothing.
const key = import.meta.env.VITE_POSTHOG_KEY;
const host = import.meta.env.VITE_POSTHOG_HOST || "https://us.i.posthog.com";

let enabled = false;

export function initAnalytics() {
  if (!key || enabled) return;
  posthog.init(key, {
    api_host: host,
    // Track page views on every client-side route change, not just the first load.
    capture_pageview: "history_change",
    capture_pageleave: true,
  });
  enabled = true;
}

// Ties the visitor's events to the signed-in Ink Well account.
export function identifyUser(user) {
  if (!enabled || !user?._id) return;
  posthog.identify(user._id, {
    username: user.username,
    email: user.email,
  });
}

// Call on sign-out so the next person on this browser isn't tracked as the last one.
export function resetAnalyticsUser() {
  if (!enabled) return;
  posthog.reset();
}
