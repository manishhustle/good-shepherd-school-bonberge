import { PageHeader } from '../components/PageHeader';
import { AboutAndValues } from '../components/AboutAndValues';
import { DirectorMessage } from '../components/DirectorMessage';
import { HISTORY_TIMELINE, SCHOOL_INFO } from '../data/schoolData';

export function AboutPage() {
  return (
    <>
      <PageHeader
        kicker="About Us · Est. 2001/2002"
        title="Good Shepherd Nursery and Primary School (BonBerge)"
        subtitle={`${SCHOOL_INFO.category}. Located in ${SCHOOL_INFO.fullAddress}.`}
      />

      {/* Founding Heritage Timeline */}
      <section className="py-16 sm:py-20 bg-[#FAF8F5] border-b border-[#E5DFD3]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold tracking-wider text-[#B45309]">Our Heritage</p>
            <h2 className="mt-2 font-serif text-[clamp(1.75rem,3vw,2.5rem)] font-semibold text-[#1B4332]">
              From a mission of mercy to Kigali’s trusted CBC school.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {HISTORY_TIMELINE.map((milestone) => (
              <article
                key={milestone.year}
                className="rounded-2xl border border-[#E5DFD3] bg-white p-7"
              >
                <p className="font-serif text-3xl font-semibold text-[#D97706] tabular-nums">
                  {milestone.year}
                </p>
                <h3 className="mt-3 font-serif text-xl font-semibold text-[#1B4332]">
                  {milestone.title}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#57534E]">
                  {milestone.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <DirectorMessage />
      <AboutAndValues />
    </>
  );
}
