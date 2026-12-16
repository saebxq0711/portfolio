"use client";

import Image from "next/image";
import { useState } from "react";
import type { Content } from "@/content/types";

type Tile = { id: string; name: string; src?: string };

// Elegir una tecnología enciende las pantallas de los proyectos que la usan.
export function Stack({ t, tiles }: { t: Content["stack"]; tiles: Tile[] }) {
  const [at, setAt] = useState(0);
  const now = t.items[at];
  const names = tiles.filter((x) => now.in.includes(x.id)).map((x) => x.name);

  return (
    <div className="stack-grid">
      <div className="stack-pick" role="group" aria-label={t.title}>
        {t.items.map((x, i) => (
          <button key={x.name} type="button" aria-pressed={i === at} onClick={() => setAt(i)}>{x.name}</button>
        ))}
      </div>
      <div className="stack-wall">
        <ul aria-hidden="true">
          {tiles.map((x) => (
            <li key={x.id} data-off={now.in.includes(x.id) ? undefined : ""}>
              <div className="tile" data-light={x.src ?? ""} data-off={now.in.includes(x.id) ? undefined : ""}>
                {x.src ? <Image src={x.src} width={480} height={300} alt="" sizes="(min-width: 960px) 14vw, 44vw" /> : <span>{x.name}</span>}
              </div>
              <p>{x.name}</p>
            </li>
          ))}
        </ul>
        <p className="stack-said" aria-live="polite"><b>{now.name}</b>{` ${t.usedIn} ${names.join(", ")}.`}</p>
      </div>
    </div>
  );
}
