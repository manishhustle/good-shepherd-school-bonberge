import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import type { RoutePath } from '../types/cms';
import { trackPageView } from '../services/analytics';

interface RouteSeoMeta {
  title: string;
  description: string;
}

const ROUTE_SEO: Record<RoutePath, RouteSeoMeta> = {
  '/': {
    title: 'Good Shepherd School (BonBerge) — Remera, Gasabo, Kigali',
    description:
      'Private Nursery (N1–N3) and Primary (P1–P6) school following the Rwandan National Curriculum in Amarembo 1 Village, Nyabisindu Cell, Remera Sector, Gasabo District, Kigali.',
  },
  '/about': {
    title: 'About Us & Founding History | Good Shepherd School (BonBerge)',
    description:
      'Opened in 2001/2002 under Good Shepherd Community Church by Bishop Simon Nziramakenga and Mum Jolie (Kedress Nziramakenga) in Remera, Gasabo, Kigali.',
  },
  '/academics': {
    title: 'Academics (Nursery & Primary) | Good Shepherd School (BonBerge)',
    description:
      'Rwandan National Curriculum for Nursery 1–3 (ages 3–6) and Primary 1–6 (ages 6–12) in Nyabisindu Cell, Remera Sector, Gasabo District, Kigali.',
  },
  '/admissions': {
    title: 'Admissions & SDMS Transfer Form | Good Shepherd School (BonBerge)',
    description:
      'Apply online for Nursery 1 (age 3+ with Birth Certificate) or Transfer Students (N2–P6 with Rwanda SDMS Code) in Remera, Gasabo, Kigali.',
  },
  '/news': {
    title: 'School News | Good Shepherd School (BonBerge)',
    description:
      'Official news and announcements from Good Shepherd School (BonBerge) in Remera, Gasabo, Kigali.',
  },
  '/events': {
    title: 'School Events | Good Shepherd School (BonBerge)',
    description:
      'Upcoming Term 1, Term 2, and Term 3 school events in Amarembo 1 Village, Nyabisindu, Remera, Kigali.',
  },
  '/calendar': {
    title: 'School Calendar (Sep–Jul) | Good Shepherd School (BonBerge)',
    description:
      'Three-term Rwandan academic calendar (Term 1: Sep–Dec, Term 2: Jan–Apr, Term 3: Apr–Jul) for Good Shepherd School (BonBerge).',
  },
  '/gallery': {
    title: 'Gallery | Good Shepherd School (BonBerge)',
    description:
      'School albums and community photographs from Good Shepherd School (BonBerge) in Remera, Gasabo, Kigali.',
  },
  '/contact': {
    title: 'Contact Us | Good Shepherd School (BonBerge)',
    description:
      'Visit Good Shepherd School (BonBerge) at Amarembo 1 Village, Nyabisindu Cell, Remera Sector, Gasabo District, Kigali, Rwanda.',
  },
  '/prospective-parents': {
    title: 'Prospective Parents | Good Shepherd School (BonBerge)',
    description:
      'Admissions rules, age eligibility (N1–P6), required documents, and inquiry form for new families in Remera, Kigali.',
  },
  '/current-parents': {
    title: 'Current Parents | Good Shepherd School (BonBerge)',
    description:
      'Academic calendar (Sep–Jul), school notices, and portal information for current families in Remera, Gasabo, Kigali.',
  },
  '/portal': {
    title: 'Students & Alumni Portal | Good Shepherd School (BonBerge)',
    description:
      'Role-based portal gateway for Current Parents, Students, Alumni, and Staff of Good Shepherd School (BonBerge).',
  },
  '/admin': {
    title: 'Staff CMS | Good Shepherd School (BonBerge)',
    description:
      'Protected Staff Content Management System for Good Shepherd School (BonBerge).',
  },
  '/privacy': {
    title: 'Privacy Policy (Law N° 058/2021) | Good Shepherd School (BonBerge)',
    description:
      'Personal data protection notice compliant with Rwanda Law N° 058/2021.',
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
