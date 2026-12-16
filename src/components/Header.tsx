"use client";

import { useEffect, useRef, useState } from "react";
import type { Content } from "@/content/types";

export function Header({ t }: { t: Content["nav"] }) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const links = [
    { href: "#proyectos", label: t.work },
    { href: "#experiencia", label: t.experience },
    { href: "#hoja-de-vida", label: t.cv },
    { href: "#contacto", label: t.contact },
  ];

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.dataset.menu = "";
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); button.current?.focus(); } };
    const wide = matchMedia("(min-width: 960px)");
    const close = () => setOpen(false);
    addEventListener("keydown", key);
    wide.addEventListener("change", close);
    return () => { delete root.dataset.menu; removeEventListener("keydown", key); wide.removeEventListener("change", close); };
  }, [open]);

  return (
    <header className="bar" data-open={open ? "" : undefined}>
      <a className="mark" href="#inicio" onClick={() => setOpen(false)}>Juan Aranda</a>
      <nav id="menu" aria-label={t.menu}>
        {links.map((l) => <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>)}
      </nav>
      <div className="bar-end">
        <a className="lang" href={t.otherHref} hrefLang={t.otherLang} lang={t.otherLang}>{t.other}</a>
        <button ref={button} type="button" className="burger" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          {open ? t.close : t.menu}
        </button>
      </div>
    </header>
  );
}
