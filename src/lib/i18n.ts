import type { Metadata } from "next";

export const locales = ["en", "ar"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function getDirection(locale: Locale): "ltr" | "rtl" {
  return locale === "ar" ? "rtl" : "ltr";
}

type NavLabels = {
  home: string;
  about: string;
  positions: string;
  apply: string;
  legal: string;
  contact: string;
};

type Dictionary = {
  localeName: string;
  nav: NavLabels;
  ctaApply: string;
  ctaWhatsApp: string;
  ctaInstagram: string;
  ctaFacebook: string;
  hero: {
    title: string;
    subtitle: string;
    body: string;
    targetNote: string;
    benefits: string[];
  };
  common: {
    authorityTitle: string;
    authorityBody: string;
    processTitle: string;
    processSteps: string[];
    whySaudiTitle: string;
    whySaudiPoints: string[];
    testimonialsTitle: string;
    testimonials: Array<{ name: string; role: string; quote: string }>;
    faqTitle: string;
    faqItems: Array<{ q: string; a: string }>;
    quickApplyTitle: string;
    quickApplyBody: string;
  };
  pages: {
    home: { title: string; description: string };
    about: {
      title: string;
      description: string;
      heading: string;
      body: string;
      missionTitle: string;
      missionBody: string;
      valuesTitle: string;
      values: string[];
    };
    positions: {
      title: string;
      description: string;
      heading: string;
      intro: string;
      listTitle: string;
      submitCv: string;
    };
    apply: {
      title: string;
      description: string;
      heading: string;
      intro: string;
      form: {
        fullName: string;
        email: string;
        phone: string;
        nationality: string;
        currentLocation: string;
        role: string;
        specialty: string;
        yearsExperience: string;
        englishProficiency: string;
        preferredLocation: string;
        message: string;
        cvUpload: string;
        consent: string;
        submit: string;
      };
      successTitle: string;
      successBody: string;
      nextSteps: string[];
      roleOptions: { specialistDoctor: string; nurse: string; other: string };
      englishOptions: {
        basic: string;
        intermediate: string;
        advanced: string;
        fluent: string;
      };
      saudiLocations: {
        riyadh: string;
        jeddah: string;
        dammam: string;
        any: string;
      };
    };
    legal: {
      title: string;
      description: string;
      heading: string;
      licensingTitle: string;
      licensingBody: string;
      privacyTitle: string;
      privacyPoints: string[];
      retentionTitle: string;
      retentionBody: string;
    };
    contact: {
      title: string;
      description: string;
      heading: string;
      intro: string;
      channelsTitle: string;
    };
  };
  footer: {
    rights: string;
    quickLinks: string;
    social: string;
  };
};

const dictionary: Record<Locale, Dictionary> = {
  en: {
    localeName: "English",
    nav: {
      home: "Home",
      about: "About",
      positions: "Open Positions",
      apply: "Apply",
      legal: "Legal & Compliance",
      contact: "Contact",
    },
    ctaApply: "Apply Now",
    ctaWhatsApp: "WhatsApp",
    ctaInstagram: "Instagram",
    ctaFacebook: "Facebook",
    hero: {
      title: "Apply Now",
      subtitle: "Specialist Doctors - New career opportunities in Saudi Arabia 🇸🇦",
      body: "In collaboration with the relevant health authorities in Saudi Arabia, Three Crowns Medical recruits specialist doctors for leading hospitals and medical centers across the Kingdom.",
      targetNote: "English proficiency is required",
      benefits: [
        "Competitive tax-free salaries ranging from $5,000 to $12,000 USD",
        "Attractive benefits and compensation packages",
        "Modern, world-class working environments",
        "Long-term professional development opportunities",
      ],
    },
    common: {
      authorityTitle: "Licensed and Compliance-Focused",
      authorityBody:
        "Three Crowns Medical operates as a licensed recruitment partner and collaborates with relevant health authorities in Saudi Arabia. Documentation can be provided upon request.",
      processTitle: "How It Works",
      processSteps: [
        "1. Submit your CV",
        "2. Qualification screening",
        "3. Interviews with hiring institutions",
        "4. Offer and relocation support",
      ],
      whySaudiTitle: "Why Work in Saudi Arabia?",
      whySaudiPoints: [
        "High-impact clinical practice in rapidly advancing healthcare systems",
        "Tax-free compensation with strong long-term savings potential",
        "Modern cities, international communities, and excellent infrastructure",
      ],
      testimonialsTitle: "Candidate Experiences",
      testimonials: [
        {
          name: "Dr. A. Rahman",
          role: "Cardiology Specialist",
          quote:
            "The process was clear and professional. I received full support from screening to onboarding.",
        },
        {
          name: "Dr. M. Noor",
          role: "Consultant Anesthesiologist",
          quote:
            "Communication was transparent and timely, and the role matched my expertise and goals.",
        },
        {
          name: "Dr. S. Kareem",
          role: "Emergency Medicine Specialist",
          quote:
            "I appreciated the compliance focus and practical relocation guidance throughout.",
        },
      ],
      faqTitle: "Frequently Asked Questions",
      faqItems: [
        {
          q: "Who can apply?",
          a: "Specialist doctors are the primary audience. Nurse applications are accepted as secondary profiles.",
        },
        {
          q: "Is English proficiency mandatory?",
          a: "Yes. English proficiency is required for screening and placement.",
        },
        {
          q: "What is the salary range?",
          a: "Most opportunities offer tax-free salaries between $5,000 and $12,000 USD depending on specialty and experience.",
        },
        {
          q: "How long does the process take?",
          a: "Timelines vary by role and licensing requirements, but most candidates receive initial feedback within a few business days.",
        },
        {
          q: "Do you support relocation?",
          a: "Yes. We provide guidance through interviews, offers, and relocation coordination.",
        },
        {
          q: "How is my data handled?",
          a: "Your data is used only for recruitment and compliance checks under our privacy policy.",
        },
      ],
      quickApplyTitle: "Ready to Start?",
      quickApplyBody: "Submit your CV today and our recruitment team will contact you with next steps.",
    },
    pages: {
      home: {
        title: "Three Crowns Medical | Recruitment in Saudi Arabia",
        description:
          "Three Crowns Medical recruits specialist doctors for top Saudi hospitals with tax-free salaries and trusted compliance support.",
      },
      about: {
        title: "About",
        description: "Learn about Three Crowns Medical and our healthcare recruitment mission in Saudi Arabia.",
        heading: "About Three Crowns Medical",
        body: "Three Crowns Medical (شركة التيجان الثلاثة الطبية) is a medical staffing and recruitment company focused on connecting highly qualified healthcare professionals with opportunities across Saudi Arabia.",
        missionTitle: "Our Mission",
        missionBody:
          "Build trusted, compliant, and transparent recruitment pathways for specialist doctors and healthcare institutions.",
        valuesTitle: "What We Stand For",
        values: [
          "Clinical quality and candidate fit",
          "Regulatory compliance and ethical recruitment",
          "Clear communication and long-term professional growth",
        ],
      },
      positions: {
        title: "Open Positions",
        description: "Explore sample specialties and submit your CV to be matched with suitable opportunities.",
        heading: "Open Positions",
        intro:
          "Current openings vary based on partner hospital requirements. Submit your CV to be matched with the best-fit role.",
        listTitle: "Sample Specialist Areas",
        submitCv: "Submit your CV to be matched",
      },
      apply: {
        title: "Apply",
        description: "Submit your recruitment application with CV upload and direct contact channels.",
        heading: "Apply for Opportunities in Saudi Arabia",
        intro:
          "Complete the form below. Our team will review your profile and contact you with screening steps.",
        form: {
          fullName: "Full name",
          email: "Email",
          phone: "Phone",
          nationality: "Nationality",
          currentLocation: "Current country/city",
          role: "Role applying for",
          specialty: "Specialty",
          yearsExperience: "Years of experience",
          englishProficiency: "English proficiency",
          preferredLocation: "Preferred location in Saudi",
          message: "Message",
          cvUpload: "CV upload (PDF/DOC/DOCX)",
          consent:
            "I agree to the Privacy Policy and allow Three Crowns Medical to process my data for recruitment purposes.",
          submit: "Submit Application",
        },
        successTitle: "Application submitted successfully",
        successBody: "Thank you. Our recruitment team will review your CV and contact you soon.",
        nextSteps: [
          "Initial profile screening",
          "Document verification and role matching",
          "Interview coordination with hiring institution",
        ],
        roleOptions: {
          specialistDoctor: "Specialist Doctor",
          nurse: "Nurse",
          other: "Other",
        },
        englishOptions: {
          basic: "Basic",
          intermediate: "Intermediate",
          advanced: "Advanced",
          fluent: "Fluent",
        },
        saudiLocations: {
          riyadh: "Riyadh",
          jeddah: "Jeddah",
          dammam: "Dammam",
          any: "Any",
        },
      },
      legal: {
        title: "Legal & Compliance",
        description: "Review licensing statement, privacy policy summary, and data handling approach.",
        heading: "Legal & Compliance",
        licensingTitle: "Licensing and Authority Collaboration",
        licensingBody:
          "Three Crowns Medical operates as a licensed recruitment partner and collaborates with relevant health authorities in Saudi Arabia. Documentation can be provided upon request.",
        privacyTitle: "Privacy and Data Handling",
        privacyPoints: [
          "We collect only recruitment-related information needed for role matching and screening.",
          "Data may be shared with authorized partner institutions strictly for hiring processes.",
          "We use administrative and technical safeguards to protect candidate data.",
          "Candidates may request correction or deletion of data subject to legal obligations.",
        ],
        retentionTitle: "Data Retention",
        retentionBody:
          "Candidate records are retained only as long as required for recruitment workflows, compliance checks, and legal obligations.",
      },
      contact: {
        title: "Contact",
        description: "Reach Three Crowns Medical via WhatsApp, social media, email, or phone.",
        heading: "Contact Us",
        intro: "For faster response, reach us via WhatsApp or submit your application through the Apply page.",
        channelsTitle: "Contact Channels",
      },
    },
    footer: {
      rights: "All rights reserved.",
      quickLinks: "Quick Links",
      social: "Social",
    },
  },
  ar: {
    localeName: "العربية",
    nav: {
      home: "الرئيسية",
      about: "من نحن",
      positions: "الوظائف المتاحة",
      apply: "التقديم",
      legal: "القانونية والامتثال",
      contact: "اتصل بنا",
    },
    ctaApply: "قدّم الآن",
    ctaWhatsApp: "واتساب",
    ctaInstagram: "إنستغرام",
    ctaFacebook: "فيسبوك",
    hero: {
      title: "قدّم الآن",
      subtitle: "أطباء اختصاصيون – فرص مهنية جديدة في المملكة العربية السعودية 🇸🇦",
      body: "بالتعاون مع الجهات الصحية المختصة في المملكة، تقوم شركة التيجان الثلاثة الطبية (Three Crowns Medical) بتوظيف أطباء اختصاصيين للعمل في مستشفيات ومراكز طبية رائدة في مختلف أنحاء المملكة العربية السعودية.",
      targetNote: "يشترط إتقان اللغة الإنجليزية",
      benefits: [
        "رواتب تنافسية ومعفاة من الضرائب تتراوح بين 5,000 و12,000 دولار أمريكي",
        "حزم مزايا وتعويضات جذابة",
        "بيئات عمل حديثة وعلى مستوى عالمي",
        "فرص تطوير مهني طويلة الأمد",
      ],
    },
    common: {
      authorityTitle: "الترخيص والامتثال",
      authorityBody:
        "تعمل شركة التيجان الثلاثة الطبية كشريك توظيف مرخّص وتتعاون مع الجهات الصحية المختصة في المملكة العربية السعودية. ويمكن توفير المستندات عند الطلب.",
      processTitle: "كيف تتم العملية",
      processSteps: [
        "1. إرسال السيرة الذاتية",
        "2. التدقيق الأولي للمؤهلات",
        "3. المقابلات مع الجهات الموظفة",
        "4. العرض الوظيفي ودعم الانتقال",
      ],
      whySaudiTitle: "لماذا العمل في السعودية؟",
      whySaudiPoints: [
        "فرص مهنية مؤثرة ضمن أنظمة صحية متطورة",
        "دخل معفى من الضرائب مع إمكانات ادخار قوية",
        "مدن حديثة ومجتمعات دولية وبنية تحتية عالية",
      ],
      testimonialsTitle: "تجارب المرشحين",
      testimonials: [
        {
          name: "د. أ. رحمن",
          role: "اختصاص قلب",
          quote: "كانت العملية واضحة واحترافية، وحصلت على دعم كامل من التقييم حتى مباشرة العمل.",
        },
        {
          name: "د. م. نور",
          role: "استشاري تخدير",
          quote: "التواصل كان شفافًا وسريعًا، والفرصة كانت مناسبة تمامًا لتخصصي وخبرتي.",
        },
        {
          name: "د. س. كريم",
          role: "اختصاص طب الطوارئ",
          quote: "أقدّر التركيز على الامتثال والإرشاد العملي خلال خطوات الانتقال.",
        },
      ],
      faqTitle: "الأسئلة الشائعة",
      faqItems: [
        {
          q: "من يمكنه التقديم؟",
          a: "الفئة الأساسية هي الأطباء الاختصاصيون. ويمكن استقبال طلبات الممرضين كفئة ثانوية.",
        },
        {
          q: "هل إتقان الإنجليزية إلزامي؟",
          a: "نعم، يشترط إتقان اللغة الإنجليزية ضمن معايير القبول.",
        },
        {
          q: "ما نطاق الرواتب؟",
          a: "معظم الفرص تقدم رواتب معفاة من الضرائب بين 5,000 و12,000 دولار أمريكي حسب التخصص والخبرة.",
        },
        {
          q: "كم تستغرق إجراءات التوظيف؟",
          a: "تختلف المدة حسب الدور والمتطلبات التنظيمية، وغالبًا يتم التواصل الأولي خلال أيام عمل قليلة.",
        },
        {
          q: "هل يوجد دعم للانتقال؟",
          a: "نعم، نوفر إرشادًا خلال المقابلات والعروض وترتيبات الانتقال.",
        },
        {
          q: "كيف يتم التعامل مع بياناتي؟",
          a: "تستخدم بياناتك لأغراض التوظيف والتحقق النظامي فقط وفق سياسة الخصوصية.",
        },
      ],
      quickApplyTitle: "جاهز للخطوة التالية؟",
      quickApplyBody: "أرسل سيرتك الذاتية اليوم وسيتواصل معك فريق التوظيف بالخطوات التالية.",
    },
    pages: {
      home: {
        title: "شركة التيجان الثلاثة الطبية | التوظيف في السعودية",
        description:
          "تقوم شركة التيجان الثلاثة الطبية بتوظيف الأطباء الاختصاصيين في أفضل منشآت المملكة مع رواتب تنافسية ودعم امتثال موثوق.",
      },
      about: {
        title: "من نحن",
        description: "تعرّف على شركة التيجان الثلاثة الطبية ورسالتنا في التوظيف الصحي داخل المملكة.",
        heading: "عن شركة التيجان الثلاثة الطبية",
        body: "شركة التيجان الثلاثة الطبية (Three Crowns Medical) هي شركة متخصصة في التوظيف الطبي، وتركّز على ربط الكفاءات الصحية المؤهلة بفرص عمل مناسبة في مختلف مناطق المملكة العربية السعودية.",
        missionTitle: "رسالتنا",
        missionBody: "بناء مسارات توظيف موثوقة وملتزمة وواضحة للأطباء الاختصاصيين والجهات الصحية.",
        valuesTitle: "قيمنا",
        values: [
          "جودة الاختيار والتوافق المهني",
          "الامتثال التنظيمي والتوظيف الأخلاقي",
          "التواصل الواضح والنمو المهني طويل الأمد",
        ],
      },
      positions: {
        title: "الوظائف المتاحة",
        description: "استعرض تخصصات نموذجية وأرسل سيرتك الذاتية لمطابقتها مع الفرص المناسبة.",
        heading: "الوظائف المتاحة",
        intro:
          "تختلف الفرص المتاحة بحسب احتياج المستشفيات الشريكة. أرسل سيرتك الذاتية ليتم ترشيحك للدور الأنسب.",
        listTitle: "تخصصات مطلوبة (نماذج)",
        submitCv: "أرسل سيرتك الذاتية للمطابقة",
      },
      apply: {
        title: "التقديم",
        description: "قدّم طلبك مع رفع السيرة الذاتية ووسائل التواصل المباشر.",
        heading: "التقديم على فرص العمل في السعودية",
        intro: "املأ النموذج أدناه، وسيقوم فريقنا بمراجعة ملفك والتواصل معك لاستكمال إجراءات التقييم.",
        form: {
          fullName: "الاسم الكامل",
          email: "البريد الإلكتروني",
          phone: "رقم الهاتف",
          nationality: "الجنسية",
          currentLocation: "الدولة/المدينة الحالية",
          role: "الوظيفة المتقدم لها",
          specialty: "التخصص",
          yearsExperience: "سنوات الخبرة",
          englishProficiency: "مستوى اللغة الإنجليزية",
          preferredLocation: "المدينة المفضلة داخل السعودية",
          message: "رسالة",
          cvUpload: "رفع السيرة الذاتية (PDF/DOC/DOCX)",
          consent:
            "أوافق على سياسة الخصوصية وأسمح لشركة التيجان الثلاثة الطبية بمعالجة بياناتي لأغراض التوظيف.",
          submit: "إرسال الطلب",
        },
        successTitle: "تم إرسال الطلب بنجاح",
        successBody: "شكرًا لك. سيقوم فريق التوظيف بمراجعة سيرتك الذاتية والتواصل معك قريبًا.",
        nextSteps: [
          "تقييم أولي للملف",
          "التحقق من المستندات ومطابقة الدور",
          "تنسيق المقابلات مع الجهة الموظفة",
        ],
        roleOptions: {
          specialistDoctor: "طبيب اختصاصي",
          nurse: "ممرض/ممرضة",
          other: "أخرى",
        },
        englishOptions: {
          basic: "أساسي",
          intermediate: "متوسط",
          advanced: "متقدم",
          fluent: "بطلاقة",
        },
        saudiLocations: {
          riyadh: "الرياض",
          jeddah: "جدة",
          dammam: "الدمام",
          any: "أي مدينة",
        },
      },
      legal: {
        title: "القانونية والامتثال",
        description: "اطّلع على بيان الترخيص، سياسة الخصوصية، وآلية التعامل مع البيانات.",
        heading: "القانونية والامتثال",
        licensingTitle: "الترخيص والتعاون مع الجهات المختصة",
        licensingBody:
          "تعمل شركة التيجان الثلاثة الطبية كشريك توظيف مرخّص وتتعاون مع الجهات الصحية المختصة في المملكة العربية السعودية. ويمكن توفير المستندات عند الطلب.",
        privacyTitle: "الخصوصية وحماية البيانات",
        privacyPoints: [
          "نجمع فقط البيانات اللازمة لعمليات التوظيف والمطابقة المهنية.",
          "قد تتم مشاركة البيانات مع الجهات الشريكة المعتمدة ضمن إجراءات التوظيف فقط.",
          "نطبق ضوابط إدارية وتقنية لحماية بيانات المرشحين.",
          "يحق للمرشح طلب تصحيح أو حذف بياناته وفق الالتزامات النظامية.",
        ],
        retentionTitle: "الاحتفاظ بالبيانات",
        retentionBody:
          "يتم الاحتفاظ ببيانات المرشحين للمدة اللازمة لإجراءات التوظيف والتحقق النظامي والالتزامات القانونية فقط.",
      },
      contact: {
        title: "اتصل بنا",
        description: "تواصل مع شركة التيجان الثلاثة الطبية عبر واتساب أو البريد أو وسائل التواصل الاجتماعي.",
        heading: "اتصل بنا",
        intro: "لرد أسرع، تواصل عبر واتساب أو قدّم طلبك مباشرة من صفحة التقديم.",
        channelsTitle: "قنوات التواصل",
      },
    },
    footer: {
      rights: "جميع الحقوق محفوظة.",
      quickLinks: "روابط سريعة",
      social: "وسائل التواصل",
    },
  },
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionary[locale];
}

export function localeAlternates(path = ""): Metadata["alternates"] {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const cleanedPath = normalizedPath === "/" ? "" : normalizedPath;

  return {
    canonical: `/en${cleanedPath}`,
    languages: {
      en: `/en${cleanedPath}`,
      ar: `/ar${cleanedPath}`,
    },
  };
}
