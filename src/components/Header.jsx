import { useStore } from '../state/store.jsx';

export default function Header() {
  const { state, dispatch, count } = useStore();
  const go = (screen) => dispatch({ type: 'NAV', screen });
  return (
    <header className="top">
      <div className="ticker" aria-hidden="true"><span>Free delivery above ₹999 ✦ Every rock is ethically picked up ✦ Cash on delivery under ₹5,000 ✦ Free delivery above ₹999 ✦ Every rock is ethically picked up ✦ Cash on delivery under ₹5,000 ✦&nbsp;</span></div>
      <div className="bar">
        <a className="skip" href="#main">Skip to content</a>
        <button className="logo" onClick={() => go('list')} aria-label="Quickeee, go to shop">Quickeee<span>.</span></button>
        <button className="btn bagbtn" onClick={() => go('bag')} aria-label={`Bag, ${count} items`} aria-current={state.screen === 'bag'}>
          <span aria-hidden="true">🛍️</span> Bag <b className="pill" aria-live="polite">{count}</b>
        </button>
      </div>
    </header>
  );
}
