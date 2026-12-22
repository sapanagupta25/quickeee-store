import { useStore } from '../state/store.jsx';
export default function Empty({ emoji = '🛸', title, text, cta = 'Start shopping' }) {
  const { dispatch } = useStore();
  return (
    <section className="wrap empty">
      <div className="big" aria-hidden="true">{emoji}</div>
      <h1>{title}</h1><p>{text}</p>
      <button className="btn" onClick={() => dispatch({ type: 'NAV', screen: 'list' })}>{cta}</button>
    </section>
  );
}
