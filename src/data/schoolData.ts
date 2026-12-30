import type {
  CmsState,
  GalleryAlbumItem,
  LocalizedText,
  NewsArticle,
  SchoolEvent,
  SchoolNotice,
  TestimonialItem,
} from '../types/cms';

export const SCHOOL_INFO = {
  name: 'Good Shepherd Nursery and Primary School (BonBerge)',
  shortName: 'Good Shepherd School (BonBerge)',
  status: 'Private School',
  category: 'Private School · Rwandan National Curriculum (Nursery & Primary)',
  foundedYear: '2001/2002',
  founders: 'Bishop Simon Nziramakenga & Mum Jolie (Kedress Nziramakenga)',
  churchAffiliation: 'Good Shepherd Community Church',
  pioneerExamsYear: '2006',
  locationShort: 'Nyabisindu, Remera · Kigali',
  villageAddress:
    'Gasabo District, Remera Sector, Nyabisindu Cell, Amarembo 1 Village, Kigali, Rwanda',
  fullAddress:
    'Gasabo District, Remera Sector, Nyabisindu Cell, Amarembo 1 Village, Kigali, Rwanda',
  landmarkNote: 'Remera Sector, Gasabo District, Kigali',
  nesaCode: '121302',
  coordinates: { lat: -1.9457, lng: 30.1099 },
  officeHours: 'Monday – Friday, 7:00 AM – 4:30 PM',
  // Editable in Staff CMS (site_content) — keep phone confirmed earlier or update anytime from /admin
  whatsappNumber: '250783400955',
  phoneDisplay: '+250 783 400 955',
  secondaryPhone: '',
  email: '', // Pending official registrar email — editable in Staff CMS
};

export const EMPTY_LOCALIZED: LocalizedText = {
  en: '',
  rw: '',
  sw: '',
  fr: '',
};

export function getLocalizedValue(
  field: LocalizedText | undefined,
  lang: 'en' | 'rw' | 'sw' | 'fr',
  fallback = ''
): string {
  if (!field) return fallback;
  return (field[lang] || field.en || '').trim() || fallback;
}

export function normalizePhoneDigits(raw: string | undefined): string {
  const digits = (raw || '').replace(/\D/g, '');
  return digits.length >= 9 ? digits : '';
}

export function buildTelHref(raw: string | undefined): string {
  const digits = normalizePhoneDigits(raw);
  return digits ? `tel:+${digits}` : '#contact';
}

export function buildWhatsAppUrl(rawNumber: string | undefined, message?: string): string {
  const digits = normalizePhoneDigits(rawNumber);
  if (!digits) return '#contact';
  if (!message) {
    return `https://wa.me/${digits}`;
  }
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

// Verified user-uploaded school photos (zero AI-generated or stock images)
export const IMAGE_PATHS = {
  graduation: {
    primary: '/assets/aistudio/1_da50a6dc.jpeg',
  },
  graduationParents: {
    primary: '/assets/aistudio/5_9fe895d1.jpeg',
  },
  leadershipPodium: {
    primary: '/assets/aistudio/head_teacher_d6ff49e2.jpeg',
  },
  rbaVisit: {
    primary: '/assets/aistudio/2_6f10c912.jpeg',
  },
  rbaStudioGroup: {
    primary: '/assets/aistudio/3_11112e27.jpeg',
  },
  rbaBroadcastMic: {
    primary: '/assets/aistudio/4_723a9823.jpeg',
  },
  studentCelebrationGirl: {
    primary: '/assets/aistudio/6_c78ed2d0.jpeg',
  },
  studentCelebrationBoy: {
    primary: '/assets/aistudio/7_d932fe12.jpeg',
  },
};

export const HERO_STATS = [
  { value: '2001/02', label: 'Opened in Kigali' },
  { value: '2006', label: 'Pioneer P6 cohort' },
  { value: 'N1–P6', label: 'Nursery & Primary' },
];

export const HISTORY_TIMELINE = [
  {
    year: '2001/2002',
    title: 'Opened Under Good Shepherd Community Church',
    description:
      'Founded under the foundation body of Good Shepherd Community Church, led by Bishop Simon Nziramakenga and Mum Jolie (Kedress Nziramakenga), following the 1994 Genocide against the Tutsi in Rwanda.',
  },
  {
    year: 'Charity Roots',
    title: 'Free Education With Volunteers',
    description:
      'Originally started as a free charity school in partnership with volunteers so school-going-age children—including orphans of the genocide and children from underprivileged families—could study at zero cost.',
  },
  {
    year: '2006',
    title: 'Pioneer Primary 6 National Exam Cohort',
    description:
      'Our pioneer Primary 6 candidates sat for Rwanda’s national examinations in 2006, establishing a lasting academic milestone for our school community.',
  },
  {
    year: 'Today',
    title: 'Private School — Rwandan National Curriculum',
    description:
      'Located in Gasabo District, Remera Sector, Nyabisindu Cell, Amarembo 1 Village, Kigali, Rwanda, serving Nursery 1–3 and Primary 1–6 across three academic terms (early September to early July).',
  },
];

export const FOUNDING_LEADERSHIP = {
  names: 'Bishop Simon Nziramakenga & Mum Jolie (Kedress Nziramakenga)',
  body: 'Good Shepherd Community Church',
  summary:
    'Opened in 2001/2002 following the 1994 Genocide against the Tutsi in Rwanda, Good Shepherd Nursery and Primary School (BonBerge) began as a free charity school in partnership with volunteers—ensuring orphans of the genocide and children from underprivileged families could study at zero cost.',
};

export interface AcademicDivision {
  id: string;
  stage: string;
  ageRange: string;
  defaultClass: string;
  summary: string;
  grades: { name: string; age: string; focus: string }[];
  highlights: string[];
}

export const ACADEMIC_PROGRAMS: AcademicDivision[] = [
  {
    id: 'nursery',
    stage: 'Nursery Section (N1–N3)',
    ageRange: 'Ages 3–6',
    defaultClass: 'Nursery 1 (Baby Class)',
    summary:
      'Early childhood education following the Rwandan National Curriculum for Nursery learners across three progressive classes.',
    grades: [
      {
        name: 'Nursery 1 (Baby Class)',
        age: 'Ages 3–4',
        focus: 'Entry level — minimum age 3 with birth certificate presented to the registrar office.',
      },
      {
        name: 'Nursery 2 (Middle Class)',
        age: 'Ages 4–5',
        focus: 'Foundational language, numeracy readiness, and social development.',
      },
      {
        name: 'Nursery 3 (Top Class)',
        age: 'Ages 5–6',
        focus: 'Early literacy, writing readiness, and smooth transition to Primary 1.',
      },
    ],
    highlights: [
      'Nursery 1 (Baby Class): ages 3–4 (minimum age 3)',
      'Nursery 2 (Middle Class): ages 4–5',
      'Nursery 3 (Top Class): ages 5–6',
    ],
  },
  {
    id: 'primary-lower',
    stage: 'Lower Primary (P1–P3)',
    ageRange: 'Ages 6–9',
    defaultClass: 'Primary 1',
    summary:
      'Core literacy, numeracy, and foundational learning aligned with the Rwandan National Curriculum (Primary 1 to Primary 3).',
    grades: [
      {
        name: 'Primary 1',
        age: 'Ages 6–7',
        focus: 'Rwandan National Curriculum foundational reading, writing, and mathematics.',
      },
      {
        name: 'Primary 2',
        age: 'Ages 7–8',
        focus: 'Progressive language expression, numeracy, and guided class practice.',
      },
      {
        name: 'Primary 3',
        age: 'Ages 8–9',
        focus: 'Consolidating core subjects in preparation for Upper Primary.',
      },
    ],
    highlights: [
      'Primary 1 (ages 6–7) through Primary 3 (ages 8–9)',
      'Rwandan National Curriculum',
      'Transfer students submit SDMS Code & previous report card',
    ],
  },
  {
    id: 'primary-upper',
    stage: 'Upper Primary (P4–P6)',
    ageRange: 'Ages 9–12',
    defaultClass: 'Primary 4',
    summary:
      'Upper primary study preparing learners progressively toward the Primary 6 final benchmark national examinations.',
    grades: [
      {
        name: 'Primary 4',
        age: 'Ages 9–10',
        focus: 'Structured study habits across Rwandan National Curriculum subjects.',
      },
      {
        name: 'Primary 5',
        age: 'Ages 10–11',
        focus: 'Deepening comprehension, problem solving, and exam readiness.',
      },
      {
        name: 'Primary 6',
        age: 'Ages 11–12',
        focus: 'Final benchmark class sitting for Rwanda’s national examinations.',
      },
    ],
    highlights: [
      'Primary 4 (ages 9–10) through Primary 6 (ages 11–12)',
      'Primary 6 sits for national examinations (pioneer cohort: 2006)',
      'Three-term calendar: Sep–Dec, Jan–Apr, Apr–Jul',
    ],
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    title: 'Rwandan National Curriculum',
    description:
      'Structured Nursery 1 (ages 3–4) through Primary 6 (ages 11–12) program preparing learners for national examinations.',
    metric: 'N1–P6',
  },
  {
    title: 'Historic Charity Foundation',
    description:
      'Opened in 2001/2002 under Good Shepherd Community Church by Bishop Simon Nziramakenga & Mum Jolie (Kedress Nziramakenga).',
    metric: 'Est. 2001/02',
  },
  {
    title: 'National Exam Milestone',
    description:
      'Pioneer Primary 6 candidates sat for Rwanda’s national examinations in 2006.',
    metric: 'Since 2006',
  },
  {
    title: 'Three-Term Academic Year',
    description:
      'Consistent national schedule from early September to early July across Term 1, Term 2, and Term 3.',
    metric: 'Sep – Jul',
  },
];

export const ABOUT_CHECKLIST = [
  {
    title: 'Foundation Body',
    detail: 'Good Shepherd Community Church, led by Bishop Simon Nziramakenga and Mum Jolie (Kedress Nziramakenga).',
  },
  {
    title: 'Historical Mission',
    detail:
      'Started in 2001/2002 following the 1994 Genocide against the Tutsi as a free charity school for orphans and underprivileged children.',
  },
  {
    title: 'Rwandan National Curriculum',
    detail:
      'Nursery 1–3 (ages 3–6) and Primary 1–6 (ages 6–12), culminating in Primary 6 national examinations.',
  },
  {
    title: 'Official Location',
    detail: 'Gasabo District, Remera Sector, Nyabisindu Cell, Amarembo 1 Village, Kigali, Rwanda.',
  },
];

export const ACADEMIC_TERMS = [
  { term: 'Term 1', window: 'September – December', note: 'Opening of the Rwandan academic year' },
  { term: 'Term 2', window: 'January – April', note: 'Mid-year instruction and continuous assessments' },
  { term: 'Term 3', window: 'April – July', note: 'Final term concluding with P6 national examinations' },
];

export const DAILY_RHYTHM = [
  { time: 'Morning', title: 'Arrival & Assembly', note: 'Official bell schedule editable by administration' },
  { time: 'Term 1', title: 'September – December', note: 'First term of the academic year' },
  { time: 'Term 2', title: 'January – April', note: 'Second term of the academic year' },
  { time: 'Term 3', title: 'April – July', note: 'Third term & P6 national examinations' },
];

export const ENROLLMENT_STEPS = [
  {
    step: '1',
    title: 'Choose Applicant Type',
    description: 'Select New Beginner (Nursery 1, age 3+) or Transfer Student (Nursery 2–3 / Primary 1–6).',
  },
  {
    step: '2',
    title: 'Prepare Required Documents',
    description: 'Birth certificate for Nursery 1; Rwanda SDMS Code, previous school, last grade, and report card/transfer letter for transfers.',
  },
  {
    step: '3',
    title: 'Submit Online & Consent',
    description: 'Complete the application form with parent/guardian consent under Rwanda Law N° 058/2021.',
  },
  {
    step: '4',
    title: 'Registrar Verification',
    description: 'Present original documents at the registrar office in Amarembo 1 Village, Nyabisindu, Remera.',
  },
];

export const CLASS_OPTIONS = [
  'Nursery 1 (Baby Class)',
  'Nursery 2 (Middle Class)',
  'Nursery 3 (Top Class)',
  'Primary 1',
  'Primary 2',
  'Primary 3',
  'Primary 4',
  'Primary 5',
  'Primary 6',
];

export const DOWNLOADABLE_FORMS: {
  id: 'admission' | 'fees' | 'medical' | 'calendar';
  title: string;
  description: string;
  meta: string;
}[] = [
  {
    id: 'admission',
    title: 'Offline Registration Form',
    description: 'Printable application copy for New Beginners (N1) and SDMS Transfer Students (N2–P6).',
    meta: 'PDF · Managed in Staff CMS',
  },
  {
    id: 'fees',
    title: 'Fee Structure',
    description: 'Official term tuition and payment schedule uploaded by the school administration.',
    meta: 'PDF · Managed in Staff CMS',
  },
  {
    id: 'medical',
    title: 'Medical Form',
    description: 'Student health and emergency contact disclosure form for enrolled families.',
    meta: 'PDF · Managed in Staff CMS',
  },
  {
    id: 'calendar',
    title: 'Academic Calendar PDF',
    description: 'Official three-term calendar spanning early September to early July.',
    meta: 'PDF · Managed in Staff CMS',
  },
];

export const AGE_ELIGIBILITY_TABLE = [
  { division: 'Nursery 1 (Baby Class)', age: 'Ages 3–4', requirement: 'Minimum age 3 + Birth Certificate' },
  { division: 'Nursery 2 (Middle Class)', age: 'Ages 4–5', requirement: 'SDMS Code, Previous School, Last Grade & Report Card / Transfer Letter' },
  { division: 'Nursery 3 (Top Class)', age: 'Ages 5–6', requirement: 'SDMS Code, Previous School, Last Grade & Report Card / Transfer Letter' },
  { division: 'Primary 1 – Primary 6', age: 'Ages 6–12', requirement: 'SDMS Code, Previous School, Last Grade & Report Card / Transfer Letter' },
];

// No fabricated news, testimonials, or unverified claims
export const INITIAL_NEWS: NewsArticle[] = [];
export const INITIAL_TESTIMONIALS: TestimonialItem[] = [];

// Verified structural academic calendar windows only (exact dates editable via /admin)
export const INITIAL_EVENTS: SchoolEvent[] = [
  {
    id: 'evt-term1',
    title: 'Term 1 (September – December)',
    category: 'Term Date',
    startDate: '2026-09-01',
    endDate: '2026-12-18',
    eventTime: '08:00',
    term: 'Term 1',
    location: 'Amarembo 1 Village, Nyabisindu, Remera',
    description: 'First term of the academic year (exact opening date published by the school administration).',
  },
  {
    id: 'evt-term2',
    title: 'Term 2 (January – April)',
    category: 'Term Date',
    startDate: '2027-01-11',
    endDate: '2027-04-02',
    eventTime: '08:00',
    term: 'Term 2',
    location: 'Amarembo 1 Village, Nyabisindu, Remera',
    description: 'Second term of the academic year (exact dates editable in Staff CMS).',
  },
  {
    id: 'evt-term3',
    title: 'Term 3 (April – July)',
    category: 'Term Date',
    startDate: '2027-04-19',
    endDate: '2027-07-02',
    eventTime: '08:00',
    term: 'Term 3',
    location: 'Amarembo 1 Village, Nyabisindu, Remera',
    description: 'Final term of the academic year concluding with Primary 6 national examinations.',
    highlight: true,
  },
];

// Real user-uploaded photos only (no stock or AI images)
export const INITIAL_GALLERY: GalleryAlbumItem[] = [
  {
    id: 'gal-graduation-procession',
    title: 'Graduation Ceremony Procession',
    category: 'Graduation',
    caption: 'Nursery graduates in blue caps and cream-trimmed gowns walking in procession.',
    image: IMAGE_PATHS.graduation.primary,
  },
  {
    id: 'gal-graduation-parents',
    title: 'Graduates & Parents',
    category: 'Graduation',
    caption: 'Young graduates standing alongside their parents during the graduation ceremony.',
    image: IMAGE_PATHS.graduationParents.primary,
  },
  {
    id: 'gal-rba-visit',
    title: 'Visit to Radio Rwanda (RBA)',
    category: 'Field Trips',
    caption: 'Good Shepherd pupils at the Rwanda Broadcasting Agency studio.',
    image: IMAGE_PATHS.rbaVisit.primary,
  },
  {
    id: 'gal-rba-studio',
    title: 'Inside the RBA Broadcast Studio',
    category: 'Field Trips',
    caption: 'Pupils during an educational visit to Radio Rwanda (RBA).',
    image: IMAGE_PATHS.rbaStudioGroup.primary,
  },
  {
    id: 'gal-rba-desk',
    title: 'At the Radio Broadcast Desk',
    category: 'Field Trips',
    caption: 'Learners gathered around the broadcast desk at Radio Rwanda.',
    image: IMAGE_PATHS.rbaBroadcastMic.primary,
  },
  {
    id: 'gal-leadership-podium',
    title: 'School Ceremony Address',
    category: 'Campus Life',
    caption: 'Address delivered during a school community gathering.',
    image: IMAGE_PATHS.leadershipPodium.primary,
  },
  {
    id: 'gal-student-girl',
    title: 'Campus Ceremony Day',
    category: 'Campus Life',
    caption: 'Pupils during a Good Shepherd school event.',
    image: IMAGE_PATHS.studentCelebrationGirl.primary,
  },
  {
    id: 'gal-student-boy',
    title: 'Students in School Uniform',
    category: 'Campus Life',
    caption: 'Pupils wearing Good Shepherd uniforms during a campus gathering.',
    image: IMAGE_PATHS.studentCelebrationBoy.primary,
  },
];

export const INITIAL_NOTICES: SchoolNotice[] = [];

export const DEFAULT_CMS_STATE: CmsState = {
  announcements: {
    topBanner: '',
    showTopBanner: false,
    heroHeadline: 'Good Shepherd School (BonBerge)',
    heroIntro:
      'Private school offering the Rwandan National Curriculum from Nursery 1 (age 3) through Primary 6 (age 12) in Amarembo 1 Village, Nyabisindu Cell, Remera Sector, Gasabo District, Kigali, Rwanda.',
    admissionsStatusNote:
      'New Beginners (Nursery 1, age 3+) require a Birth Certificate. Transfer Students (N2–P6) require a Rwanda SDMS Code, Previous School, Last Grade, and Report Card / Transfer Letter.',
  },
  contact: {
    phoneDisplay: SCHOOL_INFO.phoneDisplay,
    whatsappNumber: SCHOOL_INFO.whatsappNumber,
    secondaryPhone: SCHOOL_INFO.secondaryPhone,
    email: SCHOOL_INFO.email,
    officeHours: SCHOOL_INFO.officeHours,
  },
  siteContent: {
    logoUrl: '',
    foundersPhotoUrl: '',
    headteacherName: '',
    headteacherPhotoUrl: '',
    mission: { ...EMPTY_LOCALIZED },
    vision: { ...EMPTY_LOCALIZED },
    coreValues: { ...EMPTY_LOCALIZED },
    pdfUrls: {
      admissionPdfUrl: '',
      feesPdfUrl: '',
      medicalPdfUrl: '',
      calendarPdfUrl: '',
    },
  },
  news: INITIAL_NEWS,
  events: INITIAL_EVENTS,
  gallery: INITIAL_GALLERY,
  notices: INITIAL_NOTICES,
  testimonials: INITIAL_TESTIMONIALS,
};
