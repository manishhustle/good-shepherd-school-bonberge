import { useCms } from '../context/CmsContext';
import { useLanguage } from '../context/LanguageContext';
import { useRouter } from '../context/RouterContext';
import { buildWhatsAppUrl, SCHOOL_INFO } from '../data/schoolData';

export function FloatingWhatsAppButton() {
  const { route } = useRouter();
  const { t } = useLanguage();
  const { cms } = useCms();

  // Hidden on the protected Staff CMS dashboard
  if (route === '/admin') {
    return null;
  }

  const whatsappNumber = cms.contact.whatsappNumber || SCHOOL_INFO.whatsappNumber;
  const href = buildWhatsAppUrl(whatsappNumber, t.whatsapp.floatingGreeting);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.whatsapp.floatingLabel}
      title={t.whatsapp.floatingLabel}
      className="fixed bottom-6 right-6 z-50 inline-flex h-14 w-14 items-center justify-center gap-2.5 rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(37,211,102,0.38)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1EBE5D] hover:shadow-[0_12px_28px_rgba(30,190,93,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 sm:w-auto sm:px-5"
    >
      <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0 fill-current" aria-hidden="true">
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.82 14.01c-.24.68-1.41 1.31-1.95 1.38-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.37-.14-.19-1.18-1.57-1.18-3 0-1.42.75-2.12 1.01-2.41.27-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.65.5.24.58.82 2 .89 2.14.07.15.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.38-.43.5-.14.14-.29.29-.12.57.17.29.75 1.24 1.61 2 1.11.99 2.04 1.3 2.33 1.44.29.15.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.27.1 1.69.8 1.98.94.29.14.48.22.55.34.07.12.07.7-.17 1.38z" />
      </svg>
      <span className="hidden whitespace-nowrap text-sm font-semibold sm:inline">
        {t.whatsapp.floatingLabel}
      </span>
    </a>
  );
}
