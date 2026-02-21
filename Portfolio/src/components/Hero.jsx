import { DATA } from '../data/data'

export default function Hero() {
  const initials = DATA.name.charAt(0) + DATA.lastName.charAt(0)
  return (
    <section className="hero">
 {/* HERO */}
        <section className="hero">
          <div className="hero-left">
            <p className="hero-greeting">Bienvenue sur mon portfolio</p>
            <h1 className="hero-name">Hey, je suis<br />{DATA.name}<br />{DATA.lastName}</h1>
            <p className="hero-tagline">{DATA.tagline}</p>
            <div className="hero-btns">
              <button className="btn-primary">Voir mes projets</button>
              <button className="btn-secondary">Me contacter</button>
            </div>
          </div>
          <div className="hero-right">
            <div className="hero-exp">
              <span className="num">{DATA.yearsExperience}</span>
              <span className="label">Années<br />d'expérience</span>
            </div>
            <div className="hero-avatar-wrap">
              {DATA.avatar
                ? <img src={DATA.avatar} alt={DATA.name} />
                : <span className="hero-avatar-initials">{initials}</span>}
            </div>
            <div className="hero-badge">
              <div className="badge-dot" />
              <div className="badge-text">
                <strong>{DATA.title}</strong>
                {DATA.email}
              </div>
            </div>
          </div>
        </section>    </section>
  )
}