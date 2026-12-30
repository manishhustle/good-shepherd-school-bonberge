import { Download } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { useCms } from '../context/CmsContext';
import { downloadSchoolFormPdf } from '../utils/pdfGenerator';
import { isSafeUrl } from '../utils/security';

const TERMS: { key: 'Term 1' | 'Term 2' | 'Term 3'; label: string; range: string }[] = [
  { key: 'Term 1', label: 'Term 1', range: 'Sept – Dec' },
  { key: 'Term 2', label: 'Term 2', range: 'Jan – Apr' },
  { key: 'Term 3', label: 'Term 3', range: 'Apr – July' },
];

export function CalendarPage() {
  const { cms } = useCms();
  const uploadedCalendarUrl = cms.siteContent.pdfUrls.calendarPdfUrl;
  const hasUploadedCalendar = Boolean(uploadedCalendarUrl && isSafeUrl(uploadedCalendarUrl));

  return (
    <>
      <PageHeader
        kicker="School Calendar"
        breadcrumb="School Calendar"
        title="2026–2027 Academic Year"
        subtitle="Term 1 (Sept–Dec), Term 2 (Jan–Apr), and Term 3 (Apr–July) schedule and school events."
      />

      <section className="bg-white px-5 py-12 md:px-8 md:py-16">
        <div className="mx-auto max-w-[1160px] space-y-10">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#d4e4e3] pb-6">
            <p className="text-sm text-[#475569]">
              Official term dates and events published by school administration.
            </p>
            {hasUploadedCalendar ? (
              <a
                href={uploadedCalendarUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="wag-btn min-h-[44px] px-6 py-2.5 text-sm font-medium"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Calendar PDF
              </a>
            ) : (
              <button
                type="button"
                onClick={() => downloadSchoolFormPdf('calendar')}
                className="wag-btn min-h-[44px] px-6 py-2.5 text-sm font-medium cursor-pointer"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Calendar PDF
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {TERMS.map((term) => {
              const items = cms.events
                .filter((e) => e.term === term.key)
                .sort((a, b) => a.startDate.localeCompare(b.startDate));
              return (
                <section key={term.key} className="space-y-4">
                  <div className="border-b border-[#006d77] pb-2.5">
                    <h2 className="font-display text-xl font-bold text-[#006d77]">{term.label}</h2>
                    <p className="text-xs font-medium text-[#11a99d]">{term.range}</p>
                  </div>

                  {items.length === 0 ? (
                    <p className="py-2 text-sm text-[#64748b]">
                      Dates for this term will be published by school administration.
                    </p>
                  ) : (
                    <ul className="divide-y divide-[#d4e4e3]">
                      {items.map((ev) => (
                        <li key={ev.id} className="py-4">
                          <p className="text-xs font-medium text-[#64748b] tabular-nums">
                            {ev.startDate}
                            {ev.endDate ? ` – ${ev.endDate}` : ''}
                            {ev.category ? ` · ${ev.category}` : ''}
                          </p>
                          <h3 className="mt-1 text-[15px] font-semibold text-[#006d77]">
                            {ev.title}
                          </h3>
                          {ev.description && (
                            <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                              {ev.description}
                            </p>
                          )}
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
