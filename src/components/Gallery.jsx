import { useApp } from '../context'
import { GALLERY } from '../data'

export default function Gallery() {
  const { openLightbox, openGallery } = useApp()
  return (
    <section className="gs" id="gallery">
      <div className="w">
        <div className="ct">
          <h2>Wedding Inspiration</h2>
          <p>Mandaps, mehndi, jewellery, venues and traditions to inspire your big day.</p>
        </div>
        <div className="gc">
          {GALLERY.slice(0, 7).map((g, i) => (
            <div className="gk" key={g.title} onClick={() => openLightbox(i)}>
              <img src={g.img} alt={g.title} />
              <span>{g.title}</span>
            </div>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: 20 }}>
          <a className="btn dk" onClick={openGallery}>View Full Gallery →</a>
        </div>
      </div>
    </section>
  )
}
