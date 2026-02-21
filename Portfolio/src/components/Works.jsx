import AnimSection from './AnimSection'
 import { DATA } from '../data/data'
    export default function Works() {
         return (
        <section className="works">
          <AnimSection>
            <div className="works-header">
              <div>
                <p className="section-label">Portfolio</p>
                <h2 className="section-title">Mes Derniers Projets</h2>
              </div>
              <a className="works-explore">Voir tous les projets →</a>
            </div>
            <div className="works-grid">
              {DATA.works.map((w, i) => (
                <div key={i} className="work-card" style={{ background: w.color }}>
                  <div className="work-card-label">{w.label}</div>
                  <div className="work-card-title">{w.description}</div>
                  <div className="work-card-tag">{w.tag}</div>
                  <div className="work-card-deco" />
                </div>
              ))}
            </div>
          </AnimSection>
        </section>
)
    }