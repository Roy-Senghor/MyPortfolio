import AnimSection from './AnimSection'
import { DATA } from '../data/data'

export default function Cta() {
  return (
    <section className="cta">
         {/* CTA */}
        <section className="cta">
          <AnimSection>
            <h2 className="section-title">Créons quelque chose<br /><span>d'extraordinaire</span>.</h2>
            <p className="cta-sub">Dis-moi ton projet, je te réponds rapidement.</p>
            <button className="btn-primary" style={{ fontSize: '16px', padding: '16px 40px' }}>
              Commencer par dire bonjour →
            </button>
          </AnimSection>
        </section>
    </section>
  )
}