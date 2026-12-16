"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { Content } from "@/content/types";
import { Out } from "./icons";
import { WantButton } from "./WantButton";

type Props = { projects: Content["local"]["projects"]; label: string; code: string; want: string; added: string };

export function LocalIndex({ projects, label, code, want, added }: Props) {
  const [active, setActive] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const pending = useRef(-1);
  const cancel = () => { clearTimeout(timer.current); pending.current = -1; };

  // Pequeña espera: cruzar la lista en diagonal hacia la ficha no cambia de proyecto.
  const hover = (i: number) => (e: React.PointerEvent) => {
    // Sin movimiento real es la página la que se desplaza bajo el cursor: no cuenta.
    if (i === active || e.pointerType !== "mouse" || !(e.movementX || e.movementY) || !matchMedia("(min-width: 960px)").matches) return;
    if (pending.current === i) return;
    cancel();
    pending.current = i;
    timer.current = setTimeout(() => { setActive(i); pending.current = -1; }, 110);
  };

  return (
    <ul className="index" aria-label={label} style={{ "--rows": projects.length } as React.CSSProperties}>
      {projects.map((p, i) => {
        const on = i === active;
        return (
          <li key={p.id} data-on={on || undefined}>
            <h3 className="index-row" style={{ "--i": i + 1 } as React.CSSProperties} data-reveal>
              <button
                type="button"
                aria-expanded={on}
                aria-controls={`ficha-${p.id}`}
                onPointerMove={hover(i)}
                onPointerLeave={cancel}
                onClick={() => { cancel(); setActive(i); }}
              >
                {p.name}
              </button>
            </h3>
            <div className="index-panel" id={`ficha-${p.id}`}>
              <div className="index-clip">
                <article className="slip">
                  {p.image && (
                    <Image src={p.image.src} width={p.image.w} height={p.image.h} alt={p.image.alt} sizes="(min-width: 960px) 46vw, 92vw" />
                  )}
                  <div className="slip-body">
                    <p className="kind">{p.kind}</p>
                    <p>{p.text}</p>
                    <ul className="does">{p.does.map((d) => <li key={d}>{d}</li>)}</ul>
                    <p className="stack-line">{p.stack}</p>
                    <div className="actions">
                      {p.url && <a className="btn btn-ink" href={p.url} target="_blank" rel="noopener">{p.urlLabel}<Out /></a>}
                      <WantButton name={p.name} want={want} added={added} />
                      {p.repo && <a className="link" href={p.repo} target="_blank" rel="noopener">{code}</a>}
                    </div>
                  </div>
                </article>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
