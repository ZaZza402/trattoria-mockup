function Ph({ label, w=800, h=520 }){
  const svg = encodeURIComponent(`<?xml version='1.0'?><svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}'><rect width='100%' height='100%' fill='#22222a'/><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' fill='#aaaaaa' font-family='monospace' font-size='22'>${label}</text></svg>`)
  return <img alt={label} src={`data:image/svg+xml,${svg}`} loading="lazy" decoding="async" />
}

export default function Gallery(){
  return (
    <section id="gallery">
      <div className="container">
        <h2>Galleria</h2>
        <div className="gallery" style={{marginTop:14}}>
          <Ph label="PIATTO 1" w={850} h={600} />
          <Ph label="SALA 2" w={500} h={700} />
          <Ph label="DETTAGLIO 3" w={700} h={520} />
          <Ph label="CLIENTE 4" w={700} h={520} />
          <Ph label="PIATTO 5" w={800} h={520} />
        </div>
      </div>
    </section>
  )
}