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
import { SCHOOL_INFO } from '../data/schoolData';
import { SchoolCrest } from './SchoolCrest';
import { useLanguage } from '../context/LanguageContext';
import { useRouter } from '../context/RouterContext';
import { useCms } from '../context/CmsContext';
import { sanitizeInput } from '../utils/security';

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
          background="#1B4332"
          borderColor="#D97706"
          glyphColor="#FAF8F5"
          scale={1.15}
        />
      </AdvancedMarker>
      {open && marker && (
        <InfoWindow anchor={marker} maxWidth={270} onCloseClick={() => setOpen(false)}>
          <div className="p-1 text-[#1C1917] font-sans">
            <p className="font-serif text-[14px] font-semibold text-[#1B4332] leading-snug">
              {SCHOOL_INFO.name}
            </p>
            <p className="mt-1 text-[12px] leading-snug text-[#57534E]">
              {SCHOOL_INFO.fullAddress}
            </p>
            <p className="mt-1 text-[11px] font-medium text-[#B45309] tabular-nums">
              NESA Code: {SCHOOL_INFO.nesaCode}
            </p>
            <a
              href={DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1 text-[12px] font-semibold text-[#1B4332] underline hover:text-[#143326]"
            >
              Get directions
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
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
      <div className="flex h-full w-full flex-col items-center justify-center bg-[#F2EEE6] p-8 text-center">
        <MapPin className="w-10 h-10 text-[#1B4332] mb-3" strokeWidth={1.6} />
        <p className="font-serif text-xl font-semibold text-[#1B4332]">{SCHOOL_INFO.name}</p>
        <p className="mt-1.5 max-w-sm text-sm text-[#57534E]">
          {SCHOOL_INFO.fullAddress} ({SCHOOL_INFO.landmarkNote})
        </p>
        <a
          href={DIRECTIONS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#1B4332] px-6 py-2.5 text-sm font-semibold text-[#FAF8F5] hover:bg-[#143326] transition-colors"
        >
          <Navigation className="w-4 h-4" aria-hidden="true" />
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
        className={`flex ${heightClass} w-full flex-col items-center justify-center rounded-2xl border border-[#E5DFD3] bg-[#F2EEE6] p-8 text-center`}
      >
        <MapPin className="w-10 h-10 text-[#1B4332] mb-3" strokeWidth={1.6} />
        <p className="font-serif text-xl font-semibold text-[#1B4332]">{SCHOOL_INFO.name}</p>
        <p className="mt-1.5 max-w-sm text-sm text-[#57534E]">
          {SCHOOL_INFO.fullAddress} · {SCHOOL_INFO.landmarkNote}
        </p>
        <a
          href={DIRECTIONS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#1B4332] px-6 py-2.5 text-sm font-semibold text-[#FAF8F5] hover:bg-[#143326] transition-colors"
        >
          <Navigation className="w-4 h-4" aria-hidden="true" />
          Open in Google Maps
        </a>
      </div>
    );
  }

  return (
    <div
      className={`${heightClass} w-full overflow-hidden rounded-2xl border border-[#E5DFD3] bg-[#F2EEE6]`}
    >
      <APIProvider apiKey={MAPS_API_KEY} language="en" region="RW" libraries={['marker']}>
        <InteractiveCampusMapInner />
      </APIProvider>
    </div>
  );
}

export function ContactSection() {
  const { t } = useLanguage();
  const { submitInquiry } = useCms();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // Honeypot
  const [error, setError] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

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
    setSubmittedUrl(
      `https://wa.me/${SCHOOL_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`
    );
  };

  return (
    <section id="contact" className="py-16 sm:py-24 bg-[#FAF8F5]">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-xs font-semibold tracking-wider text-[#B45309]">
            {t.contact.kicker}
          </p>
          <h2 className="mt-2 font-serif text-[clamp(1.85rem,3.2vw,2.65rem)] font-semibold leading-tight text-[#1B4332]">
            {t.contact.heading}
          </h2>
          <p className="mt-3 text-[15.5px] leading-relaxed text-[#57534E]">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-6">
            <CampusMap />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-xl border border-[#E5DFD3] bg-white p-5">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#D97706] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <h3 className="font-serif text-[16px] font-semibold text-[#1B4332]">
                      {t.contact.addressTitle}
                    </h3>
                    <p className="mt-1 text-[13.5px] leading-relaxed text-[#57534E]">
                      {SCHOOL_INFO.fullAddress}
                    </p>
                    <a
                      href={DIRECTIONS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B4332] hover:text-[#B45309] underline"
                    >
                      {t.contact.getDirections}
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-[#E5DFD3] bg-white p-5 space-y-3">
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#D97706] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <h3 className="font-serif text-[16px] font-semibold text-[#1B4332]">
                      {t.contact.officeHoursTitle}
                    </h3>
                    <p className="mt-0.5 text-[13.5px] text-[#57534E] tabular-nums">
                      {SCHOOL_INFO.officeHours}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 border-t border-[#E5DFD3] pt-3">
                  <Phone className="w-4 h-4 text-[#1B4332] mt-0.5 shrink-0" aria-hidden="true" />
                  <p className="text-[13px] text-[#57534E] tabular-nums">
                    {SCHOOL_INFO.phoneDisplay}
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#1B4332] mt-0.5 shrink-0" aria-hidden="true" />
                  <p className="text-[13px] text-[#57534E] break-all">{SCHOOL_INFO.email}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-[#E5DFD3] bg-white p-6 sm:p-8">
            <h3 className="font-serif text-2xl font-semibold text-[#1B4332]">
              {t.contact.formTitle}
            </h3>
            <p className="mt-1.5 text-sm text-[#57534E]">
              Have a question about fees, uniforms, SDMS transfers, or booking a campus tour?
            </p>

            {submittedUrl ? (
              <div className="mt-6 rounded-xl border border-[#1B4332]/20 bg-[#E9F0EC]/70 p-5 space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#1B4332] mt-0.5 shrink-0" />
                  <div>
                    <p className="font-serif text-lg font-semibold text-[#1B4332]">
                      Inquiry Saved
                    </p>
                    <p className="mt-1 text-sm text-[#57534E]">
                      Our Admissions Desk has received your message. You can also send it instantly
                      on WhatsApp.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#1B4332] px-5 py-2.5 text-sm font-semibold text-[#FAF8F5] hover:bg-[#143326]"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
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
                    className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#D6CFC2] bg-white px-5 py-2.5 text-sm font-medium text-[#1C1917] cursor-pointer"
                  >
                    New Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleInquirySubmit} noValidate className="mt-6 space-y-4">
                {/* Honeypot */}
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
                  <label htmlFor="inquiry-name" className="block text-sm font-semibold text-[#1C1917]">
                    {t.contact.yourName} <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Parent or guardian name"
                    className="mt-1.5 block w-full min-h-[46px] rounded-xl border border-[#D6CFC2] bg-white px-4 py-2.5 text-[15px] text-[#1C1917] focus:border-[#1B4332]"
                  />
                </div>
                <div>
                  <label htmlFor="inquiry-phone" className="block text-sm font-semibold text-[#1C1917]">
                    {t.contact.yourPhone}
                  </label>
                  <input
                    id="inquiry-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+250 7XX XXX XXX"
                    className="mt-1.5 block w-full min-h-[46px] rounded-xl border border-[#D6CFC2] bg-white px-4 py-2.5 text-[15px] text-[#1C1917] tabular-nums focus:border-[#1B4332]"
                  />
                </div>
                <div>
                  <label htmlFor="inquiry-message" className="block text-sm font-semibold text-[#1C1917]">
                    {t.contact.message} <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    id="inquiry-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Ask about admissions, fees, or campus visits..."
                    className="mt-1.5 block w-full rounded-xl border border-[#D6CFC2] bg-white px-4 py-3 text-[15px] text-[#1C1917] focus:border-[#1B4332]"
                  />
                </div>
                {error && (
                  <p role="alert" className="text-xs font-medium text-red-600">
                    {error}
                  </p>
                )}
                <button
                  type="submit"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#1B4332] px-6 py-3 text-sm font-semibold text-[#FAF8F5] hover:bg-[#143326] transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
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

  return (
    <footer className="bg-[#10281E] text-[#FAF8F5]">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#FAF8F5]/15">
          <div className="md:col-span-4 space-y-4">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="flex items-center gap-3 text-left cursor-pointer"
            >
              <SchoolCrest className="w-10 h-11 shrink-0" variant="inverted" />
              <div>
                <p className="font-serif text-[17px] font-semibold leading-tight text-[#FAF8F5]">
                  Good Shepherd (BonBerge)
                </p>
                <p className="text-xs text-[#F59E0B] tabular-nums">
                  NESA Code: {SCHOOL_INFO.nesaCode} · Est. {SCHOOL_INFO.foundedYear}
                </p>
              </div>
            </button>
            <p className="text-sm leading-relaxed text-[#FAF8F5]/75">{t.footer.tagline}</p>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-serif text-base font-semibold text-[#FAF8F5]">
              {t.footer.explore}
            </h4>
            <ul className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2 text-sm text-[#FAF8F5]/75">
              {(
                [
                  [t.nav.home, '/'],
                  [t.nav.about, '/about'],
                  [t.nav.academics, '/academics'],
                  [t.nav.admissions, '/admissions'],
                  [t.nav.news, '/news'],
                  [t.nav.events, '/events'],
                  [t.nav.calendar, '/calendar'],
                  [t.nav.gallery, '/gallery'],
                  [t.nav.contact, '/contact'],
                ] as const
              ).map(([label, path]) => (
                <li key={path}>
                  <button
                    type="button"
                    onClick={() => navigate(path)}
                    className="hover:text-[#F59E0B] transition-colors cursor-pointer"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-serif text-base font-semibold text-[#FAF8F5]">
              {t.footer.audiences}
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-[#FAF8F5]/75">
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/prospective-parents')}
                  className="hover:text-[#F59E0B] transition-colors cursor-pointer"
                >
                  {t.utility.prospectiveParents}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/current-parents')}
                  className="hover:text-[#F59E0B] transition-colors cursor-pointer"
                >
                  {t.utility.currentParents}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/portal')}
                  className="hover:text-[#F59E0B] transition-colors cursor-pointer"
                >
                  {t.utility.portal}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/admin')}
                  className="hover:text-[#F59E0B] transition-colors cursor-pointer"
                >
                  {t.utility.staffCms}
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-4">
            <h4 className="font-serif text-base font-semibold text-[#FAF8F5]">
              {t.footer.admissions}
            </h4>
            <p className="text-sm leading-relaxed text-[#FAF8F5]/75">
              {SCHOOL_INFO.fullAddress}
            </p>
            <button
              type="button"
              onClick={() => navigate('/admissions')}
              className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#D97706] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#B45309] transition-colors cursor-pointer"
            >
              {t.footer.applyNow}
            </button>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#FAF8F5]/70">
          <p className="text-center sm:text-left tabular-nums">
            © 2026 Good Shepherd Nursery and Primary School (BonBerge) • Amarembo 1, Nyabisindu,
            Remera, Kigali
          </p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => navigate('/privacy')}
              className="underline hover:text-[#F59E0B] transition-colors cursor-pointer"
            >
              {t.footer.privacyPolicy} (Law N° 058/2021)
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
