import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import SpecialsTicker from './components/SpecialsTicker.jsx'
import About from './components/About.jsx'
import MenuPreview from './components/MenuPreview.jsx'
import Reservation from './components/Reservation.jsx'
import Events from './components/Events.jsx'
import Gallery from './components/Gallery.jsx'
import Reviews from './components/Reviews.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import CookieNotice from './components/CookieNotice.jsx'
import FloatingCTA from './components/FloatingCTA.jsx'

export default function App(){
  return (
    <>
      <Header />
      <main id="home" className="hero">
        <Hero />
        <SpecialsTicker />
      </main>
      <About />
      <MenuPreview />
      <Reservation />
      <Events />
      <Gallery />
      <Reviews />
      <Contact />
      <Footer />
      <FloatingCTA />
      <CookieNotice />
    </>
  )
}