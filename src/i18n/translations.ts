import type { LanguageCode } from '../types/cms';

export interface LanguageOption {
  code: LanguageCode;
  label: string;
  nativeName: string;
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: 'en', label: 'EN', nativeName: 'English' },
  { code: 'rw', label: 'RW', nativeName: 'Kinyarwanda' },
  { code: 'sw', label: 'SW', nativeName: 'Kiswahili' },
  { code: 'fr', label: 'FR', nativeName: 'Français' },
];

export interface TranslationDictionary {
  utility: {
    prospectiveParents: string;
    currentParents: string;
    portal: string;
  };
  nav: {
    home: string;
    about: string;
    academics: string;
    admissions: string;
    news: string;
    events: string;
    calendar: string;
    gallery: string;
    contact: string;
    applyNow: string;
  };
  hero: {
    headline: string;
    intro: string;
    startAdmission: string;
    explorePrograms: string;
    statFounded: string;
    statPioneer: string;
    statClasses: string;
  };
  admissions: {
    kicker: string;
    heading: string;
    subtitle: string;
    formTitle: string;
    applicantType: string;
    newBeginner: string;
    newBeginnerHint: string;
    transferStudent: string;
    transferStudentHint: string;
    studentName: string;
    dob: string;
    dobHintNew: string;
    applyingClass: string;
    sdmsCode: string;
    sdmsHelper: string;
    previousSchool: string;
    lastGrade: string;
    birthCertUpload: string;
    reportCardUpload: string;
    parentName: string;
    parentPhone: string;
    notes: string;
    privacyConsentPrefix: string;
    privacyConsentLink: string;
    privacyConsentSuffix: string;
    submitBtn: string;
    requiredNote: string;
    downloadsHeading: string;
    downloadsSubtitle: string;
    inquiryHeading: string;
    inquirySubtitle: string;
  };
  contact: {
    kicker: string;
    heading: string;
    subtitle: string;
    addressTitle: string;
    officeHoursTitle: string;
    formTitle: string;
    yourName: string;
    yourEmail: string;
    yourPhone: string;
    subject: string;
    message: string;
    sendBtn: string;
    whatsappBtn: string;
    callBtn: string;
    getDirections: string;
  };
  footer: {
    tagline: string;
    explore: string;
    audiences: string;
    admissions: string;
    privacyPolicy: string;
    applyNow: string;
  };
  whatsapp: {
    floatingLabel: string;
    floatingGreeting: string;
  };
  common: {
    readMore: string;
    close: string;
    downloadPdf: string;
    learnMore: string;
    backToHome: string;
    all: string;
  };
}

export const TRANSLATIONS: Record<LanguageCode, TranslationDictionary> = {
  en: {
    utility: {
      prospectiveParents: 'Prospective Parents',
      currentParents: 'Current Parents',
      portal: 'Students & Alumni Portal',
    },
    nav: {
      home: 'Home',
      about: 'About Us',
      academics: 'Academics',
      admissions: 'Admissions',
      news: 'News',
      events: 'Events',
      calendar: 'Calendar',
      gallery: 'Gallery',
      contact: 'Contact Us',
      applyNow: 'Apply Now',
    },
    hero: {
      headline: 'Good Shepherd School (BonBerge)',
      intro:
        'A private Christian school in Amarembo 1 Village, Nyabisindu, Remera, Kigali offering the Rwandan Competence-Based Curriculum (CBC) from Nursery 1 through Primary 6.',
      startAdmission: 'Start Admission',
      explorePrograms: 'Explore Academics',
      statFounded: 'Founded in Kigali',
      statPioneer: 'Pioneer PLE cohort',
      statClasses: 'Nursery & Primary classes',
    },
    admissions: {
      kicker: 'Admissions',
      heading: 'Begin your child’s enrollment online.',
      subtitle:
        'Complete the smart admission form below for New Beginners or Transfer Students. Your details are saved securely and prepared for instant WhatsApp submission.',
      formTitle: 'Student Admission Application Form',
      applicantType: 'Applicant Type',
      newBeginner: 'New Beginner',
      newBeginnerHint: 'First-time school enrollment (minimum age 3 for Nursery 1)',
      transferStudent: 'Transfer Student',
      transferStudentHint: 'Transferring from another school in Rwanda (SDMS code required)',
      studentName: 'Student Full Name',
      dob: 'Date of Birth',
      dobHintNew: 'Minimum age is 3 years for Nursery 1 (Baby Class).',
      applyingClass: 'Applying For Class',
      sdmsCode: 'Rwanda SDMS Student Code (Transfer ID)',
      sdmsHelper:
        'Required (*) for all students who have previously attended school in Rwanda — found on your previous school report card or SDMS transfer slip.',
      previousSchool: 'Previous School Name',
      lastGrade: 'Last Grade Completed',
      birthCertUpload: 'Birth Certificate Upload (PDF / Image)',
      reportCardUpload: 'Previous Report Card / Transfer Letter Upload (PDF / Image)',
      parentName: 'Parent / Guardian Full Name',
      parentPhone: 'Parent Phone / WhatsApp Number',
      notes: 'Additional Notes (optional)',
      privacyConsentPrefix: 'I consent to the collection and processing of this application data in accordance with Rwanda’s Law N° 058/2021 on Personal Data Protection and the school’s ',
      privacyConsentLink: 'Privacy Policy',
      privacyConsentSuffix: '.',
      submitBtn: 'Submit Application & Send via WhatsApp',
      requiredNote: 'Fields marked with * are required',
      downloadsHeading: 'Downloadable Forms & Guides',
      downloadsSubtitle: 'Print-ready PDF copies for offline registration, fees, medical records, and term dates.',
      inquiryHeading: 'Online Inquiry & Campus Tour Request',
      inquirySubtitle: 'Have a question before applying? Send a quick inquiry and our Admissions Desk will follow up.',
    },
    contact: {
      kicker: 'Visit & Contact',
      heading: 'Find our campus in Nyabisindu, Remera.',
      subtitle:
        'We warmly welcome prospective parents and families for campus visits, transfer guidance, and academic inquiries throughout the school week.',
      addressTitle: 'Campus Location',
      officeHoursTitle: 'Office Hours',
      formTitle: 'Send Us a Message',
      yourName: 'Full Name',
      yourEmail: 'Email Address (optional)',
      yourPhone: 'Phone / WhatsApp',
      subject: 'Subject',
      message: 'Message',
      sendBtn: 'Send Message',
      whatsappBtn: 'Chat on WhatsApp',
      callBtn: 'Call',
      getDirections: 'Get Directions',
    },
    footer: {
      tagline:
        'Good Shepherd Nursery and Primary School (BonBerge) — Founded in 2001/2002 under Good Shepherd Community Church in Amarembo 1 Village, Nyabisindu Cell, Remera Sector, Gasabo District, Kigali.',
      explore: 'Explore',
      audiences: 'Portals & Hubs',
      admissions: 'Admissions',
      privacyPolicy: 'Privacy Policy',
      applyNow: 'Apply Now',
    },
    whatsapp: {
      floatingLabel: 'Chat on WhatsApp',
      floatingGreeting: 'Hello Good Shepherd Nursery and Primary School (BonBerge), I would like to inquire about admissions.',
    },
    common: {
      readMore: 'Read Article',
      close: 'Close',
      downloadPdf: 'Download PDF',
      learnMore: 'Learn More',
      backToHome: 'Back to Home',
      all: 'All',
    },
  },
  rw: {
    utility: {
      prospectiveParents: 'Ababyeyi bashya',
      currentParents: 'Ababyeyi basanzwe',
      portal: 'Ihuriro ry’Abanyeshuri n’Abize',
    },
    nav: {
      home: 'Ahabanza',
      about: 'Abo Turi Bo',
      academics: 'Amasomo',
      admissions: 'Kwiyandikisha',
      news: 'Amakuru',
      events: 'Ibikorwa',
      calendar: 'Kalendari',
      gallery: 'Amafoto',
      contact: 'Twandikire',
      applyNow: 'Iyandikishe',
    },
    hero: {
      headline: 'Good Shepherd School (BonBerge)',
      intro:
        'Ishuri ryigenga rya gikristo riherereye mu Mudugudu wa Amarembo 1, Akagari ka Nyabisindu, Umurenge wa Remera, Kigali. Ritanga amasomo y’Ikiburamwaka (N1–N3) n’Abanza (P1–P6) mu Nteganyanyigisho ya CBC.',
      startAdmission: 'Tangira Kwiyandikisha',
      explorePrograms: 'Reba Amasomo',
      statFounded: 'Ryashinzwe i Kigali',
      statPioneer: 'Icyiciro cya mbere cya PLE',
      statClasses: 'Ikiburamwaka n’Abanza',
    },
    admissions: {
      kicker: 'Kwiyandikisha',
      heading: 'Iyandikishe online byoroshye.',
      subtitle:
        'Uzuza iyi fishi ku banyeshuri bashya cyangwa abimuka bava mu bindi bigo. Amakuru abikwa neza kandi akoherezwa kuri WhatsApp y’ubuyobozi bw’ishuri.',
      formTitle: 'Ifishi yo Kwiyandikisha kw’Umunyeshuri',
      applicantType: 'Ubwoko bw’Umunyeshuri',
      newBeginner: 'Umunyeshuri Mushya (Utari warigeze yiga)',
      newBeginnerHint: 'Kwiyandikisha bwa mbere (nibura imyaka 3 kuri N1)',
      transferStudent: 'Umunyeshuri Wimuka',
      transferStudentHint: 'Ava mu rindi shuri mu Rwanda (Kode ya SDMS irakenewe)',
      studentName: 'Amazina Yose y’Umunyeshuri',
      dob: 'Itariki y’Amavuko',
      dobHintNew: 'Umunyeshuri wa Nursery 1 (Baby Class) agomba kuba afite nibura imyaka 3.',
      applyingClass: 'Ishuri Asaba',
      sdmsCode: 'Kode ya SDMS y’Umunyeshuri',
      sdmsHelper:
        'Irakenewe (*) ku banyeshuri bose bigeze kwiga mu Rwanda — iboneka ku indangamanota cyangwa urupapuro rwo kwimuka rwa SDMS.',
      previousSchool: 'Ishuri Yigagaho',
      lastGrade: 'Ishuri Yarangije',
      birthCertUpload: 'Icyemezo cy’Amavuko (PDF / Ifoto)',
      reportCardUpload: 'Indangamanota / Icyemezo cyo Kwimuka (PDF / Ifoto)',
      parentName: 'Amazina y’Umubyeyi cyangwa Umurezi',
      parentPhone: 'Telefoni / WhatsApp y’Umubyeyi',
      notes: 'Andi Makuru (si itegeko)',
      privacyConsentPrefix: 'Nemeye ko amakuru yatanzwe akoreshwa mu bijyanye no kwiyandikisha hakurikijwe Itegeko N° 058/2021 ryerekeye kurinda amakuru bwite n’',
      privacyConsentLink: 'Amabwiriza y’Ibanga',
      privacyConsentSuffix: '.',
      submitBtn: 'Ohereza Ubusabe kuri WhatsApp',
      requiredNote: 'Ahari akanyenyeri * harakenewe',
      downloadsHeading: 'Impapuro zo Kumanura (PDF)',
      downloadsSubtitle: 'Kopi za PDF z’ifishi yo kwiyandikisha, amafaranga y’ishuri, ifishi y’ubuzima, na kalendari.',
      inquiryHeading: 'Baza Amakuru cyangwa Gusura Ikigo',
      inquirySubtitle: 'Ufite ikibazo mbere yo kwiyandikisha? Twoherereze ubutumwa bugufi.',
    },
    contact: {
      kicker: 'Twandikire & Gusura',
      heading: 'Sura ikigo cyacu i Nyabisindu, Remera.',
      subtitle:
        'Dukira ababyeyi n’imiryango bifuza gusura ikigo no kumenya amakuru y’uburezi kuva ku wa Mbere kugeza ku wa Gatanu.',
      addressTitle: 'Aho Ikigo Giherereye',
      officeHoursTitle: 'Amasaha y’Akazi',
      formTitle: 'Twoherereze Ubutumwa',
      yourName: 'Amazina Yose',
      yourEmail: 'Imeyili (si itegeko)',
      yourPhone: 'Telefoni / WhatsApp',
      subject: 'Impamvu y’Ubutumwa',
      message: 'Ubutumwa',
      sendBtn: 'Ohereza Ubutumwa',
      whatsappBtn: 'Twandikire kuri WhatsApp',
      callBtn: 'Hamagara',
      getDirections: 'Reba Inzira',
    },
    footer: {
      tagline:
        'Good Shepherd Nursery and Primary School (BonBerge) — Yashinzwe mu 2001/2002 munsi ya Good Shepherd Community Church mu Mudugudu wa Amarembo 1, Nyabisindu, Remera, Gasabo, Kigali.',
      explore: 'Ibindi Bice',
      audiences: 'Amahuriro',
      admissions: 'Kwiyandikisha',
      privacyPolicy: 'Amabwiriza y’Ibanga',
      applyNow: 'Iyandikishe',
    },
    whatsapp: {
      floatingLabel: 'WhatsApp',
      floatingGreeting: 'Muraho Good Shepherd Nursery and Primary School (BonBerge), nifuzaga kubaza ibijyanye no kwiyandikisha.',
    },
    common: {
      readMore: 'Soma Inkuru',
      close: 'Funga',
      downloadPdf: 'Manura PDF',
      learnMore: 'Menya Byinshi',
      backToHome: 'Subira Ahabanza',
      all: 'Byose',
    },
  },
  sw: {
    utility: {
      prospectiveParents: 'Wazazi Wapya',
      currentParents: 'Wazazi Waliopo',
      portal: 'Lango la Wanafunzi & Wahitimu',
    },
    nav: {
      home: 'Nyumbani',
      about: 'Kuhusu Sisi',
      academics: 'Masomo',
      admissions: 'Usajili',
      news: 'Habari',
      events: 'Matukio',
      calendar: 'Kalenda',
      gallery: 'Picha',
      contact: 'Wasiliana',
      applyNow: 'Omba Sasa',
    },
    hero: {
      headline: 'Good Shepherd School (BonBerge)',
      intro:
        'Shule binafsi ya Kikristo katika Kijiji cha Amarembo 1, Nyabisindu, Remera, Kigali inayotoa Mtaala wa CBC wa Rwanda kuanzia Chekechea (N1–N3) hadi Msingi (P1–P6).',
      startAdmission: 'Anza Usajili',
      explorePrograms: 'Tazama Masomo',
      statFounded: 'Ilianzishwa Kigali',
      statPioneer: 'Kikundi cha kwanza cha PLE',
      statClasses: 'Chekechea & Msingi',
    },
    admissions: {
      kicker: 'Usajili',
      heading: 'Anza usajili wa mtoto wako mtandaoni.',
      subtitle:
        'Jaza fomu hii kwa wanafunzi wapya au wanaohamia. Taarifa zinahifadhiwa kwa usalama na kuandaliwa kwa WhatsApp.',
      formTitle: 'Fomu ya Maombi ya Usajili',
      applicantType: 'Aina ya Mwombaji',
      newBeginner: 'Mwanafunzi Mpya',
      newBeginnerHint: 'Usajili wa mara ya kwanza (umri wa chini miaka 3 kwa N1)',
      transferStudent: 'Mwanafunzi wa Uhamisho',
      transferStudentHint: 'Anahama kutoka shule nyingine Rwanda (Msimbo wa SDMS unahitajika)',
      studentName: 'Jina Kamili la Mwanafunzi',
      dob: 'Tarehe ya Kuzaliwa',
      dobHintNew: 'Umri wa chini ni miaka 3 kwa Nursery 1 (Baby Class).',
      applyingClass: 'Darasa Analoomba',
      sdmsCode: 'Msimbo wa SDMS wa Rwanda',
      sdmsHelper:
        'Inahitajika (*) kwa wanafunzi wote waliowahi kusoma Rwanda — hupatikana kwenye ripoti ya shule ya awali au karatasi ya uhamisho ya SDMS.',
      previousSchool: 'Jina la Shule ya Awali',
      lastGrade: 'Darasa la Mwisho Alilomaliza',
      birthCertUpload: 'Pakia Cheti cha Kuzaliwa (PDF / Picha)',
      reportCardUpload: 'Pakia Ripoti / Barua ya Uhamisho (PDF / Picha)',
      parentName: 'Jina Kamili la Mzazi / Mlezi',
      parentPhone: 'Simu / WhatsApp ya Mzazi',
      notes: 'Maelezo ya Ziada (si lazima)',
      privacyConsentPrefix: 'Nakubali kuchakatwa kwa taarifa hizi kwa mujibu wa Sheria N° 058/2021 ya Rwanda kuhusu Ulinzi wa Data Binafsi na ',
      privacyConsentLink: 'Sera ya Faragha',
      privacyConsentSuffix: '.',
      submitBtn: 'Wasilisha & Tuma kwa WhatsApp',
      requiredNote: 'Sehemu zenye * ni za lazima',
      downloadsHeading: 'Fomu za Kupakua (PDF)',
      downloadsSubtitle: 'Nakala za PDF za fomu ya usajili, ada, fomu ya afya na kalenda ya mwaka.',
      inquiryHeading: 'Uliza Swali au Omba Ziara',
      inquirySubtitle: 'Una swali kabla ya kuomba? Tutumie ujumbe mfupi.',
    },
    contact: {
      kicker: 'Wasiliana & Ziara',
      heading: 'Tembelea kampasi yetu Nyabisindu, Remera.',
      subtitle:
        'Tunawakaribisha wazazi na familia kwa ziara za shule na maswali ya usajili kuanzia Jumatatu hadi Ijumaa.',
      addressTitle: 'Mahali Ilipo Shule',
      officeHoursTitle: 'Saa za Ofisi',
      formTitle: 'Tuma Ujumbe',
      yourName: 'Jina Kamili',
      yourEmail: 'Barua Pepe (si lazima)',
      yourPhone: 'Simu / WhatsApp',
      subject: 'Mada',
      message: 'Ujumbe',
      sendBtn: 'Tuma Ujumbe',
      whatsappBtn: 'Zungumza kwa WhatsApp',
      callBtn: 'Piga Simu',
      getDirections: 'Pata Maelekezo',
    },
    footer: {
      tagline:
        'Good Shepherd Nursery and Primary School (BonBerge) — Ilianzishwa 2001/2002 chini ya Good Shepherd Community Church, Amarembo 1, Nyabisindu, Remera, Gasabo, Kigali.',
      explore: 'Kurasa',
      audiences: 'Malango',
      admissions: 'Usajili',
      privacyPolicy: 'Sera ya Faragha',
      applyNow: 'Omba Sasa',
    },
    whatsapp: {
      floatingLabel: 'WhatsApp',
      floatingGreeting: 'Habari Good Shepherd Nursery and Primary School (BonBerge), ningependa kuuliza kuhusu usajili wa wanafunzi.',
    },
    common: {
      readMore: 'Soma Zaidi',
      close: 'Funga',
      downloadPdf: 'Pakua PDF',
      learnMore: 'Jifunze Zaidi',
      backToHome: 'Rudi Nyumbani',
      all: 'Zote',
    },
  },
  fr: {
    utility: {
      prospectiveParents: 'Futurs Parents',
      currentParents: 'Parents Actuels',
      portal: 'Portail Élèves & Anciens',
    },
    nav: {
      home: 'Accueil',
      about: 'À Propos',
      academics: 'Programmes',
      admissions: 'Admissions',
      news: 'Actualités',
      events: 'Événements',
      calendar: 'Calendrier',
      gallery: 'Galerie',
      contact: 'Contact',
      applyNow: 'Postuler',
    },
    hero: {
      headline: 'Good Shepherd School (BonBerge)',
      intro:
        'Une école chrétienne privée située à Amarembo 1, Nyabisindu, Remera, Kigali, offrant le Programme National CBC du Rwanda de la Maternelle (N1–N3) à la Primaire 6 (P1–P6).',
      startAdmission: 'Commencer l’Admission',
      explorePrograms: 'Découvrir les Programmes',
      statFounded: 'Fondée à Kigali',
      statPioneer: 'Première cohorte PLE',
      statClasses: 'Maternelle & Primaire',
    },
    admissions: {
      kicker: 'Admissions',
      heading: 'Démarrez l’inscription de votre enfant en ligne.',
      subtitle:
        'Remplissez le formulaire ci-dessous pour les nouveaux débutants ou les élèves transférés. Vos données sont enregistrées en toute sécurité.',
      formTitle: 'Formulaire d’Inscription des Élèves',
      applicantType: 'Type de Candidat',
      newBeginner: 'Nouveau Débutant',
      newBeginnerHint: 'Première inscription scolaire (âge minimum 3 ans pour N1)',
      transferStudent: 'Élève Transféré',
      transferStudentHint: 'Provenant d’une autre école au Rwanda (Code SDMS requis)',
      studentName: 'Nom Complet de l’Élève',
      dob: 'Date de Naissance',
      dobHintNew: 'Âge minimum de 3 ans pour Nursery 1 (Baby Class).',
      applyingClass: 'Classe Demandée',
      sdmsCode: 'Code SDMS du Rwanda (ID de Transfert)',
      sdmsHelper:
        'Obligatoire (*) pour tous les élèves ayant déjà fréquenté une école au Rwanda — disponible sur le bulletin ou la fiche de transfert SDMS.',
      previousSchool: 'École Précédente',
      lastGrade: 'Dernière Classe Terminée',
      birthCertUpload: 'Acte de Naissance (PDF / Image)',
      reportCardUpload: 'Bulletin / Lettre de Transfert (PDF / Image)',
      parentName: 'Nom Complet du Parent / Tuteur',
      parentPhone: 'Téléphone / WhatsApp du Parent',
      notes: 'Remarques Supplémentaires (facultatif)',
      privacyConsentPrefix: 'Je consens au traitement de ces données conformément à la Loi rwandaise N° 058/2021 sur la protection des données personnelles et à la ',
      privacyConsentLink: 'Politique de Confidentialité',
      privacyConsentSuffix: '.',
      submitBtn: 'Soumettre & Envoyer via WhatsApp',
      requiredNote: 'Les champs marqués * sont obligatoires',
      downloadsHeading: 'Formulaires Téléchargeables (PDF)',
      downloadsSubtitle: 'Copies PDF prêtes à imprimer : inscription, frais, fiche médicale et calendrier.',
      inquiryHeading: 'Demande d’Information & Visite',
      inquirySubtitle: 'Une question avant de postuler ? Envoyez-nous un message rapide.',
    },
    contact: {
      kicker: 'Visite & Contact',
      heading: 'Visitez notre campus à Nyabisindu, Remera.',
      subtitle:
        'Nous accueillons chaleureusement les familles pour des visites du campus et des renseignements du lundi au vendredi.',
      addressTitle: 'Adresse du Campus',
      officeHoursTitle: 'Horaires d’Ouverture',
      formTitle: 'Envoyez-nous un Message',
      yourName: 'Nom Complet',
      yourEmail: 'Adresse E-mail (facultatif)',
      yourPhone: 'Téléphone / WhatsApp',
      subject: 'Objet',
      message: 'Message',
      sendBtn: 'Envoyer',
      whatsappBtn: 'Discuter sur WhatsApp',
      callBtn: 'Appeler',
      getDirections: 'Itinéraire',
    },
    footer: {
      tagline:
        'Good Shepherd Nursery and Primary School (BonBerge) — Fondée en 2001/2002 sous Good Shepherd Community Church à Amarembo 1, Nyabisindu, Remera, Gasabo, Kigali.',
      explore: 'Explorer',
      audiences: 'Portails',
      admissions: 'Admissions',
      privacyPolicy: 'Confidentialité',
      applyNow: 'Postuler',
    },
    whatsapp: {
      floatingLabel: 'WhatsApp',
      floatingGreeting: 'Bonjour Good Shepherd Nursery and Primary School (BonBerge), je souhaite obtenir des renseignements sur les inscriptions.',
    },
    common: {
      readMore: 'Lire l’article',
      close: 'Fermer',
      downloadPdf: 'Télécharger PDF',
      learnMore: 'En savoir plus',
      backToHome: 'Retour à l’accueil',
      all: 'Tout',
    },
  },
};
