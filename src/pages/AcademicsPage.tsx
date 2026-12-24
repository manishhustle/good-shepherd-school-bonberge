import { ArrowRight, Check } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { ACADEMIC_PROGRAMS, DAILY_RHYTHM, WHY_CHOOSE_ITEMS } from '../data/schoolData';
import { useRouter } from '../context/RouterContext';

export function AcademicsPage() {
  const { navigate } = useRouter();

  return (
    <>
      <PageHeader
        kicker="Academics · Rwanda CBC"
        title="Competence-Based Curriculum from Nursery 1 to Primary 6"
        subtitle="We deliver the Rwandan National Competence-Based Curriculum (CBC) enriched with bilingual fluency, daily revision, ICT literacy, and Christ-centered moral character."
      />

      <section className="py-16 sm:py-20 bg-[#FAF8F5] border-b border-[#E5DFD3]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-12">
          {ACADEMIC_PROGRAMS.map((division) => (
            <article
              key={division.id}
              className="rounded-2xl border border-[#E5DFD3] bg-white p-7 sm:p-10"
            >
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 border-b border-[#E5DFD3] pb-6">
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold text-[#B45309] tabular-nums">
                    {division.ageRange}
                  </p>
                  <h2 className="mt-1 font-serif text-3xl font-semibold text-[#1B4332]">
                    {division.stage}
                  </h2>
                  <p className="mt-3 text-[15.5px] leading-relaxed text-[#57534E]">
                    {division.summary}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    navigate('/admissions', { preselectedClass: division.defaultClass })
                  }
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#1B4332] px-6 py-2.5 text-sm font-semibold text-[#FAF8F5] hover:bg-[#143326] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Apply for {division.stage.split(' ')[0]}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="mt-7 grid grid-cols-1 md:grid-cols-3 gap-4">
                {division.grades.map((grade) => (
                  <div
                    key={grade.name}
                    className="rounded-xl border border-[#E5DFD3] bg-[#FAF8F5] p-5"
                  >
                    <p className="text-xs font-semibold text-[#B45309] tabular-nums">
                      {grade.age}
                    </p>
                    <h3 className="mt-1 font-serif text-lg font-semibold text-[#1B4332]">
                      {grade.name}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#57534E]">
                      {grade.focus}
                    </p>
                  </div>
                ))}
              </div>

              <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                {division.highlights.map((h) => (
                  <li key={h} className="inline-flex items-center gap-2 text-sm text-[#1C1917]">
                    <Check className="w-4 h-4 text-[#1B4332] shrink-0" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="py-16 bg-[#F2EEE6]/60 border-b border-[#E5DFD3]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-semibold text-[#1B4332] mb-8">
            Daily School Rhythm (7:00 AM – 4:00 PM)
          </h2>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-5">
            {DAILY_RHYTHM.map((slot) => (
              <li key={slot.time} className="border-t-2 border-[#1B4332]/30 pt-4">
                <span className="text-xs font-bold text-[#B45309] tabular-nums">{slot.time}</span>
                <h3 className="mt-1.5 font-serif text-base font-semibold text-[#1B4332]">
                  {slot.title}
                </h3>
                <p className="mt-1 text-xs text-[#57534E]">{slot.note}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-16 bg-[#1B4332] text-[#FAF8F5]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_CHOOSE_ITEMS.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-[#FAF8F5]/15 bg-[#FAF8F5]/[0.06] p-6"
            >
              <p className="font-serif text-xl font-semibold text-[#F59E0B]">{item.metric}</p>
              <h3 className="mt-2 font-serif text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm text-[#FAF8F5]/80">{item.description}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
