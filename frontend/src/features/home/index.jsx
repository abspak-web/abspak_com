import Hero from './sections/Hero'
import Highlights from './sections/Highlights'
import SuccessMetrics from './sections/SuccessMetrics'
import ServicesStrip from './sections/ServicesStrip'
import JourneySteps from './sections/JourneySteps'
import PartnerNetwork from './sections/PartnerNetwork'
import GlobalExpansion from './sections/GlobalExpansion'
import ResourceShowcase from './sections/ResourceShowcase'
import Testimonials from './sections/Testimonials'
import FaqPreview from './sections/FaqPreview'
import ContactCTA from '../../sections/ContactCTA'

export default function HomeFeature() {
  return (
    <>
      <Hero />
      <Highlights />
      <SuccessMetrics />
      <ServicesStrip />
      <JourneySteps />
      <PartnerNetwork />
      <GlobalExpansion />
      <ResourceShowcase />
      <Testimonials />
      <FaqPreview />
      <ContactCTA />
    </>
  )
}

