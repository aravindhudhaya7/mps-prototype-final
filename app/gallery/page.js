import PageHeroHeader from '@/components/PageHeroHeader';
import BentoGallery from '@/components/BentoGallery';
import NewsCarousel from '@/components/NewsCarousel';

export const metadata = {
  title: 'Gallery & Infrastructure',
  description:
    'Explore smart digital classrooms, AI & composite science labs, library, 50,000+ sq.ft sports arena, and campus events at Mangadu Public School, Chennai.',
};

export default function GalleryPage() {
  return (
    <>
      <PageHeroHeader
        eyebrow="Gallery"
        title="Campus Infrastructure & Highlights"
        description="Purpose-built academic blocks, laboratories, libraries, and sports spaces supporting CBSE learning in Mangadu, Chennai."
      />
      <BentoGallery />
      <NewsCarousel />
    </>
  );
}
