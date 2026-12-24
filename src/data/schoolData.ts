import type { CmsState, GalleryAlbumItem, NewsArticle, SchoolEvent, SchoolNotice } from '../types/cms';

export const SCHOOL_INFO = {
  name: 'Good Shepherd Nursery and Primary School (BonBerge)',
  shortName: 'Good Shepherd (BonBerge)',
  category: 'Private School · Rwandan National Competence-Based Curriculum (CBC)',
  foundedYear: '2001/2002',
  founders: 'Bishop Simon Nziramakenga & Mum Jolie (Kedress Nziramakenga)',
  churchAffiliation: 'Good Shepherd Community Church',
  pioneerExamsYear: '2006',
  locationShort: 'Nyabisindu, Remera · Kigali',
  villageAddress: 'Amarembo 1 Village, Nyabisindu Cell, Remera Sector, Gasabo District, Kigali, Rwanda',
  fullAddress: 'Amarembo 1 Village, Nyabisindu Cell, Remera Sector, Gasabo District, Kigali, Rwanda',
  landmarkNote: 'Near the road to Kinyinya & Kagugu',
  nesaCode: '121302',
  coordinates: { lat: -1.9457, lng: 30.1099 },
  officeHours: 'Monday – Friday, 7:00 AM – 4:30 PM',
  // Update with the official school phone & WhatsApp number
  whatsappNumber: '250788000000',
  phoneDisplay: '+250 788 000 000 (Admissions Desk)',
  email: 'admissions@goodshepherdbonberge.rw',
};

export const IMAGE_PATHS = {
  graduation: {
    primary: '/assets/aistudio/1_da50a6dc.jpeg',
  },
  graduationParents: {
    primary: '/assets/aistudio/5_9fe895d1.jpeg',
  },
  director: {
    primary: '/assets/aistudio/head_teacher_d6ff49e2.jpeg',
  },
  parentFelicien: {
    primary: '',
  },
  parentChristine: {
    primary: '',
  },
  studentOdile: {
    primary: '',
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
  { value: '385+', label: 'Active Learners' },
  { value: '~100%', label: 'P6 Pass Rate' },
  { value: 'N1–P6', label: 'Full CBC Path' },
];

export const MISSION_VISION_VALUES = [
  {
    number: '01',
    title: 'Our Mission',
    description:
      'To provide a nurturing, Christ-centered education that equips children with academic excellence, bilingual fluency, and strong moral character.',
  },
  {
    number: '02',
    title: 'Our Vision',
    description:
      'To be a leading nursery and primary school in Kigali raising disciplined, compassionate, and high-achieving future leaders for Rwanda and the world.',
  },
  {
    number: '03',
    title: 'Our Core Values',
    description:
      'Every classroom and school gathering is shaped by six enduring commitments shared between teachers, learners, and families.',
    values: [
      'Christian Faith & Prayer',
      'Respect',
      'Love',
      'Discipline',
      'Diligence',
      'Parent-Teacher Partnership',
    ],
  },
];

export const ABOUT_CHECKLIST = [
  {
    title: 'Experienced & Dedicated Teachers',
    detail: 'Individualized attention, patient mentorship, and structured daily revision exercises.',
  },
  {
    title: 'Christ-Centered Moral Upbringing',
    detail: 'Founded under Good Shepherd Community Church with daily prayer, kindness, and integrity.',
  },
  {
    title: 'Top Secondary School Placements',
    detail: 'Graduates admitted to Maranyundo Girls School, FAWE Girls’ School, and leading national schools.',
  },
  {
    title: 'Hands-On Educational Trips',
    detail: 'Guided learning visits connecting classroom lessons directly to Rwanda’s civic and media institutions.',
  },
];

export const HISTORY_TIMELINE = [
  {
    year: '2001/2002',
    title: 'Founded Under Good Shepherd Community Church',
    description:
      'Established by Bishop Simon Nziramakenga and Mum Jolie (Kedress Nziramakenga) to provide free, compassionate education to orphans and underprivileged children in Remera, Kigali.',
  },
  {
    year: '2006',
    title: 'Pioneer National Exam Candidates',
    description:
      'Our first cohort of Primary 6 candidates sat for Rwanda’s national examinations, proving that strong faith, care, and disciplined teaching unlock excellence.',
  },
  {
    year: 'Today',
    title: 'BonBerge Campus — Full CBC Pathway',
    description:
      'Serving 385+ active learners from Nursery 1 (age 3) through Primary 6 (age 12) in Amarembo 1 Village, Nyabisindu Cell, with nearly 100% P6 pass rates.',
  },
];

export const DIRECTOR_MESSAGE = {
  name: 'Bosco Tumwesigye',
  role: 'School Director',
  initials: 'BT',
  quote:
    'We build every child’s future on Christian values—teaching them to love God, respect others, and love learning. Through experienced teachers, regular practice, and close partnership with parents, our pupils master languages and life skills that allow them to excel anywhere.',
};

export interface AcademicDivision {
  id: string;
  stage: string;
  ageRange: string;
  defaultClass: string;
  summary: string;
  grades: { name: string; age: string; focus: string }[];
  highlights: string[];
  cohortNote?: string;
}

export const ACADEMIC_PROGRAMS: AcademicDivision[] = [
  {
    id: 'nursery',
    stage: 'Nursery Section (N1–N3)',
    ageRange: 'Ages 3–6',
    defaultClass: 'Nursery 1 (Baby Class)',
    summary:
      'A gentle, structured early childhood foundation nurturing English speech, numeracy, songs, creative play, and social confidence.',
    grades: [
      { name: 'Nursery 1 / Baby Class', age: 'Ages 3–4', focus: 'Early speech, routines, play discovery, social warmth' },
      { name: 'Nursery 2 / Middle Class', age: 'Ages 4–5', focus: 'Phonics, counting, motor skills, bilingual songs' },
      { name: 'Nursery 3 / Top Class', age: 'Ages 5–6', focus: 'Reading readiness, early writing, P1 transition' },
    ],
    highlights: [
      'Minimum age 3 for Nursery 1 (Baby Class)',
      'Structured phonics, literacy & numeracy',
      'Music, creative arts, and moral storytelling',
    ],
    cohortNote: '36 Nursery graduates promoted to P1 in the latest cohort',
  },
  {
    id: 'primary-lower',
    stage: 'Lower Primary (P1–P3)',
    ageRange: 'Ages 6–9',
    defaultClass: 'Primary 1',
    summary:
      'Building strong reading comprehension, confident English speaking, foundational mathematics, and Christian character habits under the CBC.',
    grades: [
      { name: 'Primary 1', age: 'Ages 6–7', focus: 'Fluent reading, writing, core numeracy' },
      { name: 'Primary 2', age: 'Ages 7–8', focus: 'Bilingual expression, problem solving' },
      { name: 'Primary 3', age: 'Ages 8–9', focus: 'Science curiosity, social studies, teamwork' },
    ],
    highlights: [
      'Rwanda Competence-Based Curriculum (CBC)',
      'Daily reading practice & revision exercises',
      'Close teacher-parent progress tracking',
    ],
  },
  {
    id: 'primary-upper',
    stage: 'Upper Primary (P4–P6)',
    ageRange: 'Ages 9–12',
    defaultClass: 'Primary 4',
    summary:
      'Intensive mastery of English, Mathematics, Science & ICT, Social Studies, leadership, and focused Primary Leaving Examination (PLE) preparation.',
    grades: [
      { name: 'Primary 4', age: 'Ages 9–10', focus: 'Independent study habits, ICT & science labs' },
      { name: 'Primary 5', age: 'Ages 10–11', focus: 'Critical thinking, debates & mock assessments' },
      { name: 'Primary 6', age: 'Ages 11–12', focus: 'Intensive PLE readiness & national placements' },
    ],
    highlights: [
      'Educational trips to RBA, Senate, Airport & Museum',
      'Nearly 100% P6 national exam pass rate',
      'Graduates admitted to Maranyundo & FAWE Rwanda',
    ],
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    title: 'Proven Exam Results',
    description:
      'Nearly 100% P6 national exam pass rate, with graduates joining Maranyundo Girls School and FAWE Girls’ School.',
    metric: '~100% Pass',
  },
  {
    title: 'Bilingual Fluency',
    description:
      'Confident spoken and written English alongside Kinyarwanda built steadily from Nursery 1 onward.',
    metric: 'Early Fluency',
  },
  {
    title: 'Educational Excursions',
    description:
      'Memorable study tours to Kigali International Airport, Rwandan Senate, Campaign Against Genocide Museum, and RBA.',
    metric: '4 Key Sites',
  },
  {
    title: 'Close Parent Partnership',
    description:
      'An active Parent Committee and regular academic progress follow-up keeping every family closely involved.',
    metric: 'Active PTA',
  },
];

export const DAILY_RHYTHM = [
  { time: '7:00 AM', title: 'Arrival & Morning Prayer', note: 'Warm welcome, assembly, and prayer' },
  { time: '8:00 AM', title: 'Morning Lessons', note: 'Core literacy, languages, and numeracy' },
  { time: '10:00 AM', title: 'Break & Snack', note: 'Rest, hydration, and supervised play' },
  { time: '12:30 PM', title: 'Lunch', note: 'Shared midday meal and refreshment' },
  { time: '1:30 PM', title: 'Afternoon Lessons & Revision', note: 'Science, ICT, practice exercises' },
  { time: '4:00 PM', title: 'Dismissal & Pick-Up', note: 'Safe handover to parents and guardians' },
];

export const TESTIMONIALS = [
  {
    id: 'felicien',
    name: 'Felicien Rimemenyande',
    role: 'Parent Committee President · Father of 4',
    initials: 'FR',
    image: IMAGE_PATHS.parentFelicien.primary,
    quote:
      'Good Shepherd teaches with excellence in every way. Seeing how fluently the children speak English, develop their talents, and grow in prayer and discipline is why we brought all four of our children here.',
  },
  {
    id: 'christine',
    name: 'Kayitesi Christine',
    role: 'Parent of 4',
    initials: 'KC',
    image: IMAGE_PATHS.parentChristine.primary,
    quote:
      'The strong foundation at Good Shepherd opened doors for our children to join top schools like Maranyundo Girls School and FAWE Rwanda, where they continue to rank at the top.',
  },
  {
    id: 'odile',
    name: 'Gasaro Masimbo Odile',
    role: 'Primary 6 Graduate',
    initials: 'GO',
    image: IMAGE_PATHS.studentOdile.primary,
    quote:
      'Good Shepherd prepared us with confidence, strong English skills, and Christian character to succeed in our national exams and secondary school.',
  },
];

export const ENROLLMENT_STEPS = [
  {
    step: '1',
    title: 'Campus Visit',
    description: 'Tour our Amarembo 1 campus in Nyabisindu and meet school leadership.',
  },
  {
    step: '2',
    title: 'Records & SDMS Code',
    description: 'New Beginners bring a birth certificate; transfers submit SDMS code & report card.',
  },
  {
    step: '3',
    title: 'Learner Placement',
    description: 'Friendly readiness check to ensure the right class placement and support.',
  },
  {
    step: '4',
    title: 'Confirm Admission',
    description: 'Complete registration, medical form, uniform guidelines, and term start dates.',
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
    title: 'Admission Form (Offline Copy)',
    description: 'Printable registration packet for both New Beginners and SDMS Transfer Students.',
    meta: 'PDF · 1 Page',
  },
  {
    id: 'fees',
    title: 'Fee Structure Overview',
    description: 'Term billing schedule, payment procedures, and Bursar office guidance.',
    meta: 'PDF · 1 Page',
  },
  {
    id: 'medical',
    title: 'Medical & Emergency Form',
    description: 'Health disclosures, allergy notes, immunization check, and emergency contacts.',
    meta: 'PDF · 1 Page',
  },
  {
    id: 'calendar',
    title: '2026–2027 Academic Calendar',
    description: 'Complete three-term schedule from September to July including PLE exam dates.',
    meta: 'PDF · 1 Page',
  },
];

export const AGE_ELIGIBILITY_TABLE = [
  { division: 'Nursery 1 / Baby Class', age: 'Ages 3–4', requirement: 'Minimum age 3 + Birth Certificate' },
  { division: 'Nursery 2 / Middle Class', age: 'Ages 4–5', requirement: 'Birth Certificate or prior Nursery record' },
  { division: 'Nursery 3 / Top Class', age: 'Ages 5–6', requirement: 'Prior Nursery report & SDMS ID if transferring' },
  { division: 'Primary 1 – Primary 6', age: 'Ages 6–12', requirement: 'Previous report card, Transfer Letter & SDMS Code' },
];

export const INITIAL_NEWS: NewsArticle[] = [];

export const INITIAL_EVENTS: SchoolEvent[] = [
  {
    id: 'evt-term1-open',
    title: 'Term 1 Opening & Parent Orientation',
    category: 'Term Date',
    startDate: '2026-09-07',
    endDate: '2026-12-18',
    term: 'Term 1',
    location: 'BonBerge Campus, Amarembo 1',
    description: 'Start of the three-term 2026–2027 academic year from September to December.',
  },
  {
    id: 'evt-term2-open',
    title: 'Second Term Begins',
    category: 'Term Date',
    startDate: '2027-01-14',
    endDate: '2027-04-02',
    term: 'Term 2',
    location: 'BonBerge Campus, Amarembo 1',
    description: 'Classes resume with structured revision cycles and mid-term parent check-ins.',
  },
  {
    id: 'evt-excursions',
    title: 'Educational Field Excursions Week',
    category: 'Excursion',
    startDate: '2027-02-18',
    term: 'Term 2',
    location: 'RBA, Senate, Airport & Genocide Museum',
    description: 'Guided study trips connecting classroom learning to national civic and media institutions.',
  },
  {
    id: 'evt-parent-meeting',
    title: 'Term 2 Report Day & PTA Meeting',
    category: 'Parent Meeting',
    startDate: '2027-04-02',
    term: 'Term 2',
    location: 'Main Assembly Hall',
    description: 'Distribution of Term 2 academic reports and Parent Committee partnership review.',
  },
  {
    id: 'evt-term3-open',
    title: 'Third Term Begins',
    category: 'Term Date',
    startDate: '2027-04-19',
    endDate: '2027-07-02',
    term: 'Term 3',
    location: 'BonBerge Campus, Amarembo 1',
    description: 'Final term featuring intensive P6 PLE candidate preparation and talent rehearsals.',
  },
  {
    id: 'evt-graduation',
    title: 'End-of-Year Graduation & Talent Showcase',
    category: 'Celebration',
    startDate: '2027-07-02',
    term: 'Term 3',
    location: 'BonBerge Campus Courtyard',
    description: 'Annual ceremony celebrating Nursery graduates advancing to P1 and prize awards for all classes.',
  },
  {
    id: 'evt-ple',
    title: 'Primary Leaving Examination (PLE)',
    category: 'Examination',
    startDate: '2027-07-06',
    endDate: '2027-07-08',
    term: 'Term 3',
    location: 'NESA Designated Exam Center',
    description: 'National examinations for Primary 6 candidates under NESA guidelines (Code 121302).',
    highlight: true,
  },
];

export const INITIAL_GALLERY: GalleryAlbumItem[] = [
  {
    id: 'gal-graduation-procession',
    title: 'Graduation Ceremony Procession',
    category: 'Graduation',
    caption: 'Nursery graduates in blue caps and cream-trimmed gowns walking in procession before families and teachers.',
    image: IMAGE_PATHS.graduation.primary,
  },
  {
    id: 'gal-graduation-parents',
    title: 'Graduates & Parents',
    category: 'Graduation',
    caption: 'Young graduates standing alongside their parents during the school graduation ceremony.',
    image: IMAGE_PATHS.graduationParents.primary,
  },
  {
    id: 'gal-rba-visit',
    title: 'Visit to Radio Rwanda (RBA)',
    category: 'Field Trips',
    caption: 'Good Shepherd pupils in yellow school uniforms at the Rwanda Broadcasting Agency studio.',
    image: IMAGE_PATHS.rbaVisit.primary,
  },
  {
    id: 'gal-rba-studio',
    title: 'Inside the RBA Broadcast Studio',
    category: 'Field Trips',
    caption: 'Pupils smiling inside the recording studio during the educational visit to RBA.',
    image: IMAGE_PATHS.rbaStudioGroup.primary,
  },
  {
    id: 'gal-rba-desk',
    title: 'At the Radio Broadcast Desk',
    category: 'Field Trips',
    caption: 'Learners gathered around the studio desk during their tour at Radio Rwanda.',
    image: IMAGE_PATHS.rbaBroadcastMic.primary,
  },
  {
    id: 'gal-head-teacher',
    title: 'Head Teacher Address',
    category: 'Campus Life',
    caption: 'Director Bosco Tumwesigye addressing parents, learners, and guests at the podium.',
    image: IMAGE_PATHS.director.primary,
  },
  {
    id: 'gal-student-girl',
    title: 'Good Shepherd Celebration Day',
    category: 'Campus Life',
    caption: 'Pupils in yellow Good Shepherd polo shirts during a campus ceremony.',
    image: IMAGE_PATHS.studentCelebrationGirl.primary,
  },
  {
    id: 'gal-student-boy',
    title: 'Students at Campus Ceremony',
    category: 'Campus Life',
    caption: 'Smiling pupils in Good Shepherd uniforms in front of the event stage.',
    image: IMAGE_PATHS.studentCelebrationBoy.primary,
  },
];

export const INITIAL_NOTICES: SchoolNotice[] = [
  {
    id: 'not-1',
    title: 'Term 2 Opening Reminder (January 14, 2027)',
    date: '2027-01-05',
    audience: 'All Parents',
    summary: 'All Nursery and Primary learners are expected in full school uniform by 7:00 AM for morning assembly and prayer.',
  },
  {
    id: 'not-2',
    title: 'Primary 6 Revision & Mock Exam Schedule',
    date: '2027-04-22',
    audience: 'P6 Candidates',
    summary: 'Afternoon revision sessions run Monday to Thursday until 4:00 PM in preparation for the July 6–8 PLE.',
  },
  {
    id: 'not-3',
    title: 'Nursery Medical & Immunization Records Update',
    date: '2027-01-18',
    audience: 'Nursery',
    summary: 'Please ensure updated emergency contact phone numbers and medical forms are submitted to the school office.',
  },
];

export const DEFAULT_CMS_STATE: CmsState = {
  announcements: {
    topBanner: '2026–2027 Admissions Open · Nursery 1 (Age 3+) through Primary 6 · SDMS Transfers Welcome',
    showTopBanner: true,
    heroHeadline: 'Nurturing bright, God-fearing minds for tomorrow.',
    heroIntro:
      'A private Christian school in Amarembo 1 Village, Nyabisindu, Remera, Kigali offering the Rwandan Competence-Based Curriculum (CBC) from Nursery 1 through Primary 6.',
    admissionsStatusNote: 'Applications for Term 2 & Term 3 are reviewed weekly by our Admissions Desk.',
  },
  news: INITIAL_NEWS,
  events: INITIAL_EVENTS,
  gallery: INITIAL_GALLERY,
  notices: INITIAL_NOTICES,
};
