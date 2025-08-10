import { BUSINESS } from '../config'
import { SIGNATURE } from '../site.config'

export default function Footer(){
  const year = new Date().getFullYear()
  return (
    <footer>
      <div className="container foot">
        <div>
          <div className="brand" style={{marginBottom:8}}>
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4 7h16M7 12h10M9 17h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
            <span>Trattoria <span style={{color:'var(--brand)'}}>Roma</span></span>
          </div>
          <p className="muted">P.IVA {BUSINESS.piva} • {BUSINESS.address}</p>
          <p className="muted">© {year} {BUSINESS.name}. Tutti i diritti riservati.</p>
          {SIGNATURE.enabled && (
  <span className="signature">
    {SIGNATURE.label} <a href={SIGNATURE.url} target="_blank" rel="noreferrer">{SIGNATURE.name}</a>
  </span>
)}
        </div>
        <div>
          <h4>Orari</h4>
          <p className="muted">{BUSINESS.hours}</p>
        </div>
        <div>
          <h4>Legale</h4>
          <p><a href="#" className="muted" onClick={(e)=>{e.preventDefault(); alert('Aggiungi pagina privacy')}}>Privacy</a> · <a href="#" className="muted" onClick={(e)=>{e.preventDefault(); alert('Aggiungi pagina cookie')}}>Cookie</a></p>
        </div>
      </div>
      <div className="container copy">Questo è un mockup dimostrativo. Sostituisci testi e immagini con i contenuti reali.</div>
    </footer>
  )
}