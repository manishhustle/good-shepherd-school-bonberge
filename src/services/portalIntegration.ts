/**
 * School Management System (SMS/SIS) Portal Integration Layer.
 *
 * Reads VITE_SIS_API_BASE_URL and VITE_SIS_SSO_URL from environment variables.
 * If either is empty or set to "none", the portal renders a clean
 * "Portal Integration Pending Activation" notice rather than broken links or mock logins.
 */

export type PortalRole = 'parent' | 'student' | 'alumni' | 'staff';

export interface PortalUserSession {
  role: PortalRole;
  displayName: string;
  identifier: string;
  mode: 'live-api';
  summaryCards: { label: string; value: string; note: string }[];
  recentItems: { title: string; date: string; detail: string }[];
}

export interface SisConfig {
  apiBaseUrl: string;
  ssoUrl: string;
  isLiveConfigured: boolean;
}

function cleanEnvUrl(raw: string | undefined): string {
  const val = (raw || '').trim();
  if (!val || val.toLowerCase() === 'none') return '';
  try {
    const parsed = new URL(val);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return val;
    }
  } catch {
    return '';
  }
  return '';
}

export function getSisConfig(): SisConfig {
  const apiBaseUrl = cleanEnvUrl(import.meta.env.VITE_SIS_API_BASE_URL as string | undefined);
  const ssoUrl = cleanEnvUrl(import.meta.env.VITE_SIS_SSO_URL as string | undefined);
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
  if (!config.apiBaseUrl) {
    return {
      ok: false,
      error:
        'Portal Integration Pending Activation. Please contact the school administration for live portal access.',
    };
  }

  try {
    const response = await fetch(`${config.apiBaseUrl.replace(/\/+$/, '')}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ role, identifier: cleanId, passcode: cleanPass }),
    });
    if (!response.ok) {
      return { ok: false, error: 'Portal credentials could not be verified by the SIS server.' };
    }
    const data = (await response.json()) as {
      displayName?: string;
      summaryCards?: { label: string; value: string; note: string }[];
      recentItems?: { title: string; date: string; detail: string }[];
    };
    return {
      ok: true,
      session: {
        role,
        displayName: data.displayName || cleanId,
        identifier: cleanId,
        mode: 'live-api',
        summaryCards: Array.isArray(data.summaryCards) ? data.summaryCards : [],
        recentItems: Array.isArray(data.recentItems) ? data.recentItems : [],
      },
    };
  } catch {
    return {
      ok: false,
      error:
        'Unable to reach the configured SIS server. Please try again or contact the school office.',
    };
  }
}
