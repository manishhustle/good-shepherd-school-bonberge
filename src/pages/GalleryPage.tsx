import { PageHeader } from '../components/PageHeader';
import { GallerySection } from '../components/GallerySection';

export function GalleryPage() {
  return (
    <>
      <PageHeader
        kicker="Gallery"
        breadcrumb="Gallery"
        title="School Photo Gallery"
        subtitle="Verified photographs from graduations, educational excursions, and campus life."
      />
      <GallerySection />
    </>
  );
}
