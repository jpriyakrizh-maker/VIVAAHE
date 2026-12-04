import { useState } from 'react'
import { useApp } from '../context'
import { RASI } from '../data'

export default function CompatForm() {
  const { openAuth } = useApp()
  const [a, setA] = useState(0)
  const [b, setB] = useState(0)
  const [score, setScore] = useState(null)
  const calc = () => setScore(58 + ((a * 7 + b * 5 + Math.abs(a - b) * 3) % 38))
  const label = score > 80 ? 'Excellent match' : score > 68 ? 'Good match' : 'Fair match. Values and family matter most'

  return (
    <>
      <h3>Check Compatibility</h3>
      <label>Your Rasi</label>
      <select value={a} onChange={(e) => setA(+e.target.value)}>{RASI.map((r, i) => <option key={r} value={i}>{r}</option>)}</select>
      <label>Partner's Rasi</label>
      <select value={b} onChange={(e) => setB(+e.target.value)}>{RASI.map((r, i) => <option key={r} value={i}>{r}</option>)}</select>
      <button className="btn g" style={{ marginTop: 10 }} onClick={calc}>Check Match →</button>
      {score !== null && (
        <div style={{ marginTop: 14 }}>
          <b style={{ fontSize: 22 }}>{score}% compatible</b>
          <div className="bar"><i style={{ width: score + '%' }}></i></div>
          <p style={{ margin: '8px 0' }}>{label} (demo score).</p>
          <button className="btn dk" onClick={() => openAuth('Register')}>Register for the full report →</button>
        </div>
      )}
    </>
  )
}
