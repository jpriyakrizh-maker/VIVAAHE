import { useApp } from '../context'
import { NAV } from '../data'

export default function Navbar() {
  const { go, openAuth, saved, toast } = useApp()
  const shortlist = () =>
    toast(saved.length ? `${saved.length} profile${saved.length > 1 ? 's' : ''} shortlisted` : 'Shortlist is empty. Tap ♡ on a profile.')

  return (
    <nav>
      <div className="logo">✿ VIVAAHÉ</div>
      <ul>
        {NAV.map((n, i) => (
          <li key={n.label} className={i === 0 ? 'on' : ''} onClick={() => go(n.to)}>{n.label}</li>
        ))}
      </ul>
      <div className="r">
        <span onClick={() => go('search')}>⌕</span>
        <span onClick={shortlist}>♡</span>
        <a className="btn g" onClick={() => openAuth('Login')}>Login / Register</a>
      </div>
    </nav>
  )
}
