import { useState } from 'react'
import { DATA } from '../data/data'
import AnimSection from './AnimSection'

export default function Experience() {
  const [activeExp, setActiveExp] = useState(0)
  const dotTop = `${activeExp * (100 / DATA.experiences.length) + 100 / DATA.experiences.length / 2}%`

  return (
    <section className="experience">
      <AnimSection>
        
        {/* EXPERIENCE */}
        <section className="experience">
          <AnimSection>
            <p className="section-label">Parcours</p>
            <h2 className="section-title">Mon Expérience</h2>
            <div className="divider" />
            <div className="exp-grid">
              <div className="exp-timeline">
                {DATA.experiences.map((e, i) => (
                  <div key={i} className="exp-left-item" onClick={() => setActiveExp(i)}>
                    <div className="exp-company" style={{ color: activeExp === i ? 'var(--accent)' : '' }}>{e.company}, {e.location}</div>
                    <div className="exp-period">{e.period}</div>
                  </div>
                ))}
              </div>
              <div className="exp-line">
                <div className="exp-dot" style={{ top: dotTop }} />
              </div>
              <div className="exp-right">
                {DATA.experiences.map((e, i) => (
                  <div key={i} className={`exp-right-item${activeExp === i ? ' active' : ''}`}>
                    <div className="exp-role">{e.role}</div>
                    <div className="exp-desc">{e.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </AnimSection>
        </section>
      </AnimSection>
    </section>
  )
}