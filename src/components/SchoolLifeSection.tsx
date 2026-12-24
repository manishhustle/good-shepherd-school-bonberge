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
    <section id="school-life" className="py-16 sm:py-24 bg-[#FAF8F5] border-b border-[#E5DFD3]">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-xs font-semibold tracking-wider text-[#B45309]">
            School Life &amp; Calendar
          </p>
          <h2 className="mt-2 font-serif text-[clamp(1.85rem,3.2vw,2.65rem)] font-semibold leading-tight text-[#1B4332]">
            Learning beyond the classroom walls.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left: Upcoming Events (Synced with /events & /admin) */}
          <div className="lg:col-span-7 flex flex-col rounded-2xl border border-[#E5DFD3] bg-white p-6 sm:p-8">
            <div className="flex items-baseline justify-between gap-3">
              <div>
                <h3 className="font-serif text-2xl font-semibold text-[#1B4332]">
                  Upcoming Highlights &amp; Events
                </h3>
                <p className="mt-1 text-sm text-[#57534E]">
                  Synchronized live with the Events page and Academic Calendar.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/events')}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#1B4332] hover:text-[#B45309] whitespace-nowrap cursor-pointer"
              >
                All Events
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="mt-6 divide-y divide-[#E5DFD3] flex-1">
              {sortedEvents.map((event) => (
                <div key={event.id} className="py-4 first:pt-0 last:pb-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-serif text-[17px] font-semibold text-[#1C1917]">
                      {event.title}
                    </h4>
                    <span className="text-xs font-medium text-[#B45309] tabular-nums">
                      {event.startDate}
                    </span>
                  </div>
                  <p className="mt-1 text-[14px] leading-relaxed text-[#57534E]">
                    {event.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: 3-Term Calendar (Sep–Jul) */}
          <div className="lg:col-span-5 flex flex-col rounded-2xl border border-[#E5DFD3] bg-white p-6 sm:p-8">
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="font-serif text-2xl font-semibold text-[#1B4332]">
                Academic Year (Sep–Jul)
              </h3>
              <button
                type="button"
                onClick={() => navigate('/calendar')}
                className="text-xs font-semibold text-[#1B4332] hover:text-[#B45309] whitespace-nowrap cursor-pointer"
              >
                Full Calendar
              </button>
            </div>
            <p className="mt-1 text-sm text-[#57534E]">
              Three-term Rwandan school year including national PLE dates.
            </p>

            <div className="mt-6 space-y-3.5 flex-1">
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
                        ? 'border-[#D97706]/45 bg-[#FEF3C7]/45'
                        : 'border-[#E5DFD3] bg-[#FAF8F5]'
                    }`}
                  >
                    <div
                      className={`flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-lg text-center tabular-nums ${
                        entry.highlight
                          ? 'bg-[#D97706] text-white'
                          : 'bg-[#1B4332] text-[#FAF8F5]'
                      }`}
                    >
                      <span className="text-[10px] font-semibold tracking-wider leading-none">
                        {month}
                      </span>
                      <span className="mt-0.5 font-serif text-lg font-semibold leading-none">
                        {day}
                      </span>
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-serif text-[15.5px] font-semibold text-[#1B4332] leading-snug">
                        {entry.title}
                      </h4>
                      <p className="mt-0.5 text-[12.5px] font-semibold text-[#B45309] tabular-nums">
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
        <div className="mt-14 sm:mt-16 rounded-2xl border border-[#E5DFD3] bg-[#F2EEE6]/70 p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#B45309]">
                Daily School Rhythm
              </p>
              <h3 className="mt-1.5 font-serif text-2xl sm:text-[28px] font-semibold text-[#1B4332]">
                A calm, structured day built for focus and joy.
              </h3>
            </div>
            <p className="text-xs font-medium text-[#57534E] tabular-nums">
              Monday – Friday · 7:00 AM – 4:00 PM
            </p>
          </div>

          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-5 lg:gap-4">
            {DAILY_RHYTHM.map((slot, index) => (
              <li
                key={slot.time}
                className="relative flex flex-col border-t-2 border-[#1B4332]/25 pt-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#B45309] tabular-nums">
                    {slot.time}
                  </span>
                  <span className="text-[11px] font-medium text-[#57534E]/75 tabular-nums">
                    0{index + 1}
                  </span>
                </div>
                <h4 className="mt-2 font-serif text-[16px] font-semibold text-[#1B4332] leading-snug">
                  {slot.title}
                </h4>
                <p className="mt-1 text-[13px] leading-snug text-[#57534E]">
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
