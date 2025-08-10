export function whatsappLink(number, text){
  const clean = (number || '').replace(/\D/g,'')
  const t = encodeURIComponent(text || '')
  return `https://wa.me/${clean}${t ? `?text=${t}` : ''}`
}