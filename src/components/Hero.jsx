import { useApp } from '../context'
import Navbar from './Navbar'

export default function Hero() {
  const { go } = useApp()
  return (
    <header className="hero" id="top">
      <Navbar />
      <span className="pt" style={{ left: '48%' }}></span>
      <span className="pt" style={{ left: '60%', animationDelay: '3s' }}></span>
      <span className="pt" style={{ left: '72%', animationDelay: '6s' }}></span>
      <div className="dots">
      </div>
      <div className="hc">
        <div className="eb">THE ART OF FINDING FOREVER ——</div>
        <h1>Some stories<br />are written<br /><em>in the stars.</em></h1>
        <p>Find your perfect match and embark on a beautiful journey together.</p>
        <div className="bt">
          <a className="btn g" onClick={() => {
            go('search')
            document.getElementById('search')?.animate(
              [{ boxShadow: '0 0 0 0 #E58833' }, { boxShadow: '0 0 0 16px rgba(229,136,51,0)' }],
              { duration: 1000 }
            )
          }}>Find Your Match →</a>
          <a className="btn ln" onClick={() => go('stories')}>Explore Stories ▶</a>
        </div>
      </div>
    </header>
  )
}
