import { useEffect, useState } from 'react';
import { Globe } from 'lucide-react';
import { SchoolCrest } from './SchoolCrest';
import { useLanguage } from '../context/LanguageContext';
import { useRouter } from '../context/RouterContext';
import { useCms } from '../context/CmsContext';
import { LANGUAGE_OPTIONS } from '../i18n/translations';
import { isSafeUrl } from '../utils/security';
import type { RoutePath } from '../types/cms';

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const { route, navigate } = useRouter();
  const { cms } = useCms();

  const customLogoUrl =
    cms.siteContent.logoUrl && isSafeUrl(cms.siteContent.logoUrl)
      ? cms.siteContent.logoUrl
      : '';

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [route]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const primaryLinks: { label: string; path: RoutePath }[] = [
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
    <>
      <header
        id="sticky-header"
        className={`sticky top-0 z-50 w-full transition-shadow duration-200 ${
          isScrolled ? 'shadow-[0_4px_20px_rgba(0,21,36,0.08)]' : ''
        }`}
      >
        {/* Top Utility Strip (Deep Teal #006d77) */}
        <div className="hidden w-full bg-[#006d77] text-white md:block">
          <div className="mx-auto flex h-9 w-full max-w-[1380px] items-center justify-between gap-4 px-5 text-[12px] md:px-7">
            <nav aria-label="Audience access" className="flex items-center gap-6">
              {utilityLinks.map((item) => (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => handleGo(item.path)}
                  className={`whitespace-nowrap transition-colors cursor-pointer ${
                    route === item.path
                      ? 'font-semibold text-[#ffba52]'
                      : 'text-white/90 hover:text-[#ffba52]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <div
              role="group"
              aria-label="Language switcher"
              className="flex items-center gap-0.5 rounded-full bg-white/15 p-0.5"
            >
              <Globe className="ml-1.5 mr-0.5 h-3 w-3 text-[#a0d6d3]" aria-hidden="true" />
              {LANGUAGE_OPTIONS.map((opt) => {
                const active = language === opt.code;
                return (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => setLanguage(opt.code)}
                    aria-pressed={active}
                    title={opt.nativeName}
                    className={`rounded-full px-2 py-0.5 text-[10.5px] font-bold tracking-[0.03em] transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#ffba52] text-[#4e3e29]'
                        : 'text-white/90 hover:bg-white/15 hover:text-white'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Main White Navigation Bar (matches wagrwanda.org #sticky-header) */}
        <div className="w-full border-b border-[#d4e4e3]/70 bg-white text-[#006d77]">
          <div className="mx-auto flex h-[68px] w-full max-w-[1380px] items-center justify-between gap-4 px-5 md:h-[78px] md:px-7">
            <button
              type="button"
              onClick={() => handleGo('/')}
              aria-label="Good Shepherd School (BonBerge) Home"
              className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-left transition-opacity hover:opacity-85 cursor-pointer"
            >
              {customLogoUrl ? (
                <img
                  src={customLogoUrl}
                  alt="Good Shepherd School (BonBerge) Logo"
                  referrerPolicy="no-referrer"
                  className="h-10 w-10 rounded-lg border border-[#d4e4e3] bg-white object-contain p-0.5"
                />
              ) : (
                <SchoolCrest variant="default" className="h-10 w-10 shrink-0" />
              )}
              <span className="font-sans text-[14px] font-bold tracking-[-0.01em] text-[#006d77] sm:text-[16px]">
                Good Shepherd School (BonBerge)
              </span>
            </button>

            <nav aria-label="Primary" className="hidden items-center xl:flex">
              <ul className="flex items-center gap-4 2xl:gap-6">
                {primaryLinks.map((link) => {
                  const active = route === link.path;
                  return (
                    <li key={link.path}>
                      <button
                        type="button"
                        onClick={() => handleGo(link.path)}
                        aria-current={active ? 'page' : undefined}
                        className={`whitespace-nowrap pb-0.5 text-[13.5px] font-medium transition-colors cursor-pointer ${
                          active
                            ? 'border-b-2 border-[#11a99d] text-[#11a99d]'
                            : 'text-[#006d77] hover:text-[#11a99d]'
                        }`}
                      >
                        {link.label}
                      </button>
                    </li>
                  );
                })}

                <li>
                  <button
                    type="button"
                    onClick={() => handleGo('/admissions')}
                    className="wag-btn min-h-[42px] whitespace-nowrap px-6 py-2.5 text-[13.5px] font-medium cursor-pointer"
                  >
                    {t.nav.applyNow}
                  </button>
                </li>
              </ul>
            </nav>

            <div className="flex items-center gap-2 xl:hidden">
              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-expanded={mobileOpen}
                aria-controls="gs-side-menu"
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                className={`sa-menu-toggle inline-flex h-11 w-11 items-center justify-center rounded-lg bg-transparent p-2 cursor-pointer ${
                  mobileOpen ? 'is-open' : ''
                }`}
              >
                <span className="sa-menu-icon" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Slide-In Mobile Drawer */}
      <div
        className={`fixed inset-0 z-[60] overflow-hidden ${
          mobileOpen ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
        aria-hidden={!mobileOpen}
      >
        <div
          onClick={() => setMobileOpen(false)}
          className={`absolute inset-0 bg-[#001524]/50 transition-opacity duration-300 ${
            mobileOpen ? 'visible opacity-100' : 'invisible opacity-0'
          }`}
        />
        <aside
          id="gs-side-menu"
          role="dialog"
          aria-modal={mobileOpen}
          aria-label="Menu"
          className={`absolute right-0 top-0 z-[2] h-full w-[310px] max-w-[86%] overflow-y-auto overscroll-contain bg-[#006d77] p-6 shadow-[-2px_0_16px_rgba(0,21,36,0.22)] transition-transform duration-300 ease-out ${
            mobileOpen ? 'visible translate-x-0' : 'invisible translate-x-full'
          }`}
        >
          <div className="mb-6 flex items-center justify-between border-b border-white/20 pb-4">
            <h2 className="font-sans text-[1.15rem] font-bold text-white">Menu</h2>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="flex h-8 w-8 items-center justify-center rounded-lg text-[1.8rem] leading-none text-white hover:bg-white/10 cursor-pointer"
            >
              ×
            </button>
          </div>

          <div className="mb-6">
            <div className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#a0d6d3]">
              <Globe className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Language</span>
            </div>
            <div className="grid grid-cols-4 gap-1 rounded-full bg-white/15 p-1">
              {LANGUAGE_OPTIONS.map((opt) => {
                const active = language === opt.code;
                return (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => setLanguage(opt.code)}
                    aria-pressed={active}
                    className={`rounded-full py-1.5 text-xs font-bold tracking-[0.03em] cursor-pointer ${
                      active
                        ? 'bg-[#ffba52] text-[#4e3e29]'
                        : 'text-white/90 hover:bg-white/15 hover:text-white'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          <nav aria-label="Mobile navigation">
            <ul className="space-y-1">
              {primaryLinks.map((link) => {
                const active = route === link.path;
                return (
                  <li key={link.path}>
                    <button
                      type="button"
                      onClick={() => handleGo(link.path)}
                      aria-current={active ? 'page' : undefined}
                      className={`block w-full rounded-lg px-4 py-2.5 text-left text-[15px] text-white hover:bg-white/10 cursor-pointer ${
                        active ? 'bg-[#11a99d] font-semibold' : 'font-normal'
                      }`}
                    >
                      {link.label}
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="mt-5 space-y-1.5 border-t border-white/20 pt-5">
              <p className="mb-2 px-4 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#a0d6d3]">
                Portals &amp; Hubs
              </p>
              {utilityLinks.map((item) => (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => handleGo(item.path)}
                  className="block w-full rounded-lg bg-white/10 px-4 py-2.5 text-left text-sm font-medium text-white hover:bg-white/20 cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => handleGo('/admissions')}
              className="mt-6 flex min-h-[48px] w-full items-center justify-center rounded-full bg-[#ffba52] px-6 py-3 text-sm font-bold text-[#4e3e29] transition-colors hover:bg-white cursor-pointer"
            >
              {t.nav.applyNow}
            </button>
          </nav>
        </aside>
      </div>
    </>
  );
}
