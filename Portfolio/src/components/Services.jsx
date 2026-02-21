 import AnimSection from './AnimSection'
 import { DATA } from '../data/data'

 export default function(){

    return(
        <section className="services">
          <AnimSection>
            <div className="services-grid">
              <div>
                <p className="section-label">Ce que je fais</p>
                <h2 className="section-title">Comment puis-je aider ?</h2>
                <div className="divider" />
                <div className="services-list">
                  {DATA.services.map((s, i) => (
                    <div className="service-card" key={i}>
                      <div className="service-icon">{s.icon}</div>
                      <div className="service-info">
                        <h3>{s.label}</h3>
                        <span>{s.count}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="services-content">
                <p>{DATA.about}</p>
                <div className="stats-row">
                  {DATA.stats.map((s, i) => (
                    <div className="stat-item" key={i}>
                      <div className="stat-val">{s.value}</div>
                      <div className="stat-label">{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </AnimSection>
        </section>
    )
 }
 
 

