import Nav from './components/Nav'
import Hero from './components/Hero'
import Services from './components/Services'
import Experience from './components/Experience'
import Works from './components/Works'
import Testimonials from './components/Testimonials'
import Cta from './components/Cta'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="portfolio">
      <Nav />
      <Hero />
      <Services />
      <Experience />
      <Works />
      <Testimonials />
      <Cta />
      <Footer />
    </div>
  )
}