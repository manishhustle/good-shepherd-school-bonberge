import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/ContactAndFooter';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';
import { LanguageProvider } from './context/LanguageContext';
import { RouterProvider, useRouter } from './context/RouterContext';
import { CmsProvider, useCms } from './context/CmsContext';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { AcademicsPage } from './pages/AcademicsPage';
import { AdmissionsPage } from './pages/AdmissionsPage';
import { NewsPage } from './pages/NewsPage';
import { EventsPage } from './pages/EventsPage';
import { CalendarPage } from './pages/CalendarPage';
import { GalleryPage } from './pages/GalleryPage';
import { ContactPage } from './pages/ContactPage';
import { ProspectiveParentsPage } from './pages/ProspectiveParentsPage';
import { CurrentParentsPage } from './pages/CurrentParentsPage';
import { PortalPage } from './pages/PortalPage';
import { AdminPage } from './pages/AdminPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { initAnalytics } from './services/analytics';

function AppShell() {
  const { route } = useRouter();
  const { cms } = useCms();
  const [quotaExceeded, setQuotaExceeded] = useState(false);

  useEffect(() => {
    initAnalytics();
    const handleQuotaExceeded = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

  const renderPage = () => {
    switch (route) {
      case '/about':
        return <AboutPage />;
      case '/academics':
        return <AcademicsPage />;
      case '/admissions':
        return <AdmissionsPage />;
      case '/news':
        return <NewsPage />;
      case '/events':
        return <EventsPage />;
      case '/calendar':
        return <CalendarPage />;
      case '/gallery':
        return <GalleryPage />;
      case '/contact':
        return <ContactPage />;
      case '/prospective-parents':
        return <ProspectiveParentsPage />;
      case '/current-parents':
        return <CurrentParentsPage />;
      case '/portal':
        return <PortalPage />;
      case '/admin':
        return <AdminPage />;
      case '/privacy':
        return <PrivacyPage />;
      case '/':
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#ecf5f5] text-[#334155]">
      {quotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-[1050] shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Header />

      {cms.announcements.showTopBanner && cms.announcements.topBanner && route !== '/admin' && route !== '/' && (
        <div className="bg-[#ecf5f5] border-b border-[#d4e4e3] px-4 py-2 text-center text-xs font-medium text-[#006d77]">
          {cms.announcements.topBanner}
        </div>
      )}

      <main className="flex-1">{renderPage()}</main>

      <Footer />
      <FloatingWhatsAppButton />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <CmsProvider>
        <RouterProvider>
          <AppShell />
        </RouterProvider>
      </CmsProvider>
    </LanguageProvider>
  );
}
