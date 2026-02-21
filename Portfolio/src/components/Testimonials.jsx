import AnimSection from './AnimSection'
 import { DATA } from '../data/data'

 export default function Testimonials() {
    return (
       
        <section className="testimonials">
          <AnimSection>
            <p className="section-label">Avis Clients</p>
            <h2 className="section-title">Ce qu'ils disent</h2>
            <div className="testi-grid">
              {DATA.testimonials.map((t, i) => (
                <div key={i} className="testi-card">
                  <p className="testi-text">"{t.text}"</p>
                  <div className="testi-author">
                    <div className="testi-avatar">{t.avatar}</div>
                    <div className="testi-name">{t.name}</div>
                  </div>
                </div>
              ))}
            </div>
          </AnimSection>
        </section>
    )
 }