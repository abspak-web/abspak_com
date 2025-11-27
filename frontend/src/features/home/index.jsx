import Hero from './sections/Hero'
import Highlights from './sections/Highlights'
import SuccessMetrics from './sections/SuccessMetrics'
import ServicesStrip from './sections/ServicesStrip'
import JourneySteps from './sections/JourneySteps'
import PartnerNetwork from './sections/PartnerNetwork'
import ResourceShowcase from './sections/ResourceShowcase'
import Testimonials from './sections/Testimonials'
import IELTSTestimonials from './sections/IELTSTestimonials'
import FaqPreview from './sections/FaqPreview'
import GuidancePillars from './sections/GuidancePillars'
import CaseShowcase from './sections/CaseShowcase'
import AdvisorConnect from './sections/AdvisorConnect'
import QuickLinksBar from './sections/QuickLinksBar'
import TimelineRoadmap from './sections/TimelineRoadmap'
import MediaSpotlight from './sections/MediaSpotlight'
import NewsletterCTA from './sections/NewsletterCTA'
import UKAdvantage from './sections/UKAdvantage'
import ContactCTA from '../../sections/ContactCTA'

export default function HomeFeature() {
  return (
    <>
      <Hero />
      <QuickLinksBar />
      <Highlights />
      <GuidancePillars />
      <SuccessMetrics />
      <UKAdvantage />
      <ServicesStrip />
      <JourneySteps />
      <TimelineRoadmap />
      <PartnerNetwork />
      <MediaSpotlight />
      <CaseShowcase />
      <ResourceShowcase />
      <Testimonials />
      <IELTSTestimonials />
      <FaqPreview />
      <AdvisorConnect />
      <NewsletterCTA />
      <ContactCTA />
    </>
  )
}

