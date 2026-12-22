import PageHeroHeader from '@/components/PageHeroHeader';
import AcademicWings from '@/components/AcademicWings';
import BeyondClassroom from '@/components/BeyondClassroom';
import NewsCarousel from '@/components/NewsCarousel';

export const metadata = {
  title: 'Academics',
  description:
    'Explore CBSE academic wings at Mangadu Public School from Kindergarten (Pre-KG – UKG) and Primary & Middle (Grades I – VIII) to Senior Secondary (Grades IX – XII).',
};

export default function AcademicsPage() {
  return (
    <>
      <PageHeroHeader
        eyebrow="Academics"
        title="CBSE Academic Wings (Pre-KG to XII)"
        description="Balancing scholastic depth with STEM innovation, cultural heritage, and compassionate mentorship across every stage of schooling."
      />
      <AcademicWings />
      <BeyondClassroom />
      <NewsCarousel />
    </>
  );
}
