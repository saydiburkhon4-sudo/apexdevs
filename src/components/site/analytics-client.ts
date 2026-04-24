"use client";

export function trackEvent(
  type: "pageview" | "cta_click" | "form_view" | "form_submit",
  meta?: Record<string, unknown>
) {
  try {
    const body = JSON.stringify({
      type,
      path: typeof window !== "undefined" ? window.location.pathname : "/",
      meta,
      referrer: typeof document !== "undefined" ? document.referrer : undefined,
    });
    // keepalive so events fire on navigation
    fetch("/api/analytics", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
      keepalive: true,
    }).catch(() => {});
  } catch {
    // swallow — analytics failures must not break the UI
  }
}
