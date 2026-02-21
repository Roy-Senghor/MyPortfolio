
 import AnimSection from './AnimSection'
 import { DATA } from '../data/data'

 export default function Footer() {
   return (
     <footer>
 
        <footer>
          <div className="footer-brand">
            <span className="nav-logo">{DATA.name[0]}{DATA.lastName[0]}.</span>
            <p>{DATA.title}<br />{DATA.location}</p>
          </div>
<div className="footer-links">
  {DATA.footerLinks.map((l, index) => (
    /* On utilise l.label pour le texte et index pour la clé unique */
    <a key={index} href={l.url} target="_blank" rel="noreferrer">
      {l.label}
    </a>
  ))}
</div>
          <div className="footer-contact">
            <p>
              <a href={`mailto:${DATA.email}`}>{DATA.email}</a><br />
              {DATA.location}
            </p>
          </div>
        </footer>
            <AnimSection style={{ marginTop: 40 }}>
                <p className="footer-copy">© {new Date().getFullYear()} {DATA.name} {DATA.lastName}. Tous droits réservés.</p>
            </AnimSection>
        </footer>
    )
}

        
