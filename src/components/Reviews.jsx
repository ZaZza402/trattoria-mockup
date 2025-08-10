import reviews from '../data/reviews'

function Stars({ n }){
  const full = '★★★★★'.slice(0, Math.max(0, Math.min(5, n)))
  const rest = '☆☆☆☆☆'.slice(0, 5-n)
  return <div className="stars" aria-label={`${n} stelle`}>{full}{rest}</div>
}

export default function Reviews(){
  return (
    <section className="reviews">
      <div className="container">
        <h2>Recensioni</h2>
        <div className="review-track" id="reviews">
          {reviews.map((r, i)=> (
            <article className="card review" key={i}>
              <Stars n={r.stars} />
              <p>{r.text}</p>
              <div className="muted">— {r.author}</div>
            </article>
          ))}
        </div>
        <div style={{marginTop:10}}><a className="btn btn-ghost" href="https://maps.google.com/?q=Roma+Trattoria" target="_blank" rel="noreferrer">Scrivi una recensione</a></div>
      </div>
    </section>
  )
}