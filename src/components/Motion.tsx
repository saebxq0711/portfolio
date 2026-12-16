"use client";

import { useEffect } from "react";

export function Motion() {
  useEffect(() => {
    (window as unknown as { __motion: boolean }).__motion = true;
    const items = [...document.querySelectorAll<HTMLElement>("[data-reveal]")];
    const seen = new IntersectionObserver((entries) => {
      let n = 0;
      for (const e of entries) {
        if (!e.isIntersecting && e.boundingClientRect.top > 0) continue;
        const el = e.target as HTMLElement;
        el.style.setProperty("--wait", `${Math.min(n++, 6) * 70}ms`);
        el.dataset.in = "";
        seen.unobserve(el);
      }
    }, { rootMargin: "0px 0px -6% 0px" });
    items.forEach((el) => seen.observe(el));
    return () => seen.disconnect();
  }, []);
  return null;
}
