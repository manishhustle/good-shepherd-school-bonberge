import { Download, FileText } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { AdmissionForm } from '../components/AdmissionForm';
import { DOWNLOADABLE_FORMS } from '../data/schoolData';
import { useLanguage } from '../context/LanguageContext';
import { useRouter } from '../context/RouterContext';
import { useCms } from '../context/CmsContext';
import { downloadSchoolFormPdf } from '../utils/pdfGenerator';
import { isSafeUrl } from '../utils/security';

const PDF_KEY_MAP = {
  admission: 'admissionPdfUrl',
  fees: 'feesPdfUrl',
  medical: 'medicalPdfUrl',
  calendar: 'calendarPdfUrl',
} as const;

export function AdmissionsPage() {
  const { t } = useLanguage();
  const { preselectedClass } = useRouter();
  const { cms } = useCms();

  return (
    <>
      <PageHeader
        kicker="Admissions"
        breadcrumb="Admissions"
        title="Entry Requirements & Online Application"
        subtitle="Submit an application for New Beginners (Nursery 1) or Transfer Students (Nursery 2–Primary 6)."
      />

      {/* Entry Requirements */}
      <section className="border-b border-[#d4e4e3] bg-white px-5 py-12 md:px-8 md:py-14">
        <div className="mx-auto max-w-[1160px]">
          <h2 className="font-display text-2xl font-bold text-[#006d77]">Entry Requirements</h2>

          <div className="mt-6 grid grid-cols-1 divide-y divide-[#d4e4e3] border-t border-[#d4e4e3] md:grid-cols-2 md:divide-x md:divide-y-0">
            <div className="py-6 md:pr-10">
              <h3 className="font-display text-lg font-bold text-[#006d77]">
                New Beginners (Nursery 1)
              </h3>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[#334155]">
                <li>Minimum age: 3 years old</li>
                <li>Clear copy of the child’s Birth Certificate (PDF, JPG, or PNG)</li>
              </ul>
            </div>

            <div className="py-6 md:pl-10">
              <h3 className="font-display text-lg font-bold text-[#006d77]">
                Transfer Students (N2–P6)
              </h3>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[#334155]">
                <li>Rwanda SDMS Student Code</li>
                <li>Previous School Name and Last Grade Completed</li>
                <li>Previous Report Card or Transfer Letter</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Conditional Online Application Form */}
      <section className="border-b border-[#d4e4e3] bg-[#ecf5f5] px-5 py-12 md:px-8 md:py-16">
        <div className="mx-auto max-w-[1160px]">
          <AdmissionForm preselectedClass={preselectedClass} />
        </div>
      </section>

      {/* Downloadable PDFs */}
      <section className="bg-white px-5 py-12 md:px-8 md:py-16">
        <div className="mx-auto max-w-[1160px]">
          <h2 className="font-display text-2xl font-bold text-[#006d77]">Downloadable PDFs</h2>
          <p className="mt-1.5 text-sm text-[#475569]">{t.admissions.downloadsSubtitle}</p>

          <div className="mt-7 divide-y divide-[#d4e4e3] border-y border-[#d4e4e3]">
            {DOWNLOADABLE_FORMS.map((doc) => {
              const uploadedUrl = cms.siteContent.pdfUrls[PDF_KEY_MAP[doc.id]];
              const hasUploaded = Boolean(uploadedUrl && isSafeUrl(uploadedUrl));
              return (
                <div
                  key={doc.id}
                  className="flex flex-col justify-between gap-4 py-5 sm:flex-row sm:items-center"
                >
                  <div className="flex items-start gap-3">
                    <FileText
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#11a99d]"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="text-[15px] font-semibold text-[#006d77]">{doc.title}</h3>
                      <p className="mt-0.5 text-xs text-[#64748b]">
                        {doc.description} · {hasUploaded ? 'Official PDF' : doc.meta}
                      </p>
                    </div>
                  </div>
                  {hasUploaded ? (
                    <a
                      href={uploadedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] w-fit shrink-0 items-center gap-2 rounded-full border border-[#006d77] bg-white px-5 py-2 text-xs font-medium text-[#006d77] transition-colors hover:bg-[#ffba52] hover:border-[#ffba52] hover:text-[#4e3e29]"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      {t.common.downloadPdf}
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => downloadSchoolFormPdf(doc.id)}
                      className="inline-flex min-h-[40px] w-fit shrink-0 items-center gap-2 rounded-full border border-[#006d77] bg-white px-5 py-2 text-xs font-medium text-[#006d77] transition-colors hover:bg-[#ffba52] hover:border-[#ffba52] hover:text-[#4e3e29] cursor-pointer"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      {t.common.downloadPdf}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
