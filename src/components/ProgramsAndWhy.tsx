import { ArrowRight, Check } from 'lucide-react';
import { ACADEMIC_PROGRAMS, WHY_CHOOSE_ITEMS } from '../data/schoolData';

interface ProgramsAndWhyProps {
  onSelectProgramClass: (className: string) => void;
}

export function ProgramsAndWhy({ onSelectProgramClass }: ProgramsAndWhyProps) {
  return (
    <>
      {/* Section 6: Academic Programs */}
      <section id="programs" className="py-16 sm:py-24 bg-[#FAF8F5] border-b border-[#E5DFD3]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-[#B45309]">
                Academic Programs
              </p>
              <h2 className="mt-2 font-serif text-[clamp(1.85rem,3.2vw,2.65rem)] font-semibold leading-tight text-[#1B4332]">
                A continuous pathway from first words to PLE readiness.
              </h2>
            </div>
            <p className="text-sm text-[#57534E] max-w-xs">
              Aligned with the Rwanda Competence-Based Curriculum and Christian character formation.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {ACADEMIC_PROGRAMS.map((program) => (
              <article
                key={program.id}
                className="flex flex-col justify-between rounded-2xl border border-[#E5DFD3] bg-white p-7 sm:p-8 transition-colors duration-200 hover:border-[#1B4332]/40"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-serif text-2xl font-semibold text-[#1B4332]">
                      {program.stage}
                    </h3>
                    <span className="text-xs font-semibold text-[#B45309] whitespace-nowrap shrink-0 tabular-nums">
                      {program.ageRange}
                    </span>
                  </div>
                  <p className="mt-3 text-[15px] leading-[1.68] text-[#57534E]">
                    {program.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-[#E5DFD3] pt-5">
                    {program.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[14px] text-[#1C1917]"
                      >
                        <Check
                          className="w-4 h-4 text-[#1B4332] mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {program.cohortNote && (
                    <p className="mt-5 rounded-lg bg-[#E9F0EC] px-3.5 py-2.5 text-[12.5px] font-medium text-[#1B4332]">
                      {program.cohortNote}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onSelectProgramClass(program.defaultClass)}
                  className="mt-7 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[#1B4332]/25 bg-[#FAF8F5] px-5 py-2.5 text-sm font-semibold text-[#1B4332] hover:bg-[#1B4332] hover:text-[#FAF8F5] transition-colors duration-150 cursor-pointer"
                >
                  Apply for {program.stage.split(' ')[0]}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7: Why Families Choose Good Shepherd */}
      <section className="py-16 sm:py-20 bg-[#1B4332] text-[#FAF8F5]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10 sm:mb-12">
            <p className="text-xs font-semibold tracking-wider text-[#F59E0B]">
              Why Families Choose Us
            </p>
            <h2 className="mt-2 font-serif text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-tight text-[#FAF8F5]">
              Trusted by generations of Kigali parents.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {WHY_CHOOSE_ITEMS.map((item) => (
              <div
                key={item.title}
                className="flex flex-col rounded-2xl border border-[#FAF8F5]/15 bg-[#FAF8F5]/[0.06] p-6"
              >
                <p className="font-serif text-xl font-semibold text-[#F59E0B] tabular-nums">
                  {item.metric}
                </p>
                <h3 className="mt-3 font-serif text-lg font-semibold text-[#FAF8F5]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#FAF8F5]/80">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
