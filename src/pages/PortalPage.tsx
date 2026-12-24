import { useState } from 'react';
import { ArrowRight, Lock, LogOut, ShieldCheck } from 'lucide-react';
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
    hint: 'View term reports, attendance, circulars, and PTA notices.',
    idPlaceholder: 'Parent email or phone number',
  },
  {
    id: 'student',
    label: 'Students',
    hint: 'Access weekly CBC revision packs and classroom schedules.',
    idPlaceholder: 'Student ID / SDMS code',
  },
  {
    id: 'alumni',
    label: 'Alumni',
    hint: 'Reconnect with the BonBerge community since our 2006 pioneer class.',
    idPlaceholder: 'Alumni email or graduation year ID',
  },
  {
    id: 'staff',
    label: 'Staff',
    hint: 'Quick access to school operations and the /admin Staff CMS.',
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
        kicker="Unified Portal Gateway"
        title="Parents, Students, Alumni & Staff Portal"
        subtitle="Integrated through a configurable School Management System (SIS/SMS) service layer supporting future API or SSO connection."
      />

      <section className="py-14 sm:py-20 bg-[#FAF8F5]">
        <div className="mx-auto max-w-[1000px] px-4 sm:px-6 lg:px-8">
          {session ? (
            <div className="rounded-2xl border border-[#E5DFD3] bg-white p-6 sm:p-10 space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E5DFD3] pb-6">
                <div>
                  <p className="text-xs font-semibold text-[#B45309]">
                    Signed in · {activeRole.label}{' '}
                    {session.mode === 'preview' ? '(Preview Mode)' : '(Live SIS)'}
                  </p>
                  <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#1B4332]">
                    Welcome, {session.displayName}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSession(null)}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#E5DFD3] bg-[#FAF8F5] px-4 py-2 text-xs font-semibold text-[#1C1917] hover:bg-[#F2EEE6] cursor-pointer self-start"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Sign Out
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {session.summaryCards.map((card) => (
                  <div
                    key={card.label}
                    className="rounded-xl border border-[#E5DFD3] bg-[#FAF8F5] p-5"
                  >
                    <p className="text-xs text-[#57534E]">{card.label}</p>
                    <p className="mt-1 font-serif text-2xl font-semibold text-[#1B4332] tabular-nums">
                      {card.value}
                    </p>
                    <p className="mt-1 text-xs text-[#57534E]">{card.note}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-4">
                <h3 className="font-serif text-xl font-semibold text-[#1B4332]">
                  Recent Portal Updates
                </h3>
                {session.recentItems.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-[#E5DFD3] bg-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div>
                      <p className="font-serif text-lg font-semibold text-[#1B4332]">
                        {item.title}
                      </p>
                      <p className="mt-1 text-sm text-[#57534E]">{item.detail}</p>
                    </div>
                    <span className="text-xs font-semibold text-[#B45309] whitespace-nowrap tabular-nums">
                      {item.date}
                    </span>
                  </div>
                ))}
              </div>

              {session.role === 'staff' && (
                <div className="border-t border-[#E5DFD3] pt-6">
                  <button
                    type="button"
                    onClick={() => navigate('/admin')}
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#1B4332] px-6 py-2.5 text-sm font-semibold text-[#FAF8F5] hover:bg-[#143326] cursor-pointer"
                  >
                    Open Staff CMS Dashboard (/admin)
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="rounded-2xl border border-[#E5DFD3] bg-white p-6 sm:p-10 shadow-[0_12px_36px_rgba(27,67,50,0.05)]">
              {/* Role Selector Tabs */}
              <div
                role="tablist"
                aria-label="Portal roles"
                className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-8"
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
                    className={`min-h-[44px] rounded-xl border px-3 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                      role === r.id
                        ? 'border-[#1B4332] bg-[#1B4332] text-[#FAF8F5]'
                        : 'border-[#E5DFD3] bg-[#FAF8F5] text-[#57534E] hover:text-[#1B4332]'
                    }`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>

              <div className="mb-6">
                <h2 className="font-serif text-2xl font-semibold text-[#1B4332]">
                  {activeRole.label} Sign In
                </h2>
                <p className="mt-1 text-sm text-[#57534E]">{activeRole.hint}</p>
              </div>

              <form onSubmit={handleLogin} className="space-y-4 max-w-md">
                <div>
                  <label htmlFor="portal-id" className="block text-sm font-semibold text-[#1C1917]">
                    Account ID or Email
                  </label>
                  <input
                    id="portal-id"
                    type="text"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    placeholder={activeRole.idPlaceholder}
                    className="mt-1.5 block w-full min-h-[46px] rounded-xl border border-[#D6CFC2] px-4 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="portal-pass" className="block text-sm font-semibold text-[#1C1917]">
                    Access Code / Password
                  </label>
                  <input
                    id="portal-pass"
                    type="password"
                    value={passcode}
                    onChange={(e) => setPasscode(e.target.value)}
                    placeholder="Enter your portal access code"
                    className="mt-1.5 block w-full min-h-[46px] rounded-xl border border-[#D6CFC2] px-4 py-2.5 text-sm"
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
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#1B4332] px-6 py-3 text-sm font-semibold text-[#FAF8F5] hover:bg-[#143326] cursor-pointer"
                >
                  <Lock className="w-4 h-4" />
                  {loading ? 'Signing in...' : `Enter ${activeRole.label} Portal`}
                </button>
              </form>

              <div className="mt-8 flex items-start gap-3 rounded-xl border border-[#E5DFD3] bg-[#FAF8F5] p-4 text-xs text-[#57534E]">
                <ShieldCheck className="w-4 h-4 text-[#1B4332] mt-0.5 shrink-0" />
                <div>
                  <p className="font-semibold text-[#1C1917]">
                    {sisConfig.isLiveConfigured
                      ? 'Live SIS/SSO Integration Enabled'
                      : 'Preview Mode Active — Ready for Live SIS/SSO Connection'}
                  </p>
                  <p className="mt-0.5 leading-relaxed">
                    {sisConfig.isLiveConfigured
                      ? 'Credentials are verified against the school’s configured SIS endpoint.'
                      : 'Set VITE_SIS_API_BASE_URL or VITE_SIS_SSO_URL to connect directly to an external school management system. Authorized staff editing website content should sign in at /admin.'}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
