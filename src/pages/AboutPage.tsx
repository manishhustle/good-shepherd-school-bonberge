import { PageHeader } from '../components/PageHeader';
import { FoundersSection, HeadteacherCard } from '../components/DirectorMessage';
import { AboutAndValues } from '../components/AboutAndValues';
import { SCHOOL_INFO } from '../data/schoolData';

export function AboutPage() {
  return (
    <>
      <PageHeader
        kicker="About Us"
        breadcrumb="About Us"
        title={SCHOOL_INFO.name}
        subtitle="Institutional history, official statements, and current school leadership."
      />

      {/* (a) Founding Story (2001/2002–2006) */}
      <FoundersSection />

      {/* (b) Mission, Vision & Core Values (CMS-editable placeholders) */}
      <AboutAndValues />

      {/* (c) Current Headteacher Leadership Card */}
      <HeadteacherCard />
    </>
  );
}
