import { ArrowRight, BookOpen, Check, GraduationCap, HeartHandshake, ShieldCheck, Sparkles, Users } from 'lucide-react';
import { ACADEMIC_PROGRAMS, WHY_CHOOSE_ITEMS } from '../data/schoolData';

interface ProgramsAndWhyProps {
  onSelectProgramClass: (className: string) => void;
}

const PROGRAM_ICONS = [Sparkles, BookOpen, GraduationCap];
const WHY_ICONS = [ShieldCheck, BookOpen, Users, HeartHandshake];

export function ProgramsAndWhy({ onSelectProgramClass }: ProgramsAndWhyProps) {
  return (
    <>
      {/* Academic Programs 3-Column Cards */}
      <section id="programs" className="bg-white px-5 py-20 md:px-8 md:py-24">
        <div className="mx-auto max-w-[1280px]">
          <div className="text-center">
            <h2 className="font-display text-[2.2rem] font-bold text-[#006d77] md:text-[3rem]">
              Academic Programs
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-[1.08rem] text-[#334155]/85">
              A continuous pathway from Nursery 1 to Primary 6 aligned with the Rwandan National
              Competence-Based Curriculum (CBC).
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {ACADEMIC_PROGRAMS.map((program, idx) => {
              const Icon = PROGRAM_ICONS[idx] ?? BookOpen;
              return (
                <article
                  key={program.id}
                  className="flex h-full flex-col rounded-xl border border-[#d4e4e3] bg-white p-8 shadow-[0_4px_18px_rgba(15,62,85,0.06)] transition-all duration-200 hover:-translate-y-1 hover:border-[#11a99d]/60 hover:shadow-[0_12px_28px_rgba(28,119,183,0.12)]"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#ecf5f5] text-[#11a99d]">
                      <Icon className="h-7 w-7" aria-hidden="true" />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-[0.06em] text-[#11a99d] tabular-nums">
                      {program.ageRange}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-bold text-[#006d77]">
                    {program.stage}
                  </h3>
                  <p className="mt-3 text-[0.98rem] leading-[1.7] text-[#334155]">
                    {program.summary}
                  </p>

                  <ul className="mt-5 flex-1 space-y-2.5 border-t border-[#e8f0f6] pt-5">
                    {program.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#334155]"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#11a99d]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={() => onSelectProgramClass(program.defaultClass)}
                    className="mt-7 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#11a99d] px-5 py-2.5 text-sm font-bold uppercase tracking-[0.04em] text-white transition-colors hover:bg-[#005259] cursor-pointer"
                  >
                    <span>Apply for {program.stage.split(' ')[0]}</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Families Choose Good Shepherd */}
      <section className="bg-[#ecf5f5] px-5 py-20 md:px-8 md:py-24">
        <div className="mx-auto max-w-[1280px]">
          <div className="text-center">
            <h2 className="font-display text-[2.2rem] font-bold text-[#006d77] md:text-[3rem]">
              Why Families Choose Us
            </h2>
            <p className="mt-3 text-[1.08rem] text-[#334155]/85">
              Trusted by families across Nyabisindu, Remera, and Gasabo District since 2001/2002.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_ITEMS.map((item, idx) => {
              const Icon = WHY_ICONS[idx] ?? ShieldCheck;
              return (
                <article
                  key={item.title}
                  className="flex h-full flex-col rounded-xl border border-[#d4e4e3] bg-white p-7 shadow-[0_2px_12px_rgba(15,62,85,0.05)]"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#ecf5f5] text-[#11a99d]">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <p className="mt-4 text-xs font-bold uppercase tracking-[0.08em] text-[#11a99d] tabular-nums">
                    {item.metric}
                  </p>
                  <h3 className="mt-1.5 text-lg font-bold text-[#006d77]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[0.94rem] leading-[1.68] text-[#334155]">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
