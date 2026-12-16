import "./globals.css";
import type { Metadata } from "next";
import { slab } from "@/lib/site";

export const metadata: Metadata = { title: "Página no encontrada" };

export default function NotFound() {
  return (
    <html lang="es-CO" className={slab.variable}>
      <body>
        <main className="lost">
          <h1>Aquí no hay nada</h1>
          <p>Esta página no existe o cambió de lugar. This page doesn’t exist or has moved.</p>
          <div className="actions">
            <a className="btn btn-ink" href="/">Ir al inicio</a>
            <a className="btn btn-plain" href="/en" lang="en">Go to the home page</a>
          </div>
        </main>
      </body>
    </html>
  );
}
