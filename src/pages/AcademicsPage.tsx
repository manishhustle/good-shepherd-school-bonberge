import { CalendarDays } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { useRouter } from '../context/RouterContext';

const CLASS_AGE_ROWS = [
  { level: 'Nursery 1 (Baby Class)', ageRange: '3–4 yrs' },
  { level: 'Nursery 2 (Middle Class)', ageRange: '4–5 yrs' },
  { level: 'Nursery 3 (Top Class)', ageRange: '5–6 yrs' },
  { level: 'Primary 1', ageRange: '6–7 yrs' },
  { level: 'Primary 2', ageRange: '7–8 yrs' },
  { level: 'Primary 3', ageRange: '8–9 yrs' },
  { level: 'Primary 4', ageRange: '9–10 yrs' },
  { level: 'Primary 5', ageRange: '10–11 yrs' },
  { level: 'Primary 6', ageRange: '11–12 yrs · P6 National Exams' },
];

export function AcademicsPage() {
  const { navigate } = useRouter();

  return (
    <>
      <PageHeader
        kicker="Academics"
        breadcrumb="Academics"
        title="Rwandan National Curriculum"
        subtitle="Nursery 1–3 and Primary 1–6 instruction following Rwanda’s national Competence-Based Curriculum (CBC)."
      />

      <section className="bg-white px-5 py-14 md:px-8 md:py-16">
        <div className="mx-auto max-w-[920px]">
          <p className="max-w-[66ch] text-[1rem] leading-[1.75] text-[#334155]">
            Instruction spans early childhood through upper primary under the Rwandan National
            Curriculum. Learners progress annually from foundational literacy and numeracy in
            Nursery through Primary 6 national examinations.
          </p>

          <div className="mt-9 overflow-hidden rounded-xl border border-[#d4e4e3]">
            <table className="w-full border-collapse text-left">
              <thead className="bg-[#ecf5f5]">
                <tr className="border-b border-[#d4e4e3]">
                  <th
                    scope="col"
                    className="px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.06em] text-[#006d77]"
                  >
                    Class / Level
                  </th>
                  <th
                    scope="col"
                    className="px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.06em] text-[#006d77]"
                  >
                    Age Range
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#d4e4e3] bg-white text-[0.95rem]">
                {CLASS_AGE_ROWS.map((row) => (
                  <tr key={row.level}>
                    <td className="px-5 py-3.5 font-medium text-[#006d77]">{row.level}</td>
                    <td className="px-5 py-3.5 text-[#334155] tabular-nums">{row.ageRange}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-10">
            <button
              type="button"
              onClick={() => navigate('/calendar')}
              className="wag-btn min-h-[46px] px-7 py-2.5 text-sm font-medium cursor-pointer"
            >
              <CalendarDays className="h-4 w-4" aria-hidden="true" />
              View School Calendar
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
