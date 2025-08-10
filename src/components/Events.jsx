import events from '../data/events'

export default function Events(){
  return (
    <section id="events">
      <div className="container">
        <h2>Eventi & Offerte</h2>
        <div className="cards" style={{marginTop:14}}>
          {events.map(ev => (
            <article className="card" key={ev.title}>
              <span className="tag">{ev.tag}</span>
              <h3>{ev.title}</h3>
              <p className="muted">{ev.desc}</p>
              {ev.anchor ? (
                <a className="btn btn-ghost" href={ev.anchor} onClick={(e)=>{e.preventDefault(); document.querySelector(ev.anchor).scrollIntoView({behavior:'smooth'})}}>{ev.cta}</a>
              ) : (
                <button className="btn btn-ghost" onClick={()=>alert('RSVP evento (segnaposto)')}>{ev.cta}</button>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}