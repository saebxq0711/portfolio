"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

type Order = { needs: string[]; likes: string[]; when: number | null; name: string };
type Store = Order & {
  count: number;
  toggleNeed: (id: string) => void;
  toggleLike: (name: string) => void;
  setWhen: (i: number) => void;
  setName: (v: string) => void;
};

const KEY = "pedido";
const empty: Order = { needs: [], likes: [], when: null, name: "" };
const Ctx = createContext<Store | null>(null);
const flip = (list: string[], v: string) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

export function OrderProvider({ children }: { children: React.ReactNode }) {
  const [order, setOrder] = useState<Order>(empty);

  // El pedido sobrevive al cambio de idioma y a una recarga, solo en esta pestaña.
  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(KEY) ?? "null");
      if (saved && Array.isArray(saved.needs) && Array.isArray(saved.likes)) setOrder({ ...empty, ...saved });
    } catch {}
  }, []);

  const update = useCallback((change: (o: Order) => Order) => {
    setOrder((prev) => {
      const next = change(prev);
      try { sessionStorage.setItem(KEY, JSON.stringify(next)); } catch {}
      return next;
    });
  }, []);

  const store = useMemo<Store>(() => ({
    ...order,
    count: order.needs.length + order.likes.length,
    toggleNeed: (id) => update((o) => ({ ...o, needs: flip(o.needs, id) })),
    toggleLike: (name) => update((o) => ({ ...o, likes: flip(o.likes, name) })),
    setWhen: (i) => update((o) => ({ ...o, when: o.when === i ? null : i })),
    setName: (name) => update((o) => ({ ...o, name })),
  }), [order, update]);

  return <Ctx.Provider value={store}>{children}</Ctx.Provider>;
}

export function useOrder() {
  const store = useContext(Ctx);
  if (!store) throw new Error("useOrder necesita OrderProvider");
  return store;
}
