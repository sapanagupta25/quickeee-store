import { useEffect, useMemo, useState } from 'react';
import { products, CATEGORIES } from '../data/products';
import { discountPct } from '../utils/pricing';
import { money } from '../utils/money';
import { useStore } from '../state/store.jsx';
import ProductArt from './ProductArt.jsx';
import Skeleton from './Skeleton.jsx';
import VariantSheet from './VariantSheet.jsx';

const SORTS = {
  rel: ['Featured', null],
  lo: ['Price: low to high', (a, b) => a.price - b.price],
  hi: ['Price: high to low', (a, b) => b.price - a.price],
  off: ['Biggest discount', (a, b) => discountPct(b) - discountPct(a)],
};

export default function Listing() {
  const { dispatch } = useStore();
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState(''), [sort, setSort] = useState('rel'), [cat, setCat] = useState('All');
  const [picked, setPicked] = useState(null), [flash, setFlash] = useState('');

  useEffect(() => { const t = setTimeout(() => setLoading(false), 700); return () => clearTimeout(t); }, []); // mock network
  useEffect(() => { if (!flash) return; const t = setTimeout(() => setFlash(''), 2200); return () => clearTimeout(t); }, [flash]);

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    const out = products.filter((p) => (cat === 'All' || p.category === cat) && (!s || `${p.name} ${p.brand}`.toLowerCase().includes(s)));
    return SORTS[sort][1] ? [...out].sort(SORTS[sort][1]) : out;
  }, [q, sort, cat]);

  const add = (variant) => {
    dispatch({ type: 'ADD', id: picked.id, variant });
    setFlash(`${picked.name} (${variant}) is in your bag`); setPicked(null);
  };

  return (
    <section className="wrap">
      <div className="hero">
        <div className="hero-main">
          <h1>Junk from space. Delivered to your door.</h1>
          <p>Meteorites, satellite scrap and mission merch. All of it priced below MRP.</p>
        </div>
        <div className="hero-tile t1"><span aria-hidden="true">🚚</span>Free delivery above ₹999</div>
        <div className="hero-tile t2"><span aria-hidden="true">🎟️</span>Coupons worth up to ₹600 off</div>
      </div>

      <div className="tools">
        <input type="search" aria-label="Search products" placeholder="Search rockets, radios, rocks…" value={q} onChange={(e) => setQ(e.target.value)} />
        <label className="sel">Sort
          <select value={sort} onChange={(e) => setSort(e.target.value)}>{Object.entries(SORTS).map(([k, [l]]) => <option key={k} value={k}>{l}</option>)}</select>
        </label>
      </div>
      <div className="chips" role="group" aria-label="Filter by category">
        {CATEGORIES.map((c) => <button key={c} className={`chip${cat === c ? ' on' : ''}`} aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>)}
      </div>

      {loading ? <div className="grid">{Array.from({ length: 8 }, (_, i) => <Skeleton key={i} />)}</div>
        : list.length === 0 ? (
          <div className="empty"><div className="big" aria-hidden="true">🔭</div><h2>Nothing out there matches “{q}”</h2>
            <p>Try a shorter search or another category.</p>
            <button className="btn" onClick={() => { setQ(''); setCat('All'); }}>Clear search and filters</button></div>
        ) : (
          <ul className="grid" aria-label="Products">
            {list.map((p) => (
              <li key={p.id} className="card">
                <ProductArt p={p} /><span className="off">{discountPct(p)}% off</span>
                <div className="cbody">
                  <small>{p.brand}</small><h3>{p.name}</h3>
                  <div className="prices"><b>{money(p.price)}</b><s>{money(p.mrp)}</s></div>
                  <button className="btn" onClick={() => setPicked(p)} aria-label={`Add ${p.name} to bag`}>Add to bag</button>
                </div>
              </li>
            ))}
          </ul>
        )}
      {picked && <VariantSheet product={picked} onAdd={add} onClose={() => setPicked(null)} />}
      {flash && <div className="toast" role="status">{flash} <button className="link" onClick={() => dispatch({ type: 'NAV', screen: 'bag' })}>View bag</button></div>}
    </section>
  );
}