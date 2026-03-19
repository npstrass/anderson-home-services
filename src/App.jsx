import Nav from './components/Nav'
import Hero from './components/Hero'
import Services from './components/Services'
import Stats from './components/Stats'
import WhyUs from './components/WhyUs'
import Process from './components/Process'
import Gallery from './components/Gallery'
import Testimonials from './components/Testimonials'
import ServiceArea from './components/ServiceArea'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="bg-bg text-text-primary">
      <Nav />
      <Hero />
      <Services />
      <Stats />
      <WhyUs />
      <Process />
      <Gallery />
      <Testimonials />
      <ServiceArea />
      <Contact />
      <Footer />
    </div>
  )
}
