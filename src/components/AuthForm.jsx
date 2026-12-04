import { useState } from 'react'
import { useApp } from '../context'

export default function AuthForm({ start, onDone }) {
  const { toast } = useApp()
  const [tab, setTab] = useState(start)
  const submit = () => {
    onDone()
    toast(tab === 'Login' ? 'Welcome back!' : 'Profile created. Welcome to VIVAAHÉ!')
  }
  return (
    <>
      <h3>Welcome to VIVAAHÉ</h3>
      <div className="tb">
        {['Login', 'Register'].map((t) => (
          <button key={t} className={'btn' + (tab === t ? ' on' : '')} onClick={() => setTab(t)}>{t}</button>
        ))}
      </div>
      {tab === 'Register' && (
        <>
          <input placeholder="Full name" />
          <select>
            {['Profile for Self', 'Son', 'Daughter', 'Brother', 'Sister'].map((o) => <option key={o}>{o}</option>)}
          </select>
        </>
      )}
      <input placeholder="Email or mobile number" />
      <input type="password" placeholder="Password" />
      <button className="btn g" style={{ width: '100%', justifyContent: 'center', marginTop: 8 }} onClick={submit}>{tab} →</button>
    </>
  )
}
