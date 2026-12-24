import { useEffect, useState } from 'react';
import {
  CalendarDays,
  CheckCircle2,
  Database,
  Download,
  FileText,
  ImagePlus,
  Inbox,
  Lock,
  LogOut,
  Megaphone,
  Newspaper,
  Plus,
  Trash2,
  Upload,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { useCms } from '../context/CmsContext';
import { SmartImage } from '../components/SmartImage';
import type {
  AdmissionApplication,
  GalleryAlbumItem,
  NewsArticle,
  SchoolEvent,
} from '../types/cms';
import { downloadBlob, escapeCsvCell, isSafeUrl, sanitizeInput } from '../utils/security';

type AdminTab =
  | 'overview'
  | 'announcements'
  | 'news'
  | 'events'
  | 'gallery'
  | 'admissions'
  | 'inquiries';

export function AdminPage() {
  const {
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
    fetchBackupExport,
  } = useCms();

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authBusy, setAuthBusy] = useState(false);

  const [tab, setTab] = useState<AdminTab>('overview');
  const [feedback, setFeedback] = useState('');

  // Announcements state
  const [topBanner, setTopBanner] = useState(cms.announcements.topBanner);
  const [showTopBanner, setShowTopBanner] = useState(cms.announcements.showTopBanner);
  const [heroHeadline, setHeroHeadline] = useState(cms.announcements.heroHeadline);
  const [heroIntro, setHeroIntro] = useState(cms.announcements.heroIntro);
  const [admissionsNote, setAdmissionsNote] = useState(cms.announcements.admissionsStatusNote);

  // News form
  const [newsTitle, setNewsTitle] = useState('');
  const [newsCategory, setNewsCategory] = useState<NewsArticle['category']>('Announcements');
  const [newsAuthor, setNewsAuthor] = useState('School Administration');
  const [newsExcerpt, setNewsExcerpt] = useState('');
  const [newsContent, setNewsContent] = useState('');

  // Event form
  const [evtTitle, setEvtTitle] = useState('');
  const [evtCategory, setEvtCategory] = useState<SchoolEvent['category']>('Celebration');
  const [evtTerm, setEvtTerm] = useState<SchoolEvent['term']>('Term 2');
  const [evtStart, setEvtStart] = useState('');
  const [evtEnd, setEvtEnd] = useState('');
  const [evtLocation, setEvtLocation] = useState('BonBerge Campus, Amarembo 1');
  const [evtDesc, setEvtDesc] = useState('');

  // Gallery upload form
  const [galTitle, setGalTitle] = useState('');
  const [galCategory, setGalCategory] = useState<GalleryAlbumItem['category']>('Graduation');
  const [galCaption, setGalCaption] = useState('');
  const [galImage, setGalImage] = useState('');

  // Admissions filter
  const [admFilter, setAdmFilter] = useState<'all' | 'new' | 'transfer'>('all');

  useEffect(() => {
    refreshAdminStatus();
  }, [refreshAdminStatus]);

  useEffect(() => {
    if (adminToken) {
      refreshProtectedRecords();
    }
  }, [adminToken, refreshProtectedRecords]);

  useEffect(() => {
    setTopBanner(cms.announcements.topBanner);
    setShowTopBanner(cms.announcements.showTopBanner);
    setHeroHeadline(cms.announcements.heroHeadline);
    setHeroIntro(cms.announcements.heroIntro);
    setAdmissionsNote(cms.announcements.admissionsStatusNote);
  }, [cms.announcements]);

  const flash = (msg: string) => {
    setFeedback(msg);
    window.setTimeout(() => setFeedback(''), 3000);
  };

  const handleSetup = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setAuthError('');
    if (password.length < 8) {
      setAuthError('Please choose a password of at least 8 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setAuthError('Passwords do not match.');
      return;
    }
    setAuthBusy(true);
    const res = await setupAdminPassword(password);
    setAuthBusy(false);
    if (!res.ok) setAuthError(res.error || 'Setup failed.');
    setPassword('');
    setConfirmPassword('');
  };

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setAuthError('');
    setAuthBusy(true);
    const res = await loginAdmin(password);
    setAuthBusy(false);
    if (!res.ok) setAuthError(res.error || 'Incorrect password.');
    setPassword('');
  };

  const handleSaveAnnouncements = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await saveCmsState({
      ...cms,
      announcements: {
        topBanner: sanitizeInput(topBanner, 240),
        showTopBanner,
        heroHeadline: sanitizeInput(heroHeadline, 180),
        heroIntro: sanitizeInput(heroIntro, 420),
        admissionsStatusNote: sanitizeInput(admissionsNote, 240),
      },
    });
    if (res.ok) flash('Page text and announcements saved.');
  };

  const handleAddNews = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsTitle.trim() || !newsContent.trim()) return;
    const item: NewsArticle = {
      id: `news-${Date.now()}`,
      title: sanitizeInput(newsTitle, 180),
      category: newsCategory,
      date: new Date().toISOString().slice(0, 10),
      author: sanitizeInput(newsAuthor, 80) || 'School Administration',
      excerpt: sanitizeInput(newsExcerpt || newsContent.slice(0, 140), 260),
      content: sanitizeInput(newsContent, 4000),
    };
    const res = await saveCmsState({ ...cms, news: [item, ...cms.news] });
    if (res.ok) {
      setNewsTitle('');
      setNewsExcerpt('');
      setNewsContent('');
      flash('News article published.');
    }
  };

  const handleDeleteNews = async (id: string) => {
    const res = await saveCmsState({ ...cms, news: cms.news.filter((n) => n.id !== id) });
    if (res.ok) flash('News article removed.');
  };

  const handleAddEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!evtTitle.trim() || !evtStart) return;
    const ev: SchoolEvent = {
      id: `evt-${Date.now()}`,
      title: sanitizeInput(evtTitle, 160),
      category: evtCategory,
      term: evtTerm,
      startDate: evtStart,
      endDate: evtEnd || undefined,
      location: sanitizeInput(evtLocation, 140) || 'BonBerge Campus',
      description: sanitizeInput(evtDesc, 500),
    };
    const res = await saveCmsState({ ...cms, events: [...cms.events, ev] });
    if (res.ok) {
      setEvtTitle('');
      setEvtStart('');
      setEvtEnd('');
      setEvtDesc('');
      flash('Event added & synchronized with School Calendar.');
    }
  };

  const handleDeleteEvent = async (id: string) => {
    const res = await saveCmsState({ ...cms, events: cms.events.filter((ev) => ev.id !== id) });
    if (res.ok) flash('Event removed from Events & Calendar.');
  };

  const handleGalleryFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      flash('Please select an image smaller than 2 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string' && reader.result.startsWith('data:image/')) {
        setGalImage(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddGallery = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!galTitle.trim() || !galImage.trim() || !isSafeUrl(galImage)) return;
    const item: GalleryAlbumItem = {
      id: `gal-${Date.now()}`,
      title: sanitizeInput(galTitle, 140),
      category: galCategory,
      caption: sanitizeInput(galCaption, 280),
      image: galImage.trim(),
      date: new Date().toISOString().slice(0, 7),
    };
    const res = await saveCmsState({ ...cms, gallery: [item, ...cms.gallery] });
    if (res.ok) {
      setGalTitle('');
      setGalCaption('');
      setGalImage('');
      flash('Photo added to Gallery album.');
    }
  };

  const handleDeleteGallery = async (id: string) => {
    const res = await saveCmsState({ ...cms, gallery: cms.gallery.filter((g) => g.id !== id) });
    if (res.ok) flash('Photo removed from Gallery.');
  };

  const handleDownloadJsonBackup = async () => {
    const data = await fetchBackupExport();
    if (!data) return;
    const stamp = new Date().toISOString().slice(0, 10);
    downloadBlob(
      JSON.stringify(data, null, 2),
      `bonberge-full-backup-${stamp}.json`,
      'application/json'
    );
    flash('Full JSON backup downloaded.');
  };

  const handleDownloadAdmissionsCsv = () => {
    const headers = [
      'Reference',
      'SubmittedAt',
      'Status',
      'ApplicantType',
      'StudentName',
      'DateOfBirth',
      'ApplyingClass',
      'SDMSCode',
      'PreviousSchool',
      'LastGrade',
      'ParentName',
      'ParentPhone',
      'Attachment',
      'PrivacyConsent',
    ];
    const rows = admissions.map((a) =>
      [
        a.reference,
        a.submittedAt,
        a.status,
        a.admissionType,
        a.studentName,
        a.dateOfBirth,
        a.applyingClass,
        a.sdmsCode,
        a.previousSchool,
        a.lastGrade,
        a.parentName,
        a.parentPhone,
        a.attachmentName || '',
        a.privacyConsent ? 'Yes' : 'No',
      ]
        .map(escapeCsvCell)
        .join(',')
    );
    const csv = [headers.join(','), ...rows].join('\n');
    const stamp = new Date().toISOString().slice(0, 10);
    downloadBlob(csv, `bonberge-admissions-${stamp}.csv`, 'text/csv;charset=utf-8');
    flash('Admissions CSV exported.');
  };

  // Unauthenticated view: First-Run Setup OR Staff Sign-In
  if (!adminToken) {
    return (
      <>
        <PageHeader
          kicker="Staff CMS · Protected"
          title="Staff Content Management Dashboard"
          subtitle="Authorized school administrators can edit announcements, publish news, synchronize calendar events, organize gallery photos, review SDMS applications, and export backups."
        />
        <section className="py-16 bg-[#FAF8F5]">
          <div className="mx-auto max-w-md px-4">
            <div className="rounded-2xl border border-[#E5DFD3] bg-white p-7 sm:p-8 shadow-sm">
              <div className="flex items-center gap-2.5 text-[#1B4332] mb-5">
                <Lock className="w-5 h-5 text-[#D97706]" />
                <h2 className="font-serif text-2xl font-semibold">
                  {adminStatus.needsSetup ? 'Set Up Admin Password' : 'Staff Sign In'}
                </h2>
              </div>

              {adminStatus.needsSetup ? (
                <form onSubmit={handleSetup} className="space-y-4">
                  <p className="text-xs leading-relaxed text-[#57534E]">
                    First-time setup: create a secure password (at least 8 characters) to lock this
                    CMS dashboard. It will be hashed securely on the server.
                  </p>
                  <div>
                    <label htmlFor="admin-new-pw" className="block text-sm font-semibold text-[#1C1917]">
                      Choose Admin Password
                    </label>
                    <input
                      id="admin-new-pw"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="mt-1.5 block w-full min-h-[46px] rounded-xl border border-[#D6CFC2] px-4 text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="admin-confirm-pw" className="block text-sm font-semibold text-[#1C1917]">
                      Confirm Password
                    </label>
                    <input
                      id="admin-confirm-pw"
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="mt-1.5 block w-full min-h-[46px] rounded-xl border border-[#D6CFC2] px-4 text-sm"
                    />
                  </div>
                  {authError && (
                    <p role="alert" className="text-xs font-medium text-red-600">
                      {authError}
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={authBusy}
                    className="min-h-[48px] w-full rounded-full bg-[#1B4332] text-sm font-semibold text-[#FAF8F5] hover:bg-[#143326] cursor-pointer"
                  >
                    {authBusy ? 'Saving...' : 'Create Password & Enter CMS'}
                  </button>
                </form>
              ) : (
                <form onSubmit={handleLogin} className="space-y-4">
                  <div>
                    <label htmlFor="admin-pw" className="block text-sm font-semibold text-[#1C1917]">
                      Staff Password
                    </label>
                    <input
                      id="admin-pw"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter authorized staff password"
                      className="mt-1.5 block w-full min-h-[46px] rounded-xl border border-[#D6CFC2] px-4 text-sm"
                    />
                  </div>
                  {authError && (
                    <p role="alert" className="text-xs font-medium text-red-600">
                      {authError}
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={authBusy}
                    className="min-h-[48px] w-full rounded-full bg-[#1B4332] text-sm font-semibold text-[#FAF8F5] hover:bg-[#143326] cursor-pointer"
                  >
                    {authBusy ? 'Signing in...' : 'Sign In to CMS'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </>
    );
  }

  const filteredAdmissions = admissions.filter(
    (a) => admFilter === 'all' || a.admissionType === admFilter
  );

  const tabs: { id: AdminTab; label: string; icon: typeof Megaphone }[] = [
    { id: 'overview', label: 'Overview & Backups', icon: Database },
    { id: 'announcements', label: 'Announcements & Text', icon: Megaphone },
    { id: 'news', label: 'News', icon: Newspaper },
    { id: 'events', label: 'Events & Calendar', icon: CalendarDays },
    { id: 'gallery', label: 'Gallery', icon: ImagePlus },
    { id: 'admissions', label: `Admissions (${admissions.length})`, icon: FileText },
    { id: 'inquiries', label: `Inquiries (${inquiries.length})`, icon: Inbox },
  ];

  return (
    <section className="py-10 sm:py-14 bg-[#FAF8F5] min-h-[75vh]">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Top Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-[#E5DFD3] bg-white p-5 sm:p-6">
          <div>
            <p className="text-xs font-semibold text-[#B45309]">BonBerge Staff CMS</p>
            <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1B4332]">
              School Content &amp; Admissions Dashboard
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleDownloadJsonBackup}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#1B4332] px-4 py-2 text-xs font-semibold text-[#FAF8F5] hover:bg-[#143326] cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Backup JSON
            </button>
            <button
              type="button"
              onClick={logoutAdmin}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#D6CFC2] bg-[#FAF8F5] px-4 py-2 text-xs font-semibold text-[#1C1917] cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Sign Out
            </button>
          </div>
        </div>

        {feedback && (
          <div className="flex items-center gap-2 rounded-xl border border-[#1B4332]/25 bg-[#E9F0EC] px-4 py-3 text-sm font-medium text-[#1B4332]">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            {feedback}
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-1.5 rounded-xl border border-[#E5DFD3] bg-white p-1.5">
          {tabs.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap cursor-pointer ${
                  tab === item.id
                    ? 'bg-[#1B4332] text-[#FAF8F5]'
                    : 'text-[#57534E] hover:bg-[#FAF8F5]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {item.label}
              </button>
            );
          })}
        </div>

        {/* OVERVIEW & BACKUPS */}
        {tab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
              {[
                ['News Articles', cms.news.length],
                ['Calendar Events', cms.events.length],
                ['Gallery Photos', cms.gallery.length],
                ['Applications', admissions.length],
                ['Inquiries', inquiries.length],
              ].map(([label, val]) => (
                <div key={String(label)} className="rounded-xl border border-[#E5DFD3] bg-white p-5">
                  <p className="text-xs text-[#57534E]">{label}</p>
                  <p className="mt-1 font-serif text-3xl font-semibold text-[#1B4332] tabular-nums">
                    {val}
                  </p>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-[#E5DFD3] bg-white p-6 sm:p-8 space-y-4">
              <h2 className="font-serif text-2xl font-semibold text-[#1B4332]">
                One-Click Full Data Backup
              </h2>
              <p className="text-sm text-[#57534E] max-w-2xl">
                Export all admissions, SDMS transfer records, inquiries, news articles, synchronized
                events, gallery entries, and page announcements anytime. Data is structured cleanly
                for Supabase/Firebase migration and automated nightly GitHub Actions backups.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleDownloadJsonBackup}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#1B4332] px-6 py-2.5 text-sm font-semibold text-[#FAF8F5] hover:bg-[#143326] cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  Download Full Data Backup (JSON)
                </button>
                <button
                  type="button"
                  onClick={handleDownloadAdmissionsCsv}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#1B4332]/25 bg-[#FAF8F5] px-6 py-2.5 text-sm font-semibold text-[#1B4332] hover:bg-[#E9F0EC] cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  Export Admissions (CSV)
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ANNOUNCEMENTS & TEXT */}
        {tab === 'announcements' && (
          <form
            onSubmit={handleSaveAnnouncements}
            className="rounded-2xl border border-[#E5DFD3] bg-white p-6 sm:p-8 space-y-5 max-w-3xl"
          >
            <h2 className="font-serif text-2xl font-semibold text-[#1B4332]">
              Edit Page Text &amp; Announcement Banner
            </h2>
            <label className="flex items-center gap-2.5 text-sm font-medium text-[#1C1917] cursor-pointer">
              <input
                type="checkbox"
                checked={showTopBanner}
                onChange={(e) => setShowTopBanner(e.target.checked)}
                className="h-4 w-4 accent-[#1B4332]"
              />
              Show announcement strip on website
            </label>
            <div>
              <label className="block text-sm font-semibold text-[#1C1917]">Top Announcement Text</label>
              <input
                type="text"
                value={topBanner}
                onChange={(e) => setTopBanner(e.target.value)}
                className="mt-1.5 block w-full min-h-[44px] rounded-xl border border-[#D6CFC2] px-4 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-[#1C1917]">Home Hero Headline</label>
              <input
                type="text"
                value={heroHeadline}
                onChange={(e) => setHeroHeadline(e.target.value)}
                className="mt-1.5 block w-full min-h-[44px] rounded-xl border border-[#D6CFC2] px-4 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-[#1C1917]">Home Hero Intro</label>
              <textarea
                rows={3}
                value={heroIntro}
                onChange={(e) => setHeroIntro(e.target.value)}
                className="mt-1.5 block w-full rounded-xl border border-[#D6CFC2] px-4 py-3 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-[#1C1917]">Admissions Status Note</label>
              <input
                type="text"
                value={admissionsNote}
                onChange={(e) => setAdmissionsNote(e.target.value)}
                className="mt-1.5 block w-full min-h-[44px] rounded-xl border border-[#D6CFC2] px-4 text-sm"
              />
            </div>
            <button
              type="submit"
              className="min-h-[46px] rounded-full bg-[#1B4332] px-7 text-sm font-semibold text-[#FAF8F5] hover:bg-[#143326] cursor-pointer"
            >
              Save Changes
            </button>
          </form>
        )}

        {/* NEWS */}
        {tab === 'news' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <form
              onSubmit={handleAddNews}
              className="lg:col-span-5 rounded-2xl border border-[#E5DFD3] bg-white p-6 space-y-4"
            >
              <h2 className="font-serif text-xl font-semibold text-[#1B4332]">Publish News Article</h2>
              <input
                type="text"
                placeholder="Article title *"
                value={newsTitle}
                onChange={(e) => setNewsTitle(e.target.value)}
                className="block w-full min-h-[44px] rounded-xl border border-[#D6CFC2] px-4 text-sm"
              />
              <div className="grid grid-cols-2 gap-3">
                <select
                  value={newsCategory}
                  onChange={(e) => setNewsCategory(e.target.value as NewsArticle['category'])}
                  className="block w-full min-h-[44px] rounded-xl border border-[#D6CFC2] px-3 text-sm"
                >
                  <option>Announcements</option>
                  <option>Academics</option>
                  <option>Community</option>
                  <option>Excursions</option>
                </select>
                <input
                  type="text"
                  placeholder="Author"
                  value={newsAuthor}
                  onChange={(e) => setNewsAuthor(e.target.value)}
                  className="block w-full min-h-[44px] rounded-xl border border-[#D6CFC2] px-3 text-sm"
                />
              </div>
              <input
                type="text"
                placeholder="Short summary (optional)"
                value={newsExcerpt}
                onChange={(e) => setNewsExcerpt(e.target.value)}
                className="block w-full min-h-[44px] rounded-xl border border-[#D6CFC2] px-4 text-sm"
              />
              <textarea
                rows={4}
                placeholder="Full article content *"
                value={newsContent}
                onChange={(e) => setNewsContent(e.target.value)}
                className="block w-full rounded-xl border border-[#D6CFC2] px-4 py-3 text-sm"
              />
              <button
                type="submit"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#1B4332] px-6 text-sm font-semibold text-[#FAF8F5] cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Publish Article
              </button>
            </form>

            <div className="lg:col-span-7 space-y-3">
              {cms.news.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start justify-between gap-4 rounded-xl border border-[#E5DFD3] bg-white p-5"
                >
                  <div>
                    <p className="text-xs font-semibold text-[#B45309] tabular-nums">
                      {item.category} · {item.date}
                    </p>
                    <h3 className="mt-1 font-serif text-lg font-semibold text-[#1B4332]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#57534E]">{item.excerpt}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteNews(item.id)}
                    aria-label="Delete article"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-red-200 text-red-600 hover:bg-red-50 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* EVENTS & CALENDAR */}
        {tab === 'events' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <form
              onSubmit={handleAddEvent}
              className="lg:col-span-5 rounded-2xl border border-[#E5DFD3] bg-white p-6 space-y-4"
            >
              <h2 className="font-serif text-xl font-semibold text-[#1B4332]">
                Add Event / Calendar Term Date
              </h2>
              <input
                type="text"
                placeholder="Event title *"
                value={evtTitle}
                onChange={(e) => setEvtTitle(e.target.value)}
                className="block w-full min-h-[44px] rounded-xl border border-[#D6CFC2] px-4 text-sm"
              />
              <div className="grid grid-cols-2 gap-3">
                <select
                  value={evtTerm}
                  onChange={(e) => setEvtTerm(e.target.value as SchoolEvent['term'])}
                  className="min-h-[44px] rounded-xl border border-[#D6CFC2] px-3 text-sm"
                >
                  <option>Term 1</option>
                  <option>Term 2</option>
                  <option>Term 3</option>
                </select>
                <select
                  value={evtCategory}
                  onChange={(e) => setEvtCategory(e.target.value as SchoolEvent['category'])}
                  className="min-h-[44px] rounded-xl border border-[#D6CFC2] px-3 text-sm"
                >
                  <option>Celebration</option>
                  <option>Term Date</option>
                  <option>Examination</option>
                  <option>Excursion</option>
                  <option>Parent Meeting</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium text-[#57534E]">Start Date *</label>
                  <input
                    type="date"
                    value={evtStart}
                    onChange={(e) => setEvtStart(e.target.value)}
                    className="mt-1 block w-full min-h-[44px] rounded-xl border border-[#D6CFC2] px-3 text-sm tabular-nums"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-[#57534E]">End Date</label>
                  <input
                    type="date"
                    value={evtEnd}
                    onChange={(e) => setEvtEnd(e.target.value)}
                    className="mt-1 block w-full min-h-[44px] rounded-xl border border-[#D6CFC2] px-3 text-sm tabular-nums"
                  />
                </div>
              </div>
              <input
                type="text"
                placeholder="Location"
                value={evtLocation}
                onChange={(e) => setEvtLocation(e.target.value)}
                className="block w-full min-h-[44px] rounded-xl border border-[#D6CFC2] px-4 text-sm"
              />
              <textarea
                rows={3}
                placeholder="Description"
                value={evtDesc}
                onChange={(e) => setEvtDesc(e.target.value)}
                className="block w-full rounded-xl border border-[#D6CFC2] px-4 py-3 text-sm"
              />
              <button
                type="submit"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#1B4332] px-6 text-sm font-semibold text-[#FAF8F5] cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Save &amp; Sync to Calendar
              </button>
            </form>

            <div className="lg:col-span-7 space-y-3">
              {[...cms.events]
                .sort((a, b) => a.startDate.localeCompare(b.startDate))
                .map((ev) => (
                  <div
                    key={ev.id}
                    className="flex items-start justify-between gap-4 rounded-xl border border-[#E5DFD3] bg-white p-5"
                  >
                    <div>
                      <p className="text-xs font-semibold text-[#B45309] tabular-nums">
                        {ev.startDate}
                        {ev.endDate ? ` – ${ev.endDate}` : ''} · {ev.term} · {ev.category}
                      </p>
                      <h3 className="mt-1 font-serif text-lg font-semibold text-[#1B4332]">
                        {ev.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-[#57534E]">{ev.description}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteEvent(ev.id)}
                      aria-label="Delete event"
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-red-200 text-red-600 hover:bg-red-50 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* GALLERY */}
        {tab === 'gallery' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <form
              onSubmit={handleAddGallery}
              className="lg:col-span-4 rounded-2xl border border-[#E5DFD3] bg-white p-6 space-y-4"
            >
              <h2 className="font-serif text-xl font-semibold text-[#1B4332]">Add Gallery Photo</h2>
              <input
                type="text"
                placeholder="Photo title *"
                value={galTitle}
                onChange={(e) => setGalTitle(e.target.value)}
                className="block w-full min-h-[44px] rounded-xl border border-[#D6CFC2] px-4 text-sm"
              />
              <select
                value={galCategory}
                onChange={(e) => setGalCategory(e.target.value as GalleryAlbumItem['category'])}
                className="block w-full min-h-[44px] rounded-xl border border-[#D6CFC2] px-3 text-sm"
              >
                <option>Graduation</option>
                <option>Field Trips</option>
                <option>Academics</option>
                <option>Campus Life</option>
              </select>
              <label className="flex min-h-[54px] cursor-pointer items-center gap-2 rounded-xl border border-dashed border-[#1B4332]/40 bg-[#FAF8F5] px-4 text-xs font-medium text-[#1B4332]">
                <Upload className="w-4 h-4" />
                <span>{galImage.startsWith('data:') ? 'Photo ready to upload' : 'Upload photo (max 2 MB)'}</span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleGalleryFileUpload}
                  className="sr-only"
                />
              </label>
              <input
                type="text"
                placeholder="Or enter path e.g. /assets/aistudio/1_da50a6dc.jpeg"
                value={galImage.startsWith('data:') ? '' : galImage}
                onChange={(e) => setGalImage(e.target.value)}
                className="block w-full min-h-[44px] rounded-xl border border-[#D6CFC2] px-4 text-xs"
              />
              <textarea
                rows={2}
                placeholder="Caption"
                value={galCaption}
                onChange={(e) => setGalCaption(e.target.value)}
                className="block w-full rounded-xl border border-[#D6CFC2] px-4 py-2.5 text-sm"
              />
              <button
                type="submit"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#1B4332] px-6 text-sm font-semibold text-[#FAF8F5] cursor-pointer"
              >
                <ImagePlus className="w-4 h-4" />
                Add to Album
              </button>
            </form>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {cms.gallery.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-[#E5DFD3] bg-white overflow-hidden"
                >
                  <div className="aspect-[16/10] bg-[#1B4332]">
                    <SmartImage
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full"
                      imgClassName="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="p-4 flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-semibold text-[#B45309]">{item.category}</p>
                      <p className="font-serif text-base font-semibold text-[#1B4332]">
                        {item.title}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteGallery(item.id)}
                      aria-label="Remove photo"
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-red-200 text-red-600 hover:bg-red-50 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ADMISSIONS */}
        {tab === 'admissions' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex gap-1 rounded-xl border border-[#E5DFD3] bg-white p-1">
                {(['all', 'new', 'transfer'] as const).map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setAdmFilter(f)}
                    className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold cursor-pointer ${
                      admFilter === f ? 'bg-[#1B4332] text-[#FAF8F5]' : 'text-[#57534E]'
                    }`}
                  >
                    {f === 'all' ? 'All' : f === 'new' ? 'New Beginner' : 'Transfer Student'}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={handleDownloadAdmissionsCsv}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#1B4332]/25 bg-white px-4 text-xs font-semibold text-[#1B4332] cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Export CSV
              </button>
            </div>

            {filteredAdmissions.length === 0 ? (
              <div className="rounded-2xl border border-[#E5DFD3] bg-white p-10 text-center text-sm text-[#57534E]">
                No admission applications submitted in this filter yet.
              </div>
            ) : (
              <div className="space-y-3">
                {filteredAdmissions.map((a) => (
                  <div
                    key={a.id}
                    className="rounded-2xl border border-[#E5DFD3] bg-white p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <p className="text-xs font-semibold text-[#B45309] tabular-nums">
                        {a.reference} ·{' '}
                        {a.admissionType === 'transfer' ? 'Transfer Student' : 'New Beginner'} ·{' '}
                        {a.applyingClass}
                      </p>
                      <h3 className="font-serif text-xl font-semibold text-[#1B4332]">
                        {a.studentName}
                      </h3>
                      <p className="text-xs text-[#57534E]">
                        DOB: {a.dateOfBirth} · Parent: {a.parentName} ({a.parentPhone})
                      </p>
                      {a.admissionType === 'transfer' && (
                        <p className="text-xs font-medium text-[#1B4332] tabular-nums">
                          SDMS: {a.sdmsCode} · Previous School: {a.previousSchool} ({a.lastGrade})
                        </p>
                      )}
                      {a.attachmentName && (
                        <p className="text-xs text-[#57534E]">Document: {a.attachmentName}</p>
                      )}
                    </div>
                    <select
                      value={a.status}
                      onChange={(e) =>
                        updateApplicationStatus(
                          a.id,
                          e.target.value as AdmissionApplication['status']
                        )
                      }
                      aria-label={`Status for ${a.studentName}`}
                      className="min-h-[40px] rounded-lg border border-[#D6CFC2] bg-[#FAF8F5] px-3 text-xs font-semibold text-[#1B4332]"
                    >
                      <option value="pending">Pending</option>
                      <option value="reviewed">Reviewed</option>
                      <option value="accepted">Accepted</option>
                      <option value="waitlisted">Waitlisted</option>
                    </select>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* INQUIRIES */}
        {tab === 'inquiries' && (
          <div className="space-y-3">
            {inquiries.length === 0 ? (
              <div className="rounded-2xl border border-[#E5DFD3] bg-white p-10 text-center text-sm text-[#57534E]">
                No parent inquiries received yet.
              </div>
            ) : (
              inquiries.map((inq) => (
                <div
                  key={inq.id}
                  className="rounded-2xl border border-[#E5DFD3] bg-white p-5 sm:p-6"
                >
                  <div className="flex flex-wrap justify-between gap-2 text-xs text-[#B45309] font-semibold">
                    <span>
                      {inq.subject} · {inq.source}
                    </span>
                    <span className="tabular-nums text-[#57534E]">
                      {new Date(inq.submittedAt).toLocaleDateString()}
                    </span>
                  </div>
                  <h3 className="mt-1 font-serif text-lg font-semibold text-[#1B4332]">
                    {inq.name}
                  </h3>
                  <p className="text-xs text-[#57534E] tabular-nums">
                    {[inq.phone, inq.email].filter(Boolean).join(' · ') || 'No contact info listed'}
                  </p>
                  <p className="mt-2 text-sm text-[#1C1917] leading-relaxed">{inq.message}</p>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </section>
  );
}
