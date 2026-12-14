import { EmergencyCtaSection } from "@/components/emergency-cta-section"
import { HeroSection } from "@/components/hero-section.tsx"
import { HowItWorksSection } from "@/components/how-it-works-section"
import { ReviewsSliderSection } from "@/components/reviews-slider-section"
import { ServicesSection } from "@/components/services-section"
import { WhyChooseUsSection } from "@/components/why-choose-us-section"

export default function Page() {
  return (
   <>
      <HeroSection/>
      <ServicesSection />
      <WhyChooseUsSection/>
      <HowItWorksSection/>
      <ReviewsSliderSection/>
      <EmergencyCtaSection/>
    </>
  )
}
