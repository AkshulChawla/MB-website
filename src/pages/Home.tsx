import Hero from '../components/Hero'
import BlueprintMethod from '../components/BlueprintMethod'
import FeaturedCourses from '../components/FeaturedCourses'
import FreeEducation from '../components/FreeEducation'
import WhyMarketBlueprints from '../components/WhyMarketBlueprints'
import MeetTheFounder from '../components/MeetTheFounder'
import LearningJourney from '../components/LearningJourney'
import FAQ from '../components/FAQ'
import FinalCTA from '../components/FinalCTA'

/** Public homepage. */
export default function Home() {
  return (
    <main id="home">
      <Hero />
      <BlueprintMethod />
      <FeaturedCourses />
      <FreeEducation />
      <WhyMarketBlueprints />
      <MeetTheFounder />
      <LearningJourney />
      <FAQ />
      <FinalCTA />
    </main>
  )
}
