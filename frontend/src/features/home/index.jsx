import Hero from './sections/Hero'
import ImageCollage from './sections/ImageCollage'
import Highlights from './sections/Highlights'
import SuccessMetrics from './sections/SuccessMetrics'
import ServicesStrip from './sections/ServicesStrip'
import JourneySteps from './sections/JourneySteps'
import UKStudyVisa from './sections/UKStudyVisa'
import VisaSuccessReviews from './sections/VisaSuccessReviews'
import PartnerNetwork from './sections/PartnerNetwork'
import Testimonials from './sections/Testimonials'
import IELTSTestimonials from './sections/IELTSTestimonials'
import FaqPreview from './sections/FaqPreview'
import GuidancePillars from './sections/GuidancePillars'
import CaseShowcase from './sections/CaseShowcase'
import AdvisorConnect from './sections/AdvisorConnect'
import TimelineRoadmap from './sections/TimelineRoadmap'
import MediaSpotlight from './sections/MediaSpotlight'
import NewsletterCTA from './sections/NewsletterCTA'
import UKAdvantage from './sections/UKAdvantage'
import ContactCTA from '../../sections/ContactCTA'

import GoogleReviews from './sections/GoogleReviews'

export default function HomeFeature() {
  return (
    <>
      <section id="hero"><Hero /></section>
      <section id="image-collage"><ImageCollage /></section>
      <section id="highlights"><Highlights /></section>
      <section id="guidance"><GuidancePillars /></section>
      <section id="metrics"><SuccessMetrics /></section>
      <section id="uk-advantage"><UKAdvantage /></section>
      <section id="services"><ServicesStrip /></section>
      <section id="journey"><JourneySteps /></section>
      <section id="uk-study-visa"><UKStudyVisa /></section>
      <section id="timeline"><TimelineRoadmap /></section>
      <section id="visa-success-reviews"><VisaSuccessReviews /></section>
      <section id="universities"><PartnerNetwork /></section>
      <section id="media"><MediaSpotlight /></section>
      <section id="case-studies"><CaseShowcase /></section>
      <section id="testimonials"><Testimonials /></section>
      <section id="ielts-testimonials"><IELTSTestimonials /></section>
      <section id="google-reviews"><GoogleReviews /></section>
      <section id="faq"><FaqPreview /></section>
      <section id="advisors"><AdvisorConnect /></section>
      <section id="newsletter"><NewsletterCTA /></section>
      <section id="contact"><ContactCTA /></section>
    </>
  )
}

