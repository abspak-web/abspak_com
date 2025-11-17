import Hero from './sections/Hero'
import Highlights from './sections/Highlights'
import ServicesStrip from './sections/ServicesStrip'
import JourneySteps from './sections/JourneySteps'
import PartnerNetwork from './sections/PartnerNetwork'
import Testimonials from './sections/Testimonials'
import ContactCTA from '../../sections/ContactCTA'

export default function HomeFeature() {
  return (
    <>
      <Hero />
      <Highlights />
      <ServicesStrip />
      <JourneySteps />
      <PartnerNetwork />
      <Testimonials />
      <ContactCTA />
    </>
  )
}

