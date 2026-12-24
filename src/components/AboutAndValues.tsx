import { CheckCircle2 } from 'lucide-react';
import { ABOUT_CHECKLIST, MISSION_VISION_VALUES, SCHOOL_INFO } from '../data/schoolData';

export function AboutAndValues() {
  return (
    <>
      <section className="py-16 sm:py-20 bg-[#F2EEE6]/55 border-b border-[#E5DFD3]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10 sm:mb-12">
            <p className="text-xs font-semibold tracking-wider text-[#B45309]">
              Our Foundation
            </p>
            <h2 className="mt-2 font-serif text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-tight text-[#1B4332]">
              Guided by faith, academic rigor, and shared values.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {MISSION_VISION_VALUES.map((item) => (
              <article
                key={item.title}
                className="flex flex-col rounded-2xl border border-[#E5DFD3] bg-white p-7 sm:p-8"
              >
                <span className="font-serif text-sm font-medium text-[#D97706] tabular-nums">
                  {item.number}.
                </span>
                <h3 className="mt-3 font-serif text-2xl font-semibold text-[#1B4332]">
                  {item.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.7] text-[#57534E]">
                  {item.description}
                </p>
                {item.values && (
                  <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-2 border-t border-[#E5DFD3] pt-5">
                    {item.values.map((val) => (
                      <li
                        key={val}
                        className="flex items-start gap-2 text-[13.5px] font-medium text-[#1C1917]"
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 rounded-full bg-[#D97706] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{val}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="py-16 sm:py-24 bg-[#FAF8F5] border-b border-[#E5DFD3]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-wider text-[#B45309]">
                About BonBerge · Est. {SCHOOL_INFO.foundedYear}
              </p>
              <h2 className="mt-2 font-serif text-[clamp(1.85rem,3.2vw,2.65rem)] font-semibold leading-[1.15] text-[#1B4332]">
                Rooted in compassion, recognized for academic excellence.
              </h2>
              <div className="mt-5 space-y-4 text-[15.5px] sm:text-[16px] leading-[1.75] text-[#57534E] max-w-[60ch]">
                <p>
                  Founded in <strong>{SCHOOL_INFO.foundedYear}</strong> under{' '}
                  <strong>{SCHOOL_INFO.churchAffiliation}</strong> by{' '}
                  <strong>{SCHOOL_INFO.founders}</strong>, Good Shepherd Nursery and Primary School
                  (BonBerge) began with a heartfelt mission to offer free, quality education to
                  orphans and underprivileged children.
                </p>
                <p>
                  Our pioneer Primary 6 candidates sat for Rwanda’s national examinations in{' '}
                  <strong>{SCHOOL_INFO.pioneerExamsYear}</strong>. Today, located in Amarembo 1
                  Village, Nyabisindu Cell, Remera Sector, our private CBC school prepares learners
                  who consistently join top secondary schools including{' '}
                  <strong className="font-semibold text-[#1C1917]">Maranyundo Girls School</strong>{' '}
                  and <strong className="font-semibold text-[#1C1917]">FAWE Girls’ School</strong>.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-5 border-t border-[#E5DFD3] pt-6 max-w-lg">
                <div>
                  <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#1B4332] tabular-nums">
                    2001
                  </p>
                  <p className="mt-1 text-xs leading-snug text-[#57534E]">Founded in Kigali</p>
                </div>
                <div>
                  <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#1B4332] tabular-nums">
                    2006
                  </p>
                  <p className="mt-1 text-xs leading-snug text-[#57534E]">Pioneer PLE cohort</p>
                </div>
                <div>
                  <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#1B4332] tabular-nums">
                    36
                  </p>
                  <p className="mt-1 text-xs leading-snug text-[#57534E]">
                    Latest N3→P1 graduates
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-[#E5DFD3] bg-white p-6 sm:p-8 divide-y divide-[#E5DFD3]">
                {ABOUT_CHECKLIST.map((point) => (
                  <div
                    key={point.title}
                    className="flex items-start gap-4 py-5 first:pt-0 last:pb-0"
                  >
                    <CheckCircle2
                      className="w-5 h-5 text-[#1B4332] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-serif text-lg font-semibold text-[#1B4332]">
                        {point.title}
                      </h3>
                      <p className="mt-1 text-[14.5px] leading-relaxed text-[#57534E]">
                        {point.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
