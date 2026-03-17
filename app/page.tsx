import Header from '../components/Header'
import Hero from '../components/Hero'
import Projects from '../components/Projects'
import Audience from '../components/Audience'
import Reviews from '../components/Reviews'
import Community from '../components/Community'
import Learning from '../components/Learning'
import Program from '../components/Program'
import Speakers from '../components/Speakers'
import Pricing from '../components/Pricing'
import FAQ from '../components/FAQ'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <Projects />
      <Audience />
      <Reviews />
      <Community />
      <Learning />
      <Program />
      <Speakers />
      <Pricing />
      <FAQ />
      <Footer />
    </main>
  )
}