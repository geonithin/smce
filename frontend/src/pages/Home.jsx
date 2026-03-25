import Hero from '../components/Hero'
import CampusLogin from '../components/CampusLogin'
import VisionMission from '../components/VisionMission'
import Features from '../components/Features'
import PlacementPartners from '../components/PlacementPartners'
import Testimonials from '../components/Testimonials'
import Gallery from '../components/Gallery'
import Contact from '../components/Contact'

const Home = () => {
  return (
    <div className="w-full">
      <Hero />
      <CampusLogin />
      <VisionMission />
      <Features />
      <PlacementPartners />
      <Testimonials />
      <Gallery />
      <Contact />
    </div>
  )
}

export default Home
