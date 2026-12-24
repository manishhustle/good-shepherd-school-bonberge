import { HeroSection } from '../components/HeroSection';
import { AboutAndValues } from '../components/AboutAndValues';
import { DirectorMessage } from '../components/DirectorMessage';
import { ProgramsAndWhy } from '../components/ProgramsAndWhy';
import { SchoolLifeSection } from '../components/SchoolLifeSection';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { GallerySection } from '../components/GallerySection';
import { ContactSection } from '../components/ContactAndFooter';
import { AdmissionForm } from '../components/AdmissionForm';
import { useRouter } from '../context/RouterContext';
import { useLanguage } from '../context/LanguageContext';

export function HomePage() {
  const { navigate, preselectedClass } = useRouter();
  const { t } = useLanguage();

  return (
    <>
      <HeroSection />
      <AboutAndValues />
      <DirectorMessage />
      <ProgramsAndWhy
        onSelectProgramClass={(cls) => navigate('/admissions', { preselectedClass: cls })}
      />
      <SchoolLifeSection />
      <TestimonialsSection />

      {/* Embedded Quick Admissions Section on Home */}
      <section id="admissions" className="py-16 sm:py-24 bg-[#FAF8F5] border-b border-[#E5DFD3]">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-[#B45309]">
                {t.admissions.kicker}
              </p>
              <h2 className="mt-2 font-serif text-[clamp(1.85rem,3.2vw,2.65rem)] font-semibold leading-tight text-[#1B4332]">
                {t.admissions.heading}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/admissions')}
              className="text-sm font-semibold text-[#1B4332] underline hover:text-[#B45309] cursor-pointer self-start"
            >
              Download PDF forms &amp; view full guide
            </button>
          </div>
          <AdmissionForm preselectedClass={preselectedClass} />
        </div>
      </section>

      <GallerySection />
      <ContactSection />
    </>
  );
}
