// Image-free product art: big emoji on a colour block. Swap for <img> if you add photos.
export default function ProductArt({ p, small }) {
  return (
    <div className={`art${small ? ' sm' : ''}`} style={{ background: p.color }} role="img" aria-label={p.name}>
      <span>{p.emoji}</span>
    </div>
  );
}
