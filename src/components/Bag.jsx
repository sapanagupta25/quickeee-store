import { useEffect, useState } from 'react';
import { useStore, MAX_QTY } from '../state/store.jsx';
import { money } from '../utils/money';
import { FREE_ABOVE } from '../utils/pricing';
import ProductArt from './ProductArt.jsx';
import PriceBreakdown from './PriceBreakdown.jsx';
import Empty from './Empty.jsx';

export default function Bag() {
  const { state, dispatch, lines, totals: t } = useStore();
  const [undo, setUndo] = useState(null);
  useEffect(() => { if (!undo) return; const id = setTimeout(() => setUndo(null), 5000); return () => clearTimeout(id); }, [undo]);

  const toast = undo && (
    <div className="toast" role="status">{undo.item.key.split('|')[1]} removed
      <button className="link" onClick={() => { dispatch({ type: 'RESTORE', item: undo.item, index: undo.idx }); setUndo(null); }}>Undo</button></div>
  );
  if (!lines.length) return <><Empty emoji="🕳️" title="Your bag is empty" text="Nothing here yet. The junkyard is full of good stuff." />{toast}</>;

  const remove = (l) => {
    const idx = state.items.findIndex((i) => i.key === l.key);
    setUndo({ item: state.items[idx], idx }); dispatch({ type: 'REMOVE', key: l.key });
  };
  const go = (screen) => dispatch({ type: 'NAV', screen });

  return (
    <section className="wrap two">
      <div>
        <h1>Your bag</h1>
        <ul className="lines">
          {lines.map((l) => (
            <li key={l.key} className="line">
              <ProductArt p={l.product} small />
              <div className="grow">
                <small>{l.product.brand}</small><h3>{l.product.name}</h3>
                <label className="sel sm">{l.product.variantLabel}
                  <select value={l.variant} onChange={(e) => dispatch({ type: 'VARIANT', key: l.key, variant: e.target.value })}>
                    {l.product.variants.map((v) => <option key={v}>{v}</option>)}
                  </select>
                </label>
                <div className="row gap between">
                  <div className="stepper" role="group" aria-label={`Quantity of ${l.product.name}`}>
                    <button aria-label="Decrease quantity" disabled={l.qty <= 1} onClick={() => dispatch({ type: 'QTY', key: l.key, delta: -1 })}>−</button>
                    <output aria-live="polite">{l.qty}</output>
                    <button aria-label="Increase quantity" disabled={l.qty >= MAX_QTY} onClick={() => dispatch({ type: 'QTY', key: l.key, delta: 1 })}>+</button>
                  </div>
                  <div className="prices"><b>{money(l.product.price * l.qty)}</b><s>{money(l.product.mrp * l.qty)}</s></div>
                </div>
                <button className="link" onClick={() => remove(l)} aria-label={`Remove ${l.product.name}`}>Remove</button>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <aside className="panel">
        {t.toFree > 0
          ? <p className="free">Add {money(t.toFree)} more for free delivery <meter min="0" max={FREE_ABOVE} value={t.subtotal} aria-hidden="true" /></p>
          : <p className="free ok">You’ve unlocked free delivery 🎉</p>}
        {state.notice && <p className="warn" role="alert">{state.notice} <button className="link" onClick={() => dispatch({ type: 'COUPON_CLEAR' })}>Dismiss</button></p>}
        {state.coupon
          ? <div className="applied"><span>Coupon <b>{state.coupon}</b> applied</span><button className="link" onClick={() => dispatch({ type: 'COUPON_CLEAR' })}>Remove</button></div>
          : <button className="btn ghost wide" onClick={() => go('coupons')}>Apply a coupon</button>}
        {state.coupon && <button className="link" onClick={() => go('coupons')}>Change coupon</button>}
        <PriceBreakdown t={t} />
        <p className="save">You’re saving {money(t.savings)} on this order</p>
        <button className="btn wide big" onClick={() => go('checkout')}>Checkout · {money(t.payable)}</button>
      </aside>
      {toast}
    </section>
  );
}
