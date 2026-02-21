import { DATA } from '../data/data'

export default function Nav() {
  return (
    <nav>
      <div className="nav-logo">{DATA.name[0]}{DATA.lastName[0]}.</div>
      <div className="nav-links">
        {["Services", "Expérience", "Projets", "Contact"].map(l => <a key={l}>{l}</a>)}
      </div>
      <button className="nav-cta">Me contacter</button>
    </nav>
  )
}