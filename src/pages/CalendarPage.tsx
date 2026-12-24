import { Download } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { useCms } from '../context/CmsContext';
import { downloadSchoolFormPdf } from '../utils/pdfGenerator';

const TERMS: { key: 'Term 1' | 'Term 2' | 'Term 3'; label: string; range: string }[] = [
  { key: 'Term 1', label: 'Term 1', range: 'September – December' },
  { key: 'Term 2', label: 'Term 2', range: 'January – April' },
  { key: 'Term 3', label: 'Term 3', range: 'April – July' },
];

export function CalendarPage() {
  const { cms } = useCms();

  return (
    <>
      <PageHeader
        kicker="Academic Calendar"
        title="Three-Term Academic Year (September – July)"
        subtitle="Term dates, examinations, educational excursions, and celebrations are kept automatically synchronized with the Events page."
      />

      <section className="py-14 sm:py-20 bg-[#FAF8F5]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-[#57534E]">
              2026–2027 School Year · Good Shepherd Nursery and Primary School (BonBerge)
            </p>
            <button
              type="button"
              onClick={() => downloadSchoolFormPdf('calendar')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#1B4332] px-6 py-2.5 text-sm font-semibold text-[#FAF8F5] hover:bg-[#143326] cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Download Calendar PDF
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            {TERMS.map((term) => {
              const items = cms.events
                .filter((e) => e.term === term.key)
                .sort((a, b) => a.startDate.localeCompare(b.startDate));
              return (
                <section
                  key={term.key}
                  className="rounded-2xl border border-[#E5DFD3] bg-white p-6 sm:p-7"
                >
                  <div className="border-b border-[#E5DFD3] pb-4">
                    <h2 className="font-serif text-2xl font-semibold text-[#1B4332]">
                      {term.label}
                    </h2>
                    <p className="text-xs font-semibold text-[#B45309] mt-0.5">{term.range}</p>
                  </div>

                  <div className="mt-5 space-y-4">
                    {items.length === 0 ? (
                      <p className="text-sm text-[#57534E]">
                        Dates for this term will be published by school administration.
                      </p>
                    ) : (
                      items.map((ev) => (
                        <div
                          key={ev.id}
                          className={`rounded-xl border p-4 ${
                            ev.highlight
                              ? 'border-[#D97706]/50 bg-[#FEF3C7]/40'
                              : 'border-[#E5DFD3] bg-[#FAF8F5]'
                          }`}
                        >
                          <p className="text-xs font-bold text-[#B45309] tabular-nums">
                            {ev.startDate}
                            {ev.endDate ? ` – ${ev.endDate}` : ''}
                          </p>
                          <h3 className="mt-1 font-serif text-[16px] font-semibold text-[#1B4332]">
                            {ev.title}
                          </h3>
                          <p className="mt-1 text-xs text-[#57534E]">{ev.description}</p>
                        </div>
                      ))
                    )}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
