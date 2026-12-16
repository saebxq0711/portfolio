"use client";

import { useEffect, useState } from "react";
import type { Content } from "@/content/types";
import { person } from "@/content/person";
import { Check, Cross, Plus } from "./icons";
import { useOrder } from "./OrderProvider";

export function Order({ t }: { t: Content["order"] }) {
  const o = useOrder();
  const needs = t.options.filter((x) => o.needs.includes(x.id));
  const name = o.name.trim();

  const lines = [
    name ? t.helloName.replace("{name}", name) : t.hello,
    ...(o.count ? ["", t.need, ...needs.map((n) => `- ${n.label}`), ...o.likes.map((l) => `- ${t.similar.replace("{name}", l)}`)] : []),
    ...(o.when !== null ? ["", t.whenMsg.replace("{when}", t.times[o.when])] : []),
  ];
  const message = encodeURIComponent(lines.join("\n"));

  return (
    <div className="order-grid">
      <div className="order-pick">
        <fieldset data-reveal>
          <legend>{t.what}</legend>
          <div className="keys">
            {t.options.map((x) => {
              const on = o.needs.includes(x.id);
              return (
                <button key={x.id} type="button" className="key" aria-pressed={on} onClick={() => o.toggleNeed(x.id)}>
                  <span>{x.label}</span>
                  {on ? <Check /> : <Plus />}
                </button>
              );
            })}
          </div>
        </fieldset>
        <fieldset data-reveal>
          <legend>{t.when}</legend>
          <div className="keys keys-row">
            {t.times.map((x, i) => (
              <button key={x} type="button" className="key" aria-pressed={o.when === i} onClick={() => o.setWhen(i)}>{x}</button>
            ))}
          </div>
        </fieldset>
        <div className="field" data-reveal>
          <label htmlFor="nombre">{t.name}</label>
          <input id="nombre" name="name" autoComplete="name" maxLength={60} placeholder={t.namePlaceholder} value={o.name} onChange={(e) => o.setName(e.target.value)} />
        </div>
      </div>

      <div className="ticket" data-reveal>
        <div className="ticket-body">
          <h3>{t.ticketTitle}</h3>
          <div aria-live="polite">
            {o.count === 0 ? (
              <p className="ticket-empty">{t.empty}</p>
            ) : (
              <ul className="ticket-lines">
                {needs.map((n) => (
                  <li key={n.id}>
                    <span>{n.label}</span>
                    <button type="button" aria-label={`${t.remove}: ${n.label}`} onClick={() => o.toggleNeed(n.id)}><Cross /></button>
                  </li>
                ))}
                {o.likes.map((l) => (
                  <li key={l}>
                    <span>{t.like} {l}</span>
                    <button type="button" aria-label={`${t.remove}: ${l}`} onClick={() => o.toggleLike(l)}><Cross /></button>
                  </li>
                ))}
              </ul>
            )}
            {(o.when !== null || name) && (
              <dl className="ticket-meta">
                {o.when !== null && <div><dt>{t.forWhen}</dt><dd>{t.times[o.when]}</dd></div>}
                {name && <div><dt>{t.from}</dt><dd>{name}</dd></div>}
              </dl>
            )}
          </div>
          <a className="btn btn-wine btn-wide" href={`https://wa.me/${person.phone}?text=${message}`} target="_blank" rel="noopener">{t.send}</a>
          <a className="link" href={`mailto:${person.email}?subject=${encodeURIComponent(t.subject)}&body=${message}`}>{t.mail}</a>
        </div>
      </div>
    </div>
  );
}

export function OrderBar({ t }: { t: Content["order"] }) {
  const { count } = useOrder();
  const [away, setAway] = useState(true);

  useEffect(() => {
    const target = document.getElementById("pedido");
    if (!target) return;
    // Se esconde al llegar al pedido y en lo que sigue.
    const seen = new IntersectionObserver(([e]) => setAway(!e.isIntersecting && e.boundingClientRect.top > 0), { rootMargin: "0px 0px -20% 0px" });
    seen.observe(target);
    return () => seen.disconnect();
  }, []);

  const show = count > 0 && away;
  return (
    <div className="order-bar" data-show={show || undefined} inert={!show}>
      <p aria-live="polite">{count === 1 ? t.barOne : t.barMany.replace("{n}", String(count))}</p>
      <a className="btn btn-gold" href="#pedido">{t.barCta}</a>
    </div>
  );
}
