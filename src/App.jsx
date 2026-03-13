import './index.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import PainPoints from './components/PainPoints'
import Solution from './components/Solution'
import SocialProof from './components/SocialProof'
import Program from './components/Program'
import Bonuses from './components/Bonuses'
import Instructor from './components/Instructor'
import Testimonials from './components/Testimonials'
import Pricing from './components/Pricing'
import Guarantee from './components/Guarantee'
import FAQ from './components/FAQ'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-[#050510] overflow-x-hidden">
      <Navbar />
      <Hero />
      <div className="divider-glow" />
      <PainPoints />
      <div className="divider-glow" />
      <Solution />
      <div className="divider-glow" />
      <SocialProof />
      <div className="divider-glow" />
      <Program />
      <div className="divider-glow" />
      <Bonuses />
      <div className="divider-glow" />
      <Instructor />
      <div className="divider-glow" />
      <Testimonials />
      <div className="divider-glow" />
      <Pricing />
      <div className="divider-glow" />
      <Guarantee />
      <div className="divider-glow" />
      <FAQ />
      <div className="divider-glow" />
      <FinalCTA />
      <Footer />
    </div>
  )
}

export default App
