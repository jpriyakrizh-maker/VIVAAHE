import { useState } from 'react'
import { useApp } from '../context'
import { SEARCH_FIELDS } from '../data'

export default function SearchCard() {
  const { runSearch } = useApp()
  const [values, setValues] = useState({ gender: 'Bride', age: '22 – 32', community: 'Any', city: 'Any', education: 'Any' })

  return (
    <div className="w">
      <div className="sr" id="search">
        <span className="fl l"></span>
        <span className="fl r"></span>
        <h3>Start Your Search<small>Discover meaningful connections</small></h3>
        {SEARCH_FIELDS.map((f) => (
          <div className="f" key={f.key}>
            <label>{f.label}</label>
            <select value={values[f.key]} onChange={(e) => setValues({ ...values, [f.key]: e.target.value })}>
              {f.options.map((o) => <option key={o}>{o}</option>)}
            </select>
          </div>
        ))}
        <a className="btn dk" onClick={() => runSearch(values)}>Discover →</a>
      </div>
    </div>
  )
}
