"use client";

import { useEffect } from "react";

/** Toggles `data-scrolled` on the header once the page is scrolled past `threshold` px. */
export default function HeaderScrollState({ threshold = 24 }: { threshold?: number }) {
  useEffect(() => {
    const header = document.querySelector<HTMLElement>("[data-header]");
    if (!header) return;
    const update = () => {
      header.dataset.scrolled = String(window.scrollY > threshold);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [threshold]);

  return null;
}
