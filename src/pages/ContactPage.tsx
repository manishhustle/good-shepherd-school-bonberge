import { useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { CampusMap, DIRECTIONS_URL } from '../components/ContactAndFooter';
import { SCHOOL_INFO } from '../data/schoolData';
import { useLanguage } from '../context/LanguageContext';
import { useCms } from '../context/CmsContext';
import { sanitizeInput } from '../utils/security';

export function ContactPage() {
  const { t } = useLanguage();
  const { submitInquiry } = useCms();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // Honeypot
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanName = sanitizeInput(name, 160);
    const cleanMessage = sanitizeInput(message, 2000);
    if (!cleanName || !cleanMessage) {
      setError('Please enter your name and message.');
      return;
    }
    setError('');
    await submitInquiry({
      name: cleanName,
      email: sanitizeInput(email, 160),
      phone: sanitizeInput(phone, 40),
      subject: sanitizeInput(subject, 160) || 'General Inquiry',
      message: cleanMessage,
      source: 'contact-page',
      website,
    });
    setSent(true);
    setName('');
    setEmail('');
    setPhone('');
    setSubject('');
    setMessage('');
  };

  return (
    <>
      <PageHeader
        kicker={t.contact.kicker}
        title={t.contact.heading}
        subtitle={t.contact.subtitle}
      />

      <section className="py-14 sm:py-20 bg-[#FAF8F5]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Details + Quick Action Buttons + Map */}
          <div className="lg:col-span-6 space-y-6">
            <div className="rounded-2xl border border-[#E5DFD3] bg-white p-6 sm:p-8 space-y-5">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#D97706] mt-0.5 shrink-0" />
                <div>
                  <h2 className="font-serif text-lg font-semibold text-[#1B4332]">
                    {t.contact.addressTitle}
                  </h2>
                  <p className="mt-1 text-sm text-[#57534E]">{SCHOOL_INFO.fullAddress}</p>
                  <p className="text-xs text-[#57534E] mt-0.5">{SCHOOL_INFO.landmarkNote}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-[#E5DFD3] pt-4">
                <Clock className="w-5 h-5 text-[#D97706] mt-0.5 shrink-0" />
                <div>
                  <h2 className="font-serif text-lg font-semibold text-[#1B4332]">
                    {t.contact.officeHoursTitle}
                  </h2>
                  <p className="mt-0.5 text-sm text-[#57534E] tabular-nums">
                    {SCHOOL_INFO.officeHours}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-[#E5DFD3] pt-4">
                <Mail className="w-5 h-5 text-[#1B4332] mt-0.5 shrink-0" />
                <p className="text-sm text-[#57534E] break-all">{SCHOOL_INFO.email}</p>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={`https://wa.me/${SCHOOL_INFO.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#1B4332] px-5 py-2.5 text-sm font-semibold text-[#FAF8F5] hover:bg-[#143326]"
                >
                  <MessageCircle className="w-4 h-4" />
                  {t.contact.whatsappBtn}
                </a>
                <a
                  href={`tel:+${SCHOOL_INFO.whatsappNumber}`}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#1B4332]/25 bg-[#FAF8F5] px-5 py-2.5 text-sm font-semibold text-[#1B4332] hover:bg-[#E9F0EC]"
                >
                  <Phone className="w-4 h-4" />
                  {t.contact.callBtn}
                </a>
                <a
                  href={DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#D6CFC2] bg-white px-5 py-2.5 text-sm font-semibold text-[#1C1917] hover:bg-[#FAF8F5]"
                >
                  {t.contact.getDirections}
                </a>
              </div>
            </div>

            <CampusMap heightClass="h-[360px]" />
          </div>

          {/* Right: Full Contact Form */}
          <div className="lg:col-span-6 rounded-2xl border border-[#E5DFD3] bg-white p-6 sm:p-8">
            <h2 className="font-serif text-2xl font-semibold text-[#1B4332]">
              {t.contact.formTitle}
            </h2>
            <p className="mt-1.5 text-sm text-[#57534E]">
              Every message is delivered to our staff inbox in the CMS dashboard for follow-up.
            </p>

            {sent ? (
              <div className="mt-6 rounded-xl bg-[#E9F0EC] p-6 text-[#1B4332] space-y-3">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-6 h-6 shrink-0" />
                  <p className="font-serif text-xl font-semibold">Message Received</p>
                </div>
                <p className="text-sm text-[#1B4332]/85">
                  Thank you for contacting Good Shepherd (BonBerge). Our team will reply during
                  office hours.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="text-sm font-semibold underline cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div className="hidden" aria-hidden="true">
                  <input
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="c-name" className="block text-sm font-semibold text-[#1C1917]">
                      {t.contact.yourName} <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="mt-1.5 block w-full min-h-[46px] rounded-xl border border-[#D6CFC2] px-4 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="c-phone" className="block text-sm font-semibold text-[#1C1917]">
                      {t.contact.yourPhone}
                    </label>
                    <input
                      id="c-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="mt-1.5 block w-full min-h-[46px] rounded-xl border border-[#D6CFC2] px-4 py-2.5 text-sm tabular-nums"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="c-email" className="block text-sm font-semibold text-[#1C1917]">
                    {t.contact.yourEmail}
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1.5 block w-full min-h-[46px] rounded-xl border border-[#D6CFC2] px-4 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="c-subject" className="block text-sm font-semibold text-[#1C1917]">
                    {t.contact.subject}
                  </label>
                  <input
                    id="c-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Admissions, fees, campus visit, or general question"
                    className="mt-1.5 block w-full min-h-[46px] rounded-xl border border-[#D6CFC2] px-4 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="c-message" className="block text-sm font-semibold text-[#1C1917]">
                    {t.contact.message} <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    id="c-message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="mt-1.5 block w-full rounded-xl border border-[#D6CFC2] px-4 py-3 text-sm"
                  />
                </div>
                {error && (
                  <p role="alert" className="text-xs font-medium text-red-600">
                    {error}
                  </p>
                )}
                <button
                  type="submit"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#1B4332] px-6 py-3 text-sm font-semibold text-[#FAF8F5] hover:bg-[#143326] cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  {t.contact.sendBtn}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
