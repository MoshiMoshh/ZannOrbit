import { HelmetProvider } from 'react-helmet-async'
import { CursorProvider } from './context/CursorContext'
import { useLenis } from './hooks/useLenis'
import { Cursor } from './components/cursor/Cursor'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { OrbitBackground } from './components/layout/OrbitBackground'
import { SEO } from './components/layout/SEO'
import { Hero } from './sections/Hero'
import { About } from './sections/About'
import { Experience } from './sections/Experience'
import { FeaturedProjects } from './sections/FeaturedProjects'
import { Services } from './sections/Services'
import { Testimonials } from './sections/Testimonials'
import { TechStackMarquee } from './sections/TechStackMarquee'
import { Contact } from './sections/Contact'

function App() {
  useLenis();

  return (
    <HelmetProvider>
      <SEO />
      <CursorProvider>
        <Cursor />
        <OrbitBackground />
        <div className="min-h-screen relative">
          <Navbar />
          
          <main>
            <Hero />
            <About />
            <FeaturedProjects />
            <Services />
            <Experience />
            <Testimonials />
            <TechStackMarquee />
            <Contact />
          </main>

          <Footer />
        </div>
      </CursorProvider>
    </HelmetProvider>
  )
}

export default App
