import { createContext, useContext, useEffect, useMemo, useReducer } from 'react';
import { getProduct } from '../data/products';
import { computeTotals } from '../utils/pricing';

const KEY = 'quickeee:v1';
export const MAX_QTY = 10;
export const keyOf = (id, v) => `${id}|${v}`;
const initial = { items: [], coupon: null, screen: 'list', order: null, notice: '' };

function load() {
  try { const s = JSON.parse(localStorage.getItem(KEY)); return s ? { ...initial, ...s } : initial; }
  catch { return initial; }
}
const clamp = (q) => Math.max(1, Math.min(MAX_QTY, q));

function reducer(s, a) {
  switch (a.type) {
    case 'NAV': return { ...s, screen: a.screen };
    case 'ADD': {
      const key = keyOf(a.id, a.variant);
      const has = s.items.some((i) => i.key === key);
      return { ...s, items: has
        ? s.items.map((i) => (i.key === key ? { ...i, qty: clamp(i.qty + 1) } : i))
        : [...s.items, { key, id: a.id, variant: a.variant, qty: 1 }] };
    }
    case 'QTY': return { ...s, items: s.items.map((i) => (i.key === a.key ? { ...i, qty: clamp(i.qty + a.delta) } : i)) };
    case 'REMOVE': return { ...s, items: s.items.filter((i) => i.key !== a.key) };
    case 'RESTORE': { const items = [...s.items]; items.splice(a.index, 0, a.item); return { ...s, items }; }
    case 'VARIANT': { // change variant; merge if that variant is already in the bag
      const cur = s.items.find((i) => i.key === a.key);
      const key = keyOf(cur.id, a.variant);
      const other = s.items.find((i) => i.key === key);
      if (other) return { ...s, items: s.items.filter((i) => i.key !== a.key).map((i) => (i.key === key ? { ...i, qty: clamp(i.qty + cur.qty) } : i)) };
      return { ...s, items: s.items.map((i) => (i.key === a.key ? { ...i, key, variant: a.variant } : i)) };
    }
    case 'COUPON': return { ...s, coupon: a.code, notice: '' };
    case 'COUPON_CLEAR': return { ...s, coupon: null, notice: '' };
    case 'COUPON_DROP': return { ...s, coupon: null, notice: a.notice };
    case 'PLACE': return { ...s, order: a.order, screen: 'success' };
    case 'DONE': return { ...initial }; // new order: clears bag, coupon and order
    default: return s;
  }
}

const Ctx = createContext(null);
export const useStore = () => useContext(Ctx);

export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, load);
  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(state)); }, [state]);

  const lines = useMemo(
    () => state.items.map((i) => ({ ...i, product: getProduct(i.id) })).filter((l) => l.product), [state.items]);
  const totals = useMemo(() => computeTotals(lines, state.coupon), [lines, state.coupon]);
  const count = lines.reduce((s, l) => s + l.qty, 0);

  // If the bag changes and the coupon no longer qualifies, drop it and say why.
  useEffect(() => {
    if (state.coupon && totals.couponIssue && state.screen !== 'success')
      dispatch({ type: 'COUPON_DROP', notice: `${state.coupon} was removed: ${totals.couponIssue.toLowerCase()}.` });
  }, [state.coupon, state.screen, totals.couponIssue]);

  return <Ctx.Provider value={{ state, dispatch, lines, totals, count }}>{children}</Ctx.Provider>;
}
