import type { Locale } from "./config";

export interface Messages {
  nav: {
    services: string;
    work: string;
    talent: string;
    training: string;
    company: string;
    flightBookings: string;
    careers: string;
    cta: string;
  };
  hero: {
    title: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    marketsLabel: string;
  };
  footer: {
    tagline: string;
    cta: string;
    consulting: string;
    talentLearning: string;
    companyWork: string;
    privacy: string;
    terms: string;
    cookies: string;
    contact: string;
  };
}

const en: Messages = {
  nav: {
    services: "Services",
    work: "Work & Industries",
    talent: "Talent & Support",
    training: "Training",
    company: "Company",
    flightBookings: "Flight Bookings",
    careers: "Careers",
    cta: "Discuss your project",
  },
  hero: {
    title: "Engineering technology. Delivering business value.",
    description:
      "We design, build and support digital platforms while connecting businesses with the technology talent they need.",
    primaryCta: "Discuss your project",
    secondaryCta: "Explore our work",
    marketsLabel: "Serving technology and staffing clients across",
  },
  footer: {
    tagline:
      "Engineering technology and connecting international enterprises with specialized delivery, project support, and talent capabilities.",
    cta: "Discuss your project",
    consulting: "Technology Consulting",
    talentLearning: "Talent, Support & Learning",
    companyWork: "Company & Work",
    privacy: "Privacy Policy",
    terms: "Terms of Service",
    cookies: "Cookie Policy",
    contact: "Contact",
  },
};

const fr: Messages = {
  nav: {
    services: "Services",
    work: "Projets & Secteurs",
    talent: "Talents & Support",
    training: "Formation",
    company: "Entreprise",
    flightBookings: "Réservation de vols",
    careers: "Carrières",
    cta: "Parlons de votre projet",
  },
  hero: {
    title: "Ingénierie technologique. Valeur métier concrète.",
    description:
      "Nous concevons, développons et maintenons des plateformes numériques tout en connectant les entreprises aux talents technologiques dont elles ont besoin.",
    primaryCta: "Parlons de votre projet",
    secondaryCta: "Découvrir nos projets",
    marketsLabel: "Au service des clients technologiques et du recrutement en",
  },
  footer: {
    tagline:
      "Ingénierie technologique et mise en relation des entreprises internationales avec des équipes de livraison, de support projet et des talents spécialisés.",
    cta: "Parlons de votre projet",
    consulting: "Conseil technologique",
    talentLearning: "Talents, Support & Formation",
    companyWork: "Entreprise & Projets",
    privacy: "Politique de confidentialité",
    terms: "Conditions d'utilisation",
    cookies: "Politique des cookies",
    contact: "Contact",
  },
};

const de: Messages = {
  nav: {
    services: "Leistungen",
    work: "Projekte & Branchen",
    talent: "Talente & Support",
    training: "Schulung",
    company: "Unternehmen",
    flightBookings: "Flugbuchungen",
    careers: "Karriere",
    cta: "Projekt besprechen",
  },
  hero: {
    title: "Technologie-Engineering. Messbarer Geschäftswert.",
    description:
      "Wir konzipieren, entwickeln und betreiben digitale Plattformen und verbinden Unternehmen mit den benötigten IT-Spezialisten.",
    primaryCta: "Projekt besprechen",
    secondaryCta: "Unsere Projekte",
    marketsLabel: "Technologieberatung und IT-Recruiting in",
  },
  footer: {
    tagline:
      "Technologie-Engineering und Vermittlung spezialisierter Delivery-, Projektsupport- und IT-Talentkapazitäten für internationale Unternehmen.",
    cta: "Projekt besprechen",
    consulting: "Technologieberatung",
    talentLearning: "Talente, Support & Schulung",
    companyWork: "Unternehmen & Projekte",
    privacy: "Datenschutz",
    terms: "Nutzungsbedingungen",
    cookies: "Cookie-Richtlinie",
    contact: "Kontakt",
  },
};

const fi: Messages = {
  nav: {
    services: "Palvelut",
    work: "Projektit & Toimialat",
    talent: "Osaajat & Tuki",
    training: "Koulutus",
    company: "Yritys",
    flightBookings: "Lentovaraukset",
    careers: "Ura",
    cta: "Keskustele projektista",
  },
  hero: {
    title: "Teknologiaa ja liiketoiminta-arvoa.",
    description:
      "Suunnittelemme, rakennamme ja ylläpidämme digitaalisia alustoja ja yhdistämme yritykset tarvitsemiinsa teknologiaosaajiin.",
    primaryCta: "Keskustele projektista",
    secondaryCta: "Tutustu töihimme",
    marketsLabel: "Palvelemme teknologia- ja rekrytointiasiakkaita alueilla",
  },
  footer: {
    tagline:
      "Teknologiaratkaisuja, projektitukea ja erikoistuneita IT-osaajia kansainvälisille yrityksille.",
    cta: "Keskustele projektista",
    consulting: "Teknologiakonsultointi",
    talentLearning: "Osaajat, Tuki & Koulutus",
    companyWork: "Yritys & Projektit",
    privacy: "Tietosuojaseloste",
    terms: "Käyttöehdot",
    cookies: "Evästekäytäntö",
    contact: "Yhteystiedot",
  },
};

const es: Messages = {
  nav: {
    services: "Servicios",
    work: "Proyectos e Industrias",
    talent: "Talento y Soporte",
    training: "Formación",
    company: "Empresa",
    flightBookings: "Reserva de vuelos",
    careers: "Carreras",
    cta: "Hablemos de su proyecto",
  },
  hero: {
    title: "Ingeniería tecnológica. Valor real de negocio.",
    description:
      "Diseñamos, desarrollamos y damos soporte a plataformas digitales mientras conectamos a las empresas con el talento tecnológico que necesitan.",
    primaryCta: "Hablemos de su proyecto",
    secondaryCta: "Ver nuestro trabajo",
    marketsLabel: "Atendiendo a clientes de tecnología y selección en",
  },
  footer: {
    tagline:
      "Ingeniería tecnológica y conexión de empresas internacionales con capacidades especializadas de entrega, soporte de proyectos y talento.",
    cta: "Hablemos de su proyecto",
    consulting: "Consultoría Tecnológica",
    talentLearning: "Talento, Soporte y Formación",
    companyWork: "Empresa y Proyectos",
    privacy: "Política de Privacidad",
    terms: "Términos de Servicio",
    cookies: "Política de Cookies",
    contact: "Contacto",
  },
};

const ar: Messages = {
  nav: {
    services: "الخدمات",
    work: "الأعمال والقطاعات",
    talent: "الكفاءات والدعم",
    training: "التدريب",
    company: "الشركة",
    flightBookings: "حجوزات الطيران",
    careers: "الوظائف",
    cta: "ناقش مشروعك",
  },
  hero: {
    title: "هندسة التكنولوجيا. تحقيق قيمة الأعمال.",
    description:
      "نصمم ونبني وندعم المنصات الرقمية مع ربط الشركات بالكفاءات التقنية التي تحتاجها.",
    primaryCta: "ناقش مشروعك",
    secondaryCta: "استكشف أعمالنا",
    marketsLabel: "نخدم عملاء التكنولوجيا والتوظيف في",
  },
  footer: {
    tagline:
      "هندسة التكنولوجيا وربط المؤسسات الدولية بقدرات التسليم المتخصصة ودعم المشاريع والكفاءات التقنية.",
    cta: "ناقش مشروعك",
    consulting: "الاستشارات التقنية",
    talentLearning: "الكفاءات والدعم والتدريب",
    companyWork: "الشركة والأعمال",
    privacy: "سياسة الخصوصية",
    terms: "شروط الخدمة",
    cookies: "سياسة ملفات تعريف الارتباط",
    contact: "اتصل بنا",
  },
};

const hi: Messages = {
  nav: {
    services: "सेवाएं",
    work: "प्रोजेक्ट्स और उद्योग",
    talent: "टैलेंट और सहायता",
    training: "प्रशिक्षण",
    company: "कंपनी",
    flightBookings: "फ्लाइट बुकिंग",
    careers: "करियर",
    cta: "अपने प्रोजेक्ट पर चर्चा करें",
  },
  hero: {
    title: "इंजीनियरिंग तकनीक। व्यावसायिक मूल्य की डिलीवरी।",
    description:
      "हम डिजिटल प्लेटफॉर्म डिज़ाइन, निर्माण और सपोर्ट करते हैं और व्यवसायों को आवश्यक तकनीकी प्रतिभा से जोड़ते हैं।",
    primaryCta: "अपने प्रोजेक्ट पर चर्चा करें",
    secondaryCta: "हमारा काम देखें",
    marketsLabel: "हम तकनीकी और स्टाफिंग ग्राहकों को सेवा दे रहे हैं",
  },
  footer: {
    tagline:
      "अंतरराष्ट्रीय उद्यमों को विशेष डिलीवरी, प्रोजेक्ट सपोर्ट और तकनीकी प्रतिभा से जोड़ना।",
    cta: "अपने प्रोजेक्ट पर चर्चा करें",
    consulting: "टेक्नोलॉजी कंसल्टिंग",
    talentLearning: "टैलेंट, सपोर्ट और प्रशिक्षण",
    companyWork: "कंपनी और प्रोजेक्ट्स",
    privacy: "गोपनीयता नीति",
    terms: "सेवा की शर्तें",
    cookies: "कुकी नीति",
    contact: "संपर्क करें",
  },
};

const map: Record<Locale, Messages> = { en, fr, de, fi, es, ar, hi };

export function getMessages(locale: Locale): Messages {
  return map[locale] ?? en;
}
