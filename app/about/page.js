import PageHeroHeader from '@/components/PageHeroHeader';
import LegacyBanner from '@/components/LegacyBanner';
import AboutSection from '@/components/AboutSection';
import StatsCounter from '@/components/StatsCounter';
import BeyondClassroom from '@/components/BeyondClassroom';
import LeadershipSpotlight from '@/components/LeadershipSpotlight';
import TestimonialsSection from '@/components/TestimonialsSection';

export const metadata = {
  title: 'About Us',
  description:
    'Discover the philosophy, 15+ years of educational legacy, leadership, and holistic CBSE learning pillars at Mangadu Public School, Chennai.',
};

export default function AboutPage() {
  return (
    <>
      <PageHeroHeader
        eyebrow="About Us"
        title="About Mangadu Public School"
        description="Founded in 2011 in Mangadu, Chennai, nurturing inquisitive minds, ethical values, and resilient character from Pre-KG through Grade XII."
      />
      <LegacyBanner />
      <AboutSection />
      <StatsCounter />
      <BeyondClassroom />
      <LeadershipSpotlight />
      <TestimonialsSection />
    </>
  );
}
