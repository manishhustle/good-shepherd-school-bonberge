import { ArrowRight, MapPin } from 'lucide-react';
import { HERO_STATS, IMAGE_PATHS, SCHOOL_INFO } from '../data/schoolData';
import { SmartImage } from './SmartImage';
import { useLanguage } from '../context/LanguageContext';
import { useRouter } from '../context/RouterContext';
import { useCms } from '../context/CmsContext';

export function HeroSection() {
  const { t, language } = useLanguage();
  const { navigate } = useRouter();
  const { cms } = useCms();

  const headline =
    language === 'en' && cms.announcements.heroHeadline
      ? cms.announcements.heroHeadline
      : t.hero.headline;
  const intro =
    language === 'en' && cms.announcements.heroIntro
      ? cms.announcements.heroIntro
      : t.hero.intro;

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#FAF8F5] pt-8 pb-16 sm:pt-12 sm:pb-20 lg:pt-16 lg:pb-24 border-b border-[#E5DFD3]"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#E5DFD3] bg-white px-3.5 py-1.5 text-xs font-medium text-[#1B4332]">
              <MapPin className="w-3.5 h-3.5 text-[#D97706] shrink-0" aria-hidden="true" />
              <span className="tabular-nums">
                Amarembo 1, Nyabisindu · Kigali{' '}
                <span aria-hidden="true" className="mx-1 text-[#C8C0B2]">|</span> Est.{' '}
                {SCHOOL_INFO.foundedYear}
              </span>
            </div>

            <h1 className="mt-6 font-serif text-[clamp(2.35rem,4.5vw,3.85rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-[#1B4332]">
              {headline}
            </h1>

            <p className="mt-5 max-w-[54ch] text-[16px] sm:text-[17px] leading-[1.7] text-[#57534E]">
              {intro}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => navigate('/admissions')}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#1B4332] px-7 py-3 text-sm font-semibold text-[#FAF8F5] hover:bg-[#143326] transition-colors whitespace-nowrap cursor-pointer"
              >
                {t.hero.startAdmission}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => navigate('/academics')}
                className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-[#1B4332]/25 bg-white px-7 py-3 text-sm font-semibold text-[#1B4332] hover:bg-[#F2EEE6] transition-colors whitespace-nowrap cursor-pointer"
              >
                {t.hero.explorePrograms}
              </button>
            </div>

            <dl className="mt-10 grid grid-cols-3 gap-4 sm:gap-6 border-t border-[#E5DFD3] pt-7">
              {HERO_STATS.map((stat, idx) => (
                <div key={stat.label}>
                  <dt className="font-serif text-[26px] sm:text-[32px] font-semibold tracking-tight text-[#1B4332] tabular-nums leading-none">
                    {stat.value}
                  </dt>
                  <dd className="mt-2 text-xs sm:text-[13px] font-medium text-[#57534E]">
                    {idx === 0
                      ? t.hero.statLearners
                      : idx === 1
                      ? t.hero.statPassRate
                      : t.hero.statFullPath}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="relative flex flex-1 flex-col rounded-2xl border border-[#E5DFD3] bg-white p-3.5 sm:p-4 shadow-[0_12px_36px_rgba(27,67,50,0.06)]">
              <div className="relative flex-1 min-h-[300px] sm:min-h-[380px] rounded-xl overflow-hidden">
                <SmartImage
                  src={IMAGE_PATHS.graduation.primary}
                  alt="Good Shepherd Nursery and Primary School (BonBerge) graduates in blue and cream gowns"
                  className="h-full w-full"
                  imgClassName="h-full w-full object-cover object-top"
                  fallbackTitle="End-of-Year Graduation"
                  fallbackSubtitle="385+ Learners Celebrated"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#10281E]/85 via-[#10281E]/35 to-transparent" />
                <div className="absolute inset-x-3.5 bottom-3.5 sm:inset-x-4 sm:bottom-4 rounded-xl bg-[#FAF8F5]/95 backdrop-blur-sm px-4 py-3 border border-[#E5DFD3]/80">
                  <p className="font-serif italic text-[13.5px] sm:text-[14px] leading-snug text-[#1C1917]">
                    “Our children speak English fluently and joined Maranyundo and FAWE at the top of their classes.”
                  </p>
                  <p className="mt-1 text-[11.5px] font-medium text-[#57534E]">
                    Kayitesi Christine · Parent of 4
                  </p>
                </div>
              </div>

              <div className="mt-3.5 grid grid-cols-3 gap-2 text-center">
                <div className="rounded-lg bg-[#FAF8F5] border border-[#E5DFD3]/80 px-2.5 py-2.5">
                  <p className="text-[12px] sm:text-[13px] font-semibold text-[#1B4332] whitespace-nowrap">
                    Nursery 1–3
                  </p>
                  <p className="text-[11px] text-[#57534E] tabular-nums">Ages 3–6</p>
                </div>
                <div className="rounded-lg bg-[#FAF8F5] border border-[#E5DFD3]/80 px-2.5 py-2.5">
                  <p className="text-[12px] sm:text-[13px] font-semibold text-[#1B4332] whitespace-nowrap">
                    Primary P1–P6
                  </p>
                  <p className="text-[11px] text-[#57534E] tabular-nums">Ages 6–12</p>
                </div>
                <div className="rounded-lg bg-[#FAF8F5] border border-[#E5DFD3]/80 px-2.5 py-2.5">
                  <p className="text-[12px] sm:text-[13px] font-semibold text-[#1B4332] whitespace-nowrap">
                    CBC Track
                  </p>
                  <p className="text-[11px] text-[#57534E] tabular-nums">Sep – Jul</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
