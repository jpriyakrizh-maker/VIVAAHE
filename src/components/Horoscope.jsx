import { useApp } from '../context'
import astro from '../assets/astro.jpg'

export default function Horoscope() {
  const { openCompat } = useApp()
  return (
    <div className="hr">
      <div className="w rv">
        <img className="ph" alt="Horoscope and wedding keepsakes" src={astro} />
        <div>
          <h2>More Than Similarities.<br /><em>A Deeper Understanding.</em></h2>
          <p>Our advanced compatibility engine helps you find not just a match, but a meaningful connection.</p>
          <a className="btn g" onClick={openCompat}>Check Compatibility →</a>
        </div>
        <ul>
          <li>◈ Lifestyle Match</li>
          <li>◈ Values &amp; Interests</li>
          <li>◈ Education &amp; Career</li>
          <li>◈ Horoscope Support</li>
        </ul>
      </div>
    </div>
  )
}
