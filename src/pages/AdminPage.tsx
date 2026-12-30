import { useEffect, useState } from 'react';
import {
  CalendarDays,
  CheckCircle2,
  Database,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  ImagePlus,
  Inbox,
  Lock,
  LogOut,
  Megaphone,
  Pencil,
  Quote,
  Settings,
  Trash2,
  Upload,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { useCms } from '../context/CmsContext';
import { SmartImage } from '../components/SmartImage';
import { SCHOOL_INFO } from '../data/schoolData';
import type {
  AdmissionApplication,
  GalleryAlbumItem,
  LanguageCode,
  LocalizedText,
  NewsArticle,
  SchoolEvent,
  TestimonialItem,
} from '../types/cms';
import { downloadBlob, escapeCsvCell, isSafeUrl, sanitizeInput } from '../utils/security';

type AdminTab =
  | 'news'
  | 'events'
  | 'gallery'
  | 'profile'
  | 'testimonials'
  | 'admissions'
  | 'backup';

const LANG_OPTIONS: { code: LanguageCode; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'rw', label: 'RW' },
  { code: 'sw', label: 'SW' },
  { code: 'fr', label: 'FR' },
];

export function AdminPage() {
  const {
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
    uploadMediaFile,
    fetchBackupExport,
  } = useCms();

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authBusy, setAuthBusy] = useState(false);

  const [tab, setTab] = useState<AdminTab>('backup');
  const [feedback, setFeedback] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [uploading, setUploading] = useState(false);

  // Announcements state
  const [topBanner, setTopBanner] = useState(cms.announcements.topBanner);
  const [showTopBanner, setShowTopBanner] = useState(cms.announcements.showTopBanner);
  const [heroHeadline, setHeroHeadline] = useState(cms.announcements.heroHeadline);
  const [heroIntro, setHeroIntro] = useState(cms.announcements.heroIntro);
  const [admissionsNote, setAdmissionsNote] = useState(cms.announcements.admissionsStatusNote);

  // School Profile, Logo, Statements & Contact state
  const [statementLang, setStatementLang] = useState<LanguageCode>('en');
  const [logoUrl, setLogoUrl] = useState(cms.siteContent.logoUrl);
  const [foundersPhotoUrl, setFoundersPhotoUrl] = useState(cms.siteContent.foundersPhotoUrl);
  const [headteacherName, setHeadteacherName] = useState(cms.siteContent.headteacherName);
  const [headteacherPhotoUrl, setHeadteacherPhotoUrl] = useState(
    cms.siteContent.headteacherPhotoUrl
  );
  const [mission, setMission] = useState<LocalizedText>(cms.siteContent.mission);
  const [vision, setVision] = useState<LocalizedText>(cms.siteContent.vision);
  const [coreValues, setCoreValues] = useState<LocalizedText>(cms.siteContent.coreValues);
  const [pdfUrls, setPdfUrls] = useState(cms.siteContent.pdfUrls);
  const [contactPhoneDisplay, setContactPhoneDisplay] = useState(cms.contact.phoneDisplay);
  const [contactWhatsappNumber, setContactWhatsappNumber] = useState(cms.contact.whatsappNumber);
  const [contactSecondaryPhone, setContactSecondaryPhone] = useState(cms.contact.secondaryPhone);
  const [contactEmail, setContactEmail] = useState(cms.contact.email);
  const [contactOfficeHours, setContactOfficeHours] = useState(cms.contact.officeHours);

  // News form (create / edit)
  const [editingNewsId, setEditingNewsId] = useState<string | null>(null);
  const [newsTitle, setNewsTitle] = useState('');
  const [newsCategory, setNewsCategory] = useState<NewsArticle['category']>('Announcements');
  const [newsAuthor, setNewsAuthor] = useState('School Administration');
  const [newsExcerpt, setNewsExcerpt] = useState('');
  const [newsContent, setNewsContent] = useState('');
  const [newsImage, setNewsImage] = useState('');

  // Event form (create / edit)
  const [editingEvtId, setEditingEvtId] = useState<string | null>(null);
  const [evtTitle, setEvtTitle] = useState('');
  const [evtCategory, setEvtCategory] = useState<SchoolEvent['category']>('Term Date');
  const [evtTerm, setEvtTerm] = useState<SchoolEvent['term']>('Term 1');
  const [evtStart, setEvtStart] = useState('');
  const [evtEnd, setEvtEnd] = useState('');
  const [evtTime, setEvtTime] = useState('');
  const [evtLocation, setEvtLocation] = useState('BonBerge Campus, Amarembo 1');
  const [evtDesc, setEvtDesc] = useState('');

  // Gallery upload form
  const [galTitle, setGalTitle] = useState('');
  const [galCategory, setGalCategory] = useState<GalleryAlbumItem['category']>('Graduation');
  const [galCaption, setGalCaption] = useState('');
  const [galImage, setGalImage] = useState('');

  // Testimonial form (create / edit)
  const [editingTestId, setEditingTestId] = useState<string | null>(null);
  const [testAuthor, setTestAuthor] = useState('');
  const [testRole, setTestRole] = useState('');
  const [testQuote, setTestQuote] = useState('');
  const [testPublished, setTestPublished] = useState(true);

  // Admissions & Inquiries viewer
  const [admFilter, setAdmFilter] = useState<'all' | 'new' | 'transfer'>('all');
  const [recordView, setRecordView] = useState<'admissions' | 'inquiries'>('admissions');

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

  useEffect(() => {
    setContactPhoneDisplay(cms.contact.phoneDisplay);
    setContactWhatsappNumber(cms.contact.whatsappNumber);
    setContactSecondaryPhone(cms.contact.secondaryPhone);
    setContactEmail(cms.contact.email);
    setContactOfficeHours(cms.contact.officeHours);
  }, [cms.contact]);

  useEffect(() => {
    setLogoUrl(cms.siteContent.logoUrl);
    setFoundersPhotoUrl(cms.siteContent.foundersPhotoUrl);
    setHeadteacherName(cms.siteContent.headteacherName);
    setHeadteacherPhotoUrl(cms.siteContent.headteacherPhotoUrl);
    setMission(cms.siteContent.mission);
    setVision(cms.siteContent.vision);
    setCoreValues(cms.siteContent.coreValues);
    setPdfUrls(cms.siteContent.pdfUrls);
  }, [cms.siteContent]);

  const flash = (msg: string) => {
    setErrorMsg('');
    setFeedback(msg);
    window.setTimeout(() => setFeedback(''), 3500);
  };

  const flashError = (msg: string) => {
    setFeedback('');
    setErrorMsg(msg);
    window.setTimeout(() => setErrorMsg(''), 4500);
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

  // --- Announcements ---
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
    if (res.ok) flash('Announcements & hero text saved.');
    else flashError(res.error || 'Failed to save announcements.');
  };

  // --- News ---
  const resetNewsForm = () => {
    setEditingNewsId(null);
    setNewsTitle('');
    setNewsCategory('Announcements');
    setNewsAuthor('School Administration');
    setNewsExcerpt('');
    setNewsContent('');
    setNewsImage('');
  };

  const handleNewsImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const res = await uploadMediaFile('school-media', file, 'news');
    setUploading(false);
    if (!res.ok) {
      flashError(res.error);
      return;
    }
    if (res.url) setNewsImage(res.url);
    flash('News image uploaded.');
  };

  const handleSaveNews = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsTitle.trim() || !newsContent.trim()) {
      flashError('Please provide both a title and article content.');
      return;
    }
    if (newsImage.trim() && !isSafeUrl(newsImage.trim())) {
      flashError('Image URL must use https://, http://, or a valid uploaded path.');
      return;
    }
    const cleanArticle: NewsArticle = {
      id: editingNewsId || `news-${Date.now()}`,
      title: sanitizeInput(newsTitle, 180),
      category: newsCategory,
      date: editingNewsId
        ? cms.news.find((n) => n.id === editingNewsId)?.date || new Date().toISOString().slice(0, 10)
        : new Date().toISOString().slice(0, 10),
      author: sanitizeInput(newsAuthor, 80) || 'School Administration',
      excerpt: sanitizeInput(newsExcerpt || newsContent.slice(0, 150), 260),
      content: sanitizeInput(newsContent, 4000),
      image: newsImage.trim() || undefined,
    };
    const nextNews = editingNewsId
      ? cms.news.map((n) => (n.id === editingNewsId ? cleanArticle : n))
      : [cleanArticle, ...cms.news];
    const res = await saveCmsState({ ...cms, news: nextNews });
    if (res.ok) {
      resetNewsForm();
      flash(editingNewsId ? 'News article updated.' : 'News article published.');
    } else {
      flashError(res.error || 'Could not save article.');
    }
  };

  const handleEditNews = (item: NewsArticle) => {
    setEditingNewsId(item.id);
    setNewsTitle(item.title);
    setNewsCategory(item.category);
    setNewsAuthor(item.author);
    setNewsExcerpt(item.excerpt);
    setNewsContent(item.content);
    setNewsImage(item.image || '');
  };

  const handleDeleteNews = async (id: string) => {
    const res = await saveCmsState({ ...cms, news: cms.news.filter((n) => n.id !== id) });
    if (res.ok) {
      if (editingNewsId === id) resetNewsForm();
      flash('News article removed.');
    }
  };

  // --- Events ---
  const resetEventForm = () => {
    setEditingEvtId(null);
    setEvtTitle('');
    setEvtCategory('Term Date');
    setEvtTerm('Term 1');
    setEvtStart('');
    setEvtEnd('');
    setEvtTime('');
    setEvtLocation('BonBerge Campus, Amarembo 1');
    setEvtDesc('');
  };

  const handleSaveEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!evtTitle.trim() || !evtStart) {
      flashError('Please provide an event title and start date.');
      return;
    }
    const ev: SchoolEvent = {
      id: editingEvtId || `evt-${Date.now()}`,
      title: sanitizeInput(evtTitle, 160),
      category: evtCategory,
      term: evtTerm,
      startDate: evtStart,
      endDate: evtEnd || undefined,
      eventTime: sanitizeInput(evtTime, 60) || undefined,
      location: sanitizeInput(evtLocation, 140) || 'BonBerge Campus, Amarembo 1',
      description: sanitizeInput(evtDesc, 500),
    };
    const nextEvents = editingEvtId
      ? cms.events.map((item) => (item.id === editingEvtId ? ev : item))
      : [...cms.events, ev];
    const res = await saveCmsState({ ...cms, events: nextEvents });
    if (res.ok) {
      resetEventForm();
      flash(editingEvtId ? 'Event updated.' : 'Event added & synchronized with School Calendar.');
    } else {
      flashError(res.error || 'Could not save event.');
    }
  };

  const handleEditEvent = (ev: SchoolEvent) => {
    setEditingEvtId(ev.id);
    setEvtTitle(ev.title);
    setEvtCategory(ev.category);
    setEvtTerm(ev.term);
    setEvtStart(ev.startDate);
    setEvtEnd(ev.endDate || '');
    setEvtTime(ev.eventTime || '');
    setEvtLocation(ev.location);
    setEvtDesc(ev.description);
  };

  const handleDeleteEvent = async (id: string) => {
    const res = await saveCmsState({ ...cms, events: cms.events.filter((ev) => ev.id !== id) });
    if (res.ok) {
      if (editingEvtId === id) resetEventForm();
      flash('Event removed from Events & Calendar.');
    }
  };

  // --- Gallery ---
  const handleGalleryFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const res = await uploadMediaFile('school-media', file, 'gallery');
    setUploading(false);
    if (!res.ok) {
      flashError(res.error);
      return;
    }
    if (res.url) {
      setGalImage(res.url);
      flash('Photo ready to add to album.');
    } else {
      flashError('Configure Supabase Storage to upload files larger than 2 MB.');
    }
  };

  const handleAddGallery = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!galTitle.trim() || !galImage.trim() || !isSafeUrl(galImage.trim())) {
      flashError('Please enter a photo title and upload a valid image.');
      return;
    }
    const item: GalleryAlbumItem = {
      id: `gal-${Date.now()}`,
      title: sanitizeInput(galTitle, 140),
      category: galCategory,
      caption: sanitizeInput(galCaption, 280),
      image: galImage.trim(),
      date: new Date().toISOString().slice(0, 10),
    };
    const res = await saveCmsState({ ...cms, gallery: [item, ...cms.gallery] });
    if (res.ok) {
      setGalTitle('');
      setGalCaption('');
      setGalImage('');
      flash('Photo added to Gallery album.');
    } else {
      flashError(res.error || 'Could not add photo.');
    }
  };

  const handleDeleteGallery = async (id: string) => {
    const res = await saveCmsState({ ...cms, gallery: cms.gallery.filter((g) => g.id !== id) });
    if (res.ok) flash('Photo removed from Gallery.');
  };

  // --- School Profile, Logo, Statements & PDFs ---
  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const res = await uploadMediaFile('school-media', file, 'logo');
    setUploading(false);
    if (!res.ok) {
      flashError(res.error);
      return;
    }
    if (res.url) {
      setLogoUrl(res.url);
      flash('Logo uploaded. Click "Save School Profile" to publish.');
    }
  };

  const handlePdfUpload = async (
    key: keyof typeof pdfUrls,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const res = await uploadMediaFile('school-media', file, 'pdfs');
    setUploading(false);
    if (!res.ok) {
      flashError(res.error);
      return;
    }
    if (res.url) {
      setPdfUrls((prev) => ({ ...prev, [key]: res.url }));
      flash('PDF uploaded. Click "Save School Profile" to publish.');
    } else {
      flashError('Configure Supabase Storage (VITE_SUPABASE_URL) to upload PDF files.');
    }
  };

  const handleFoundersPhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const res = await uploadMediaFile('school-media', file, 'founders');
    setUploading(false);
    if (!res.ok) {
      flashError(res.error);
      return;
    }
    if (res.url) {
      setFoundersPhotoUrl(res.url);
      flash('Founders photo uploaded. Click "Save School Profile" to publish.');
    }
  };

  const handleHeadteacherPhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const res = await uploadMediaFile('school-media', file, 'headteacher');
    setUploading(false);
    if (!res.ok) {
      flashError(res.error);
      return;
    }
    if (res.url) {
      setHeadteacherPhotoUrl(res.url);
      flash('Headteacher photo uploaded. Click "Save School Profile" to publish.');
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedDigits = contactWhatsappNumber.replace(/\D/g, '');
    if (contactWhatsappNumber.trim() && cleanedDigits.length < 9) {
      flashError('Please enter a valid international WhatsApp number (digits only, e.g. 250783400955).');
      return;
    }
    if (logoUrl.trim() && !isSafeUrl(logoUrl.trim())) {
      flashError('Logo URL must be a valid https://, http://, or local path.');
      return;
    }
    if (foundersPhotoUrl.trim() && !isSafeUrl(foundersPhotoUrl.trim())) {
      flashError('Founders photo URL must be a valid https://, http://, or local path.');
      return;
    }
    if (headteacherPhotoUrl.trim() && !isSafeUrl(headteacherPhotoUrl.trim())) {
      flashError('Headteacher photo URL must be a valid https://, http://, or local path.');
      return;
    }
    const cleanLocalized = (obj: LocalizedText): LocalizedText => ({
      en: sanitizeInput(obj.en, 1200),
      rw: sanitizeInput(obj.rw, 1200),
      sw: sanitizeInput(obj.sw, 1200),
      fr: sanitizeInput(obj.fr, 1200),
    });

    const res = await saveCmsState({
      ...cms,
      contact: {
        phoneDisplay: sanitizeInput(contactPhoneDisplay, 60),
        whatsappNumber: cleanedDigits.slice(0, 18),
        secondaryPhone: sanitizeInput(contactSecondaryPhone, 60),
        email: sanitizeInput(contactEmail, 160),
        officeHours: sanitizeInput(contactOfficeHours, 120),
      },
      siteContent: {
        logoUrl: logoUrl.trim(),
        foundersPhotoUrl: foundersPhotoUrl.trim(),
        headteacherName: sanitizeInput(headteacherName, 120),
        headteacherPhotoUrl: headteacherPhotoUrl.trim(),
        mission: cleanLocalized(mission),
        vision: cleanLocalized(vision),
        coreValues: cleanLocalized(coreValues),
        pdfUrls: {
          admissionPdfUrl: isSafeUrl(pdfUrls.admissionPdfUrl) ? pdfUrls.admissionPdfUrl.trim() : '',
          feesPdfUrl: isSafeUrl(pdfUrls.feesPdfUrl) ? pdfUrls.feesPdfUrl.trim() : '',
          medicalPdfUrl: isSafeUrl(pdfUrls.medicalPdfUrl) ? pdfUrls.medicalPdfUrl.trim() : '',
          calendarPdfUrl: isSafeUrl(pdfUrls.calendarPdfUrl) ? pdfUrls.calendarPdfUrl.trim() : '',
        },
      },
    });
    if (res.ok) flash('School profile, logo, leadership details, statements, and PDFs saved.');
    else flashError(res.error || 'Could not save school profile.');
  };

  // --- Testimonials ---
  const resetTestimonialForm = () => {
    setEditingTestId(null);
    setTestAuthor('');
    setTestRole('');
    setTestQuote('');
    setTestPublished(true);
  };

  const handleSaveTestimonial = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!testAuthor.trim() || !testQuote.trim()) {
      flashError('Please enter both author name and quote.');
      return;
    }
    const item: TestimonialItem = {
      id: editingTestId || `test-${Date.now()}`,
      authorName: sanitizeInput(testAuthor, 120),
      role: sanitizeInput(testRole, 120) || 'Parent / Guardian',
      quote: sanitizeInput(testQuote, 1000),
      isPublished: testPublished,
      createdAt: editingTestId
        ? cms.testimonials.find((t) => t.id === editingTestId)?.createdAt || new Date().toISOString()
        : new Date().toISOString(),
    };
    const nextList = editingTestId
      ? cms.testimonials.map((t) => (t.id === editingTestId ? item : t))
      : [item, ...cms.testimonials];
    const res = await saveCmsState({ ...cms, testimonials: nextList });
    if (res.ok) {
      resetTestimonialForm();
      flash(editingTestId ? 'Testimonial updated.' : 'Testimonial saved.');
    } else {
      flashError(res.error || 'Could not save testimonial.');
    }
  };

  const handleToggleTestimonial = async (item: TestimonialItem) => {
    const nextList = cms.testimonials.map((t) =>
      t.id === item.id ? { ...t, isPublished: !t.isPublished } : t
    );
    const res = await saveCmsState({ ...cms, testimonials: nextList });
    if (res.ok) {
      flash(!item.isPublished ? 'Testimonial published.' : 'Testimonial hidden.');
    }
  };

  const handleDeleteTestimonial = async (id: string) => {
    const res = await saveCmsState({
      ...cms,
      testimonials: cms.testimonials.filter((t) => t.id !== id),
    });
    if (res.ok) {
      if (editingTestId === id) resetTestimonialForm();
      flash('Testimonial deleted.');
    }
  };

  // --- Backups (JSON & CSV) ---
  const handleDownloadJsonBackup = async () => {
    const data = await fetchBackupExport();
    if (!data) {
      flashError('Could not generate backup right now.');
      return;
    }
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
      'ParentEmail',
      'DocumentUrl',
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
        a.parentEmail || '',
        a.documentUrl || '',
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

  const handleDownloadInquiriesCsv = () => {
    const headers = ['SubmittedAt', 'Name', 'Phone', 'Email', 'InquiryType', 'Subject', 'Message'];
    const rows = inquiries.map((inq) =>
      [
        inq.submittedAt,
        inq.name,
        inq.phone || '',
        inq.email || '',
        inq.inquiryType || '',
        inq.subject,
        inq.message,
      ]
        .map(escapeCsvCell)
        .join(',')
    );
    const csv = [headers.join(','), ...rows].join('\n');
    const stamp = new Date().toISOString().slice(0, 10);
    downloadBlob(csv, `bonberge-inquiries-${stamp}.csv`, 'text/csv;charset=utf-8');
    flash('Inquiries CSV exported.');
  };

  // Unauthenticated view: First-Run Setup OR Staff Sign-In
  if (!adminToken) {
    return (
      <>
        <PageHeader
          kicker="Staff CMS · Protected"
          title="Staff Content Management Dashboard"
          subtitle={`Authorized administrators of ${SCHOOL_INFO.name} can manage news, calendar events, gallery photos, logo, Mission/Vision/Values, official PDFs, testimonials, admissions, and backups.`}
        />
        <section className="py-16 bg-[#ecf5f5]">
          <div className="mx-auto max-w-md px-4">
            <div className="rounded-2xl border border-[#d4e4e3] bg-white p-7 sm:p-8 shadow-sm">
              <div className="flex items-center gap-2.5 text-[#006d77] mb-5">
                <Lock className="w-5 h-5 text-[#11a99d]" />
                <h2 className="font-display text-2xl font-semibold">
                  {adminStatus.needsSetup ? 'Set Up Admin Password' : 'Staff Sign In'}
                </h2>
              </div>

              {adminStatus.needsSetup ? (
                <form onSubmit={handleSetup} className="space-y-4">
                  <p className="text-xs leading-relaxed text-[#334155]">
                    First-time setup: create a secure password (at least 8 characters) to lock this
                    CMS dashboard. It will be hashed securely on the server.
                  </p>
                  <div>
                    <label
                      htmlFor="admin-new-pw"
                      className="block text-sm font-semibold text-[#1e293b]"
                    >
                      Choose Admin Password
                    </label>
                    <input
                      id="admin-new-pw"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="mt-1.5 block w-full min-h-[46px] rounded-xl border border-[#cbd5e1] px-4 text-sm"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="admin-confirm-pw"
                      className="block text-sm font-semibold text-[#1e293b]"
                    >
                      Confirm Password
                    </label>
                    <input
                      id="admin-confirm-pw"
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="mt-1.5 block w-full min-h-[46px] rounded-xl border border-[#cbd5e1] px-4 text-sm"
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
                    className="min-h-[48px] w-full rounded-full bg-[#006d77] text-sm font-semibold text-[#ecf5f5] hover:bg-[#005259] cursor-pointer"
                  >
                    {authBusy ? 'Saving...' : 'Create Password & Enter CMS'}
                  </button>
                </form>
              ) : (
                <form onSubmit={handleLogin} className="space-y-4">
                  <div>
                    <label htmlFor="admin-pw" className="block text-sm font-semibold text-[#1e293b]">
                      Staff Password
                    </label>
                    <input
                      id="admin-pw"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter authorized staff password"
                      className="mt-1.5 block w-full min-h-[46px] rounded-xl border border-[#cbd5e1] px-4 text-sm"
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
                    className="min-h-[48px] w-full rounded-full bg-[#006d77] text-sm font-semibold text-[#ecf5f5] hover:bg-[#005259] cursor-pointer"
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
    { id: 'news', label: 'News & Announcements', icon: Megaphone },
    { id: 'events', label: 'Events & Calendar', icon: CalendarDays },
    { id: 'gallery', label: 'Gallery Manager', icon: ImagePlus },
    { id: 'profile', label: 'School Profile, Logo & PDFs', icon: Settings },
    { id: 'testimonials', label: 'Testimonials', icon: Quote },
    {
      id: 'admissions',
      label: `Admissions & Inquiries (${admissions.length + inquiries.length})`,
      icon: FileText,
    },
    { id: 'backup', label: 'One-Click Backup', icon: Database },
  ];

  return (
    <section className="min-h-[80vh] bg-[#ecf5f5] py-10 md:py-12">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Top Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-[#d4e4e3] bg-white p-5 sm:p-6">
          <div>
            <p className="text-xs font-semibold text-[#11a99d]">
              BonBerge Staff CMS ·{' '}
              {dataSource === 'supabase'
                ? 'Supabase Connected'
                : 'Local Server Store (Configure VITE_SUPABASE_URL to sync)'}
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#006d77]">
              {SCHOOL_INFO.name}
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleDownloadJsonBackup}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#006d77] px-4 py-2 text-xs font-semibold text-[#ecf5f5] hover:bg-[#005259] cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Backup JSON
            </button>
            <button
              type="button"
              onClick={logoutAdmin}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#cbd5e1] bg-[#ecf5f5] px-4 py-2 text-xs font-semibold text-[#1e293b] cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Sign Out
            </button>
          </div>
        </div>

        {feedback && (
          <div className="flex items-center gap-2 rounded-xl border border-[#006d77]/25 bg-[#ecf5f5] px-4 py-3 text-sm font-medium text-[#006d77]">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            {feedback}
          </div>
        )}

        {errorMsg && (
          <div
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
          >
            {errorMsg}
          </div>
        )}

        {/* Navigation Tabs (scrollable cleanly on mobile) */}
        <div className="flex overflow-x-auto gap-1.5 rounded-xl border border-[#d4e4e3] bg-white p-1.5">
          {tabs.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap cursor-pointer ${
                  tab === item.id
                    ? 'bg-[#006d77] text-[#ecf5f5]'
                    : 'text-[#334155] hover:bg-[#ecf5f5]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {item.label}
              </button>
            );
          })}
        </div>

        {/* 1. NEWS & ANNOUNCEMENTS */}
        {tab === 'news' && (
          <div className="space-y-6">
            <form
              onSubmit={handleSaveAnnouncements}
              className="rounded-2xl border border-[#d4e4e3] bg-white p-6 space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <h2 className="font-display text-xl font-semibold text-[#006d77]">
                  Homepage Hero Text &amp; Announcement Banner
                </h2>
                <label className="flex items-center gap-2 text-xs font-semibold text-[#1e293b] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showTopBanner}
                    onChange={(e) => setShowTopBanner(e.target.checked)}
                    className="h-4 w-4 accent-[#006d77]"
                  />
                  Show top banner
                </label>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Top announcement strip text"
                  value={topBanner}
                  onChange={(e) => setTopBanner(e.target.value)}
                  className="block w-full min-h-[44px] rounded-xl border border-[#cbd5e1] px-4 text-sm"
                />
                <input
                  type="text"
                  placeholder="Admissions status note"
                  value={admissionsNote}
                  onChange={(e) => setAdmissionsNote(e.target.value)}
                  className="block w-full min-h-[44px] rounded-xl border border-[#cbd5e1] px-4 text-sm"
                />
              </div>
              <input
                type="text"
                placeholder="Home hero headline (English)"
                value={heroHeadline}
                onChange={(e) => setHeroHeadline(e.target.value)}
                className="block w-full min-h-[44px] rounded-xl border border-[#cbd5e1] px-4 text-sm"
              />
              <textarea
                rows={2}
                placeholder="Home hero intro text (English)"
                value={heroIntro}
                onChange={(e) => setHeroIntro(e.target.value)}
                className="block w-full rounded-xl border border-[#cbd5e1] px-4 py-2.5 text-sm"
              />
              <button
                type="submit"
                className="min-h-[42px] rounded-full bg-[#006d77] px-6 text-xs font-semibold text-[#ecf5f5] hover:bg-[#005259] cursor-pointer"
              >
                Save Announcements
              </button>
            </form>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <form
                onSubmit={handleSaveNews}
                className="lg:col-span-5 rounded-2xl border border-[#d4e4e3] bg-white p-6 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-xl font-semibold text-[#006d77]">
                    {editingNewsId ? 'Edit News Article' : 'Publish News Article'}
                  </h2>
                  {editingNewsId && (
                    <button
                      type="button"
                      onClick={resetNewsForm}
                      className="text-xs font-semibold text-[#11a99d] underline cursor-pointer"
                    >
                      Cancel Edit
                    </button>
                  )}
                </div>
                <input
                  type="text"
                  placeholder="Article title *"
                  value={newsTitle}
                  onChange={(e) => setNewsTitle(e.target.value)}
                  className="block w-full min-h-[44px] rounded-xl border border-[#cbd5e1] px-4 text-sm"
                />
                <div className="grid grid-cols-2 gap-3">
                  <select
                    value={newsCategory}
                    onChange={(e) => setNewsCategory(e.target.value as NewsArticle['category'])}
                    className="block w-full min-h-[44px] rounded-xl border border-[#cbd5e1] px-3 text-sm"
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
                    className="block w-full min-h-[44px] rounded-xl border border-[#cbd5e1] px-3 text-sm"
                  />
                </div>
                <input
                  type="text"
                  placeholder="Short summary (optional)"
                  value={newsExcerpt}
                  onChange={(e) => setNewsExcerpt(e.target.value)}
                  className="block w-full min-h-[44px] rounded-xl border border-[#cbd5e1] px-4 text-sm"
                />
                <label className="flex min-h-[48px] cursor-pointer items-center gap-2 rounded-xl border border-dashed border-[#006d77]/35 bg-[#ecf5f5] px-4 text-xs font-medium text-[#006d77]">
                  <Upload className="w-4 h-4 shrink-0" />
                  <span className="truncate">
                    {uploading
                      ? 'Uploading...'
                      : newsImage
                      ? 'Cover image attached'
                      : 'Optional cover photo (JPG/PNG/WebP)'}
                  </span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleNewsImageUpload}
                    className="sr-only"
                  />
                </label>
                <textarea
                  rows={4}
                  placeholder="Full article content *"
                  value={newsContent}
                  onChange={(e) => setNewsContent(e.target.value)}
                  className="block w-full rounded-xl border border-[#cbd5e1] px-4 py-3 text-sm"
                />
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#006d77] px-6 text-sm font-semibold text-[#ecf5f5] hover:bg-[#005259] cursor-pointer"
                >
                  {editingNewsId ? 'Update Article' : 'Publish Article'}
                </button>
              </form>

              <div className="lg:col-span-7 space-y-3">
                {cms.news.length === 0 ? (
                  <div className="rounded-2xl border border-[#d4e4e3] bg-white p-10 text-center text-sm text-[#334155]">
                    No news articles published yet.
                  </div>
                ) : (
                  cms.news.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-start justify-between gap-4 rounded-xl border border-[#d4e4e3] bg-white p-5"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-[#11a99d] tabular-nums">
                          {item.category} · {item.date}
                        </p>
                        <h3 className="mt-1 font-display text-lg font-semibold text-[#006d77]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs text-[#334155] line-clamp-2">{item.excerpt}</p>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleEditNews(item)}
                          aria-label="Edit article"
                          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#d4e4e3] text-[#006d77] hover:bg-[#ecf5f5] cursor-pointer"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteNews(item.id)}
                          aria-label="Delete article"
                          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-red-200 text-red-600 hover:bg-red-50 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {/* 2. EVENTS & CALENDAR */}
        {tab === 'events' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <form
              onSubmit={handleSaveEvent}
              className="lg:col-span-5 rounded-2xl border border-[#d4e4e3] bg-white p-6 space-y-4"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-semibold text-[#006d77]">
                  {editingEvtId ? 'Edit Event' : 'Add Event / Term Date'}
                </h2>
                {editingEvtId && (
                  <button
                    type="button"
                    onClick={resetEventForm}
                    className="text-xs font-semibold text-[#11a99d] underline cursor-pointer"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>
              <input
                type="text"
                placeholder="Event title *"
                value={evtTitle}
                onChange={(e) => setEvtTitle(e.target.value)}
                className="block w-full min-h-[44px] rounded-xl border border-[#cbd5e1] px-4 text-sm"
              />
              <div className="grid grid-cols-2 gap-3">
                <select
                  value={evtTerm}
                  onChange={(e) => setEvtTerm(e.target.value as SchoolEvent['term'])}
                  className="min-h-[44px] rounded-xl border border-[#cbd5e1] px-3 text-sm"
                >
                  <option>Term 1</option>
                  <option>Term 2</option>
                  <option>Term 3</option>
                </select>
                <select
                  value={evtCategory}
                  onChange={(e) => setEvtCategory(e.target.value as SchoolEvent['category'])}
                  className="min-h-[44px] rounded-xl border border-[#cbd5e1] px-3 text-sm"
                >
                  <option>Term Date</option>
                  <option>Examination</option>
                  <option>Excursion</option>
                  <option>Celebration</option>
                  <option>Parent Meeting</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium text-[#334155]">Start Date *</label>
                  <input
                    type="date"
                    value={evtStart}
                    onChange={(e) => setEvtStart(e.target.value)}
                    className="mt-1 block w-full min-h-[44px] rounded-xl border border-[#cbd5e1] px-3 text-sm tabular-nums"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-[#334155]">End Date</label>
                  <input
                    type="date"
                    value={evtEnd}
                    onChange={(e) => setEvtEnd(e.target.value)}
                    className="mt-1 block w-full min-h-[44px] rounded-xl border border-[#cbd5e1] px-3 text-sm tabular-nums"
                  />
                </div>
              </div>
              <input
                type="text"
                placeholder="Event time (optional, e.g. 08:30 AM)"
                value={evtTime}
                onChange={(e) => setEvtTime(e.target.value)}
                className="block w-full min-h-[44px] rounded-xl border border-[#cbd5e1] px-4 text-sm"
              />
              <input
                type="text"
                placeholder="Location"
                value={evtLocation}
                onChange={(e) => setEvtLocation(e.target.value)}
                className="block w-full min-h-[44px] rounded-xl border border-[#cbd5e1] px-4 text-sm"
              />
              <textarea
                rows={3}
                placeholder="Description"
                value={evtDesc}
                onChange={(e) => setEvtDesc(e.target.value)}
                className="block w-full rounded-xl border border-[#cbd5e1] px-4 py-3 text-sm"
              />
              <button
                type="submit"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#006d77] px-6 text-sm font-semibold text-[#ecf5f5] cursor-pointer"
              >
                {editingEvtId ? 'Update Event' : 'Save & Sync to Calendar'}
              </button>
            </form>

            <div className="lg:col-span-7 space-y-3">
              {[...cms.events]
                .sort((a, b) => a.startDate.localeCompare(b.startDate))
                .map((ev) => (
                  <div
                    key={ev.id}
                    className="flex items-start justify-between gap-4 rounded-xl border border-[#d4e4e3] bg-white p-5"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#11a99d] tabular-nums">
                        {ev.startDate}
                        {ev.endDate ? ` – ${ev.endDate}` : ''}
                        {ev.eventTime ? ` · ${ev.eventTime}` : ''} · {ev.term} · {ev.category}
                      </p>
                      <h3 className="mt-1 font-display text-lg font-semibold text-[#006d77]">
                        {ev.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-[#334155]">{ev.description}</p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleEditEvent(ev)}
                        aria-label="Edit event"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#d4e4e3] text-[#006d77] hover:bg-[#ecf5f5] cursor-pointer"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteEvent(ev.id)}
                        aria-label="Delete event"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-red-200 text-red-600 hover:bg-red-50 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* 3. GALLERY MANAGER */}
        {tab === 'gallery' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <form
              onSubmit={handleAddGallery}
              className="lg:col-span-4 rounded-2xl border border-[#d4e4e3] bg-white p-6 space-y-4"
            >
              <h2 className="font-display text-xl font-semibold text-[#006d77]">
                Add Gallery Photo
              </h2>
              <input
                type="text"
                placeholder="Photo title *"
                value={galTitle}
                onChange={(e) => setGalTitle(e.target.value)}
                className="block w-full min-h-[44px] rounded-xl border border-[#cbd5e1] px-4 text-sm"
              />
              <select
                value={galCategory}
                onChange={(e) => setGalCategory(e.target.value as GalleryAlbumItem['category'])}
                className="block w-full min-h-[44px] rounded-xl border border-[#cbd5e1] px-3 text-sm"
              >
                <option>Graduation</option>
                <option>Field Trips</option>
                <option>Academics</option>
                <option>Campus Life</option>
              </select>
              <label className="flex min-h-[54px] cursor-pointer items-center gap-2 rounded-xl border border-dashed border-[#006d77]/40 bg-[#ecf5f5] px-4 text-xs font-medium text-[#006d77]">
                <Upload className="w-4 h-4 shrink-0" />
                <span>
                  {uploading
                    ? 'Uploading...'
                    : galImage
                    ? 'Photo ready to add'
                    : 'Upload photo (JPG/PNG/WebP)'}
                </span>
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
                className="block w-full min-h-[44px] rounded-xl border border-[#cbd5e1] px-4 text-xs"
              />
              <textarea
                rows={2}
                placeholder="Caption"
                value={galCaption}
                onChange={(e) => setGalCaption(e.target.value)}
                className="block w-full rounded-xl border border-[#cbd5e1] px-4 py-2.5 text-sm"
              />
              <button
                type="submit"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#006d77] px-6 text-sm font-semibold text-[#ecf5f5] cursor-pointer"
              >
                <ImagePlus className="w-4 h-4" />
                Add to Album
              </button>
            </form>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {cms.gallery.length === 0 ? (
                <div className="sm:col-span-2 rounded-2xl border border-[#d4e4e3] bg-white p-10 text-center text-sm text-[#334155]">
                  No gallery photos added yet.
                </div>
              ) : (
                cms.gallery.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl border border-[#d4e4e3] bg-white overflow-hidden"
                  >
                    <div className="aspect-[16/10] bg-[#006d77]">
                      <SmartImage
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full"
                        imgClassName="h-full w-full object-cover object-top"
                      />
                    </div>
                    <div className="p-4 flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-[11px] font-semibold text-[#11a99d]">{item.category}</p>
                        <p className="font-display text-base font-semibold text-[#006d77] truncate">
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
                ))
              )}
            </div>
          </div>
        )}

        {/* 4. SCHOOL PROFILE, LOGO & PDFS */}
        {tab === 'profile' && (
          <form
            onSubmit={handleSaveProfile}
            className="rounded-2xl border border-[#d4e4e3] bg-white p-6 sm:p-8 space-y-8"
          >
            <div className="border-b border-[#d4e4e3] pb-4">
              <h2 className="font-display text-2xl font-semibold text-[#006d77]">
                School Profile, Official Logo, Statements &amp; PDFs
              </h2>
              <p className="mt-1 text-sm text-[#334155]">
                Manage verified branding, Mission/Vision/Core Values in all 4 languages, contact
                details, and downloadable PDFs without touching code.
              </p>
            </div>

            {/* Official Logo */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-5">
              <div className="h-20 w-20 shrink-0 rounded-xl border border-[#d4e4e3] bg-[#ecf5f5] flex items-center justify-center overflow-hidden">
                {logoUrl && isSafeUrl(logoUrl) ? (
                  <img
                    src={logoUrl}
                    alt="Official Logo Preview"
                    className="h-full w-full object-contain p-1.5"
                  />
                ) : (
                  <span className="font-display text-xs font-bold text-[#006d77]">GSNPS</span>
                )}
              </div>
              <div className="space-y-2">
                <p className="text-sm font-semibold text-[#1e293b]">Official School Logo</p>
                <div className="flex flex-wrap gap-2">
                  <label className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-full border border-[#006d77]/25 bg-[#ecf5f5] px-4 text-xs font-semibold text-[#006d77] hover:bg-[#ecf5f5]">
                    <Upload className="w-3.5 h-3.5" />
                    {uploading ? 'Uploading...' : 'Upload Logo (PNG/JPG/WebP)'}
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      onChange={handleLogoUpload}
                      className="sr-only"
                    />
                  </label>
                  {logoUrl && (
                    <button
                      type="button"
                      onClick={() => setLogoUrl('')}
                      className="inline-flex min-h-[40px] items-center rounded-full border border-red-200 px-4 text-xs font-semibold text-red-600 cursor-pointer"
                    >
                      Use Default Monogram
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Founders & Headteacher Photos / Details */}
            <div className="space-y-4 border-t border-[#d4e4e3] pt-6">
              <h3 className="font-display text-lg font-semibold text-[#006d77]">
                Founders &amp; School Leadership
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Founders Photo */}
                <div className="rounded-xl border border-[#d4e4e3] bg-[#ecf5f5] p-4 space-y-3">
                  <p className="text-sm font-semibold text-[#006d77]">
                    Founders Photo (Bishop Simon Nziramakenga &amp; Mum Jolie)
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg border border-[#d4e4e3] bg-[#006d77] flex items-center justify-center text-[10px] font-semibold text-white">
                      {foundersPhotoUrl && isSafeUrl(foundersPhotoUrl) ? (
                        <img
                          src={foundersPhotoUrl}
                          alt="Founders preview"
                          className="h-full w-full object-cover object-top"
                        />
                      ) : (
                        'Emblem'
                      )}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <label className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full border border-[#006d77]/25 bg-white px-3.5 text-xs font-semibold text-[#006d77] hover:bg-[#ecf5f5]">
                        <Upload className="w-3.5 h-3.5" />
                        Upload Founders Photo
                        <input
                          type="file"
                          accept="image/png,image/jpeg,image/webp"
                          onChange={handleFoundersPhotoUpload}
                          className="sr-only"
                        />
                      </label>
                      {foundersPhotoUrl && (
                        <button
                          type="button"
                          onClick={() => setFoundersPhotoUrl('')}
                          className="text-xs font-semibold text-red-600 underline cursor-pointer"
                        >
                          Use Emblem Placeholder
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {/* Headteacher Details & Photo */}
                <div className="rounded-xl border border-[#d4e4e3] bg-[#ecf5f5] p-4 space-y-3">
                  <p className="text-sm font-semibold text-[#006d77]">
                    Current Headteacher, Good Shepherd School (BonBerge)
                  </p>
                  <input
                    type="text"
                    value={headteacherName}
                    onChange={(e) => setHeadteacherName(e.target.value)}
                    placeholder="Enter Headteacher full name (optional)"
                    className="block w-full min-h-[40px] rounded-lg border border-[#cbd5e1] bg-white px-3.5 text-sm"
                  />
                  <div className="flex items-center gap-4">
                    <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg border border-[#d4e4e3] bg-[#006d77] flex items-center justify-center text-[10px] font-semibold text-white">
                      {headteacherPhotoUrl && isSafeUrl(headteacherPhotoUrl) ? (
                        <img
                          src={headteacherPhotoUrl}
                          alt="Headteacher preview"
                          className="h-full w-full object-cover object-top"
                        />
                      ) : (
                        'Default'
                      )}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <label className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full border border-[#006d77]/25 bg-white px-3.5 text-xs font-semibold text-[#006d77] hover:bg-[#ecf5f5]">
                        <Upload className="w-3.5 h-3.5" />
                        Upload Headteacher Photo
                        <input
                          type="file"
                          accept="image/png,image/jpeg,image/webp"
                          onChange={handleHeadteacherPhotoUpload}
                          className="sr-only"
                        />
                      </label>
                      {headteacherPhotoUrl && (
                        <button
                          type="button"
                          onClick={() => setHeadteacherPhotoUrl('')}
                          className="text-xs font-semibold text-red-600 underline cursor-pointer"
                        >
                          Use Uploaded Default
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Multilingual Mission / Vision / Core Values */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-display text-lg font-semibold text-[#006d77]">
                  Mission, Vision &amp; Core Values
                </h3>
                <div className="inline-flex gap-1 rounded-lg border border-[#d4e4e3] bg-[#ecf5f5] p-1">
                  {LANG_OPTIONS.map((opt) => (
                    <button
                      key={opt.code}
                      type="button"
                      onClick={() => setStatementLang(opt.code)}
                      className={`rounded px-3 py-1 text-xs font-bold cursor-pointer ${
                        statementLang === opt.code
                          ? 'bg-[#006d77] text-white'
                          : 'text-[#334155] hover:bg-white'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#1e293b]">
                    Mission ({statementLang.toUpperCase()})
                  </label>
                  <textarea
                    rows={4}
                    value={mission[statementLang]}
                    onChange={(e) =>
                      setMission((prev) => ({ ...prev, [statementLang]: e.target.value }))
                    }
                    placeholder="Official Mission Statement..."
                    className="mt-1.5 block w-full rounded-xl border border-[#cbd5e1] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1e293b]">
                    Vision ({statementLang.toUpperCase()})
                  </label>
                  <textarea
                    rows={4}
                    value={vision[statementLang]}
                    onChange={(e) =>
                      setVision((prev) => ({ ...prev, [statementLang]: e.target.value }))
                    }
                    placeholder="Official Vision Statement..."
                    className="mt-1.5 block w-full rounded-xl border border-[#cbd5e1] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1e293b]">
                    Core Values ({statementLang.toUpperCase()})
                  </label>
                  <textarea
                    rows={4}
                    value={coreValues[statementLang]}
                    onChange={(e) =>
                      setCoreValues((prev) => ({ ...prev, [statementLang]: e.target.value }))
                    }
                    placeholder="Official Core Values..."
                    className="mt-1.5 block w-full rounded-xl border border-[#cbd5e1] px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>
            </div>

            {/* Official Contact Details */}
            <div className="space-y-4 border-t border-[#d4e4e3] pt-6">
              <h3 className="font-display text-lg font-semibold text-[#006d77]">
                Official Contact Details &amp; WhatsApp
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#1e293b]">
                    Primary Phone Display
                  </label>
                  <input
                    type="text"
                    value={contactPhoneDisplay}
                    onChange={(e) => setContactPhoneDisplay(e.target.value)}
                    placeholder="+250 783 400 955"
                    className="mt-1.5 block w-full min-h-[44px] rounded-xl border border-[#cbd5e1] px-4 text-sm tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1e293b]">
                    WhatsApp Number (Digits Only)
                  </label>
                  <input
                    type="text"
                    value={contactWhatsappNumber}
                    onChange={(e) => setContactWhatsappNumber(e.target.value)}
                    placeholder="250783400955"
                    className="mt-1.5 block w-full min-h-[44px] rounded-xl border border-[#cbd5e1] px-4 text-sm tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1e293b]">
                    Secondary Phone (optional)
                  </label>
                  <input
                    type="text"
                    value={contactSecondaryPhone}
                    onChange={(e) => setContactSecondaryPhone(e.target.value)}
                    className="mt-1.5 block w-full min-h-[44px] rounded-xl border border-[#cbd5e1] px-4 text-sm tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1e293b]">
                    Official Email
                  </label>
                  <input
                    type="email"
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    placeholder="Leave blank if pending"
                    className="mt-1.5 block w-full min-h-[44px] rounded-xl border border-[#cbd5e1] px-4 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#1e293b]">Office Hours</label>
                  <input
                    type="text"
                    value={contactOfficeHours}
                    onChange={(e) => setContactOfficeHours(e.target.value)}
                    className="mt-1.5 block w-full min-h-[44px] rounded-xl border border-[#cbd5e1] px-4 text-sm"
                  />
                </div>
              </div>
            </div>

            {/* Official PDFs */}
            <div className="space-y-4 border-t border-[#d4e4e3] pt-6">
              <h3 className="font-display text-lg font-semibold text-[#006d77]">
                Official Downloadable PDFs
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {(
                  [
                    ['admissionPdfUrl', 'Offline Registration Form PDF'],
                    ['feesPdfUrl', 'Fee Structure PDF'],
                    ['medicalPdfUrl', 'Medical & Emergency Form PDF'],
                    ['calendarPdfUrl', 'Academic Calendar PDF'],
                  ] as const
                ).map(([key, label]) => (
                  <div
                    key={key}
                    className="rounded-xl border border-[#d4e4e3] bg-[#ecf5f5] p-4 space-y-2"
                  >
                    <p className="text-xs font-semibold text-[#006d77]">{label}</p>
                    <div className="flex flex-wrap items-center gap-2">
                      <label className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full border border-[#006d77]/25 bg-white px-3.5 text-xs font-semibold text-[#006d77] hover:bg-[#ecf5f5]">
                        <Upload className="w-3.5 h-3.5" />
                        Upload PDF
                        <input
                          type="file"
                          accept="application/pdf"
                          onChange={(e) => handlePdfUpload(key, e)}
                          className="sr-only"
                        />
                      </label>
                      {pdfUrls[key] && isSafeUrl(pdfUrls[key]) && (
                        <>
                          <a
                            href={pdfUrls[key]}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#11a99d] underline"
                          >
                            View <ExternalLink className="w-3 h-3" />
                          </a>
                          <button
                            type="button"
                            onClick={() => setPdfUrls((prev) => ({ ...prev, [key]: '' }))}
                            className="text-xs font-semibold text-red-600 underline cursor-pointer"
                          >
                            Clear
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="min-h-[48px] rounded-full bg-[#006d77] px-8 text-sm font-semibold text-[#ecf5f5] hover:bg-[#005259] cursor-pointer"
            >
              Save School Profile
            </button>
          </form>
        )}

        {/* 5. TESTIMONIALS MANAGER */}
        {tab === 'testimonials' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <form
              onSubmit={handleSaveTestimonial}
              className="lg:col-span-5 rounded-2xl border border-[#d4e4e3] bg-white p-6 space-y-4"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-semibold text-[#006d77]">
                  {editingTestId ? 'Edit Testimonial' : 'Add Verified Testimonial'}
                </h2>
                {editingTestId && (
                  <button
                    type="button"
                    onClick={resetTestimonialForm}
                    className="text-xs font-semibold text-[#11a99d] underline cursor-pointer"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>
              <input
                type="text"
                placeholder="Parent / Alumni Name *"
                value={testAuthor}
                onChange={(e) => setTestAuthor(e.target.value)}
                className="block w-full min-h-[44px] rounded-xl border border-[#cbd5e1] px-4 text-sm"
              />
              <input
                type="text"
                placeholder="Role (e.g., P5 Parent, Class of 2019 Alumnus)"
                value={testRole}
                onChange={(e) => setTestRole(e.target.value)}
                className="block w-full min-h-[44px] rounded-xl border border-[#cbd5e1] px-4 text-sm"
              />
              <textarea
                rows={4}
                placeholder="Verified quote *"
                value={testQuote}
                onChange={(e) => setTestQuote(e.target.value)}
                className="block w-full rounded-xl border border-[#cbd5e1] px-4 py-3 text-sm"
              />
              <label className="flex items-center gap-2 text-xs font-semibold text-[#1e293b] cursor-pointer">
                <input
                  type="checkbox"
                  checked={testPublished}
                  onChange={(e) => setTestPublished(e.target.checked)}
                  className="h-4 w-4 accent-[#006d77]"
                />
                Publish immediately on the homepage
              </label>
              <button
                type="submit"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#006d77] px-6 text-sm font-semibold text-[#ecf5f5] cursor-pointer"
              >
                {editingTestId ? 'Update Testimonial' : 'Save Testimonial'}
              </button>
            </form>

            <div className="lg:col-span-7 space-y-3">
              {cms.testimonials.length === 0 ? (
                <div className="rounded-2xl border border-[#d4e4e3] bg-white p-10 text-center text-sm text-[#334155]">
                  No testimonials added yet. Only publish real, verified parent or alumni quotes.
                </div>
              ) : (
                cms.testimonials.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl border border-[#d4e4e3] bg-white p-5 flex items-start justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#11a99d]">
                        {item.role} · {item.isPublished ? 'Published' : 'Hidden'}
                      </p>
                      <h3 className="mt-0.5 font-display text-lg font-semibold text-[#006d77]">
                        {item.authorName}
                      </h3>
                      <p className="mt-1 text-sm text-[#334155]">“{item.quote}”</p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleToggleTestimonial(item)}
                        aria-label={item.isPublished ? 'Hide testimonial' : 'Publish testimonial'}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#d4e4e3] text-[#006d77] hover:bg-[#ecf5f5] cursor-pointer"
                      >
                        {item.isPublished ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setEditingTestId(item.id);
                          setTestAuthor(item.authorName);
                          setTestRole(item.role);
                          setTestQuote(item.quote);
                          setTestPublished(item.isPublished);
                        }}
                        aria-label="Edit testimonial"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#d4e4e3] text-[#006d77] hover:bg-[#ecf5f5] cursor-pointer"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteTestimonial(item.id)}
                        aria-label="Delete testimonial"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-red-200 text-red-600 hover:bg-red-50 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* 6. ADMISSIONS & INQUIRIES VIEWER */}
        {tab === 'admissions' && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex gap-1 rounded-xl border border-[#d4e4e3] bg-white p-1">
                <button
                  type="button"
                  onClick={() => setRecordView('admissions')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-1.5 text-xs font-semibold cursor-pointer ${
                    recordView === 'admissions' ? 'bg-[#006d77] text-white' : 'text-[#334155]'
                  }`}
                >
                  <FileText className="w-3.5 h-3.5" />
                  Admissions ({admissions.length})
                </button>
                <button
                  type="button"
                  onClick={() => setRecordView('inquiries')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-1.5 text-xs font-semibold cursor-pointer ${
                    recordView === 'inquiries' ? 'bg-[#006d77] text-white' : 'text-[#334155]'
                  }`}
                >
                  <Inbox className="w-3.5 h-3.5" />
                  Inquiries ({inquiries.length})
                </button>
              </div>

              {recordView === 'admissions' ? (
                <div className="flex flex-wrap items-center gap-2">
                  <div className="inline-flex gap-1 rounded-xl border border-[#d4e4e3] bg-white p-1">
                    {(['all', 'new', 'transfer'] as const).map((f) => (
                      <button
                        key={f}
                        type="button"
                        onClick={() => setAdmFilter(f)}
                        className={`rounded-lg px-3 py-1 text-xs font-semibold cursor-pointer ${
                          admFilter === f ? 'bg-[#11a99d] text-white' : 'text-[#334155]'
                        }`}
                      >
                        {f === 'all' ? 'All' : f === 'new' ? 'New Beginner' : 'Transfer'}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={handleDownloadAdmissionsCsv}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#006d77]/25 bg-white px-4 text-xs font-semibold text-[#006d77] cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Export CSV
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={handleDownloadInquiriesCsv}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#006d77]/25 bg-white px-4 text-xs font-semibold text-[#006d77] cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  Export CSV
                </button>
              )}
            </div>

            {recordView === 'admissions' ? (
              filteredAdmissions.length === 0 ? (
                <div className="rounded-2xl border border-[#d4e4e3] bg-white p-10 text-center text-sm text-[#334155]">
                  No admission applications submitted in this filter yet.
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredAdmissions.map((a) => (
                    <div
                      key={a.id}
                      className="rounded-2xl border border-[#d4e4e3] bg-white p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                    >
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="font-semibold text-[#11a99d] tabular-nums">
                            {a.reference} · {a.applyingClass}
                          </span>
                          <span
                            className={`rounded-md px-2 py-0.5 text-[11px] font-bold ${
                              a.admissionType === 'transfer'
                                ? 'bg-[#ecf5f5] text-[#006d77] border border-[#11a99d]/35'
                                : 'bg-[#f1f5f9] text-[#334155]'
                            }`}
                          >
                            {a.admissionType === 'transfer' ? 'Transfer Student' : 'New Beginner'}
                          </span>
                          {a.admissionType === 'transfer' && a.sdmsCode && (
                            <span className="rounded-md bg-[#006d77] px-2 py-0.5 text-[11px] font-semibold text-white tabular-nums">
                              SDMS: {a.sdmsCode}
                            </span>
                          )}
                        </div>
                        <h3 className="font-display text-xl font-semibold text-[#006d77]">
                          {a.studentName}
                        </h3>
                        <p className="text-xs text-[#334155]">
                          DOB: {a.dateOfBirth} · Parent: {a.parentName} ({a.parentPhone}
                          {a.parentEmail ? ` · ${a.parentEmail}` : ''})
                        </p>
                        {a.admissionType === 'transfer' && (
                          <p className="text-xs text-[#006d77]">
                            Previous School: {a.previousSchool} ({a.lastGrade})
                          </p>
                        )}
                        <div className="flex flex-wrap items-center gap-3 text-xs">
                          {a.attachmentName && (
                            <span className="text-[#334155]">File: {a.attachmentName}</span>
                          )}
                          {a.documentUrl && isSafeUrl(a.documentUrl) && (
                            <a
                              href={a.documentUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-semibold text-[#11a99d] underline"
                            >
                              Open Document <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                        </div>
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
                        className="min-h-[40px] rounded-lg border border-[#cbd5e1] bg-[#ecf5f5] px-3 text-xs font-semibold text-[#006d77]"
                      >
                        <option value="pending">Pending</option>
                        <option value="reviewed">Reviewed</option>
                        <option value="accepted">Accepted</option>
                        <option value="waitlisted">Waitlisted</option>
                      </select>
                    </div>
                  ))}
                </div>
              )
            ) : inquiries.length === 0 ? (
              <div className="rounded-2xl border border-[#d4e4e3] bg-white p-10 text-center text-sm text-[#334155]">
                No parent inquiries received yet.
              </div>
            ) : (
              <div className="space-y-3">
                {inquiries.map((inq) => (
                  <div
                    key={inq.id}
                    className="rounded-2xl border border-[#d4e4e3] bg-white p-5 sm:p-6"
                  >
                    <div className="flex flex-wrap justify-between gap-2 text-xs text-[#11a99d] font-semibold">
                      <span>
                        {[inq.inquiryType, inq.subject, inq.source].filter(Boolean).join(' · ')}
                      </span>
                      <span className="tabular-nums text-[#334155]">
                        {new Date(inq.submittedAt).toLocaleDateString()}
                      </span>
                    </div>
                    <h3 className="mt-1 font-display text-lg font-semibold text-[#006d77]">
                      {inq.name}
                    </h3>
                    <p className="text-xs text-[#334155] tabular-nums">
                      {[inq.phone, inq.email].filter(Boolean).join(' · ') || 'No contact info listed'}
                    </p>
                    <p className="mt-2 text-sm text-[#1e293b] leading-relaxed">{inq.message}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* 7. ONE-CLICK BACKUP */}
        {tab === 'backup' && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {[
                ['News Articles', cms.news.length],
                ['Calendar Events', cms.events.length],
                ['Gallery Photos', cms.gallery.length],
                ['Testimonials', cms.testimonials.length],
                ['Applications', admissions.length],
                ['Inquiries', inquiries.length],
              ].map(([label, val]) => (
                <div key={String(label)} className="rounded-xl border border-[#d4e4e3] bg-white p-5">
                  <p className="text-xs text-[#334155]">{label}</p>
                  <p className="mt-1 font-display text-3xl font-semibold text-[#006d77] tabular-nums">
                    {val}
                  </p>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-[#d4e4e3] bg-white p-6 sm:p-8 space-y-4">
              <h2 className="font-display text-2xl font-semibold text-[#006d77]">
                One-Click Database Backup (JSON &amp; CSV)
              </h2>
              <p className="text-sm text-[#334155] max-w-2xl">
                Export all news, calendar events, gallery entries, school profile statements,
                testimonials, admission applications (including SDMS transfer codes), and parent
                inquiries at any time for safekeeping or archiving.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleDownloadJsonBackup}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#006d77] px-6 py-2.5 text-sm font-semibold text-[#ecf5f5] hover:bg-[#005259] cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  Download Full Backup (JSON)
                </button>
                <button
                  type="button"
                  onClick={handleDownloadAdmissionsCsv}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#006d77]/25 bg-[#ecf5f5] px-6 py-2.5 text-sm font-semibold text-[#006d77] hover:bg-[#ecf5f5] cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  Export Admissions (CSV)
                </button>
                <button
                  type="button"
                  onClick={handleDownloadInquiriesCsv}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#006d77]/25 bg-[#ecf5f5] px-6 py-2.5 text-sm font-semibold text-[#006d77] hover:bg-[#ecf5f5] cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  Export Inquiries (CSV)
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
