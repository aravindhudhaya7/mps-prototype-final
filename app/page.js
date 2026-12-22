import HeroSection from '@/components/HeroSection';
import LegacyBanner from '@/components/LegacyBanner';
import AboutSection from '@/components/AboutSection';
import StatsCounter from '@/components/StatsCounter';
import BeyondClassroom from '@/components/BeyondClassroom';
import AcademicWings from '@/components/AcademicWings';
import NewsCarousel from '@/components/NewsCarousel';
import LeadershipSpotlight from '@/components/LeadershipSpotlight';
import TestimonialsSection from '@/components/TestimonialsSection';
import BentoGallery from '@/components/BentoGallery';
import AdmissionsRoadmap from '@/components/AdmissionsRoadmap';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <LegacyBanner />
      <AboutSection />
      <StatsCounter />
      <BeyondClassroom />
      <AcademicWings />
      <NewsCarousel />
      <LeadershipSpotlight />
      <TestimonialsSection />
      <BentoGallery />
      <AdmissionsRoadmap />
    </>
  );
}
