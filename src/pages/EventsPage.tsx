import { useState } from 'react';
import { CalendarDays, MapPin } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { useCms } from '../context/CmsContext';
import { useRouter } from '../context/RouterContext';

const EVENT_CATS = ['All', 'Term Date', 'Examination', 'Excursion', 'Celebration', 'Parent Meeting'] as const;

export function EventsPage() {
  const { cms } = useCms();
  const { navigate } = useRouter();
  const [filter, setFilter] = useState<(typeof EVENT_CATS)[number]>('All');

  const events = [...cms.events]
    .filter((e) => filter === 'All' || e.category === filter)
    .sort((a, b) => a.startDate.localeCompare(b.startDate));

  return (
    <>
      <PageHeader
        kicker="Events"
        breadcrumb="Events"
        title="School Events"
        subtitle="Scheduled school activities synchronized with the School Calendar."
      />

      <section className="py-14 sm:py-20 bg-[#ecf5f5]">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[#d4e4e3] bg-white p-1">
              {EVENT_CATS.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`min-h-[36px] rounded-lg px-3.5 py-1.5 text-[12.5px] font-semibold cursor-pointer ${
                    filter === cat
                      ? 'bg-[#006d77] text-[#ecf5f5]'
                      : 'text-[#334155] hover:bg-[#ecf5f5]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => navigate('/calendar')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#006d77] underline hover:text-[#11a99d] cursor-pointer"
            >
              <CalendarDays className="w-4 h-4" />
              View Term Calendar
            </button>
          </div>

          {events.length === 0 ? (
            <div className="rounded-2xl border border-[#d4e4e3] bg-white p-10 text-center text-sm text-[#334155]">
              No events scheduled in this category yet. Official updates published in the Staff CMS
              will appear here automatically.
            </div>
          ) : (
            <div className="space-y-4">
              {events.map((ev) => (
                <article
                  key={ev.id}
                  className={`flex flex-col sm:flex-row sm:items-start gap-5 rounded-2xl border p-6 ${
                    ev.highlight
                      ? 'border-[#11a99d]/50 bg-[#ecf5f5]/35'
                      : 'border-[#d4e4e3] bg-white'
                  }`}
                >
                  <div className="sm:w-44 shrink-0">
                    <p className="font-display text-lg font-semibold text-[#006d77] tabular-nums">
                      {ev.startDate}
                    </p>
                    {ev.endDate && (
                      <p className="text-xs text-[#334155] tabular-nums">to {ev.endDate}</p>
                    )}
                    {ev.eventTime && (
                      <p className="text-xs text-[#334155] tabular-nums">{ev.eventTime}</p>
                    )}
                    <p className="mt-1 text-xs font-semibold text-[#11a99d]">
                      {ev.term} · {ev.category}
                    </p>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h2 className="font-display text-xl font-semibold text-[#006d77]">
                      {ev.title}
                    </h2>
                    <p className="mt-1.5 text-[14.5px] leading-relaxed text-[#334155]">
                      {ev.description}
                    </p>
                    <p className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#334155]">
                      <MapPin className="w-3.5 h-3.5 text-[#11a99d]" />
                      {ev.location}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
