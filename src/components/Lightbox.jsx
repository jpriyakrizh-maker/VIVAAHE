import { GALLERY } from '../data'

export default function Lightbox({ index, onClose, onStep }) {
  const g = GALLERY[index]
  return (
    <div className="ov on" id="lb" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <button className="x" onClick={onClose}>✕</button>
      <button className="nv" style={{ left: 14 }} onClick={() => onStep(-1)}>‹</button>
      <img src={g.img} alt={g.title} />
      <div className="c">{g.title} · {index + 1} / {GALLERY.length}</div>
      <button className="nv" style={{ right: 14 }} onClick={() => onStep(1)}>›</button>
    </div>
  )
}
