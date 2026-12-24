import { useState } from 'react';
import { CheckCircle2, Download, FileText, Send } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { AdmissionForm } from '../components/AdmissionForm';
import { DOWNLOADABLE_FORMS, ENROLLMENT_STEPS } from '../data/schoolData';
import { useLanguage } from '../context/LanguageContext';
import { useRouter } from '../context/RouterContext';
import { useCms } from '../context/CmsContext';
import { downloadSchoolFormPdf } from '../utils/pdfGenerator';
import { sanitizeInput } from '../utils/security';

export function AdmissionsPage() {
  const { t } = useLanguage();
  const { preselectedClass } = useRouter();
  const { submitInquiry, cms } = useCms();

  const [inqName, setInqName] = useState('');
  const [inqPhone, setInqPhone] = useState('');
  const [inqMessage, setInqMessage] = useState('');
  const [inqWebsite, setInqWebsite] = useState(''); // Honeypot
  const [inqError, setInqError] = useState('');
  const [inqDone, setInqDone] = useState(false);

  const handleInquiry = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const name = sanitizeInput(inqName, 160);
    const phone = sanitizeInput(inqPhone, 40);
    const message = sanitizeInput(inqMessage, 1500);
    if (!name || !message) {
      setInqError('Please enter your name and question.');
      return;
    }
    setInqError('');
    await submitInquiry({
      name,
      phone,
      subject: 'Admissions Inquiry / Tour Request',
      message,
      source: 'admissions-page',
      website: inqWebsite,
    });
    setInqDone(true);
    setInqName('');
    setInqPhone('');
    setInqMessage('');
  };

  return (
    <>
      <PageHeader
        kicker={t.admissions.kicker}
        title={t.admissions.heading}
        subtitle={cms.announcements.admissionsStatusNote || t.admissions.subtitle}
      />

      <section className="py-14 sm:py-20 bg-[#FAF8F5] border-b border-[#E5DFD3]">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8 space-y-12">
          {/* 4-Step Strip */}
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ENROLLMENT_STEPS.map((step) => (
              <li key={step.step} className="rounded-xl border border-[#E5DFD3] bg-white p-5">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#1B4332] text-xs font-semibold text-[#FAF8F5] tabular-nums">
                  {step.step}
                </span>
                <h2 className="mt-3 font-serif text-[17px] font-semibold text-[#1B4332]">
                  {step.title}
                </h2>
                <p className="mt-1 text-[13.5px] leading-snug text-[#57534E]">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>

          {/* Main Smart Application Form */}
          <AdmissionForm preselectedClass={preselectedClass} />
        </div>
      </section>

      {/* Downloadable PDF Forms Section */}
      <section className="py-16 bg-[#F2EEE6]/55 border-b border-[#E5DFD3]">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <h2 className="font-serif text-3xl font-semibold text-[#1B4332]">
              {t.admissions.downloadsHeading}
            </h2>
            <p className="mt-2 text-[15px] text-[#57534E]">{t.admissions.downloadsSubtitle}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {DOWNLOADABLE_FORMS.map((doc) => (
              <div
                key={doc.id}
                className="flex flex-col justify-between rounded-2xl border border-[#E5DFD3] bg-white p-6"
              >
                <div>
                  <FileText className="w-7 h-7 text-[#D97706]" strokeWidth={1.6} />
                  <h3 className="mt-4 font-serif text-lg font-semibold text-[#1B4332]">
                    {doc.title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#57534E]">
                    {doc.description}
                  </p>
                  <p className="mt-3 text-xs font-medium text-[#57534E] tabular-nums">{doc.meta}</p>
                </div>
                <button
                  type="button"
                  onClick={() => downloadSchoolFormPdf(doc.id)}
                  className="mt-5 inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full border border-[#1B4332]/25 bg-[#FAF8F5] px-4 py-2 text-xs font-semibold text-[#1B4332] hover:bg-[#1B4332] hover:text-[#FAF8F5] transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  {t.common.downloadPdf}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Online Inquiry Form */}
      <section className="py-16 bg-[#FAF8F5]">
        <div className="mx-auto max-w-[780px] px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-[#E5DFD3] bg-white p-6 sm:p-8">
            <h2 className="font-serif text-2xl font-semibold text-[#1B4332]">
              {t.admissions.inquiryHeading}
            </h2>
            <p className="mt-1.5 text-sm text-[#57534E]">{t.admissions.inquirySubtitle}</p>

            {inqDone ? (
              <div className="mt-5 flex items-start gap-3 rounded-xl bg-[#E9F0EC] p-5 text-sm text-[#1B4332]">
                <CheckCircle2 className="w-5 h-5 mt-0.5 shrink-0" />
                <div>
                  <p className="font-semibold">Inquiry received. Thank you!</p>
                  <p className="mt-0.5 text-[#1B4332]/85">
                    Our Admissions Desk will respond via phone or WhatsApp during office hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => setInqDone(false)}
                    className="mt-3 text-xs font-semibold underline cursor-pointer"
                  >
                    Send another inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleInquiry} noValidate className="mt-6 space-y-4">
                <div className="hidden" aria-hidden="true">
                  <input
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={inqWebsite}
                    onChange={(e) => setInqWebsite(e.target.value)}
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="adm-inq-name" className="block text-sm font-semibold text-[#1C1917]">
                      Your Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="adm-inq-name"
                      type="text"
                      value={inqName}
                      onChange={(e) => setInqName(e.target.value)}
                      placeholder="Parent or guardian name"
                      className="mt-1.5 block w-full min-h-[46px] rounded-xl border border-[#D6CFC2] px-4 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="adm-inq-phone" className="block text-sm font-semibold text-[#1C1917]">
                      Phone / WhatsApp
                    </label>
                    <input
                      id="adm-inq-phone"
                      type="tel"
                      value={inqPhone}
                      onChange={(e) => setInqPhone(e.target.value)}
                      placeholder="+250 7XX XXX XXX"
                      className="mt-1.5 block w-full min-h-[46px] rounded-xl border border-[#D6CFC2] px-4 py-2.5 text-sm tabular-nums"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="adm-inq-msg" className="block text-sm font-semibold text-[#1C1917]">
                    Question or Preferred Tour Date <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    id="adm-inq-msg"
                    rows={3}
                    value={inqMessage}
                    onChange={(e) => setInqMessage(e.target.value)}
                    placeholder="Ask about fees, SDMS transfer steps, or scheduling a campus visit..."
                    className="mt-1.5 block w-full rounded-xl border border-[#D6CFC2] px-4 py-3 text-sm"
                  />
                </div>
                {inqError && (
                  <p role="alert" className="text-xs font-medium text-red-600">
                    {inqError}
                  </p>
                )}
                <button
                  type="submit"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#1B4332] px-7 py-2.5 text-sm font-semibold text-[#FAF8F5] hover:bg-[#143326] cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  Submit Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
