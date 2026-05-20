"use client";

import { useEffect } from "react";

export default function ScrollReset() {
  useEffect(() => {
    // Stop browser from restoring previous scroll position
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }

    // Force scroll to top on load
    window.scrollTo(0, 0);
  }, []);

  return null;
}