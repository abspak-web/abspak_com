import IELTSHero from './sections/IELTSHero'
import IELTSForm from './sections/IELTSForm'
import IELTSWhy from './sections/IELTSWhy'
import IELTSWorldwide from './sections/IELTSWorldwide'
import IELTSStart from './sections/IELTSStart'
import IELTSMock from './sections/IELTSMock'
import IELTSCommunity from './sections/IELTSCommunity'
import ContactCTA from '../../sections/ContactCTA'

export default function IELTSFeature() {
  return (
    <>
      <IELTSHero />
      <IELTSForm />
      <IELTSWhy />
      <IELTSWorldwide />
      <IELTSStart />
      <IELTSMock />
      <IELTSCommunity />
      <ContactCTA />
    </>
  )
}



