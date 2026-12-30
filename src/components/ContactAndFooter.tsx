import { useState } from 'react';
import {
  APIProvider,
  APILoadingStatus,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
} from '@vis.gl/react-google-maps';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import { buildTelHref, buildWhatsAppUrl, SCHOOL_INFO } from '../data/schoolData';
import { SchoolCrest } from './SchoolCrest';
import { useLanguage } from '../context/LanguageContext';
import { useRouter } from '../context/RouterContext';
import { useCms } from '../context/CmsContext';
import { isSafeUrl, sanitizeInput } from '../utils/security';

const MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
const CAMPUS_POSITION = SCHOOL_INFO.coordinates;
export const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${CAMPUS_POSITION.lat},${CAMPUS_POSITION.lng}`;

function CampusMarker() {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [open, setOpen] = useState(true);

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={CAMPUS_POSITION}
        title={SCHOOL_INFO.name}
        onClick={() => setOpen((prev) => !prev)}
      >
        <Pin
          background="#006d77"
          borderColor="#11a99d"
          glyphColor="#ecf5f5"
          scale={1.15}
        />
      </AdvancedMarker>
      {open && marker && (
        <InfoWindow anchor={marker} maxWidth={270} onCloseClick={() => setOpen(false)}>
          <div className="p-1 font-sans text-[#1e293b]">
            <p className="font-display text-[14px] font-bold leading-snug text-[#006d77]">
              {SCHOOL_INFO.name}
            </p>
            <p className="mt-1 text-[12px] leading-snug text-[#334155]">
              {SCHOOL_INFO.fullAddress}
            </p>
            <p className="mt-1 text-[11px] font-semibold text-[#11a99d] tabular-nums">
              NESA Code: {SCHOOL_INFO.nesaCode}
            </p>
            <a
              href={DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1 text-[12px] font-semibold text-[#006d77] underline hover:text-[#11a99d]"
            >
              Get directions
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

function InteractiveCampusMapInner() {
  const status = useApiLoadingStatus();

  if (status === APILoadingStatus.AUTH_FAILURE || status === APILoadingStatus.FAILED) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-[#ecf5f5] p-8 text-center">
        <MapPin className="mb-3 h-10 w-10 text-[#11a99d]" strokeWidth={1.6} />
        <p className="font-display text-xl font-bold text-[#006d77]">{SCHOOL_INFO.name}</p>
        <p className="mt-1.5 max-w-sm text-sm text-[#334155]">
          {SCHOOL_INFO.fullAddress} ({SCHOOL_INFO.landmarkNote})
        </p>
        <a
          href={DIRECTIONS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#11a99d] px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#005259]"
        >
          <Navigation className="h-4 w-4" aria-hidden="true" />
          Open in Google Maps
        </a>
      </div>
    );
  }

  return (
    <GoogleMap
      mapId="DEMO_MAP_ID"
      defaultCenter={CAMPUS_POSITION}
      defaultZoom={15}
      gestureHandling="cooperative"
      mapTypeControl={false}
      streetViewControl={false}
      fullscreenControl={true}
      internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
      className="h-full w-full"
    >
      <CampusMarker />
    </GoogleMap>
  );
}

export function CampusMap({ heightClass = 'h-[360px] sm:h-[420px]' }: { heightClass?: string }) {
  if (!MAPS_API_KEY) {
    return (
      <div
        className={`flex ${heightClass} w-full flex-col items-center justify-center rounded-2xl border border-[#d4e4e3] bg-[#ecf5f5] p-8 text-center`}
      >
        <MapPin className="mb-3 h-10 w-10 text-[#11a99d]" strokeWidth={1.6} />
        <p className="font-display text-xl font-bold text-[#006d77]">{SCHOOL_INFO.name}</p>
        <p className="mt-1.5 max-w-sm text-sm text-[#334155]">
          {SCHOOL_INFO.fullAddress} · {SCHOOL_INFO.landmarkNote}
        </p>
        <a
          href={DIRECTIONS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#11a99d] px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#005259]"
        >
          <Navigation className="h-4 w-4" aria-hidden="true" />
          Open in Google Maps
        </a>
      </div>
    );
  }

  return (
    <div
      className={`${heightClass} w-full overflow-hidden rounded-2xl border border-[#d4e4e3] bg-[#e2e8f0] shadow-[0_4px_18px_rgba(15,62,85,0.06)]`}
    >
      <APIProvider apiKey={MAPS_API_KEY} language="en" region="RW" libraries={['marker']}>
        <InteractiveCampusMapInner />
      </APIProvider>
    </div>
  );
}

export function ContactSection() {
  const { t } = useLanguage();
  const { cms, submitInquiry } = useCms();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');
  const [error, setError] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const phoneDisplay = cms.contact.phoneDisplay || SCHOOL_INFO.phoneDisplay || '';
  const whatsappNumber = cms.contact.whatsappNumber || SCHOOL_INFO.whatsappNumber || '';
  const secondaryPhone = cms.contact.secondaryPhone || '';
  const contactEmail = cms.contact.email || SCHOOL_INFO.email || '';
  const officeHours = cms.contact.officeHours || SCHOOL_INFO.officeHours;

  const handleInquirySubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanName = sanitizeInput(name, 160);
    const cleanPhone = sanitizeInput(phone, 40);
    const cleanMessage = sanitizeInput(message, 2000);
    if (!cleanName || !cleanMessage) {
      setError('Please enter your name and your question before sending.');
      return;
    }
    setError('');
    await submitInquiry({
      name: cleanName,
      phone: cleanPhone,
      message: cleanMessage,
      subject: 'Home Quick Inquiry',
      source: 'home-contact',
      website,
    });
    const text = [
      `*Quick Inquiry — ${SCHOOL_INFO.name}*`,
      `Name: ${cleanName}`,
      ...(cleanPhone ? [`Phone / WhatsApp: ${cleanPhone}`] : []),
      '',
      cleanMessage,
    ].join('\n');
    setSubmittedUrl(buildWhatsAppUrl(whatsappNumber, text));
  };

  return (
    <section id="contact" className="bg-white px-5 py-20 md:px-8 md:py-24">
      <div className="mx-auto max-w-[1280px]">
        <div className="mb-12 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#11a99d]">
            {t.contact.kicker}
          </p>
          <h2 className="mt-2 font-display text-[2.2rem] font-bold text-[#006d77] md:text-[2.75rem]">
            {t.contact.heading}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-[1.02rem] leading-relaxed text-[#334155]/85">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <CampusMap />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-[#d4e4e3] bg-[#ecf5f5] p-5 shadow-[0_4px_16px_rgba(15,62,85,0.04)]">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ecf5f5] text-[#11a99d]">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-[16px] font-bold text-[#006d77]">
                      {t.contact.addressTitle}
                    </h3>
                    <p className="mt-1 text-[13.5px] leading-relaxed text-[#334155]">
                      {SCHOOL_INFO.fullAddress}
                    </p>
                    <a
                      href={DIRECTIONS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-bold text-[#11a99d] hover:text-[#006d77]"
                    >
                      {t.contact.getDirections}
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="space-y-3 rounded-xl border border-[#d4e4e3] bg-[#ecf5f5] p-5 shadow-[0_4px_16px_rgba(15,62,85,0.04)]">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ecf5f5] text-[#11a99d]">
                    <Clock className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-[16px] font-bold text-[#006d77]">
                      {t.contact.officeHoursTitle}
                    </h3>
                    <p className="mt-0.5 text-[13.5px] text-[#334155] tabular-nums">
                      {officeHours}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 border-t border-[#d4e4e3] pt-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#11a99d]" aria-hidden="true" />
                  <div className="space-y-0.5 text-[13px] tabular-nums">
                    {phoneDisplay && whatsappNumber ? (
                      <a
                        href={buildTelHref(whatsappNumber)}
                        className="block font-bold text-[#006d77] hover:text-[#11a99d]"
                      >
                        {phoneDisplay}
                      </a>
                    ) : (
                      <p className="text-[#334155]">Official phone pending — editable in Staff CMS</p>
                    )}
                    {secondaryPhone && (
                      <a
                        href={buildTelHref(secondaryPhone)}
                        className="block text-[#334155] hover:text-[#11a99d]"
                      >
                        {secondaryPhone}
                      </a>
                    )}
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#11a99d]" aria-hidden="true" />
                  <p className="break-all text-[13px] text-[#334155]">
                    {contactEmail || 'Official email pending — editable in Staff CMS'}
                  </p>
                </div>
                {whatsappNumber && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    <a
                      href={buildWhatsAppUrl(whatsappNumber, t.whatsapp.floatingGreeting)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[#25D366] px-4 py-1.5 text-xs font-bold text-white transition-colors hover:bg-[#1EBE5D]"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      {t.contact.whatsappBtn}
                    </a>
                    <a
                      href={buildTelHref(whatsappNumber)}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#d4e4e3] bg-white px-4 py-1.5 text-xs font-bold text-[#006d77] transition-colors hover:border-[#11a99d] hover:text-[#11a99d]"
                    >
                      <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                      {t.contact.callBtn}
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[#d4e4e3] bg-[#ecf5f5] p-7 shadow-[0_4px_16px_rgba(15,62,85,0.05)] md:p-9 lg:col-span-5">
            <h3 className="font-display text-2xl font-bold text-[#006d77]">
              {t.contact.formTitle}
            </h3>
            <p className="mt-2 text-sm text-[#334155]">
              Have a question about fees, uniforms, SDMS transfers, or booking a campus tour?
            </p>

            {submittedUrl ? (
              <div className="mt-6 space-y-4 rounded-xl border border-[#11a99d]/30 bg-white p-6 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#ecf5f5] text-[#11a99d]">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-display text-lg font-bold text-[#006d77]">
                    Inquiry Saved
                  </p>
                  <p className="mt-1 text-sm text-[#334155]">
                    Our Admissions Desk has received your message. You can also send it instantly
                    on WhatsApp.
                  </p>
                </div>
                <div className="flex flex-wrap justify-center gap-3">
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#11a99d] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#005259]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    {t.contact.whatsappBtn}
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedUrl(null);
                      setName('');
                      setPhone('');
                      setMessage('');
                    }}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#d4e4e3] bg-white px-5 py-2.5 text-sm font-semibold text-[#006d77] hover:bg-[#ecf5f5] cursor-pointer"
                  >
                    New Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleInquirySubmit} noValidate className="mt-6 space-y-4">
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="home-website">Website</label>
                  <input
                    id="home-website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </div>
                <div>
                  <label htmlFor="inquiry-name" className="mb-1.5 block text-sm font-semibold text-[#006d77]">
                    {t.contact.yourName} <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Parent or guardian name"
                    className="h-12 w-full rounded-xl border border-[#d4e4e3] bg-white px-4 text-sm text-[#1e293b] focus:border-[#11a99d] focus:outline-none focus:ring-2 focus:ring-[#11a99d]/20"
                  />
                </div>
                <div>
                  <label htmlFor="inquiry-phone" className="mb-1.5 block text-sm font-semibold text-[#006d77]">
                    {t.contact.yourPhone}
                  </label>
                  <input
                    id="inquiry-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+250 7XX XXX XXX"
                    className="h-12 w-full rounded-xl border border-[#d4e4e3] bg-white px-4 text-sm text-[#1e293b] tabular-nums focus:border-[#11a99d] focus:outline-none focus:ring-2 focus:ring-[#11a99d]/20"
                  />
                </div>
                <div>
                  <label htmlFor="inquiry-message" className="mb-1.5 block text-sm font-semibold text-[#006d77]">
                    {t.contact.message} <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    id="inquiry-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Ask about admissions, fees, or campus visits..."
                    className="w-full resize-y rounded-xl border border-[#d4e4e3] bg-white px-4 py-3 text-sm text-[#1e293b] focus:border-[#11a99d] focus:outline-none focus:ring-2 focus:ring-[#11a99d]/20"
                  />
                </div>
                {error && (
                  <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-medium text-red-700">
                    {error}
                  </p>
                )}
                <button
                  type="submit"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#11a99d] px-7 py-3 text-sm font-bold uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#005259] cursor-pointer"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  {t.contact.sendBtn}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const { t } = useLanguage();
  const { navigate } = useRouter();
  const { cms } = useCms();

  const phoneDisplay = cms.contact.phoneDisplay || SCHOOL_INFO.phoneDisplay || '';
  const whatsappNumber = cms.contact.whatsappNumber || SCHOOL_INFO.whatsappNumber || '';
  const contactEmail = cms.contact.email || SCHOOL_INFO.email || '';
  const logoUrl = cms.siteContent.logoUrl;
  const hasLogo = Boolean(logoUrl && isSafeUrl(logoUrl));

  return (
    <footer className="bg-[#11a99d] text-white">
      <div className="mx-auto max-w-[1280px] px-5 py-14 md:px-8 md:py-[70px]">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
          {/* Column 1: School Name, Crest & NESA Code */}
          <div className="space-y-3 md:col-span-5">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="flex items-center gap-3 text-left cursor-pointer"
            >
              {hasLogo ? (
                <img
                  src={logoUrl}
                  alt={SCHOOL_INFO.shortName}
                  className="h-11 w-11 shrink-0 rounded-lg bg-white object-contain p-1"
                />
              ) : (
                <SchoolCrest className="h-11 w-10 shrink-0" variant="inverted" />
              )}
              <span className="font-sans text-[17px] font-bold leading-snug text-white">
                {SCHOOL_INFO.shortName}
              </span>
            </button>
            <p className="text-sm font-medium text-white/95 tabular-nums">
              NESA Code: {SCHOOL_INFO.nesaCode}
            </p>
          </div>

          {/* Column 2: Quick Navigation Links */}
          <div className="md:col-span-3">
            <h3 className="font-sans text-xs font-bold uppercase tracking-[0.08em] text-white">
              Quick Links
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-[14px] text-white/95 md:grid-cols-1">
              {(
                [
                  [t.nav.home, '/'],
                  [t.nav.about, '/about'],
                  [t.nav.academics, '/academics'],
                  [t.nav.admissions, '/admissions'],
                  [t.nav.calendar, '/calendar'],
                  [t.nav.contact, '/contact'],
                  [t.footer.privacyPolicy, '/privacy'],
                ] as const
              ).map(([label, path]) => (
                <li key={path}>
                  <button
                    type="button"
                    onClick={() => navigate(path)}
                    className="underline decoration-white/50 underline-offset-4 transition-colors hover:text-[#ffba52] hover:no-underline cursor-pointer"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Remera / Nyabisindu Location & Contact */}
          <div className="space-y-3 text-[14px] text-white/95 md:col-span-4">
            <h3 className="font-sans text-xs font-bold uppercase tracking-[0.08em] text-white">
              Location &amp; Contact
            </h3>
            <p className="leading-relaxed">
              Amarembo 1 Village, Nyabisindu Cell, Remera Sector, Gasabo District, Kigali
            </p>
            <div className="space-y-1.5 pt-1">
              {phoneDisplay && whatsappNumber && (
                <a
                  href={buildTelHref(whatsappNumber)}
                  className="block font-semibold text-white hover:text-[#ffba52] tabular-nums"
                >
                  {phoneDisplay}
                </a>
              )}
              {whatsappNumber && (
                <a
                  href={buildWhatsAppUrl(whatsappNumber, t.whatsapp.floatingGreeting)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block underline decoration-white/50 underline-offset-4 hover:text-[#ffba52] hover:no-underline"
                >
                  WhatsApp Admissions Desk
                </a>
              )}
              {contactEmail && <p className="break-all">{contactEmail}</p>}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#006d77]">
        <div className="mx-auto max-w-[1280px] px-5 py-4 text-xs text-white/90 tabular-nums md:px-8">
          © 2026 {SCHOOL_INFO.shortName} · NESA Code: {SCHOOL_INFO.nesaCode}
        </div>
      </div>
    </footer>
  );
}

