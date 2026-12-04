import { useApp } from '../context'
import { PROFILES } from '../data'

function matches(p, f) {
  if (!f || f === 'all') return true
  const [lo, hi] = f.age.split('–').map((x) => parseInt(x))
  return (
    p.gender === f.gender && p.age >= lo && p.age <= hi &&
    (f.city === 'Any' || f.city === p.city) &&
    (f.community === 'Any' || f.community === p.community) &&
    (f.education === 'Any' || f.education === p.education)
  )
}

export default function Profiles() {
  const { filter, showAll, saved, toggleSaved } = useApp()
  const count = PROFILES.filter((p) => matches(p, filter)).length
  const message = filter === null ? '' : filter === 'all' ? 'Showing all profiles'
    : count ? `Showing ${count} matching profile${count > 1 ? 's' : ''}` : 'No profiles match these filters. Try widening your search.'

  return (
    <div className="sec" id="profiles">
      <div className="w">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end' }}>
          <h2>Featured Profiles</h2>
          <small onClick={showAll}>View All Profiles →</small>
        </div>
        <p>Meet amazing individuals who are ready for a lifelong journey.</p>
        <p style={{ color: 'var(--cu)', fontWeight: 500 }}>{message}</p>
        <div className="pf">
          {PROFILES.map((p) => (
            <div className="pc rv" key={p.name} style={{ display: matches(p, filter) ? '' : 'none' }}>
              <u onClick={() => toggleSaved(p.name)} style={{ color: saved.includes(p.name) ? '#e04a6a' : '#fff' }}>
                {saved.includes(p.name) ? '♥' : '♡'}
              </u>
              <img src={p.img} alt={p.name} />
              <div className="pi">
                <b>{p.name}</b>{p.age} · {p.role}<br />{p.city}<i>● Verified</i>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
