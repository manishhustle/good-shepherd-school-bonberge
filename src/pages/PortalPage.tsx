import { useState } from 'react';
import { ArrowRight, ExternalLink, Info, Lock, LogOut, ShieldCheck } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import {
  authenticatePortalUser,
  getSisConfig,
  type PortalRole,
  type PortalUserSession,
} from '../services/portalIntegration';
import { useRouter } from '../context/RouterContext';

const ROLES: { id: PortalRole; label: string; hint: string; idPlaceholder: string }[] = [
  {
    id: 'parent',
    label: 'Current Parents',
    hint: 'Academic progress, attendance records, and term notices once connected to the school SIS.',
    idPlaceholder: 'Parent email or phone number',
  },
  {
    id: 'student',
    label: 'Students',
    hint: 'Class schedules, revision materials, and academic resources once SIS activation is complete.',
    idPlaceholder: 'Student ID / SDMS code',
  },
  {
    id: 'alumni',
    label: 'Alumni',
    hint: 'Official community updates for graduates since our 2006 pioneer Primary 6 national exam cohort.',
    idPlaceholder: 'Alumni email or cohort year',
  },
  {
    id: 'staff',
    label: 'Staff',
    hint: 'Authorized school administrators can manage public website content and records in the Staff CMS.',
    idPlaceholder: 'Staff email address',
  },
];

export function PortalPage() {
  const { navigate } = useRouter();
  const sisConfig = getSisConfig();
  const [role, setRole] = useState<PortalRole>('parent');
  const [identifier, setIdentifier] = useState('');
  const [passcode, setPasscode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [session, setSession] = useState<PortalUserSession | null>(null);

  const activeRole = ROLES.find((r) => r.id === role)!;

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const res = await authenticatePortalUser(role, identifier, passcode);
    setLoading(false);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    setSession(res.session);
    setPasscode('');
  };

  return (
    <>
      <PageHeader
        kicker="Students, Parents, Alumni & Staff Portal"
        title="Unified School Portal"
        subtitle="Role-based portal gateway for Current Parents, Students, Alumni, and Staff of Good Shepherd Nursery and Primary School (BonBerge)."
      />

      <section className="bg-[#ecf5f5] py-14 sm:py-20">
        <div className="mx-auto max-w-[1000px] px-4 sm:px-6 lg:px-8">
          {session ? (
            <div className="space-y-8 rounded-2xl border border-[#d4e4e3] bg-white p-6 sm:p-10 shadow-[0_12px_36px_rgba(15,62,85,0.05)]">
              <div className="flex flex-col justify-between gap-4 border-b border-[#d4e4e3] pb-6 sm:flex-row sm:items-center">
                <div>
                  <p className="text-xs font-semibold text-[#11a99d]">
                    Signed in · {activeRole.label} (Live SIS)
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-bold text-[#006d77] sm:text-3xl">
                    Welcome, {session.displayName}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSession(null)}
                  className="inline-flex min-h-[42px] items-center gap-2 self-start rounded-full border border-[#d4e4e3] bg-[#ecf5f5] px-4 py-2 text-xs font-semibold text-[#006d77] hover:bg-[#ecf5f5] cursor-pointer"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Sign Out
                </button>
              </div>

              {session.summaryCards.length > 0 && (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {session.summaryCards.map((card) => (
                    <div
                      key={card.label}
                      className="rounded-xl border border-[#d4e4e3] bg-[#ecf5f5] p-5"
                    >
                      <p className="text-xs text-[#64748b]">{card.label}</p>
                      <p className="mt-1 font-display text-2xl font-bold text-[#006d77] tabular-nums">
                        {card.value}
                      </p>
                      <p className="mt-1 text-xs text-[#334155]">{card.note}</p>
                    </div>
                  ))}
                </div>
              )}

              {session.role === 'staff' && (
                <div className="border-t border-[#d4e4e3] pt-6">
                  <button
                    type="button"
                    onClick={() => navigate('/admin')}
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#11a99d] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#005259] cursor-pointer"
                  >
                    Open Staff CMS Dashboard (/admin)
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="rounded-2xl border border-[#d4e4e3] bg-white p-6 shadow-[0_12px_36px_rgba(15,62,85,0.05)] sm:p-10">
              {/* Role Selector Tabs */}
              <div
                role="tablist"
                aria-label="Portal roles"
                className="mb-8 grid grid-cols-2 gap-2 sm:grid-cols-4"
              >
                {ROLES.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    role="tab"
                    aria-selected={role === r.id}
                    onClick={() => {
                      setRole(r.id);
                      setError('');
                    }}
                    className={`min-h-[44px] rounded-xl border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer sm:text-sm ${
                      role === r.id
                        ? 'border-[#006d77] bg-[#006d77] text-white'
                        : 'border-[#d4e4e3] bg-[#ecf5f5] text-[#334155] hover:border-[#11a99d] hover:text-[#006d77]'
                    }`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>

              <div className="mb-6">
                <h2 className="font-display text-2xl font-bold text-[#006d77]">
                  {activeRole.label} Portal
                </h2>
                <p className="mt-1.5 text-sm text-[#334155]">{activeRole.hint}</p>
              </div>

              {/* Staff shortcut works anytime */}
              {role === 'staff' && (
                <div className="mb-6 rounded-xl border border-[#11a99d]/30 bg-[#ecf5f5] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="font-display text-lg font-bold text-[#006d77]">
                      Authorized Staff Content Management
                    </p>
                    <p className="mt-1 text-xs text-[#334155]">
                      Sign in directly to update school statements, logo, news, events, gallery, and
                      admissions records.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('/admin')}
                    className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#11a99d] px-5 py-2 text-xs font-bold uppercase tracking-[0.04em] text-white hover:bg-[#005259] cursor-pointer"
                  >
                    <Lock className="h-3.5 w-3.5" />
                    Open Staff CMS
                  </button>
                </div>
              )}

              {/* Live SIS Login vs Clean Pending Activation Notice */}
              {sisConfig.isLiveConfigured ? (
                <div className="space-y-5">
                  {sisConfig.ssoUrl && (
                    <a
                      href={sisConfig.ssoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[#11a99d] bg-[#ecf5f5] px-6 py-2.5 text-sm font-bold text-[#006d77] hover:bg-[#e0f2f1]"
                    >
                      Continue with School SSO
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}

                  {sisConfig.apiBaseUrl && (
                    <form onSubmit={handleLogin} className="max-w-md space-y-4">
                      <div>
                        <label
                          htmlFor="portal-id"
                          className="block text-sm font-semibold text-[#006d77]"
                        >
                          Account ID or Email
                        </label>
                        <input
                          id="portal-id"
                          type="text"
                          value={identifier}
                          onChange={(e) => setIdentifier(e.target.value)}
                          placeholder={activeRole.idPlaceholder}
                          className="mt-1.5 block min-h-[46px] w-full rounded-xl border border-[#d4e4e3] bg-[#ecf5f5] px-4 py-2.5 text-sm focus:border-[#11a99d] focus:bg-white"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="portal-pass"
                          className="block text-sm font-semibold text-[#006d77]"
                        >
                          Access Code / Password
                        </label>
                        <input
                          id="portal-pass"
                          type="password"
                          value={passcode}
                          onChange={(e) => setPasscode(e.target.value)}
                          placeholder="Enter your portal access code"
                          className="mt-1.5 block min-h-[46px] w-full rounded-xl border border-[#d4e4e3] bg-[#ecf5f5] px-4 py-2.5 text-sm focus:border-[#11a99d] focus:bg-white"
                        />
                      </div>

                      {error && (
                        <p role="alert" className="text-xs font-medium text-red-600">
                          {error}
                        </p>
                      )}

                      <button
                        type="submit"
                        disabled={loading}
                        className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#11a99d] px-6 py-3 text-sm font-bold text-white hover:bg-[#005259] cursor-pointer"
                      >
                        <Lock className="h-4 w-4" />
                        {loading ? 'Signing in...' : `Sign In to ${activeRole.label} Portal`}
                      </button>
                    </form>
                  )}

                  <div className="flex items-start gap-3 rounded-xl border border-[#d4e4e3] bg-[#ecf5f5] p-4 text-xs text-[#334155]">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#11a99d]" />
                    <p>
                      Live SIS/SSO integration is enabled. Credentials are verified securely through
                      the school’s configured identity service.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="rounded-xl border border-[#d4e4e3] bg-[#ecf5f5] p-6 sm:p-8">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ecf5f5] text-[#11a99d]">
                      <Info className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold text-[#006d77]">
                        Portal Integration Pending Activation
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#334155]">
                        The live Student Information System (SIS) and Single Sign-On (SSO) endpoints
                        have not been activated yet. Once the school configures{' '}
                        <code className="rounded bg-white px-1.5 py-0.5 text-xs border border-[#d4e4e3]">
                          VITE_SIS_API_BASE_URL
                        </code>{' '}
                        or{' '}
                        <code className="rounded bg-white px-1.5 py-0.5 text-xs border border-[#d4e4e3]">
                          VITE_SIS_SSO_URL
                        </code>
                        , sign-in for Current Parents, Students, Alumni, and Staff will become
                        active automatically.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
