import { useEffect, useState } from 'react';
import { Globe, Lock, Menu, X } from 'lucide-react';
import { SchoolCrest } from './SchoolCrest';
import { useLanguage } from '../context/LanguageContext';
import { useRouter } from '../context/RouterContext';
import { LANGUAGE_OPTIONS } from '../i18n/translations';
import type { RoutePath } from '../types/cms';

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const { route, navigate } = useRouter();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const mainLinks: { label: string; path: RoutePath }[] = [
    { label: t.nav.home, path: '/' },
    { label: t.nav.about, path: '/about' },
    { label: t.nav.academics, path: '/academics' },
    { label: t.nav.admissions, path: '/admissions' },
    { label: t.nav.news, path: '/news' },
    { label: t.nav.events, path: '/events' },
    { label: t.nav.calendar, path: '/calendar' },
    { label: t.nav.gallery, path: '/gallery' },
    { label: t.nav.contact, path: '/contact' },
  ];

  const utilityLinks: { label: string; path: RoutePath }[] = [
    { label: t.utility.prospectiveParents, path: '/prospective-parents' },
    { label: t.utility.currentParents, path: '/current-parents' },
    { label: t.utility.portal, path: '/portal' },
  ];

  const handleGo = (path: RoutePath) => {
    setMobileOpen(false);
    navigate(path);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#E5DFD3] shadow-[0_2px_14px_rgba(27,67,50,0.06)]'
          : 'bg-[#FAF8F5] border-b border-[#E5DFD3]'
      }`}
    >
      {/* Top Utility Bar: Audience Access & 4-Language Switcher */}
      <div className="hidden md:block bg-[#1B4332] text-[#FAF8F5]">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="flex h-9 items-center justify-between gap-4 text-[12px]">
            <nav aria-label="Audience hubs" className="flex items-center gap-5">
              {utilityLinks.map((item) => (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => handleGo(item.path)}
                  className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    route === item.path
                      ? 'text-[#F59E0B] font-semibold'
                      : 'text-[#FAF8F5]/85 hover:text-[#F59E0B]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <div className="flex items-center gap-4">
              {/* 4-Language Switcher */}
              <div
                className="flex items-center gap-1"
                role="group"
                aria-label="Language switcher"
              >
                <Globe className="w-3.5 h-3.5 text-[#F59E0B] mr-1" aria-hidden="true" />
                {LANGUAGE_OPTIONS.map((opt) => (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => setLanguage(opt.code)}
                    title={opt.nativeName}
                    className={`rounded px-1.5 py-0.5 text-[11px] font-semibold transition-colors cursor-pointer ${
                      language === opt.code
                        ? 'bg-[#D97706] text-white'
                        : 'text-[#FAF8F5]/80 hover:text-white hover:bg-[#FAF8F5]/10'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <span className="h-3.5 w-px bg-[#FAF8F5]/20" aria-hidden="true" />

              <button
                type="button"
                onClick={() => handleGo('/admin')}
                className="inline-flex items-center gap-1 text-[#FAF8F5]/85 hover:text-[#F59E0B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Lock className="w-3 h-3" aria-hidden="true" />
                {t.utility.staffCms}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="flex h-[68px] items-center justify-between gap-4">
          {/* Brand Wordmark & Crest */}
          <button
            type="button"
            onClick={() => handleGo('/')}
            className="flex items-center gap-2.5 shrink-0 whitespace-nowrap text-left group cursor-pointer"
          >
            <SchoolCrest className="w-8 h-9 sm:w-9 sm:h-10 shrink-0 transition-transform duration-200 group-hover:scale-[1.03]" />
            <span className="font-serif text-[15.5px] xl:text-[17px] font-semibold tracking-tight text-[#1B4332] leading-tight">
              <span className="hidden 2xl:inline">Good Shepherd (BonBerge)</span>
              <span className="inline 2xl:hidden">Good Shepherd</span>
            </span>
          </button>

          {/* Desktop Nav Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-3.5 xl:gap-5"
          >
            {mainLinks.map((link) => {
              const active = route === link.path;
              return (
                <button
                  key={link.path}
                  type="button"
                  onClick={() => handleGo(link.path)}
                  className={`text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 relative py-1 cursor-pointer ${
                    active
                      ? 'text-[#1B4332] font-semibold after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-full after:bg-[#D97706]'
                      : 'text-[#57534E] hover:text-[#1B4332]'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Right CTA + Mobile Toggle */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => handleGo('/admissions')}
              className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#1B4332] px-5 py-2.5 text-[13px] font-semibold text-[#FAF8F5] hover:bg-[#143326] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.nav.applyNow}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-lg border border-[#E5DFD3] bg-white text-[#1B4332] hover:bg-[#F2EEE6] cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden border-t border-[#E5DFD3] bg-[#FAF8F5] px-4 pb-6 pt-3 shadow-lg max-h-[82vh] overflow-y-auto"
        >
          {/* Language Switcher on Mobile */}
          <div className="flex items-center justify-between border-b border-[#E5DFD3] pb-3 mb-3">
            <span className="text-xs font-semibold text-[#57534E]">Language</span>
            <div className="flex items-center gap-1.5">
              {LANGUAGE_OPTIONS.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => setLanguage(opt.code)}
                  className={`rounded-md px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${
                    language === opt.code
                      ? 'bg-[#1B4332] text-[#FAF8F5]'
                      : 'bg-white border border-[#E5DFD3] text-[#1C1917]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <nav aria-label="Mobile main navigation" className="grid grid-cols-2 gap-1.5">
            {mainLinks.map((link) => (
              <button
                key={link.path}
                type="button"
                onClick={() => handleGo(link.path)}
                className={`flex min-h-[42px] items-center rounded-lg px-3 py-2 text-left text-sm font-medium cursor-pointer ${
                  route === link.path
                    ? 'bg-[#1B4332] text-[#FAF8F5]'
                    : 'text-[#1C1917] hover:bg-[#F2EEE6]'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="mt-4 pt-4 border-t border-[#E5DFD3] grid grid-cols-2 gap-1.5">
            {utilityLinks.map((item) => (
              <button
                key={item.path}
                type="button"
                onClick={() => handleGo(item.path)}
                className="flex min-h-[40px] items-center rounded-lg bg-[#E9F0EC] px-3 py-2 text-left text-xs font-semibold text-[#1B4332] cursor-pointer"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleGo('/admin')}
              className="flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#FEF3C7] px-3 py-2 text-left text-xs font-semibold text-[#92400E] cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5" aria-hidden="true" />
              {t.utility.staffCms}
            </button>
          </div>

          <button
            type="button"
            onClick={() => handleGo('/admissions')}
            className="mt-4 flex min-h-[46px] w-full items-center justify-center rounded-full bg-[#1B4332] px-5 py-3 text-sm font-semibold text-[#FAF8F5] hover:bg-[#143326] cursor-pointer"
          >
            {t.nav.applyNow}
          </button>
        </div>
      )}
    </header>
  );
}
