import { BUSINESS } from '../config'

export default function Contact(){
  return (
    <section id="contact">
      <div className="container split">
        <div>
          <h2>Dove Siamo</h2>
          <div className="mapwrap">
            <iframe title="Mappa" width="100%" height="360" style={{border:0}} loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={BUSINESS.mapEmbed}></iframe>
          </div>
          <p className="muted" style={{marginTop:8}}>A 3 minuti da Piazza Navona • Autobus 70/87 • Parcheggio Via Esempio</p>
        </div>
        <div className="card">
          <h3>Contatti</h3>
          <p>Telefono: <a href={`tel:${BUSINESS.phone}`}>{BUSINESS.phone}</a></p>
          <p>Email: <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a></p>
          <p>WhatsApp: <a href={`https://wa.me/${BUSINESS.whatsapp}`} target="_blank" rel="noreferrer">+{BUSINESS.whatsapp}</a></p>
          <div style={{display:'flex',gap:'.6rem',flexWrap:'wrap',marginTop:8}}>
            <a className="btn btn-ghost" href="#reserve" onClick={(e)=>{e.preventDefault(); document.querySelector('#reserve').scrollIntoView({behavior:'smooth'})}}>Prenota</a>
            <a className="btn btn-ghost" href="#menu" onClick={(e)=>{e.preventDefault(); document.querySelector('#menu').scrollIntoView({behavior:'smooth'})}}>Menu</a>
            <a className="btn btn-primary" href="#" onClick={(e)=>{e.preventDefault(); alert('Integrazione asporto — collega il tuo provider')}}>Ordina da Asporto</a>
          </div>
        </div>
      </div>
    </section>
  )
}