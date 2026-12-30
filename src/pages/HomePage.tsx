import { BookOpen, CalendarDays, Church, GraduationCap, Users } from 'lucide-react';
import { HeroSection } from '../components/HeroSection';
import { SmartImage } from '../components/SmartImage';
import { useRouter } from '../context/RouterContext';
import { useCms } from '../context/CmsContext';
import { IMAGE_PATHS, SCHOOL_INFO } from '../data/schoolData';

const FIVE_PILLARS = [
  {
    number: '01',
    text: 'Nursery 1–3 early childhood classes (ages 3–6)',
    Icon: Users,
  },
  {
    number: '02',
    text: 'Primary 1–6 following the Rwandan National Curriculum (CBC)',
    Icon: BookOpen,
  },
  {
    number: '03',
    text: 'Primary 6 national examination preparation (pioneer cohort: 2006)',
    Icon: GraduationCap,
  },
  {
    number: '04',
    text: 'Structured three-term academic year from September to July',
    Icon: CalendarDays,
  },
  {
    number: '05',
    text: 'Private school founded under Good Shepherd Community Church',
    Icon: Church,
  },
];

interface HomeUpdateItem {
  id: string;
  kind: 'News' | 'Event';
  title: string;
  date: string;
  summary: string;
  image?: string;
  meta: string;
  target: '/news' | '/events';
}

export function HomePage() {
  const { navigate } = useRouter();
  const { cms } = useCms();

  const newsItems: HomeUpdateItem[] = cms.news.map((article) => ({
    id: `news-${article.id}`,
    kind: 'News',
    title: article.title,
    date: article.date,
    summary: article.excerpt,
    image: article.image,
    meta: `${article.category} · ${article.date}`,
    target: '/news',
  }));

  const eventItems: HomeUpdateItem[] = cms.events.map((ev) => ({
    id: `evt-${ev.id}`,
    kind: 'Event',
    title: ev.title,
    date: ev.startDate,
    summary: ev.description,
    meta: `${ev.category} · ${ev.startDate}`,
    target: '/events',
  }));

  const latestUpdates = [...newsItems, ...eventItems]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 3);

  return (
    <>
      {/* Band 1: Vibrant Teal Hero (#11a99d) — exact wagrwanda.org clone */}
      <HeroSection />

      {/* Band 2: White "WHAT WE DO" 5-Column Pillar Row — exact wagrwanda.org clone */}
      <section className="bg-white px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-[1280px]">
          <p className="text-sm font-bold uppercase tracking-[0.06em] text-[#001524]">
            What We Do
          </p>
          <h2 className="mt-4 max-w-3xl font-sans text-[clamp(1.9rem,3.6vw,3.2rem)] font-medium leading-[1.18] tracking-[-0.015em] text-[#006d77]">
            At {SCHOOL_INFO.shortName}, we:
          </h2>

          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {FIVE_PILLARS.map(({ number, text, Icon }) => (
              <div key={number} className="flex flex-col items-center text-center">
                <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-[#ecf5f5] text-[#11a99d]">
                  <Icon className="h-11 w-11" strokeWidth={1.6} aria-hidden="true" />
                </div>
                <p className="mt-5 text-[1rem] leading-[1.55] text-[#001524]">
                  <strong className="font-bold text-[#006d77] tabular-nums">{number} </strong>
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Band 3: Full-Width Panoramic Real Campus Photo — exact wagrwanda.org clone */}
      <section aria-label="Educational excursion photo" className="w-full overflow-hidden bg-[#ecf5f5]">
        <img
          src={IMAGE_PATHS.rbaVisit.primary}
          alt="Good Shepherd School (BonBerge) learners during an RBA educational visit"
          referrerPolicy="no-referrer"
          className="h-[280px] w-full object-cover object-center sm:h-[380px] lg:h-[460px]"
        />
      </section>

      {/* Band 4: Warm Amber Gold (#ffba52) "KEY FACTS" / IMPACT Band — exact wagrwanda.org clone */}
      <section className="bg-[#ffba52] px-5 py-16 text-[#001524] md:px-8 md:py-[85px]">
        <div className="mx-auto max-w-[1280px]">
          <p className="text-sm font-bold uppercase tracking-[0.06em] text-[#001524]">
            Key Facts
          </p>
          <h2 className="mt-5 max-w-[26ch] font-sans text-[clamp(1.85rem,3.4vw,3.35rem)] font-medium leading-[1.28] tracking-[-0.015em] text-[#001524]">
            Opened in <strong className="font-bold tabular-nums">2001/2002</strong> in Remera,
            Kigali, we teach learners from{' '}
            <strong className="font-bold">Nursery 1 to Primary 6</strong> under NESA Code{' '}
            <strong className="font-bold tabular-nums">121302</strong>, with our pioneer Primary 6
            cohort graduating in <strong className="font-bold tabular-nums">2006</strong>.
          </h2>
        </div>
      </section>

      {/* Band 5: White News & Events + About Us Link */}
      <section className="bg-white px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-[1280px]">
          <p className="text-sm font-bold uppercase tracking-[0.06em] text-[#001524]">
            News &amp; Events
          </p>
          <p className="mt-3 max-w-2xl text-[1.05rem] leading-[1.6] text-[#001524]">
            <em>Want to learn more about our founding history?</em> Read more on our{' '}
            <button
              type="button"
              onClick={() => navigate('/about')}
              className="font-medium text-[#006d77] underline hover:no-underline cursor-pointer"
            >
              About Us
            </button>{' '}
            page.
          </p>

          {latestUpdates.length === 0 ? (
            <p className="mt-8 border-t border-[#d4e4e3] pt-8 text-sm text-[#716557]">
              No news or events have been published yet.
            </p>
          ) : (
            <div className="mt-10 grid grid-cols-1 gap-8 border-t border-[#d4e4e3] pt-10 md:grid-cols-3">
              {latestUpdates.map((item) => (
                <article key={item.id} className="flex flex-col">
                  {item.image && (
                    <div className="mb-4 aspect-[16/10] w-full overflow-hidden rounded-[14px] bg-[#ecf5f5]">
                      <SmartImage
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full"
                        imgClassName="h-full w-full object-cover object-top"
                      />
                    </div>
                  )}
                  <p className="text-xs font-medium text-[#716557] tabular-nums">
                    {item.kind} · {item.meta}
                  </p>
                  <h3 className="mt-2 font-sans text-xl font-semibold leading-snug text-[#006d77]">
                    {item.title}
                  </h3>
                  <p className="mt-2 flex-1 text-[15px] leading-relaxed text-[#001524]/85 line-clamp-3">
                    {item.summary}
                  </p>
                  <button
                    type="button"
                    onClick={() => navigate(item.target)}
                    className="mt-4 w-fit text-sm font-medium text-[#006d77] underline hover:no-underline cursor-pointer"
                  >
                    {item.kind === 'News' ? 'Read article' : 'View event'}
                  </button>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Band 6: Deep Teal (#006d77) "GET STARTED" 3-Column Band — exact wagrwanda.org clone */}
      <section className="bg-[#006d77] px-5 py-16 text-white md:px-8 md:py-[76px]">
        <div className="mx-auto max-w-[1280px]">
          <p className="text-sm font-bold uppercase tracking-[0.06em] text-white">
            Get Started
          </p>
          <h2 className="mt-4 max-w-[26ch] font-sans text-[clamp(1.85rem,3.4vw,3.3rem)] font-medium leading-[1.26] tracking-[-0.015em] text-[#a0d6d3]">
            {SCHOOL_INFO.shortName} is a private school serving families in Remera, Kigali.
          </h2>

          <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3">
            <div>
              <h3 className="text-[1.22rem] font-bold text-white">Admissions</h3>
              <p className="mt-2.5 text-[1rem] leading-[1.65] text-white/95">
                Start an online application for Nursery 1 beginners or Rwanda SDMS transfer
                students on our{' '}
                <button
                  type="button"
                  onClick={() => navigate('/admissions')}
                  className="text-white underline hover:text-[#ffba52] hover:no-underline cursor-pointer"
                >
                  Admissions
                </button>{' '}
                page.
              </p>
            </div>

            <div>
              <h3 className="text-[1.22rem] font-bold text-white">Calendar</h3>
              <p className="mt-2.5 text-[1rem] leading-[1.65] text-white/95">
                Check official Term 1, Term 2, and Term 3 windows and scheduled school activities on
                the{' '}
                <button
                  type="button"
                  onClick={() => navigate('/calendar')}
                  className="text-white underline hover:text-[#ffba52] hover:no-underline cursor-pointer"
                >
                  School Calendar
                </button>{' '}
                page.
              </p>
            </div>

            <div>
              <h3 className="text-[1.22rem] font-bold text-white">Visit Campus</h3>
              <p className="mt-2.5 text-[1rem] leading-[1.65] text-white/95">
                Find our Amarembo 1 Village address, map pin, phone, and WhatsApp line on the{' '}
                <button
                  type="button"
                  onClick={() => navigate('/contact')}
                  className="text-white underline hover:text-[#ffba52] hover:no-underline cursor-pointer"
                >
                  Contact Us
                </button>{' '}
                page.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Band 7: Full-Width Closing Real Photo — exact wagrwanda.org clone */}
      <section aria-label="Graduation ceremony photo" className="w-full overflow-hidden bg-[#006d77]">
        <img
          src={IMAGE_PATHS.graduation.primary}
          alt="Good Shepherd School (BonBerge) graduation ceremony procession"
          referrerPolicy="no-referrer"
          className="h-[280px] w-full object-cover object-top sm:h-[380px] lg:h-[460px]"
        />
      </section>
    </>
  );
}
