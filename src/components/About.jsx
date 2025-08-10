import { BUSINESS } from '../config'

export default function About(){
  return (
    <section id="about">
      <div className="container split">
        <div>
          <h2>Chi Siamo</h2>
          <p>Dal 1985 serviamo piatti romani preparati come una volta. Selezioniamo ingredienti locali, rispettiamo la stagionalità e facciamo la pasta fresca ogni mattina. La nostra sala accoglie famiglie, amici e viaggiatori con la stessa cura di sempre.</p>
          <ul>
            <li>Ingredienti locali e stagionali</li>
            <li>Pasta fresca fatta in casa</li>
            <li>Selezione di vini del Lazio</li>
          </ul>
        </div>
        <div className="card">
          <h3>Orari & Info</h3>
          <p className="muted">{BUSINESS.hours}</p>
          <p className="muted">{BUSINESS.address} (3 min da Piazza Navona)</p>
          <div style={{display:'flex',gap:'.6rem',flexWrap:'wrap',marginTop:8}}>
            <span className="tag">Vegetariano</span>
            <span className="tag">Senza glutine</span>
            <span className="tag">Pet-friendly</span>
            <span className="tag">Wi‑Fi</span>
          </div>
        </div>
      </div>
    </section>
  )
}