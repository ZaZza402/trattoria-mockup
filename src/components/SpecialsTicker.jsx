import specials from '../data/specials'

export default function SpecialsTicker(){
  return (
    <div className="ticker">
      <div className="container track">
        <div className="move" aria-label="Specials marquee">
          {[...specials, ...specials].map((item, i) => (
            <span className="item" key={i}><span className="dot"></span> {i===0?'Oggi: ':''}{item}</span>
          ))}
        </div>
      </div>
    </div>
  )
}