import { useState } from 'react';
import { CheckCircle2, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { CampusMap, DIRECTIONS_URL } from '../components/ContactAndFooter';
import { buildTelHref, buildWhatsAppUrl, SCHOOL_INFO } from '../data/schoolData';
import { useLanguage } from '../context/LanguageContext';
import { useCms } from '../context/CmsContext';
import { sanitizeInput } from '../utils/security';

export function ContactPage() {
  const { t } = useLanguage();
  const { cms, submitInquiry } = useCms();

  const phoneDisplay = cms.contact.phoneDisplay || SCHOOL_INFO.phoneDisplay;
  const whatsappNumber = cms.contact.whatsappNumber || SCHOOL_INFO.whatsappNumber;
  const secondaryPhone = cms.contact.secondaryPhone || '';
  const contactEmail = cms.contact.email || SCHOOL_INFO.email || '';
  const officeHours = cms.contact.officeHours || SCHOOL_INFO.officeHours;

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
        kicker="Contact Us"
        breadcrumb="Contact Us"
        title="Campus Location & General Inquiries"
        subtitle="Amarembo 1 Village, Nyabisindu Cell, Remera Sector, Gasabo District, Kigali."
      />

      <section className="bg-white px-5 py-12 md:px-8 md:py-16">
        <div className="mx-auto grid max-w-[1160px] grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Left: Address, Contact Slots & Interactive Map */}
          <div className="space-y-8 lg:col-span-6">
            <dl className="divide-y divide-[#d4e4e3] border-y border-[#d4e4e3] text-sm">
              <div className="flex items-start gap-3 py-4">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#11a99d]" aria-hidden="true" />
                <div>
                  <dt className="font-semibold text-[#006d77]">Address</dt>
                  <dd className="mt-0.5 text-[#334155]">
                    Amarembo 1 Village, Nyabisindu Cell, Remera Sector, Gasabo District, Kigali
                  </dd>
                  <a
                    href={DIRECTIONS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block text-xs font-semibold text-[#11a99d] underline underline-offset-4 hover:text-[#006d77]"
                  >
                    {t.contact.getDirections}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 py-4">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#11a99d]" aria-hidden="true" />
                <div className="space-y-1 tabular-nums">
                  <dt className="font-semibold text-[#006d77]">Phone / WhatsApp</dt>
                  <dd>
                    {phoneDisplay && whatsappNumber ? (
                      <a
                        href={buildTelHref(whatsappNumber)}
                        className="font-medium text-[#006d77] hover:text-[#11a99d]"
                      >
                        {phoneDisplay}
                      </a>
                    ) : (
                      <span className="italic text-[#64748b]">
                        Official phone pending — editable in Staff CMS
                      </span>
                    )}
                    {secondaryPhone && (
                      <a
                        href={buildTelHref(secondaryPhone)}
                        className="ml-3 text-xs text-[#475569] hover:text-[#006d77]"
                      >
                        {secondaryPhone}
                      </a>
                    )}
                  </dd>
                  {whatsappNumber && (
                    <dd className="pt-1">
                      <a
                        href={buildWhatsAppUrl(whatsappNumber, t.whatsapp.floatingGreeting)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#15803d] hover:underline"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        Message on WhatsApp
                      </a>
                    </dd>
                  )}
                  <dd className="text-xs text-[#64748b]">{officeHours}</dd>
                </div>
              </div>

              <div className="flex items-start gap-3 py-4">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#11a99d]" aria-hidden="true" />
                <div>
                  <dt className="font-semibold text-[#006d77]">Email</dt>
                  <dd className="mt-0.5 break-all text-[#334155]">
                    {contactEmail || (
                      <span className="italic text-[#64748b]">
                        Official email pending — editable in Staff CMS
                      </span>
                    )}
                  </dd>
                </div>
              </div>
            </dl>

            <CampusMap heightClass="h-[340px]" />
          </div>

          {/* Right: General Inquiry Form */}
          <div className="rounded-xl border border-[#d4e4e3] bg-[#ecf5f5] p-6 sm:p-8 lg:col-span-6">
            <h2 className="font-display text-xl font-bold text-[#006d77]">General Inquiry Form</h2>
            <p className="mt-1 text-sm text-[#475569]">
              Send a message to the school office for follow-up during working hours.
            </p>

            {sent ? (
              <div className="mt-6 space-y-3 rounded-lg border border-[#11a99d]/25 bg-white p-5 text-[#006d77]">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#11a99d]" aria-hidden="true" />
                  <p className="font-semibold">Message received</p>
                </div>
                <p className="text-sm text-[#334155]">
                  Thank you for contacting {SCHOOL_INFO.shortName}. Our team will respond during
                  office hours.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="text-xs font-semibold underline cursor-pointer"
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
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="c-name" className="block text-sm font-medium text-[#1e293b]">
                      {t.contact.yourName} <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-[#cbd5e1] bg-white px-3.5 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="c-phone" className="block text-sm font-medium text-[#1e293b]">
                      {t.contact.yourPhone}
                    </label>
                    <input
                      id="c-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-[#cbd5e1] bg-white px-3.5 py-2 text-sm tabular-nums"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="c-email" className="block text-sm font-medium text-[#1e293b]">
                    {t.contact.yourEmail}
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-[#cbd5e1] bg-white px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="c-subject" className="block text-sm font-medium text-[#1e293b]">
                    {t.contact.subject}
                  </label>
                  <input
                    id="c-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Campus visit, fees, or general question"
                    className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-[#cbd5e1] bg-white px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="c-message" className="block text-sm font-medium text-[#1e293b]">
                    {t.contact.message} <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    id="c-message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="mt-1.5 block w-full rounded-lg border border-[#cbd5e1] bg-white px-3.5 py-2.5 text-sm"
                  />
                </div>
                {error && (
                  <p role="alert" className="text-xs font-medium text-red-600">
                    {error}
                  </p>
                )}
                <button
                  type="submit"
                  className="wag-btn min-h-[48px] w-full px-6 py-3 text-sm font-medium cursor-pointer"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
