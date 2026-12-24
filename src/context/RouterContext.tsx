import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import type { RoutePath } from '../types/cms';
import { trackPageView } from '../services/analytics';

interface RouteSeoMeta {
  title: string;
  description: string;
}

const ROUTE_SEO: Record<RoutePath, RouteSeoMeta> = {
  '/': {
    title: 'Good Shepherd Nursery & Primary School (BonBerge) — Kigali',
    description:
      'Private Christian CBC school in Amarembo 1 Village, Nyabisindu, Remera, Kigali. Nursery 1–3 and Primary 1–6 founded 2001/2002.',
  },
  '/about': {
    title: 'About Us & History | Good Shepherd (BonBerge) Kigali',
    description:
      'Discover our founding in 2001/2002 under Good Shepherd Community Church, leadership, mission, vision, and 2006 pioneer national exam class.',
  },
  '/academics': {
    title: 'Academics & CBC Programs | Good Shepherd (BonBerge)',
    description:
      'Explore Nursery (N1–N3, ages 3–6) and Primary (P1–P6, ages 6–12) under the Rwandan National Competence-Based Curriculum in Remera, Kigali.',
  },
  '/admissions': {
    title: 'Admissions & SDMS Transfer Form | Good Shepherd (BonBerge)',
    description:
      'Apply online for New Beginners and SDMS Transfer Students, download PDF school forms, or submit an admissions inquiry.',
  },
  '/news': {
    title: 'School News & Updates | Good Shepherd (BonBerge)',
    description:
      'Read the latest announcements, graduation highlights, excursions, and academic achievements from Good Shepherd (BonBerge) Kigali.',
  },
  '/events': {
    title: 'School Events | Good Shepherd (BonBerge) Kigali',
    description:
      'Stay informed about upcoming parent meetings, educational excursions, graduations, and examination dates.',
  },
  '/calendar': {
    title: 'Academic Calendar (Sep–Jul) | Good Shepherd (BonBerge)',
    description:
      'Three-term Rwandan academic calendar (Term 1 Sep–Dec, Term 2 Jan–Apr, Term 3 Apr–Jul) synchronized with school events.',
  },
  '/gallery': {
    title: 'Campus Gallery & Albums | Good Shepherd (BonBerge)',
    description:
      'Browse graduation ceremonies, Radio Rwanda & Senate field trips, and daily classroom life at BonBerge.',
  },
  '/contact': {
    title: 'Contact Us & Campus Map | Good Shepherd (BonBerge)',
    description:
      'Visit us at Amarembo 1 Village, Nyabisindu Cell, Remera Sector, Gasabo District, Kigali. Phone, WhatsApp, and map directions.',
  },
  '/prospective-parents': {
    title: 'Prospective Parents Hub | Good Shepherd (BonBerge)',
    description:
      'Admissions guide, age requirements, required documents, fee overview, and campus tour booking for new families.',
  },
  '/current-parents': {
    title: 'Current Parents Hub | Good Shepherd (BonBerge)',
    description:
      'Term dates, school notices, circulars, daily school rhythm, and quick portal access for current BonBerge families.',
  },
  '/portal': {
    title: 'Students, Parents & Alumni Portal | Good Shepherd (BonBerge)',
    description:
      'Unified school management portal gateway for Current Parents, Students, Alumni, and Staff.',
  },
  '/admin': {
    title: 'Staff CMS Dashboard | Good Shepherd (BonBerge)',
    description: 'Protected staff content management dashboard for Good Shepherd (BonBerge).',
  },
  '/privacy': {
    title: 'Privacy Policy (Law N° 058/2021) | Good Shepherd (BonBerge)',
    description:
      'Personal data protection and privacy policy compliant with Rwanda Law N° 058/2021.',
  },
};

const VALID_ROUTES = new Set<string>(Object.keys(ROUTE_SEO));

function normalizePath(rawPath: string): RoutePath {
  const cleaned = rawPath.split('?')[0].split('#')[0].replace(/\/+$/, '') || '/';
  return VALID_ROUTES.has(cleaned) ? (cleaned as RoutePath) : '/';
}

interface RouterContextValue {
  route: RoutePath;
  navigate: (to: RoutePath, options?: { preselectedClass?: string }) => void;
  preselectedClass?: string;
  clearPreselectedClass: () => void;
}

const RouterContext = createContext<RouterContextValue | null>(null);

export function RouterProvider({ children }: { children: ReactNode }) {
  const [route, setRoute] = useState<RoutePath>(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/'
  );
  const [preselectedClass, setPreselectedClass] = useState<string | undefined>(undefined);

  const applySeoAndTrack = useCallback((path: RoutePath) => {
    const meta = ROUTE_SEO[path] || ROUTE_SEO['/'];
    document.title = meta.title;
    let descTag = document.querySelector('meta[name="description"]');
    if (!descTag) {
      descTag = document.createElement('meta');
      descTag.setAttribute('name', 'description');
      document.head.appendChild(descTag);
    }
    descTag.setAttribute('content', meta.description);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', meta.title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', meta.description);

    trackPageView(path, meta.title);
  }, []);

  useEffect(() => {
    applySeoAndTrack(route);
  }, [route, applySeoAndTrack]);

  useEffect(() => {
    const onPopState = () => {
      setRoute(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((to: RoutePath, options?: { preselectedClass?: string }) => {
    if (options?.preselectedClass) {
      setPreselectedClass(options.preselectedClass);
    }
    if (window.location.pathname !== to) {
      window.history.pushState({}, '', to);
    }
    setRoute(to);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const clearPreselectedClass = useCallback(() => setPreselectedClass(undefined), []);

  return (
    <RouterContext.Provider
      value={{ route, navigate, preselectedClass, clearPreselectedClass }}
    >
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter(): RouterContextValue {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter must be used within a RouterProvider');
  }
  return ctx;
}
