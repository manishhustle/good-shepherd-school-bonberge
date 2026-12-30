import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { IMAGE_PATHS, SCHOOL_INFO } from '../data/schoolData';
import { useLanguage } from '../context/LanguageContext';
import { useRouter } from '../context/RouterContext';
import { useCms } from '../context/CmsContext';

const HERO_SLIDES = [
  { id: 1, src: IMAGE_PATHS.graduation.primary, label: 'Primary 6 Graduation Ceremony' },
  { id: 2, src: IMAGE_PATHS.rbaVisit.primary, label: 'RBA Educational Visit' },
  { id: 3, src: IMAGE_PATHS.graduationParents.primary, label: 'Parents and Graduates' },
  { id: 4, src: IMAGE_PATHS.rbaStudioGroup.primary, label: 'Radio Rwanda Studio Visit' },
  { id: 5, src: IMAGE_PATHS.rbaBroadcastMic.primary, label: 'Media Study Excursion' },
  { id: 6, src: IMAGE_PATHS.studentCelebrationGirl.primary, label: 'School Campus Life' },
  { id: 7, src: IMAGE_PATHS.studentCelebrationBoy.primary, label: 'Learners in Uniform' },
  { id: 8, src: IMAGE_PATHS.leadershipPodium.primary, label: 'School Assembly' },
];

export function HeroSection() {
  const { t, language } = useLanguage();
  const { navigate } = useRouter();
  const { cms } = useCms();
  const [activeIndex, setActiveIndex] = useState(0);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, []);

  const headline =
    language === 'en' && cms.announcements.heroHeadline
      ? cms.announcements.heroHeadline
      : t.hero.headline;
  const intro =
    language === 'en' && cms.announcements.heroIntro
      ? cms.announcements.heroIntro
      : t.hero.intro;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? HERO_SLIDES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === HERO_SLIDES.length - 1 ? 0 : prev + 1));
  };

  const markBroken = (src: string) => {
    setBrokenImages((prev) => ({ ...prev, [src]: true }));
  };

  return (
    <section id="home" className="bg-[#11a99d] px-5 py-12 text-white md:px-8 md:py-16 lg:py-[72px]">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Column (~54% matching wagrwanda.org 52.38%) */}
        <div className="lg:col-span-7">
          <h1 className="font-sans text-[clamp(2.2rem,4.5vw,4rem)] font-medium leading-[1.12] tracking-[-0.02em] text-white text-balance">
            {headline || SCHOOL_INFO.shortName}
          </h1>

          <p className="mt-5 max-w-[52ch] text-[1.12rem] leading-[1.6] text-white/95 md:text-[1.26rem]">
            {intro}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => navigate('/admissions')}
              className="wag-btn min-h-[48px] px-7 py-3 text-[15px] font-medium shadow-sm cursor-pointer"
            >
              {t.nav.applyNow}
            </button>
            <button
              type="button"
              onClick={() => navigate('/academics')}
              className="inline-flex min-h-[48px] items-center justify-center rounded-full border-2 border-white px-7 py-2.5 text-[15px] font-medium text-white transition-colors hover:bg-white hover:text-[#006d77] cursor-pointer"
            >
              {t.hero.explorePrograms}
            </button>
          </div>
        </div>

        {/* Right Column (~42% matching wagrwanda.org rounded 20px photo) */}
        <div className="lg:col-span-5">
          <div className="relative aspect-[5/5.4] w-full overflow-hidden rounded-[20px] bg-[#006d77] shadow-[0_14px_40px_rgba(0,21,36,0.16)]">
            {HERO_SLIDES.map((slide, idx) => (
              <div
                key={slide.id}
                className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                  idx === activeIndex ? 'z-[1] opacity-100' : 'z-0 opacity-0'
                }`}
              >
                {brokenImages[slide.src] ? (
                  <div className="flex h-full w-full items-center justify-center bg-[#006d77] p-8 text-center text-white">
                    <span className="text-lg font-medium">{slide.label}</span>
                  </div>
                ) : (
                  <img
                    src={slide.src}
                    alt={slide.label}
                    referrerPolicy="no-referrer"
                    onError={() => markBroken(slide.src)}
                    className="h-full w-full object-cover object-top"
                  />
                )}
              </div>
            ))}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-28 bg-gradient-to-t from-[#001524]/70 to-transparent"
            />

            <div className="absolute inset-x-4 bottom-4 z-[3] flex items-center justify-between gap-3">
              <p className="text-xs font-medium text-white tabular-nums">
                {activeIndex + 1} / {HERO_SLIDES.length} · {HERO_SLIDES[activeIndex].label}
              </p>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous photo"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#006d77] transition-colors hover:bg-[#ffba52] hover:text-[#4e3e29] cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next photo"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#006d77] transition-colors hover:bg-[#ffba52] hover:text-[#4e3e29] cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
