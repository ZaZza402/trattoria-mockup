import { useEffect, useState } from 'react'

export default function CookieNotice(){
  const [visible, setVisible] = useState(false)
  useEffect(()=>{
    const ok = localStorage.getItem('cookie_ok')
    if(!ok){ const id = setTimeout(()=>setVisible(true), 1200); return () => clearTimeout(id) }
  },[])
  function decide(ok){ setVisible(false); if(ok) localStorage.setItem('cookie_ok','1') }
  if(!visible) return null
  return (
    <div className="cookie" role="dialog" aria-live="polite">
      <div>
        <strong>Cookie</strong>
        <div className="muted">Usiamo cookie tecnici per migliorare l'esperienza. <a href="#" onClick={(e)=>{e.preventDefault(); alert('Mostra pagina informativa cookie')}}>Scopri di più</a>.</div>
      </div>
      <div style={{display:'flex',gap:'.5rem'}}>
        <button className="btn btn-ghost" onClick={()=>decide(true)}>Accetta</button>
        <button className="btn btn-ghost" onClick={()=>decide(false)}>Rifiuta</button>
      </div>
    </div>
  )
}