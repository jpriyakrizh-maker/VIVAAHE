import { useApp } from '../context'
import { INFO } from '../data'

const COLS = [
  ['Explore', [['Discover Profiles', 'profiles'], ['Success Stories', 'stories'], ['Wedding Journal', 'gallery']]],
  ['Company', [['About Us'], ['Contact'], ['Privacy Policy']]],
  ['Support', [['Help Center'], ['FAQs'], ['Terms & Conditions']]],
]

export default function Footer() {
  const { go, openInfo, toast } = useApp()
  return (
    <footer>
      <div className="w">
        <div className="fg">
          <div>
            <div className="logo">✿ VIVAAHÉ</div>
            <small>Where two souls write one story.</small>
          </div>
          {COLS.map(([title, links]) => (
            <div key={title}>
              <h4>{title}</h4>
              <ul>
                {links.map(([label, to]) => (
                  <li key={label} onClick={() => (to ? go(to) : INFO[label] && openInfo(label))}>{label}</li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h4>Follow Us</h4>
            <span className="soc">
              {['◎', 'f', '▶', '℗'].map((s) => <b key={s} onClick={() => toast('Social pages coming soon')}>{s}</b>)}
            </span>
          </div>
        </div>
        <div className="cp">
          <span>© 2026 VIVAAHÉ. All rights reserved.</span>
          <span>Made with ♥ for your forever</span>
        </div>
      </div>
    </footer>
  )
}
