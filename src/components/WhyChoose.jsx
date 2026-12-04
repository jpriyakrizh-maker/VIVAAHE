const ITEMS = [
  ['💎', 'Verified Profiles', 'Authentic & Trusted'],
  ['🔒', 'Privacy First', 'Your Data, Our Priority'],
  ['☸', 'Horoscope Match', 'Astrological Compatibility'],
  ['👨‍👩‍👧', 'Family Connect', 'Together in Every Step'],
]

export default function WhyChoose() {
  return (
    <div className="band why">
      <div className="bg"></div>
      <div className="w">
        <div className="ct rv">
          <h2>Why Choose VIVAAHÉ ?</h2>
          <p>More than a matrimony platform — a journey of trust, tradition and togetherness.</p>
        </div>
        <div className="ic rv">
          {ITEMS.map(([icon, title, sub]) => (
            <div key={title}>
              <span className="hx">{icon}</span>
              <b>{title}</b>
              <small>{sub}</small>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
