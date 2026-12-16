import "./globals.css";
import type { Metadata } from "next";
import { mona } from "@/lib/site";

export const metadata: Metadata = { title: "Página no encontrada" };

export default function NotFound() {
  return (
    <html lang="es-CO" className={mona.variable}>
      <body>
        <main className="lost">
          <h1>Aquí no hay nada</h1>
          <p>Esta página no existe o cambió de lugar. This page doesn’t exist or has moved.</p>
          <div className="actions">
            <a className="btn btn-full" href="/">Ir al inicio</a>
            <a className="btn btn-soft" href="/en" lang="en">Go to the home page</a>
          </div>
        </main>
      </body>
    </html>
  );
}
