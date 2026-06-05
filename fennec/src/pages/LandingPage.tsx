import HeroSection from '../components/sections/HeroSection.tsx';
import FeaturedPlansSection from '../components/sections/FeaturedPlansSection.tsx';
import HowItWorksSection from '../components/sections/HowItWorksSection.tsx';
import WhyFennecSection from '../components/sections/WhyFennecSection.tsx';
import TestimonialsSection from '../components/sections/TestimonialsSection.tsx';
import TunisiaSection from '../components/sections/TunisiaSection.tsx';
import FAQSection from '../components/sections/FAQSection.tsx';

export default function LandingPage() {
  return (
    <>
      <HeroSection />
      <FeaturedPlansSection />
      <HowItWorksSection />
      <WhyFennecSection />
      <TestimonialsSection />
      <TunisiaSection />
      <FAQSection />
    </>
  );
}
