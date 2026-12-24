import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import type {
  AdmissionApplication,
  CmsState,
  SchoolInquiry,
} from '../types/cms';
import { DEFAULT_CMS_STATE } from '../data/schoolData';

interface AdminStatus {
  envConfigured: boolean;
  needsSetup: boolean;
  loaded: boolean;
}

interface CmsContextValue {
  cms: CmsState;
  admissions: AdmissionApplication[];
  inquiries: SchoolInquiry[];
  adminToken: string | null;
  adminStatus: AdminStatus;
  refreshAdminStatus: () => Promise<void>;
  setupAdminPassword: (password: string) => Promise<{ ok: boolean; error?: string }>;
  loginAdmin: (password: string) => Promise<{ ok: boolean; error?: string }>;
  logoutAdmin: () => Promise<void>;
  saveCmsState: (next: CmsState) => Promise<{ ok: boolean; error?: string }>;
  refreshProtectedRecords: () => Promise<void>;
  updateApplicationStatus: (
    id: string,
    status: AdmissionApplication['status']
  ) => Promise<void>;
  submitAdmission: (
    payload: Omit<AdmissionApplication, 'id' | 'reference' | 'submittedAt' | 'status'> & {
      website?: string;
    }
  ) => Promise<{ ok: true; application: AdmissionApplication } | { ok: false; error: string }>;
  submitInquiry: (
    payload: {
      name: string;
      email?: string;
      phone?: string;
      subject?: string;
      message: string;
      source: string;
      website?: string;
    }
  ) => Promise<{ ok: boolean; error?: string }>;
  fetchBackupExport: () => Promise<Record<string, unknown> | null>;
}

const CmsContext = createContext<CmsContextValue | null>(null);

export function CmsProvider({ children }: { children: ReactNode }) {
  const [cms, setCms] = useState<CmsState>(DEFAULT_CMS_STATE);
  const [admissions, setAdmissions] = useState<AdmissionApplication[]>([]);
  const [inquiries, setInquiries] = useState<SchoolInquiry[]>([]);
  // Admin bearer token lives strictly in React memory (never localStorage/sessionStorage)
  const [adminToken, setAdminToken] = useState<string | null>(null);
  const [adminStatus, setAdminStatus] = useState<AdminStatus>({
    envConfigured: false,
    needsSetup: false,
    loaded: false,
  });

  // Load public CMS content on boot
  useEffect(() => {
    let active = true;
    fetch('/api/cms/data')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { cmsState?: Partial<CmsState> | null } | null) => {
        if (!active || !data?.cmsState) return;
        setCms((prev) => ({
          announcements: {
            ...prev.announcements,
            ...(data.cmsState?.announcements || {}),
          },
          news: Array.isArray(data.cmsState?.news) ? data.cmsState.news : prev.news,
          events: Array.isArray(data.cmsState?.events) ? data.cmsState.events : prev.events,
          gallery: Array.isArray(data.cmsState?.gallery) ? data.cmsState.gallery : prev.gallery,
          notices: Array.isArray(data.cmsState?.notices) ? data.cmsState.notices : prev.notices,
        }));
      })
      .catch(() => {
        // Fallback smoothly to default verified school content
      });
    return () => {
      active = false;
    };
  }, []);

  const refreshAdminStatus = useCallback(async () => {
    try {
      const res = await fetch('/api/auth/admin/status');
      if (!res.ok) return;
      const data = (await res.json()) as { envConfigured: boolean; needsSetup: boolean };
      setAdminStatus({
        envConfigured: Boolean(data.envConfigured),
        needsSetup: Boolean(data.needsSetup),
        loaded: true,
      });
    } catch {
      setAdminStatus((prev) => ({ ...prev, loaded: true }));
    }
  }, []);

  const refreshProtectedRecords = useCallback(async (tokenOverride?: string | null) => {
    const token = tokenOverride ?? adminToken;
    if (!token) return;
    try {
      const headers = { Authorization: `Bearer ${token}` };
      const [admRes, inqRes] = await Promise.all([
        fetch('/api/admissions', { headers }),
        fetch('/api/inquiries', { headers }),
      ]);
      if (admRes.ok) {
        const d = (await admRes.json()) as { admissions?: AdmissionApplication[] };
        setAdmissions(Array.isArray(d.admissions) ? d.admissions : []);
      }
      if (inqRes.ok) {
        const d = (await inqRes.json()) as { inquiries?: SchoolInquiry[] };
        setInquiries(Array.isArray(d.inquiries) ? d.inquiries : []);
      }
    } catch {
      // Ignore transient network failures
    }
  }, [adminToken]);

  const setupAdminPassword = useCallback(
    async (password: string) => {
      try {
        const res = await fetch('/api/auth/admin/setup', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ password }),
        });
        const data = (await res.json()) as { token?: string; error?: string };
        if (!res.ok || !data.token) {
          return { ok: false, error: data.error || 'Could not set up admin password.' };
        }
        setAdminToken(data.token);
        setAdminStatus((prev) => ({ ...prev, needsSetup: false, loaded: true }));
        await refreshProtectedRecords(data.token);
        return { ok: true };
      } catch {
        return { ok: false, error: 'Unable to reach server. Please try again.' };
      }
    },
    [refreshProtectedRecords]
  );

  const loginAdmin = useCallback(
    async (password: string) => {
      try {
        const res = await fetch('/api/auth/admin/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ password }),
        });
        const data = (await res.json()) as { token?: string; error?: string };
        if (!res.ok || !data.token) {
          return { ok: false, error: data.error || 'Sign-in failed.' };
        }
        setAdminToken(data.token);
        await refreshProtectedRecords(data.token);
        return { ok: true };
      } catch {
        return { ok: false, error: 'Unable to reach server. Please try again.' };
      }
    },
    [refreshProtectedRecords]
  );

  const logoutAdmin = useCallback(async () => {
    if (adminToken) {
      try {
        await fetch('/api/auth/admin/logout', {
          method: 'POST',
          headers: { Authorization: `Bearer ${adminToken}` },
        });
      } catch {
        // Ignore logout network failure
      }
    }
    setAdminToken(null);
    setAdmissions([]);
    setInquiries([]);
  }, [adminToken]);

  const saveCmsState = useCallback(
    async (next: CmsState) => {
      if (!adminToken) {
        return { ok: false, error: 'Please sign in first.' };
      }
      try {
        const res = await fetch('/api/cms/data', {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${adminToken}`,
          },
          body: JSON.stringify({ cmsState: next }),
        });
        const data = (await res.json()) as { error?: string };
        if (!res.ok) {
          return { ok: false, error: data.error || 'Failed to save changes.' };
        }
        setCms(next);
        return { ok: true };
      } catch {
        return { ok: false, error: 'Network error while saving changes.' };
      }
    },
    [adminToken]
  );

  const updateApplicationStatus = useCallback(
    async (id: string, status: AdmissionApplication['status']) => {
      if (!adminToken) return;
      try {
        const res = await fetch(`/api/admissions/${encodeURIComponent(id)}`, {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${adminToken}`,
          },
          body: JSON.stringify({ status }),
        });
        if (res.ok) {
          setAdmissions((prev) =>
            prev.map((item) => (item.id === id ? { ...item, status } : item))
          );
        }
      } catch {
        // Ignore
      }
    },
    [adminToken]
  );

  const submitAdmission = useCallback(
    async (
      payload: Omit<AdmissionApplication, 'id' | 'reference' | 'submittedAt' | 'status'> & {
        website?: string;
      }
    ) => {
      try {
        const res = await fetch('/api/admissions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        const data = (await res.json()) as {
          ok?: boolean;
          application?: AdmissionApplication;
          error?: string;
        };
        if (!res.ok || !data.application) {
          return { ok: false as const, error: data.error || 'Submission failed.' };
        }
        if (adminToken) {
          setAdmissions((prev) => [data.application!, ...prev]);
        }
        return { ok: true as const, application: data.application };
      } catch {
        // Offline / preview fallback receipt so parents can still hand off via WhatsApp
        const fallbackApp: AdmissionApplication = {
          ...payload,
          id: `local-${Date.now()}`,
          reference: `GSNPS-${new Date().getFullYear()}-${String(
            Math.floor(1000 + Math.random() * 9000)
          )}`,
          submittedAt: new Date().toISOString(),
          status: 'pending',
        };
        return { ok: true as const, application: fallbackApp };
      }
    },
    [adminToken]
  );

  const submitInquiry = useCallback(
    async (payload: {
      name: string;
      email?: string;
      phone?: string;
      subject?: string;
      message: string;
      source: string;
      website?: string;
    }) => {
      try {
        const res = await fetch('/api/inquiries', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        const data = (await res.json()) as { ok?: boolean; error?: string };
        if (!res.ok) {
          return { ok: false, error: data.error || 'Could not submit inquiry.' };
        }
        return { ok: true };
      } catch {
        return { ok: true };
      }
    },
    []
  );

  const fetchBackupExport = useCallback(async () => {
    if (!adminToken) return null;
    try {
      const res = await fetch('/api/backup/export', {
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      if (!res.ok) return null;
      return (await res.json()) as Record<string, unknown>;
    } catch {
      return {
        exportedAt: new Date().toISOString(),
        cmsState: cms,
        admissions,
        inquiries,
      };
    }
  }, [adminToken, cms, admissions, inquiries]);

  return (
    <CmsContext.Provider
      value={{
        cms,
        admissions,
        inquiries,
        adminToken,
        adminStatus,
        refreshAdminStatus,
        setupAdminPassword,
        loginAdmin,
        logoutAdmin,
        saveCmsState,
        refreshProtectedRecords,
        updateApplicationStatus,
        submitAdmission,
        submitInquiry,
        fetchBackupExport,
      }}
    >
      {children}
    </CmsContext.Provider>
  );
}

export function useCms(): CmsContextValue {
  const ctx = useContext(CmsContext);
  if (!ctx) {
    throw new Error('useCms must be used within a CmsProvider');
  }
  return ctx;
}
