import { useApp } from '../context'
import avatar from '../assets/avatar.jpg'

export default function Testimonial() {
  const { openAuth } = useApp()
  return (
    <div className="tm">
      <div className="w">
        <h3>Words That<br />Stay With Us.</h3>
        <span style={{ fontSize: 40, color: 'var(--gs)' }}>“</span>
        <img src={avatar} alt="Meenal and Anand" />
        <q>A truly premium experience. The platform helped us connect with the most compatible match. Thank you VIVAAHÉ! — Meenal &amp; Anand</q>
        <div className="cta">
          <h3>Your Forever<br /><em>Could Begin Today.</em></h3>
          <a className="btn g" onClick={() => openAuth('Register')}>Create Your Profile →</a>
        </div>
      </div>
    </div>
  )
}
