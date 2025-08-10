import { menuPreview } from '../data/menu'

function Placeholder({ label }){
  const svg = encodeURIComponent(
    `<?xml version='1.0'?><svg xmlns='http://www.w3.org/2000/svg' width='800' height='500'><rect width='100%' height='100%' fill='#22222a'/><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' fill='#aaaaaa' font-family='monospace' font-size='22'>${label}</text></svg>`
  )
 return <img src={`data:image/svg+xml,${svg}`} alt={label} loading="lazy" decoding="async" />
}

export default function MenuPreview(){
  return (
    <section id="menu">
      <div className="container">
        <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',gap:'1rem',flexWrap:'wrap'}}>
          <h2>Il Menu</h2>
          <div>
            <a href="#" className="btn btn-ghost" onClick={(e)=>{e.preventDefault(); alert('Scarica PDF del menu (segnaposto)')}}>Scarica PDF</a>
            <a href="#reserve" className="btn btn-primary" onClick={(e)=>{e.preventDefault(); document.querySelector('#reserve').scrollIntoView({behavior:'smooth'})}}>Prenota dal menu</a>
          </div>
        </div>
        <div className="cards" style={{marginTop:14}}>
          {menuPreview.map((item)=> (
            <article className="card" key={item.title}>
              <Placeholder label={item.title.toUpperCase()} />
              <h3>{item.title}</h3>
              <p className="muted">{item.desc}</p>
              <div className="tag">{item.price}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}