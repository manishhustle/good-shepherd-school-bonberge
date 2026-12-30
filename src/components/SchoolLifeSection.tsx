import { ArrowRight } from 'lucide-react';
import { DAILY_RHYTHM } from '../data/schoolData';
import { useCms } from '../context/CmsContext';
import { useRouter } from '../context/RouterContext';

export function SchoolLifeSection() {
  const { cms } = useCms();
  const { navigate } = useRouter();

  const sortedEvents = [...cms.events]
    .sort((a, b) => a.startDate.localeCompare(b.startDate))
    .slice(0, 4);

  const termEvents = cms.events
    .filter((e) => e.category === 'Term Date' || e.category === 'Examination')
    .sort((a, b) => a.startDate.localeCompare(b.startDate));

  return (
    <section id="school-life" className="bg-[#ecf5f5] px-5 py-20 md:px-8 md:py-24">
      <div className="mx-auto max-w-[1280px]">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#11a99d]">
            School Life &amp; Calendar
          </p>
          <h2 className="mt-2 font-display text-[2.2rem] font-bold text-[#006d77] md:text-[2.75rem]">
            Learning beyond the classroom walls.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left: Upcoming Events */}
          <div className="flex flex-col rounded-2xl border border-[#d4e4e3] bg-white p-6 shadow-[0_4px_16px_rgba(15,62,85,0.05)] sm:p-8 lg:col-span-7">
            <div className="flex items-baseline justify-between gap-3">
              <div>
                <h3 className="font-display text-2xl font-bold text-[#006d77]">
                  Upcoming Highlights &amp; Events
                </h3>
                <p className="mt-1 text-sm text-[#64748b]">
                  Synchronized live with the Events page and Academic Calendar.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/events')}
                className="inline-flex items-center gap-1 whitespace-nowrap text-xs font-bold text-[#11a99d] hover:text-[#006d77] cursor-pointer"
              >
                All Events
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 flex-1 divide-y divide-[#e8f0f6]">
              {sortedEvents.map((event) => (
                <div key={event.id} className="py-4 first:pt-0 last:pb-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-display text-[17px] font-bold text-[#006d77]">
                      {event.title}
                    </h4>
                    <span className="text-xs font-semibold text-[#11a99d] tabular-nums">
                      {event.startDate}
                    </span>
                  </div>
                  <p className="mt-1 text-[14px] leading-relaxed text-[#334155]">
                    {event.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: 3-Term Calendar (Sep–Jul) */}
          <div className="flex flex-col rounded-2xl border border-[#d4e4e3] bg-white p-6 shadow-[0_4px_16px_rgba(15,62,85,0.05)] sm:p-8 lg:col-span-5">
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="font-display text-2xl font-bold text-[#006d77]">
                Academic Year (Sep–Jul)
              </h3>
              <button
                type="button"
                onClick={() => navigate('/calendar')}
                className="whitespace-nowrap text-xs font-bold text-[#11a99d] hover:text-[#006d77] cursor-pointer"
              >
                Full Calendar
              </button>
            </div>
            <p className="mt-1 text-sm text-[#64748b]">
              Three-term Rwandan school year including national PLE dates.
            </p>

            <div className="mt-6 flex-1 space-y-3.5">
              {termEvents.slice(0, 4).map((entry) => {
                const d = new Date(entry.startDate + 'T00:00:00');
                const month = Number.isNaN(d.getTime())
                  ? 'TBD'
                  : d.toLocaleDateString('en-US', { month: 'short' }).toUpperCase();
                const day = Number.isNaN(d.getTime())
                  ? '--'
                  : String(d.getDate()).padStart(2, '0');
                return (
                  <div
                    key={entry.id}
                    className={`flex items-start gap-4 rounded-xl border p-4 ${
                      entry.highlight
                        ? 'border-[#11a99d]/40 bg-[#ecf5f5]'
                        : 'border-[#d4e4e3] bg-[#ecf5f5]'
                    }`}
                  >
                    <div
                      className={`flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-lg text-center tabular-nums ${
                        entry.highlight
                          ? 'bg-[#11a99d] text-white'
                          : 'bg-[#006d77] text-white'
                      }`}
                    >
                      <span className="text-[10px] font-semibold tracking-wider leading-none">
                        {month}
                      </span>
                      <span className="mt-0.5 font-display text-lg font-bold leading-none">
                        {day}
                      </span>
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-display text-[15.5px] font-bold leading-snug text-[#006d77]">
                        {entry.title}
                      </h4>
                      <p className="mt-0.5 text-[12.5px] font-semibold text-[#11a99d] tabular-nums">
                        {entry.startDate}
                        {entry.endDate ? ` – ${entry.endDate}` : ''}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Daily School Rhythm */}
        <div className="mt-12 rounded-2xl border border-[#d4e4e3] bg-white p-6 shadow-[0_4px_16px_rgba(15,62,85,0.05)] sm:p-8 lg:p-10">
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#11a99d]">
                Daily School Rhythm
              </p>
              <h3 className="mt-1.5 font-display text-2xl font-bold text-[#006d77] sm:text-[28px]">
                A calm, structured day built for focus and joy.
              </h3>
            </div>
            <p className="text-xs font-semibold text-[#64748b] tabular-nums">
              Monday – Friday · 7:00 AM – 4:00 PM
            </p>
          </div>

          <ol className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-6 lg:gap-4">
            {DAILY_RHYTHM.map((slot, index) => (
              <li
                key={slot.time}
                className="relative flex flex-col border-t-2 border-[#11a99d]/30 pt-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#11a99d] tabular-nums">
                    {slot.time}
                  </span>
                  <span className="text-[11px] font-medium text-[#64748b] tabular-nums">
                    0{index + 1}
                  </span>
                </div>
                <h4 className="mt-2 font-display text-[16px] font-bold leading-snug text-[#006d77]">
                  {slot.title}
                </h4>
                <p className="mt-1 text-[13px] leading-snug text-[#334155]">
                  {slot.note}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
