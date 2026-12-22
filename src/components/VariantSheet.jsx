import { useEffect, useRef, useState } from 'react';
import { money } from '../utils/money';
import ProductArt from './ProductArt.jsx';

export default function VariantSheet({ product: p, onAdd, onClose }) {
  const [v, setV] = useState('');
  const ref = useRef(null);
  useEffect(() => {
    ref.current?.focus();
    const esc = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [onClose]);
  return (
    <div className="scrim" onClick={onClose}>
      <div className="sheet" role="dialog" aria-modal="true" aria-label={`Choose ${p.variantLabel.toLowerCase()} for ${p.name}`} onClick={(e) => e.stopPropagation()}>
        <div className="row gap">
          <ProductArt p={p} small />
          <div><small>{p.brand}</small><h2>{p.name}</h2><b>{money(p.price)}</b></div>
        </div>
        <fieldset>
          <legend>Pick a {p.variantLabel.toLowerCase()}</legend>
          <div className="chips">
            {p.variants.map((x, i) => (
              <label key={x} className={`chip${v === x ? ' on' : ''}`}>
                <input ref={i === 0 ? ref : null} type="radio" name="variant" value={x} checked={v === x} onChange={() => setV(x)} />{x}
              </label>
            ))}
          </div>
        </fieldset>
        <div className="row gap">
          <button className="btn ghost" onClick={onClose}>Cancel</button>
          <button className="btn grow" disabled={!v} onClick={() => onAdd(v)}>{v ? `Add to bag · ${money(p.price)}` : `Select a ${p.variantLabel.toLowerCase()} first`}</button>
        </div>
      </div>
    </div>
  );
}
