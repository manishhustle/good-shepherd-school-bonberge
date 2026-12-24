import { ArrowRight, Download } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { AGE_ELIGIBILITY_TABLE, DOWNLOADABLE_FORMS, ENROLLMENT_STEPS } from '../data/schoolData';
import { useRouter } from '../context/RouterContext';
import { downloadSchoolFormPdf } from '../utils/pdfGenerator';

export function ProspectiveParentsPage() {
  const { navigate } = useRouter();

  return (
    <>
      <PageHeader
        kicker="Audience Hub · Prospective Parents"
        title="Welcome to Good Shepherd (BonBerge)"
        subtitle="Everything new families need to explore our Nursery (N1–N3) and Primary (P1–P6) programs, check age eligibility, review documents, and schedule a campus tour."
      />

      <section className="py-14 sm:py-20 bg-[#FAF8F5] border-b border-[#E5DFD3]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Quick CTAs */}
          <div className="flex flex-wrap gap-3.5">
            <button
              type="button"
              onClick={() => navigate('/admissions')}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#1B4332] px-7 py-3 text-sm font-semibold text-[#FAF8F5] hover:bg-[#143326] cursor-pointer"
            >
              Start Online Application
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#1B4332]/25 bg-white px-7 py-3 text-sm font-semibold text-[#1B4332] hover:bg-[#F2EEE6] cursor-pointer"
            >
              Book a Campus Tour
            </button>
          </div>

          {/* Age Eligibility & Requirements Table */}
          <div className="rounded-2xl border border-[#E5DFD3] bg-white overflow-hidden">
            <div className="p-6 sm:p-7 border-b border-[#E5DFD3]">
              <h2 className="font-serif text-2xl font-semibold text-[#1B4332]">
                Age Requirements &amp; Required Documents
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#FAF8F5] text-xs font-semibold text-[#57534E]">
                  <tr>
                    <th className="px-6 py-3.5">Division / Class</th>
                    <th className="px-6 py-3.5">Age Range</th>
                    <th className="px-6 py-3.5">Key Requirements</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5DFD3]">
                  {AGE_ELIGIBILITY_TABLE.map((row) => (
                    <tr key={row.division}>
                      <td className="px-6 py-4 font-serif font-semibold text-[#1B4332]">
                        {row.division}
                      </td>
                      <td className="px-6 py-4 tabular-nums text-[#B45309] font-medium">
                        {row.age}
                      </td>
                      <td className="px-6 py-4 text-[#57534E]">{row.requirement}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Enrollment Steps */}
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ENROLLMENT_STEPS.map((s) => (
              <li key={s.step} className="rounded-xl border border-[#E5DFD3] bg-white p-5">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#1B4332] text-xs font-semibold text-[#FAF8F5] tabular-nums">
                  {s.step}
                </span>
                <h3 className="mt-3 font-serif text-lg font-semibold text-[#1B4332]">{s.title}</h3>
                <p className="mt-1 text-sm text-[#57534E]">{s.description}</p>
              </li>
            ))}
          </ol>

          {/* Fee & Forms Overview */}
          <div className="rounded-2xl border border-[#E5DFD3] bg-[#F2EEE6]/70 p-6 sm:p-8">
            <h2 className="font-serif text-2xl font-semibold text-[#1B4332]">
              Fee Overview &amp; Printable Forms
            </h2>
            <p className="mt-2 text-sm text-[#57534E] max-w-2xl">
              Tuition is structured across our three academic terms (Sep–Dec, Jan–Apr, Apr–Jul).
              Download the latest printable PDFs below or speak with the Bursar at our Amarembo 1
              office.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {DOWNLOADABLE_FORMS.map((doc) => (
                <button
                  key={doc.id}
                  type="button"
                  onClick={() => downloadSchoolFormPdf(doc.id)}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#1B4332]/25 bg-white px-5 py-2 text-xs font-semibold text-[#1B4332] hover:bg-[#1B4332] hover:text-[#FAF8F5] transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  {doc.title}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
