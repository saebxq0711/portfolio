"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

const all = (s: string, root: ParentNode = document) => [...root.querySelectorAll<HTMLElement>(s)];

export function Scene() {
  useEffect(() => {
    (window as unknown as { __motion: boolean }).__motion = true;
    gsap.registerPlugin(ScrollTrigger);

    // La barra siempre está a la vista y marca la sección actual.
    const bar = document.querySelector<HTMLElement>(".bar")!;
    const links = all("nav a", bar);
    const parts = links.map((l) => document.querySelector<HTMLElement>(l.getAttribute("href")!)!);
    const onScroll = () => {
      bar.toggleAttribute("data-solid", scrollY > 40);
      let on = -1;
      parts.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * 0.3) on = i; });
      if (scrollY + innerHeight >= document.documentElement.scrollHeight - 4) on = parts.length - 1;
      links.forEach((l, i) => (i === on ? l.setAttribute("aria-current", "true") : l.removeAttribute("aria-current")));
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });

    // Enlaces internos: cerca se desliza; lejos se apaga la luz, salta y se vuelve a encender.
    let lenis: Lenis | null = null;
    const main = document.querySelector<HTMLElement>("main")!;
    const jump = (e: MouseEvent) => {
      const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]:not(.skip)');
      const el = a && document.querySelector<HTMLElement>(a.getAttribute("href")!);
      if (!a || !el || e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
      e.preventDefault();
      const where = () => Math.max(0, el.getBoundingClientRect().top + scrollY - parseFloat(getComputedStyle(el).scrollMarginTop || "0"));
      const land = () => {
        history.replaceState(null, "", el.id === "inicio" ? location.pathname : `#${el.id}`);
        const title = el.querySelector<HTMLElement>("h1, h2");
        title?.setAttribute("tabindex", "-1");
        title?.focus({ preventScroll: true });
      };
      gsap.killTweensOf(main);
      if (!lenis) { scrollTo({ top: where(), behavior: "instant" }); land(); return; }
      if (Math.abs(where() - scrollY) < innerHeight * 1.6) {
        gsap.to(main, { opacity: 1, duration: 0.2 });
        lenis.scrollTo(where(), { duration: 0.9, force: true, onComplete: land });
        return;
      }
      gsap.to(main, {
        opacity: 0, duration: 0.18, ease: "power1.in",
        onComplete: () => {
          lenis?.scrollTo(where(), { immediate: true, force: true });
          ScrollTrigger.update();
          land();
          gsap.to(main, { opacity: 1, duration: 0.5, delay: 0.12, ease: "power2.out" });
        },
      });
    };
    document.addEventListener("click", jump);

    const seen = new IntersectionObserver((entries) => {
      let n = 0;
      for (const e of entries) {
        if (!e.isIntersecting && e.boundingClientRect.top > 0) continue;
        const el = e.target as HTMLElement;
        el.style.setProperty("--wait", `${Math.min(n++, 6) * 80}ms`);
        el.dataset.in = "";
        seen.unobserve(el);
      }
    }, { rootMargin: "0px 0px -7% 0px" });
    all("[data-reveal]").forEach((el) => seen.observe(el));

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const smooth = new Lenis({ lerp: 0.11 });
      lenis = smooth;
      smooth.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => smooth.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      const hero = { trigger: ".hero", start: "top top", end: "bottom top", scrub: true };
      gsap.to(".hero-photo", { yPercent: 10, scale: 1.14, opacity: 0, ease: "power1.in", scrollTrigger: hero });

      // El puente se abre hasta ocupar toda la pantalla.
      gsap.fromTo(".place-photo", { clipPath: "inset(14% 20% 14% 20% round 14px)" }, {
        clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none",
        scrollTrigger: { trigger: ".place-photo", start: "top 92%", end: "top 8%", scrub: true },
      });
      gsap.fromTo(".place-photo img", { scale: 1.28 }, {
        scale: 1, ease: "none", scrollTrigger: { trigger: ".place-photo", start: "top bottom", end: "bottom top", scrub: true },
      });

      // Las palabras se encienden al pasar.
      gsap.fromTo(".place-lines .w", { color: "#77777f" }, {
        color: "#f4f4f2", stagger: 0.4, duration: 1, ease: "none",
        scrollTrigger: { trigger: ".place-lines", start: "top 82%", end: "bottom 58%", scrub: 0.4 },
      });

      all(".job").forEach((el) => ScrollTrigger.create({ trigger: el, start: "top 62%", end: "bottom 38%", onToggle: (s) => el.toggleAttribute("data-on", s.isActive) }));

      return () => { gsap.ticker.remove(tick); smooth.destroy(); lenis = null; };
    });

    media.add("(prefers-reduced-motion: no-preference) and (min-width: 960px)", () => {
      const scrub = { trigger: ".hero", start: "top top", end: "bottom top", scrub: true };
      gsap.to(".hero-name .first", { xPercent: -46, ease: "none", scrollTrigger: scrub });
      gsap.to(".hero-name .last", { xPercent: 46, ease: "none", scrollTrigger: scrub });
      all("[data-drift]").forEach((el) => gsap.fromTo(el, { y: +el.dataset.drift! }, { y: -el.dataset.drift!, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } }));

      const photo = document.querySelector(".hero-figure");
      const x = gsap.quickTo(photo, "x", { duration: 0.9, ease: "power3" }), y = gsap.quickTo(photo, "y", { duration: 0.9, ease: "power3" });
      const sheet = document.querySelector<HTMLElement>(".sheet a")!;
      const rx = gsap.quickTo(sheet, "rotationX", { duration: 0.7, ease: "power3" }), ry = gsap.quickTo(sheet, "rotationY", { duration: 0.7, ease: "power3" });
      const move = (e: PointerEvent) => {
        const px = e.clientX / innerWidth - 0.5, py = e.clientY / innerHeight - 0.5;
        x(px * 26); y(py * 14); ry(px * 22 - 6); rx(-py * 14);
      };
      addEventListener("pointermove", move, { passive: true });
      return () => removeEventListener("pointermove", move);
    });

    // El escenario: una pantalla se apaga alejándose y la siguiente se enciende.
    media.add("(prefers-reduced-motion: no-preference) and (min-width: 960px) and (min-height: 600px)", () => {
      const track = document.querySelector<HTMLElement>(".stage-track")!;
      const shows = all(".show", track), tabs = all(".stage-nav button", track);
      const n = shows.length;
      let on = -1;
      const mark = (p: number) => {
        const t = p * n;
        tabs.forEach((b, i) => b.style.setProperty("--p", String(gsap.utils.clamp(0, 1, t - i))));
        const i = gsap.utils.clamp(0, n - 1, Math.floor(t));
        if (i === on) return;
        on = i;
        tabs.forEach((b, j) => b.setAttribute("aria-current", String(j === i)));
      };
      const tl = gsap.timeline({ scrollTrigger: { trigger: track, start: "top top", end: "bottom bottom", scrub: 0.5, onUpdate: (s) => mark(s.progress), onRefresh: (s) => mark(s.progress) } });
      shows.forEach((s, i) => {
        const screen = s.querySelector(".show-screen"), lines = all("[data-line]", s);
        if (i) {
          tl.fromTo(s, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.16, ease: "none" }, i - 0.1);
          tl.fromTo(screen, { yPercent: 46, rotationX: -46, scale: 0.8 }, { yPercent: 0, rotationX: 0, scale: 1, duration: 0.34, ease: "power3.out" }, i - 0.1);
          tl.fromTo(lines, { y: 56, opacity: 0 }, { y: 0, opacity: 1, duration: 0.2, stagger: 0.03, ease: "power3.out" }, i - 0.04);
        }
        if (i < n - 1) {
          tl.to(lines, { y: -44, opacity: 0, duration: 0.14, stagger: 0.015, ease: "power2.in" }, i + 0.74);
          tl.to(screen, { yPercent: -30, rotationX: 34, scale: 0.74, duration: 0.24, ease: "power2.in" }, i + 0.74);
          tl.to(s, { autoAlpha: 0, duration: 0.1, ease: "none" }, i + 0.88);
        }
      });
      tl.set({}, {}, n);
      gsap.fromTo(shows[0].querySelector(".glass"), { rotationX: -34, scale: 0.8 }, { rotationX: 0, scale: 1, ease: "power1.out", scrollTrigger: { trigger: track, start: "top 95%", end: "top top", scrub: true } });

      const go = (i: number) => {
        const st = tl.scrollTrigger!;
        window.scrollTo({ top: st.start + ((i + (i ? 0.45 : 0.02)) / n) * (st.end - st.start), behavior: "instant" });
      };
      const clicks = tabs.map((b, i) => { const f = () => go(i); b.addEventListener("click", f); return f; });
      return () => tabs.forEach((b, i) => b.removeEventListener("click", clicks[i]));
    });

    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => { media.revert(); seen.disconnect(); removeEventListener("scroll", onScroll); document.removeEventListener("click", jump); };
  }, []);
  return null;
}
