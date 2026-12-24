/**
 * School Management System (SMS/SIS) Portal Integration Layer.
 *
 * Configure VITE_SIS_API_BASE_URL and VITE_SIS_SSO_URL in environment variables
 * to connect live to the school's existing SIS/SMS backend or SSO identity provider.
 * When unconfigured, falls back cleanly to a structured local preview session so
 * Parents, Students, Alumni, and Staff can explore portal workflows immediately.
 */

export type PortalRole = 'parent' | 'student' | 'alumni' | 'staff';

export interface PortalUserSession {
  role: PortalRole;
  displayName: string;
  identifier: string;
  mode: 'live-api' | 'preview';
  summaryCards: { label: string; value: string; note: string }[];
  recentItems: { title: string; date: string; detail: string }[];
}

export interface SisConfig {
  apiBaseUrl: string;
  ssoUrl: string;
  isLiveConfigured: boolean;
}

export function getSisConfig(): SisConfig {
  const apiBaseUrl = (import.meta.env.VITE_SIS_API_BASE_URL as string | undefined)?.trim() || '';
  const ssoUrl = (import.meta.env.VITE_SIS_SSO_URL as string | undefined)?.trim() || '';
  return {
    apiBaseUrl,
    ssoUrl,
    isLiveConfigured: Boolean(apiBaseUrl || ssoUrl),
  };
}

export async function authenticatePortalUser(
  role: PortalRole,
  identifier: string,
  passcode: string
): Promise<{ ok: true; session: PortalUserSession } | { ok: false; error: string }> {
  const cleanId = identifier.trim();
  const cleanPass = passcode.trim();
  if (!cleanId || !cleanPass) {
    return { ok: false, error: 'Please enter both your ID/email and access code.' };
  }

  const config = getSisConfig();
  if (config.apiBaseUrl) {
    try {
      const response = await fetch(`${config.apiBaseUrl.replace(/\/+$/, '')}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role, identifier: cleanId, passcode: cleanPass }),
      });
      if (!response.ok) {
        return { ok: false, error: 'Portal credentials could not be verified by the SIS server.' };
      }
      const data = (await response.json()) as { displayName?: string };
      return {
        ok: true,
        session: buildPreviewSession(role, cleanId, data.displayName || cleanId, 'live-api'),
      };
    } catch {
      return {
        ok: false,
        error: 'Unable to reach the configured SIS server. Please try again or contact the school office.',
      };
    }
  }

  // Fallback preview session (clearly labeled as preview mode)
  if (cleanPass.length < 4) {
    return { ok: false, error: 'Access code must be at least 4 characters.' };
  }
  return {
    ok: true,
    session: buildPreviewSession(role, cleanId, cleanId, 'preview'),
  };
}

function buildPreviewSession(
  role: PortalRole,
  identifier: string,
  displayName: string,
  mode: 'live-api' | 'preview'
): PortalUserSession {
  if (role === 'parent') {
    return {
      role,
      displayName,
      identifier,
      mode,
      summaryCards: [
        { label: 'Active Term', value: 'Term 2', note: 'Jan 14 – Apr 2, 2027' },
        { label: 'Attendance', value: '98%', note: 'Year-to-date overview' },
        { label: 'Next Report Day', value: 'Apr 2', note: 'Parent-teacher meeting' },
      ],
      recentItems: [
        {
          title: 'Term 2 Circular & Uniform Reminder',
          date: 'Jan 2027',
          detail: 'Review full uniform guidelines, arrival time (7:00 AM), and pick-up arrangements.',
        },
        {
          title: 'Educational Field Trip Consent Notice',
          date: 'Feb 2027',
          detail: 'Upcoming visits to Radio Rwanda (RBA), Senate, and Campaign Against Genocide Museum.',
        },
      ],
    };
  }
  if (role === 'student') {
    return {
      role,
      displayName,
      identifier,
      mode,
      summaryCards: [
        { label: 'Curriculum', value: 'CBC', note: 'Rwanda National Track' },
        { label: 'Next Assessment', value: 'Mid-Term', note: 'Continuous revision exercises' },
        { label: 'Library Reading', value: 'Active', note: 'Bilingual English & Kinyarwanda' },
      ],
      recentItems: [
        {
          title: 'Weekly Revision Practice Pack',
          date: 'This Week',
          detail: 'Mathematics, English comprehension, and Science & ICT exercises assigned by teachers.',
        },
        {
          title: 'Morning Assembly & Prayer',
          date: 'Daily · 7:00 AM',
          detail: 'Arrive neatly dressed before morning lessons start at 8:00 AM.',
        },
      ],
    };
  }
  if (role === 'alumni') {
    return {
      role,
      displayName,
      identifier,
      mode,
      summaryCards: [
        { label: 'Pioneer Cohort', value: '2006', note: 'First national exam class' },
        { label: 'Top Placements', value: 'National', note: 'Maranyundo, FAWE & beyond' },
        { label: 'Network', value: 'Active', note: 'BonBerge Alumni Community' },
      ],
      recentItems: [
        {
          title: 'Share Your Secondary & University Story',
          date: 'Open Call',
          detail: 'Inspire current Primary 6 candidates preparing for national examinations (PLE).',
        },
        {
          title: 'Annual Graduation & Homecoming Invitation',
          date: 'Jul 2, 2027',
          detail: 'Reconnect with teachers, Bishop Simon Nziramakenga, and fellow BonBerge graduates.',
        },
      ],
    };
  }
  return {
    role,
    displayName,
    identifier,
    mode,
    summaryCards: [
      { label: 'Campus', value: 'BonBerge', note: 'Amarembo 1, Nyabisindu' },
      { label: 'NESA Code', value: '121302', note: 'Registered private school' },
      { label: 'Staff Tools', value: 'Ready', note: 'CMS available at /admin' },
    ],
    recentItems: [
      {
        title: 'Open the Staff CMS Dashboard',
        date: 'Authorized Staff',
        detail: 'Publish news, update calendar events, manage gallery albums, and export backups.',
      },
      {
        title: 'Review Online Admissions',
        date: 'Ongoing',
        detail: 'Verify SDMS codes and uploaded documents for Transfer Students and New Beginners.',
      },
    ],
  };
}
