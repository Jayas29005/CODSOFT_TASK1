import { companies } from '../data/jobs.js'

// An infinite, seamless logo marquee. The track is duplicated so the
// animation can loop without a visible jump.
export default function Marquee() {
  const row = [...companies, ...companies]
  return (
    <div className="marquee" id="companies">
      <div className="marquee__track">
        {row.map((name, i) => (
          <span className="marquee__item" key={i}>
            {name}
          </span>
        ))}
      </div>
    </div>
  )
}