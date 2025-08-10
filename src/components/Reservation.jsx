import { useState } from 'react'
import { BUSINESS } from '../config'
import { whatsappLink } from '../utils/whatsapp'

export default function Reservation(){
  const [form, setForm] = useState({ date:'', time:'', guests:'2', name:'', notes:'', wa:false })
  const [msg, setMsg] = useState('')

  function update(key, value){ setForm(prev => ({...prev, [key]: value})) }

  function onSubmit(e){
    e.preventDefault()
    const { date, time, guests, name, wa } = form
    if(!date || !time || !guests || !name){ return }
    const m = `Grazie ${name}! Richiesta ricevuta per ${guests} persone il ${date} alle ${time}.`
    setMsg(m)
    if(wa){
      const text = `Prenotazione: ${name}, ${guests} persone, ${date} ${time}`
      window.open(whatsappLink(BUSINESS.whatsapp, text),'_blank')
    }
    setForm({ date:'', time:'', guests:'2', name:'', notes:'', wa:false })
  }

  return (
    <section id="reserve" className="reserve">
      <div className="container">
        <h2>Prenota un Tavolo</h2>
        <form className="reserve-form" onSubmit={onSubmit}>
          <div className="field">
            <label htmlFor="date">Data</label>
            <input id="date" type="date" required value={form.date} onChange={e=>update('date', e.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="time">Ora</label>
            <input id="time" type="time" required value={form.time} onChange={e=>update('time', e.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="guests">Persone</label>
            <select id="guests" required value={form.guests} onChange={e=>update('guests', e.target.value)}>
              {[2,3,4,5,6].map(n=> <option key={n} value={n}>{n}</option>)}
            </select>
          </div>
          <div className="field">
            <label htmlFor="name">Nome</label>
            <input id="name" type="text" placeholder="Il tuo nome" required value={form.name} onChange={e=>update('name', e.target.value)} />
          </div>
          <div className="field" style={{gridColumn:'1/-1'}}>
            <label htmlFor="notes">Note / Allergie</label>
            <textarea id="notes" rows="3" placeholder="Scrivi richieste speciali (celiaco, seggiolone, compleanno)" value={form.notes} onChange={e=>update('notes', e.target.value)}></textarea>
            <small>Spunta sotto per conferma WhatsApp.</small>
          </div>
          <div className="actions">
            <label style={{display:'flex',alignItems:'center',gap:'.5rem'}}>
              <input id="wa" type="checkbox" checked={form.wa} onChange={e=>update('wa', e.target.checked)} /> Conferma via WhatsApp
            </label>
            <button className="btn btn-primary" type="submit">Invia richiesta</button>
          </div>
        </form>
        {msg && <div id="reserveMsg" style={{marginTop:10}} role="status" aria-live="polite">{msg}</div>}
      </div>
    </section>
  )
}