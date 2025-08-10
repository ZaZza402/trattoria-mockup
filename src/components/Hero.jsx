import { BUSINESS } from '../config'

export default function Hero(){
  return (
    <div className="container hero-wrap">
      <div>
        <span className="tag">Cucina Romana Autentica</span>
        <h1>La vera cucina romana nel cuore di Roma</h1>
        <p>Ricette di famiglia, ingredienti freschi e ospitalità calorosa. Carbonara, Amatriciana, Cacio e Pepe e tanto altro — come a casa, ma meglio.</p>
        <div className="hero-cta">
          <a href="#reserve" className="btn btn-primary" onClick={(e)=>{e.preventDefault(); document.querySelector('#reserve').scrollIntoView({behavior:'smooth'})}}>Prenota ora</a>
          <a href="#menu" className="btn btn-ghost" onClick={(e)=>{e.preventDefault(); document.querySelector('#menu').scrollIntoView({behavior:'smooth'})}}>Guarda il menu</a>
        </div>
        <div style={{marginTop:14,color:'var(--muted)',fontSize:'.92rem'}}>Aperto oggi: <strong>{BUSINESS.openingToday}</strong></div>
      </div>
      <div className="hero-art" aria-hidden="true"></div>
    </div>
  )
}