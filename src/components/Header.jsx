import { useEffect, useState } from 'react'
import { scrollToId } from '../utils/scrollToId'

export default function Header(){
  const [open, setOpen] = useState(false)
  const links = [
    { href: '#home', label: 'Home' },
    { href: '#menu', label: 'Menu' },
    { href: '#about', label: 'Chi Siamo' },
    { href: '#events', label: 'Eventi' },
    { href: '#gallery', label: 'Galleria' },
    { href: '#contact', label: 'Contatti' },
  ]

  // Lock/unlock body scroll when menu opens
  useEffect(() => {
    const body = document.body
    if (open) { body.style.overflow = 'hidden' } else { body.style.overflow = '' }
    return () => { body.style.overflow = '' }
  }, [open])

  // Close on ESC and when resizing to desktop
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    const onResize = () => { if (window.innerWidth >= 901) setOpen(false) }
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('resize', onResize) }
  }, [])

  const handleNav = (e, id) => {
    e.preventDefault()
    setOpen(false)
    scrollToId(id)
  }

  return (
    <header>
      <div className="container nav">
        <div className="brand">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M7 12h10M9 17h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
          <span>Trattoria <span style={{color:'var(--brand)'}}>Roma</span></span>
          <span className="tag">Dal 1985</span>
        </div>

        <nav aria-label="Primary">
          <ul>
            {links.map(l => (
              <li key={l.href}>
                <a href={l.href} onClick={(e)=>handleNav(e, l.href)}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav-cta">
          <button className="lang" title="Cambia lingua" onClick={()=>alert('Demo lingue — collega qui i testi tradotti')}>IT ▾</button>
          <a href="#reserve" className="btn btn-primary" onClick={(e)=>handleNav(e, '#reserve')}>Prenota un tavolo</a>

          <button
            className="burger"
            aria-label="Apri menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={()=>setOpen(v=>!v)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 7h16M7 12h10M9 17h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>

          <div
            id="mobile-menu"
            className={`mobile-menu ${open ? 'open' : ''}`}
            role="dialog"
            aria-modal="true"
          >
            {links.map(l => (
              <a key={l.href} href={l.href} onClick={(e)=>handleNav(e, l.href)}>{l.label}</a>
            ))}
            <a href="#reserve" onClick={(e)=>handleNav(e, '#reserve')}>Prenota</a>
          </div>
        </div>
      </div>
    </header>
  )
}
