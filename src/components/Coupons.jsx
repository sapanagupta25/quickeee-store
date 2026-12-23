import { useMemo, useState } from 'react';
import { coupons, findCoupon } from '../data/coupons';
import { evaluateCoupon } from '../utils/pricing';
import { fmtDate } from '../utils/money';
import { useStore } from '../state/store.jsx';

export default function Coupons() {
  const { state, dispatch, totals } = useStore();
  const [code, setCode] = useState(''), [err, setErr] = useState(''), [open, setOpen] = useState(''), [copied, setCopied] = useState('');
  const sub = totals.subtotal;

  const rows = useMemo(() => coupons.map((c) => ({ c, r: evaluateCoupon(c, sub) })), [sub]);
  const avail = rows.filter((x) => x.r.ok).sort((a, b) => b.r.discount - a.r.discount);
  const unavail = rows.filter((x) => !x.r.ok);
  const best = avail[0]?.c.code;

  const apply = (c) => { dispatch({ type: 'COUPON', code: c.code }); dispatch({ type: 'NAV', screen: 'bag' }); };
  const manual = (e) => {
    e.preventDefault();
    const c = findCoupon(code);
    if (!code.trim()) return setErr('Enter a coupon code to apply it.');
    if (!c) return setErr(`“${code.trim().toUpperCase()}” isn’t a valid code. Check the spelling and try again.`);
    const r = evaluateCoupon(c, sub);
    if (!r.ok) return setErr(`${c.code} can’t be applied: ${r.reason.toLowerCase()}.`);
    apply(c);
  };
  const copy = async (c) => { try { await navigator.clipboard.writeText(c); setCopied(c); setTimeout(() => setCopied(''), 1500); } catch { /* clipboard blocked */ } };

  const Card = ({ c, r }) => (
    <li className={`coupon${r.ok ? '' : ' off'}`}>
      <div className="row between">
        <div><h3>{c.title}{c.code === best && <span className="tag">Best offer</span>}</h3><p>{c.desc}</p></div>
        <code className="code">{c.code}</code>
      </div>
      <p className={r.ok ? 'green' : 'warn-t'}>{r.ok ? `You save ₹${r.discount} on this bag` : r.reason}</p>
      <div className="row gap">
        <button className="btn" disabled={!r.ok} onClick={() => apply(c)}>{state.coupon === c.code ? 'Applied' : 'Apply'}</button>
        <button className="btn ghost" onClick={() => copy(c.code)}>{copied === c.code ? 'Copied' : 'Copy code'}</button>
        <button className="link" aria-expanded={open === c.code} onClick={() => setOpen(open === c.code ? '' : c.code)}>Terms</button>
      </div>
      {open === c.code && <ul className="terms"><li>Minimum order ₹{c.min.toLocaleString('en-IN')}</li><li>Valid till {fmtDate(c.expires)}</li><li>{c.type === 'percent' ? `Maximum discount ₹${c.cap}` : 'Flat discount'}</li><li>One coupon per order</li></ul>}
    </li>
  );

  return (
    <section className="wrap narrow">
      <button className="link" onClick={() => dispatch({ type: 'NAV', screen: 'bag' })}>Back to bag</button>
      <h1>Coupons</h1>
      <p>Your bag is {sub ? `₹${sub.toLocaleString('en-IN')}` : 'empty'}. Only one coupon works at a time.</p>
      <form className="codeform" onSubmit={manual} noValidate>
        <label htmlFor="cc">Have a code?</label>
        <div className="row gap">
          <input id="cc" value={code} onChange={(e) => { setCode(e.target.value); setErr(''); }} placeholder="Enter coupon code" autoComplete="off" aria-invalid={!!err} aria-describedby="cc-err" />
          <button className="btn">Apply</button>
        </div>
        <p id="cc-err" className="err" role="alert">{err}</p>
      </form>
      <h2>Available ({avail.length})</h2>
      {avail.length ? <ul className="coupons">{avail.map((x) => <Card key={x.c.code} {...x} />)}</ul> : <p>No coupons unlock at this bag value yet. See what’s close below.</p>}
      <h2>Unavailable ({unavail.length})</h2>
      <ul className="coupons">{unavail.map((x) => <Card key={x.c.code} {...x} />)}</ul>
    </section>
  );
}
