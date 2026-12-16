"use client";

import { Check, Plus } from "./icons";
import { useOrder } from "./OrderProvider";

export function WantButton({ name, want, added }: { name: string; want: string; added: string }) {
  const { likes, toggleLike } = useOrder();
  const on = likes.includes(name);
  return (
    <button type="button" className="btn btn-want" aria-pressed={on} onClick={() => toggleLike(name)}>
      {on ? <Check /> : <Plus />}
      <span>{on ? added : want}</span>
      <span className="sr">: {name}</span>
    </button>
  );
}
