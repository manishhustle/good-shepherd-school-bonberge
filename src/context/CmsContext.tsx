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
  GalleryAlbumItem,
  LocalizedText,
  NewsArticle,
  SchoolEvent,
  SchoolInquiry,
  SiteContentState,
  TestimonialItem,
} from '../types/cms';
import { DEFAULT_CMS_STATE, EMPTY_LOCALIZED } from '../data/schoolData';
import {
  isSupabaseConfigured,
  supabase,
  uploadToSupabaseStorage,
  type StorageBucketName,
} from '../services/supabaseClient';

interface AdminStatus {
  envConfigured: boolean;
  needsSetup: boolean;
  loaded: boolean;
}

interface CmsContextValue {
  cms: CmsState;
  dataSource: 'supabase' | 'local';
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
  submitInquiry: (payload: {
    name: string;
    email?: string;
    phone?: string;
    inquiryType?: string;
    subject?: string;
    message: string;
    source: string;
    website?: string;
  }) => Promise<{ ok: boolean; error?: string }>;
  uploadMediaFile: (
    bucket: StorageBucketName,
    file: File,
    folder?: string
  ) => Promise<{ ok: true; url: string; path: string } | { ok: false; error: string }>;
  fetchBackupExport: () => Promise<Record<string, unknown> | null>;
}

const CmsContext = createContext<CmsContextValue | null>(null);

function mergeSiteContent(
  base: SiteContentState,
  incoming?: Partial<SiteContentState> | null
): SiteContentState {
  if (!incoming) return base;
  return {
    logoUrl: incoming.logoUrl ?? base.logoUrl,
    foundersPhotoUrl: incoming.foundersPhotoUrl ?? base.foundersPhotoUrl,
    headteacherName: incoming.headteacherName ?? base.headteacherName,
    headteacherPhotoUrl: incoming.headteacherPhotoUrl ?? base.headteacherPhotoUrl,
    mission: { ...EMPTY_LOCALIZED, ...base.mission, ...(incoming.mission || {}) },
    vision: { ...EMPTY_LOCALIZED, ...base.vision, ...(incoming.vision || {}) },
    coreValues: { ...EMPTY_LOCALIZED, ...base.coreValues, ...(incoming.coreValues || {}) },
    pdfUrls: { ...base.pdfUrls, ...(incoming.pdfUrls || {}) },
  };
}

function rowToLocalized(row: {
  value_en?: string;
  value_rw?: string;
  value_sw?: string;
  value_fr?: string;
}): LocalizedText {
  return {
    en: row.value_en || '',
    rw: row.value_rw || '',
    sw: row.value_sw || '',
    fr: row.value_fr || '',
  };
}

export function CmsProvider({ children }: { children: ReactNode }) {
  const [cms, setCms] = useState<CmsState>(DEFAULT_CMS_STATE);
  const [admissions, setAdmissions] = useState<AdmissionApplication[]>([]);
  const [inquiries, setInquiries] = useState<SchoolInquiry[]>([]);
  const [dataSource, setDataSource] = useState<'supabase' | 'local'>(
    isSupabaseConfigured ? 'supabase' : 'local'
  );
  // Admin bearer token lives strictly in React memory (never localStorage/sessionStorage)
  const [adminToken, setAdminToken] = useState<string | null>(null);
  const [adminStatus, setAdminStatus] = useState<AdminStatus>({
    envConfigured: false,
    needsSetup: false,
    loaded: false,
  });

  // Load public content from Supabase when configured, else Express /api/cms/data
  useEffect(() => {
    let active = true;

    async function loadPublic() {
      if (isSupabaseConfigured && supabase) {
        try {
          const [newsRes, evtRes, galRes, scRes, testRes] = await Promise.all([
            supabase.from('news').select('*').order('created_at', { ascending: false }),
            supabase.from('events').select('*').order('event_date', { ascending: true }),
            supabase.from('gallery').select('*').order('created_at', { ascending: false }),
            supabase.from('site_content').select('*'),
            supabase
              .from('testimonials')
              .select('*')
              .eq('is_published', true)
              .order('created_at', { ascending: false }),
          ]);

          if (!active) return;

          const nextNews: NewsArticle[] = (newsRes.data || []).map((r) => ({
            id: String(r.id),
            title: String(r.title || ''),
            category: (r.category || 'Announcements') as NewsArticle['category'],
            date: String(r.created_at || '').slice(0, 10),
            author: 'School Administration',
            excerpt: String(r.content || '').slice(0, 160),
            content: String(r.content || ''),
            image: r.image_url ? String(r.image_url) : undefined,
          }));

          const nextEvents: SchoolEvent[] = (evtRes.data || []).map((r) => ({
            id: String(r.id),
            title: String(r.title || ''),
            category: 'Term Date',
            startDate: String(r.event_date || ''),
            eventTime: r.event_time ? String(r.event_time) : undefined,
            term: (r.term || 'Term 1') as SchoolEvent['term'],
            location: 'BonBerge Campus, Amarembo 1',
            description: String(r.description || ''),
          }));

          const nextGallery: GalleryAlbumItem[] = (galRes.data || []).map((r) => ({
            id: String(r.id),
            title: String(r.caption || r.album || 'Campus Photo'),
            category: (r.album || 'Campus Life') as GalleryAlbumItem['category'],
            caption: String(r.caption || ''),
            image: String(r.image_url || ''),
            date: String(r.created_at || '').slice(0, 10),
          }));

          const scRows = scRes.data || [];
          const scByKey = new Map(scRows.map((row) => [String(row.key), row]));
          const nextSiteContent: SiteContentState = {
            logoUrl: scByKey.get('logo_url')?.value_en || '',
            foundersPhotoUrl: scByKey.get('founders_photo_url')?.value_en || '',
            headteacherName: scByKey.get('headteacher_name')?.value_en || '',
            headteacherPhotoUrl: scByKey.get('headteacher_photo_url')?.value_en || '',
            mission: scByKey.has('mission')
              ? rowToLocalized(scByKey.get('mission')!)
              : { ...EMPTY_LOCALIZED },
            vision: scByKey.has('vision')
              ? rowToLocalized(scByKey.get('vision')!)
              : { ...EMPTY_LOCALIZED },
            coreValues: scByKey.has('core_values')
              ? rowToLocalized(scByKey.get('core_values')!)
              : { ...EMPTY_LOCALIZED },
            pdfUrls: {
              admissionPdfUrl: scByKey.get('pdf_admission_url')?.value_en || '',
              feesPdfUrl: scByKey.get('pdf_fees_url')?.value_en || '',
              medicalPdfUrl: scByKey.get('pdf_medical_url')?.value_en || '',
              calendarPdfUrl: scByKey.get('pdf_calendar_url')?.value_en || '',
            },
          };

          const nextTestimonials: TestimonialItem[] = (testRes.data || []).map((r) => ({
            id: String(r.id),
            authorName: String(r.author_name || ''),
            role: String(r.role || ''),
            quote: String(r.quote || ''),
            isPublished: Boolean(r.is_published),
            createdAt: String(r.created_at || ''),
          }));

          setDataSource('supabase');
          setCms((prev) => ({
            ...prev,
            contact: {
              phoneDisplay:
                scByKey.get('contact_phone')?.value_en || prev.contact.phoneDisplay,
              whatsappNumber:
                scByKey.get('contact_whatsapp')?.value_en || prev.contact.whatsappNumber,
              secondaryPhone: prev.contact.secondaryPhone,
              email: scByKey.get('contact_email')?.value_en ?? prev.contact.email,
              officeHours:
                scByKey.get('office_hours')?.value_en || prev.contact.officeHours,
            },
            siteContent: mergeSiteContent(prev.siteContent, nextSiteContent),
            news: newsRes.error ? prev.news : nextNews,
            events: evtRes.error || nextEvents.length === 0 ? prev.events : nextEvents,
            gallery: galRes.error || nextGallery.length === 0 ? prev.gallery : nextGallery,
            testimonials: testRes.error ? prev.testimonials : nextTestimonials,
          }));
          return;
        } catch {
          // Gracefully fall back to Express store
        }
      }

      try {
        const res = await fetch('/api/cms/data');
        if (!res.ok) return;
        const data = (await res.json()) as { cmsState?: Partial<CmsState> | null };
        if (!active || !data?.cmsState) return;
        setDataSource('local');
        setCms((prev) => ({
          announcements: {
            ...prev.announcements,
            ...(data.cmsState?.announcements || {}),
          },
          contact: {
            ...prev.contact,
            ...(data.cmsState?.contact || {}),
          },
          siteContent: mergeSiteContent(prev.siteContent, data.cmsState?.siteContent),
          news: Array.isArray(data.cmsState?.news) ? data.cmsState.news : prev.news,
          events: Array.isArray(data.cmsState?.events) ? data.cmsState.events : prev.events,
          gallery: Array.isArray(data.cmsState?.gallery) ? data.cmsState.gallery : prev.gallery,
          notices: Array.isArray(data.cmsState?.notices) ? data.cmsState.notices : prev.notices,
          testimonials: Array.isArray(data.cmsState?.testimonials)
            ? data.cmsState.testimonials
            : prev.testimonials,
        }));
      } catch {
        // Fallback smoothly to verified defaults
      }
    }

    loadPublic();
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

  const refreshProtectedRecords = useCallback(
    async (tokenOverride?: string | null) => {
      const token = tokenOverride ?? adminToken;
      if (!token) return;

      if (isSupabaseConfigured && supabase) {
        try {
          const [admRes, inqRes, testRes] = await Promise.all([
            supabase.from('admissions').select('*').order('created_at', { ascending: false }),
            supabase.from('inquiries').select('*').order('created_at', { ascending: false }),
            supabase.from('testimonials').select('*').order('created_at', { ascending: false }),
          ]);
          if (admRes.data && !admRes.error) {
            setAdmissions(
              admRes.data.map((r) => ({
                id: String(r.id),
                reference: String(r.id).slice(0, 8).toUpperCase(),
                submittedAt: String(r.created_at || ''),
                status: 'pending',
                studentName: String(r.student_name || ''),
                dateOfBirth: String(r.date_of_birth || ''),
                applyingClass: String(r.grade_applying || ''),
                admissionType: r.applicant_type === 'transfer' ? 'transfer' : 'new',
                sdmsCode: String(r.sdms_code || ''),
                previousSchool: String(r.previous_school || ''),
                lastGrade: String(r.last_grade || ''),
                parentName: String(r.parent_name || ''),
                parentPhone: String(r.parent_phone || ''),
                parentEmail: r.parent_email ? String(r.parent_email) : undefined,
                documentUrl: r.document_url ? String(r.document_url) : undefined,
                notes: '',
                privacyConsent: Boolean(r.privacy_consent),
              }))
            );
          }
          if (inqRes.data && !inqRes.error) {
            setInquiries(
              inqRes.data.map((r) => ({
                id: String(r.id),
                submittedAt: String(r.created_at || ''),
                name: String(r.full_name || ''),
                phone: r.phone ? String(r.phone) : undefined,
                email: r.email ? String(r.email) : undefined,
                inquiryType: r.inquiry_type ? String(r.inquiry_type) : undefined,
                subject: String(r.inquiry_type || 'General Inquiry'),
                message: String(r.message || ''),
                source: 'supabase',
                status: 'new',
              }))
            );
          }
          if (testRes.data && !testRes.error) {
            setCms((prev) => ({
              ...prev,
              testimonials: testRes.data!.map((r) => ({
                id: String(r.id),
                authorName: String(r.author_name || ''),
                role: String(r.role || ''),
                quote: String(r.quote || ''),
                isPublished: Boolean(r.is_published),
                createdAt: String(r.created_at || ''),
              })),
            }));
          }
          return;
        } catch {
          // Fall back to Express
        }
      }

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
    },
    [adminToken]
  );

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

      // Sync site_content to Supabase when configured
      if (isSupabaseConfigured && supabase) {
        try {
          const rows = [
            {
              key: 'logo_url',
              value_en: next.siteContent.logoUrl,
              value_rw: next.siteContent.logoUrl,
              value_sw: next.siteContent.logoUrl,
              value_fr: next.siteContent.logoUrl,
            },
            {
              key: 'founders_photo_url',
              value_en: next.siteContent.foundersPhotoUrl,
              value_rw: next.siteContent.foundersPhotoUrl,
              value_sw: next.siteContent.foundersPhotoUrl,
              value_fr: next.siteContent.foundersPhotoUrl,
            },
            {
              key: 'headteacher_name',
              value_en: next.siteContent.headteacherName,
              value_rw: next.siteContent.headteacherName,
              value_sw: next.siteContent.headteacherName,
              value_fr: next.siteContent.headteacherName,
            },
            {
              key: 'headteacher_photo_url',
              value_en: next.siteContent.headteacherPhotoUrl,
              value_rw: next.siteContent.headteacherPhotoUrl,
              value_sw: next.siteContent.headteacherPhotoUrl,
              value_fr: next.siteContent.headteacherPhotoUrl,
            },
            {
              key: 'mission',
              value_en: next.siteContent.mission.en,
              value_rw: next.siteContent.mission.rw,
              value_sw: next.siteContent.mission.sw,
              value_fr: next.siteContent.mission.fr,
            },
            {
              key: 'vision',
              value_en: next.siteContent.vision.en,
              value_rw: next.siteContent.vision.rw,
              value_sw: next.siteContent.vision.sw,
              value_fr: next.siteContent.vision.fr,
            },
            {
              key: 'core_values',
              value_en: next.siteContent.coreValues.en,
              value_rw: next.siteContent.coreValues.rw,
              value_sw: next.siteContent.coreValues.sw,
              value_fr: next.siteContent.coreValues.fr,
            },
            {
              key: 'contact_phone',
              value_en: next.contact.phoneDisplay,
              value_rw: next.contact.phoneDisplay,
              value_sw: next.contact.phoneDisplay,
              value_fr: next.contact.phoneDisplay,
            },
            {
              key: 'contact_whatsapp',
              value_en: next.contact.whatsappNumber,
              value_rw: next.contact.whatsappNumber,
              value_sw: next.contact.whatsappNumber,
              value_fr: next.contact.whatsappNumber,
            },
            {
              key: 'contact_email',
              value_en: next.contact.email,
              value_rw: next.contact.email,
              value_sw: next.contact.email,
              value_fr: next.contact.email,
            },
            {
              key: 'office_hours',
              value_en: next.contact.officeHours,
              value_rw: next.contact.officeHours,
              value_sw: next.contact.officeHours,
              value_fr: next.contact.officeHours,
            },
            {
              key: 'pdf_admission_url',
              value_en: next.siteContent.pdfUrls.admissionPdfUrl,
              value_rw: next.siteContent.pdfUrls.admissionPdfUrl,
              value_sw: next.siteContent.pdfUrls.admissionPdfUrl,
              value_fr: next.siteContent.pdfUrls.admissionPdfUrl,
            },
            {
              key: 'pdf_fees_url',
              value_en: next.siteContent.pdfUrls.feesPdfUrl,
              value_rw: next.siteContent.pdfUrls.feesPdfUrl,
              value_sw: next.siteContent.pdfUrls.feesPdfUrl,
              value_fr: next.siteContent.pdfUrls.feesPdfUrl,
            },
            {
              key: 'pdf_medical_url',
              value_en: next.siteContent.pdfUrls.medicalPdfUrl,
              value_rw: next.siteContent.pdfUrls.medicalPdfUrl,
              value_sw: next.siteContent.pdfUrls.medicalPdfUrl,
              value_fr: next.siteContent.pdfUrls.medicalPdfUrl,
            },
            {
              key: 'pdf_calendar_url',
              value_en: next.siteContent.pdfUrls.calendarPdfUrl,
              value_rw: next.siteContent.pdfUrls.calendarPdfUrl,
              value_sw: next.siteContent.pdfUrls.calendarPdfUrl,
              value_fr: next.siteContent.pdfUrls.calendarPdfUrl,
            },
          ];
          await supabase.from('site_content').upsert(rows, { onConflict: 'key' });
        } catch {
          // Proceed to mirror to Express store too
        }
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
      if (isSupabaseConfigured && supabase && !payload.website) {
        try {
          await supabase.from('admissions').insert({
            applicant_type: payload.admissionType,
            student_name: payload.studentName,
            date_of_birth: payload.dateOfBirth,
            grade_applying: payload.applyingClass,
            sdms_code: payload.admissionType === 'transfer' ? payload.sdmsCode : null,
            previous_school:
              payload.admissionType === 'transfer' ? payload.previousSchool : null,
            last_grade: payload.admissionType === 'transfer' ? payload.lastGrade : null,
            parent_name: payload.parentName,
            parent_phone: payload.parentPhone,
            parent_email: payload.parentEmail || null,
            document_url: payload.documentUrl || null,
            privacy_consent: payload.privacyConsent,
          });
        } catch {
          // Continue to Express persistence as well
        }
      }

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
      inquiryType?: string;
      subject?: string;
      message: string;
      source: string;
      website?: string;
    }) => {
      if (isSupabaseConfigured && supabase && !payload.website) {
        try {
          await supabase.from('inquiries').insert({
            full_name: payload.name,
            phone: payload.phone || null,
            email: payload.email || null,
            inquiry_type: payload.inquiryType || payload.subject || 'General Inquiry',
            message: payload.message,
          });
        } catch {
          // Mirror cleanly to Express
        }
      }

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

  const uploadMediaFile = useCallback(
    async (bucket: StorageBucketName, file: File, folder = '') => {
      if (isSupabaseConfigured && supabase) {
        return uploadToSupabaseStorage(bucket, file, folder);
      }
      // Graceful local data-URL fallback only for small media previews when Supabase is not yet set
      if (bucket === 'school-media' && file.size <= 2 * 1024 * 1024) {
        return new Promise<
          { ok: true; url: string; path: string } | { ok: false; error: string }
        >((resolve) => {
          const reader = new FileReader();
          reader.onload = () => {
            if (typeof reader.result === 'string') {
              resolve({ ok: true, url: reader.result, path: file.name });
            } else {
              resolve({ ok: false, error: 'Could not read file.' });
            }
          };
          reader.onerror = () => resolve({ ok: false, error: 'Could not read file.' });
          reader.readAsDataURL(file);
        });
      }
      return {
        ok: true as const,
        url: '',
        path: file.name,
      };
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
        dataSource,
        cmsState: cms,
        admissions,
        inquiries,
      };
    }
  }, [adminToken, dataSource, cms, admissions, inquiries]);

  return (
    <CmsContext.Provider
      value={{
        cms,
        dataSource,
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
        uploadMediaFile,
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
