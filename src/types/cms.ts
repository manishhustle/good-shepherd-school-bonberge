export type LanguageCode = 'en' | 'rw' | 'sw' | 'fr';

export type RoutePath =
  | '/'
  | '/about'
  | '/academics'
  | '/admissions'
  | '/news'
  | '/events'
  | '/calendar'
  | '/gallery'
  | '/contact'
  | '/prospective-parents'
  | '/current-parents'
  | '/portal'
  | '/admin'
  | '/privacy';

export interface LocalizedText {
  en: string;
  rw: string;
  sw: string;
  fr: string;
}

export interface SiteContentUrls {
  admissionPdfUrl: string;
  feesPdfUrl: string;
  medicalPdfUrl: string;
  calendarPdfUrl: string;
}

export interface SiteContentState {
  logoUrl: string;
  foundersPhotoUrl: string;
  headteacherName: string;
  headteacherPhotoUrl: string;
  mission: LocalizedText;
  vision: LocalizedText;
  coreValues: LocalizedText;
  pdfUrls: SiteContentUrls;
}

export interface NewsArticle {
  id: string;
  title: string;
  category: 'Academics' | 'Community' | 'Announcements' | 'Excursions';
  date: string;
  author: string;
  excerpt: string;
  content: string;
  image?: string;
  featured?: boolean;
}

export interface SchoolEvent {
  id: string;
  title: string;
  category: 'Term Date' | 'Examination' | 'Excursion' | 'Celebration' | 'Parent Meeting';
  startDate: string; // ISO YYYY-MM-DD
  endDate?: string;
  eventTime?: string;
  term: 'Term 1' | 'Term 2' | 'Term 3';
  location: string;
  description: string;
  highlight?: boolean;
}

export interface GalleryAlbumItem {
  id: string;
  title: string;
  category: 'Graduation' | 'Field Trips' | 'Academics' | 'Campus Life';
  caption: string;
  image: string;
  fallback?: string;
  date?: string;
}

export interface SchoolNotice {
  id: string;
  title: string;
  date: string;
  audience: 'All Parents' | 'Nursery' | 'Primary' | 'P6 Candidates';
  summary: string;
}

export interface TestimonialItem {
  id: string;
  authorName: string;
  role: string;
  quote: string;
  isPublished: boolean;
  createdAt: string;
}

export interface SiteAnnouncements {
  topBanner: string;
  showTopBanner: boolean;
  heroHeadline: string;
  heroIntro: string;
  admissionsStatusNote: string;
}

export interface ContactSettings {
  phoneDisplay: string;
  whatsappNumber: string; // Digits only with country code
  secondaryPhone: string;
  email: string;
  officeHours: string;
}

export interface CmsState {
  announcements: SiteAnnouncements;
  contact: ContactSettings;
  siteContent: SiteContentState;
  news: NewsArticle[];
  events: SchoolEvent[];
  gallery: GalleryAlbumItem[];
  notices: SchoolNotice[];
  testimonials: TestimonialItem[];
}

export interface AdmissionApplication {
  id: string;
  reference: string;
  submittedAt: string;
  status: 'pending' | 'reviewed' | 'accepted' | 'waitlisted';
  studentName: string;
  dateOfBirth: string;
  applyingClass: string;
  admissionType: 'new' | 'transfer';
  sdmsCode: string;
  previousSchool: string;
  lastGrade: string;
  parentName: string;
  parentPhone: string;
  parentEmail?: string;
  documentUrl?: string;
  notes: string;
  privacyConsent: boolean;
  attachmentName?: string;
  attachmentType?: string;
}

export interface SchoolInquiry {
  id: string;
  submittedAt: string;
  name: string;
  email?: string;
  phone?: string;
  inquiryType?: string;
  subject: string;
  message: string;
  source: string;
  status: string;
}
