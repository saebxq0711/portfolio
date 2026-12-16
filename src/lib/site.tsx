import type { Metadata, Viewport } from "next";
import { Zilla_Slab } from "next/font/google";
import type { Content } from "@/content/types";
import { person } from "@/content/person";

export const slab = Zilla_Slab({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--font-slab", display: "swap" });

// Cada despliegue usa su propio dominio, así las dos URL de Vercel funcionan sin tocar nada.
export const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : person.site;

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#f5b700" };

export function metadataFor(c: Content): Metadata {
  const path = c.lang === "es" ? "/" : "/en";
  return {
    metadataBase: new URL(siteUrl),
    title: c.meta.title,
    description: c.meta.description,
    authors: [{ name: person.name, url: person.github }],
    alternates: { canonical: path, languages: { es: "/", en: "/en", "x-default": "/" } },
    openGraph: {
      type: "profile", url: path, title: c.meta.title, description: c.meta.description,
      locale: c.lang === "es" ? "es_CO" : "en_US",
      images: [{ url: "/img/compartir.jpg", width: 1200, height: 630, alt: c.hero.alt }],
    },
    twitter: { card: "summary_large_image" },
    verification: { google: "XcOHB5Us0EvXQf8Kb3BXiiP8kSwGTWV--tX9MJI6klk" },
  };
}

// Las entradas animadas solo se activan si el script carga; si falla, todo queda visible.
const motionGuard = `document.documentElement.classList.add("js");setTimeout(function(){if(!window.__motion)document.documentElement.classList.remove("js")},2500)`;

export function Shell({ lang, children }: { lang: string; children: React.ReactNode }) {
  return (
    <html lang={lang === "es" ? "es-CO" : "en"} className={slab.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionGuard }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
