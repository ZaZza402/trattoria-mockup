export default function FloatingCTA(){
  return (
    <div className="fab"><a href="#reserve" className="btn btn-primary" onClick={(e)=>{e.preventDefault(); document.querySelector('#reserve').scrollIntoView({behavior:'smooth'})}}>Prenota</a></div>
  )
}