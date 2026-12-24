import { PageHeader } from '../components/PageHeader';
import { GallerySection } from '../components/GallerySection';

export function GalleryPage() {
  return (
    <>
      <PageHeader
        kicker="Photo Albums"
        title="Campus Moments & School Life Gallery"
        subtitle="Explore Graduation ceremonies, Radio Rwanda (RBA) and Senate excursions, bilingual classroom learning, and everyday joy at BonBerge."
      />
      <GallerySection />
    </>
  );
}
