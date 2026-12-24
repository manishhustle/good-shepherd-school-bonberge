import { ArrowRight, Bell, CalendarDays, Download, UserCircle2 } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { DAILY_RHYTHM } from '../data/schoolData';
import { useCms } from '../context/CmsContext';
import { useRouter } from '../context/RouterContext';
import { downloadSchoolFormPdf } from '../utils/pdfGenerator';

export function CurrentParentsPage() {
  const { cms } = useCms();
  const { navigate } = useRouter();

  const termEvents = cms.events
    .filter((e) => e.category === 'Term Date' || e.category === 'Examination' || e.category === 'Parent Meeting')
    .sort((a, b) => a.startDate.localeCompare(b.startDate));

  return (
    <>
      <PageHeader
        kicker="Audience Hub · Current Parents"
        title="Parent Notices, Circulars & Term Dates"
        subtitle="Stay connected with school announcements, upcoming parent meetings, daily routines, and direct access to the Parent Portal."
      />

      <section className="py-14 sm:py-20 bg-[#FAF8F5]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Portal Quick Banner */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl bg-[#1B4332] p-6 sm:p-8 text-[#FAF8F5]">
            <div className="flex items-start gap-4">
              <UserCircle2 className="w-8 h-8 text-[#F59E0B] shrink-0" />
              <div>
                <h2 className="font-serif text-2xl font-semibold">Access the Parent Portal</h2>
                <p className="mt-1 text-sm text-[#FAF8F5]/80">
                  Check attendance, term reports, circulars, and school updates in one place.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => navigate('/portal')}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#D97706] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#B45309] whitespace-nowrap cursor-pointer"
            >
              Open Portal
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* School Notices & Circulars */}
            <div className="lg:col-span-7 rounded-2xl border border-[#E5DFD3] bg-white p-6 sm:p-8">
              <div className="flex items-center gap-2 mb-6">
                <Bell className="w-5 h-5 text-[#D97706]" />
                <h2 className="font-serif text-2xl font-semibold text-[#1B4332]">
                  Active Notices &amp; Circulars
                </h2>
              </div>
              <div className="divide-y divide-[#E5DFD3]">
                {cms.notices.map((notice) => (
                  <article key={notice.id} className="py-4 first:pt-0 last:pb-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-serif text-lg font-semibold text-[#1C1917]">
                        {notice.title}
                      </h3>
                      <span className="text-xs font-semibold text-[#B45309] tabular-nums">
                        {notice.audience} · {notice.date}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-[#57534E] leading-relaxed">{notice.summary}</p>
                  </article>
                ))}
              </div>
            </div>

            {/* Key Term Dates */}
            <div className="lg:col-span-5 rounded-2xl border border-[#E5DFD3] bg-white p-6 sm:p-8">
              <div className="flex items-center justify-between gap-2 mb-6">
                <div className="flex items-center gap-2">
                  <CalendarDays className="w-5 h-5 text-[#D97706]" />
                  <h2 className="font-serif text-2xl font-semibold text-[#1B4332]">Key Dates</h2>
                </div>
                <button
                  type="button"
                  onClick={() => downloadSchoolFormPdf('calendar')}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#1B4332] underline cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  PDF
                </button>
              </div>
              <div className="space-y-3">
                {termEvents.map((ev) => (
                  <div key={ev.id} className="rounded-xl bg-[#FAF8F5] border border-[#E5DFD3] p-4">
                    <p className="text-xs font-bold text-[#B45309] tabular-nums">
                      {ev.startDate}
                      {ev.endDate ? ` – ${ev.endDate}` : ''}
                    </p>
                    <p className="mt-0.5 font-serif text-base font-semibold text-[#1B4332]">
                      {ev.title}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Daily Rhythm Quick Reference */}
          <div className="rounded-2xl border border-[#E5DFD3] bg-[#F2EEE6]/60 p-6 sm:p-8">
            <h2 className="font-serif text-xl font-semibold text-[#1B4332] mb-5">
              Daily Arrival &amp; Pick-Up Schedule
            </h2>
            <ol className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {DAILY_RHYTHM.map((slot) => (
                <li key={slot.time}>
                  <p className="text-xs font-bold text-[#B45309] tabular-nums">{slot.time}</p>
                  <p className="mt-1 text-sm font-semibold text-[#1B4332]">{slot.title}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </>
  );
}
