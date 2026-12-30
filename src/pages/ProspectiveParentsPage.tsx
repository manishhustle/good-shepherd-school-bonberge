import { ArrowRight, Download, MessageCircle, Phone } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import {
  AGE_ELIGIBILITY_TABLE,
  buildTelHref,
  buildWhatsAppUrl,
  DOWNLOADABLE_FORMS,
  ENROLLMENT_STEPS,
  SCHOOL_INFO,
} from '../data/schoolData';
import { useRouter } from '../context/RouterContext';
import { useLanguage } from '../context/LanguageContext';
import { useCms } from '../context/CmsContext';
import { downloadSchoolFormPdf } from '../utils/pdfGenerator';
import { isSafeUrl } from '../utils/security';

const PDF_KEY_BY_FORM: Record<'admission' | 'fees' | 'medical' | 'calendar', keyof typeof EMPTY_PDF_KEYS> = {
  admission: 'admissionPdfUrl',
  fees: 'feesPdfUrl',
  medical: 'medicalPdfUrl',
  calendar: 'calendarPdfUrl',
};

const EMPTY_PDF_KEYS = {
  admissionPdfUrl: '',
  feesPdfUrl: '',
  medicalPdfUrl: '',
  calendarPdfUrl: '',
};

export function ProspectiveParentsPage() {
  const { navigate } = useRouter();
  const { t } = useLanguage();
  const { cms } = useCms();

  const phoneDisplay = cms.contact.phoneDisplay || SCHOOL_INFO.phoneDisplay;
  const whatsappNumber = cms.contact.whatsappNumber || SCHOOL_INFO.whatsappNumber;

  return (
    <>
      <PageHeader
        kicker="Audience Hub · Prospective Parents"
        title="Welcome to Good Shepherd Nursery and Primary School (BonBerge)"
        subtitle="Everything new families need to explore our Nursery (N1–N3) and Primary (P1–P6) programs, check age eligibility, review documents, and schedule a campus tour."
      />

      <section className="py-14 sm:py-20 bg-[#ecf5f5] border-b border-[#d4e4e3]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Quick CTAs */}
          <div className="flex flex-wrap gap-3.5">
            <button
              type="button"
              onClick={() => navigate('/admissions')}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#006d77] px-7 py-3 text-sm font-semibold text-[#ecf5f5] hover:bg-[#005259] cursor-pointer"
            >
              Start Online Application
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href={buildWhatsAppUrl(whatsappNumber, t.whatsapp.floatingGreeting)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1EBE5D]"
            >
              <MessageCircle className="w-4 h-4" />
              {t.contact.whatsappBtn}
            </a>
            <a
              href={buildTelHref(whatsappNumber)}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#006d77]/25 bg-white px-6 py-3 text-sm font-semibold text-[#006d77] hover:bg-[#ecf5f5] tabular-nums"
            >
              <Phone className="w-4 h-4" />
              {t.contact.callBtn} {phoneDisplay}
            </a>
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#cbd5e1] bg-white px-6 py-3 text-sm font-semibold text-[#1e293b] hover:bg-[#ecf5f5] cursor-pointer"
            >
              Book a Campus Tour
            </button>
          </div>

          {/* Age Eligibility & Requirements Table */}
          <div className="rounded-2xl border border-[#d4e4e3] bg-white overflow-hidden">
            <div className="p-6 sm:p-7 border-b border-[#d4e4e3]">
              <h2 className="font-display text-2xl font-semibold text-[#006d77]">
                Age Requirements &amp; Required Documents
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#ecf5f5] text-xs font-semibold text-[#334155]">
                  <tr>
                    <th className="px-6 py-3.5">Division / Class</th>
                    <th className="px-6 py-3.5">Age Range</th>
                    <th className="px-6 py-3.5">Key Requirements</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#d4e4e3]">
                  {AGE_ELIGIBILITY_TABLE.map((row) => (
                    <tr key={row.division}>
                      <td className="px-6 py-4 font-display font-semibold text-[#006d77]">
                        {row.division}
                      </td>
                      <td className="px-6 py-4 tabular-nums text-[#11a99d] font-medium">
                        {row.age}
                      </td>
                      <td className="px-6 py-4 text-[#334155]">{row.requirement}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Enrollment Steps */}
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ENROLLMENT_STEPS.map((s) => (
              <li key={s.step} className="rounded-xl border border-[#d4e4e3] bg-white p-5">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#006d77] text-xs font-semibold text-[#ecf5f5] tabular-nums">
                  {s.step}
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold text-[#006d77]">{s.title}</h3>
                <p className="mt-1 text-sm text-[#334155]">{s.description}</p>
              </li>
            ))}
          </ol>

          {/* Fee & Forms Overview */}
          <div className="rounded-2xl border border-[#d4e4e3] bg-[#ecf5f5]/70 p-6 sm:p-8">
            <h2 className="font-display text-2xl font-semibold text-[#006d77]">
              Fee Overview &amp; Printable Forms
            </h2>
            <p className="mt-2 text-sm text-[#334155] max-w-2xl">
              Tuition is structured across our three academic terms (Sep–Dec, Jan–Apr, Apr–Jul).
              Download the latest printable PDFs below or speak with the Bursar at our Amarembo 1
              office.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {DOWNLOADABLE_FORMS.map((doc) => {
                const uploadedUrl = cms.siteContent.pdfUrls[PDF_KEY_BY_FORM[doc.id]];
                if (uploadedUrl && isSafeUrl(uploadedUrl)) {
                  return (
                    <a
                      key={doc.id}
                      href={uploadedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#006d77]/25 bg-white px-5 py-2 text-xs font-semibold text-[#006d77] hover:bg-[#006d77] hover:text-[#ecf5f5] transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" />
                      {doc.title}
                    </a>
                  );
                }
                return (
                  <button
                    key={doc.id}
                    type="button"
                    onClick={() => downloadSchoolFormPdf(doc.id)}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#006d77]/25 bg-white px-5 py-2 text-xs font-semibold text-[#006d77] hover:bg-[#006d77] hover:text-[#ecf5f5] transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    {doc.title}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
