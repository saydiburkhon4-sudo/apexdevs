"use client";

import { useEffect } from "react";
import { trackEvent } from "./analytics-client";

export function PageViewTracker() {
  useEffect(() => {
    trackEvent("pageview");
  }, []);
  return null;
}
