import ServicesHero from './sections/ServicesHero'
import ServiceDetailCard from './sections/ServiceDetailCard'
import serviceDetails from './data/serviceDetails'
import ContactCTA from '../../sections/ContactCTA'

export default function ServicesFeature() {
  const services = [
    serviceDetails.counseling,
    serviceDetails.visa,
    serviceDetails.career,
  ]

  return (
    <>
      <ServicesHero />
      {services.map((service, index) => (
        <ServiceDetailCard key={service.title} service={service} index={index} />
      ))}
      <ContactCTA />
    </>
  )
}

