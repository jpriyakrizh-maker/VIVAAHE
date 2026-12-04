import { useApp } from '../context'
import { GALLERY, INFO } from '../data'
import AuthForm from './AuthForm'
import CompatForm from './CompatForm'

export default function Modal({ modal, onClose }) {
  const { openLightbox, openAuth } = useApp()
  return (
    <div className="ov on" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className={'mb' + (modal.type === 'gallery' ? ' big' : '')}>
        <button className="x" onClick={onClose}>✕</button>
        {modal.type === 'auth' && <AuthForm key={modal.tab} start={modal.tab} onDone={onClose} />}
        {modal.type === 'compat' && <CompatForm />}
        {modal.type === 'gallery' && (
          <>
            <h3>Wedding Inspiration</h3>
            <p style={{ marginBottom: 12 }}>A celebration of love &amp; traditions. Tap any photo to enlarge.</p>
            <div className="gg">
              {GALLERY.map((g, i) => <img key={g.title} src={g.img} alt={g.title} onClick={() => openLightbox(i)} />)}
            </div>
          </>
        )}
        {modal.type === 'info' && (
          <>
            <h3>{modal.key}</h3>
            <p>{INFO[modal.key]}</p>
          </>
        )}
      </div>
    </div>
  )
}
