import { Navbar } from './components/layout/Navbar'
import { MobileStickyNav } from './components/layout/MobileStickyNav'
import { Hero } from './components/sections/Hero'
import { TrustBar } from './components/sections/TrustBar'
import { Services } from './components/sections/Services'
import { WhyKB } from './components/sections/WhyKB'
import { Reviews } from './components/sections/Reviews'
import { FAQ } from './components/sections/FAQ'
import { ContactSection } from './components/sections/ContactSection'
import { Footer } from './components/sections/Footer'

function App() {
  return (
    <div className="w-full min-h-screen overflow-x-hidden" style={{ fontFamily: 'Inter, sans-serif' }}>
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <Services />
        <WhyKB />
        <Reviews />
        <FAQ />
        <ContactSection />
      </main>
      <Footer />
      <MobileStickyNav />
    </div>
  )
}

export default App
