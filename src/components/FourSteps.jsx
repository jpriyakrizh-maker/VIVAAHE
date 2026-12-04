const STEPS = [
  ['Create Your Profile', 'Share your preferences'],
  ['Discover Matches', 'Explore compatible profiles'],
  ['Connect with Families', 'Build meaningful conversations'],
  ['Begin Your Forever', 'Take the next step'],
]

export default function FourSteps() {
  return (
    <div className="band stp">
      <div className="bg"></div>
      <div className="w">
        <div className="ct rv"><h2 style={{ fontSize: 24 }}>Four Steps. One Beautiful Beginning.</h2></div>
        <div className="sp rv">
          {STEPS.map(([title, sub], i) => (
            <div key={title}>
              <span className="nm">{String(i + 1).padStart(2, '0')}</span>
              <b>{title}</b>
              <small>{sub}</small>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
