export type Language = 'ar' | 'en'
export type ServiceId = 'home' | 'building' | 'pest'

const en = {
  meta: {
    title: 'Al-Farasha Clean | Home & Building Cleaning and Pest Control in Hawally',
    description:
      'Al-Farasha Clean provides home cleaning, building cleaning and pest control in Hawally, Kuwait. Contact the team on WhatsApp for enquiries and quotes.',
  },
  brand: {
    name: 'Al-Farasha Clean',
    descriptor: 'Cleaning & Pest Control',
    fullName: 'Al-Farasha for Cleaning Homes and Buildings',
  },
  nav: {
    home: 'Home',
    services: 'Services',
    about: 'About',
    contact: 'Contact',
    whatsapp: 'WhatsApp',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    menuLabel: 'Main navigation',
    langSwitchLabel: 'Switch language',
    skipLink: 'Skip to main content',
  },
  hero: {
    eyebrow: 'Cleaning & pest control · Hawally, Kuwait',
    titleTop: 'Cleaner spaces,',
    titleAccent: 'a lighter everyday.',
    description:
      'Home cleaning, building cleaning and pest control for homes and properties in Hawally, Kuwait. Tell us what you need and arrange your service directly over WhatsApp.',
    primaryCta: 'Request a service',
    secondaryCta: 'Chat on WhatsApp',
    tags: ['Home cleaning', 'Building cleaning', 'Pest control'],
    location: 'Hawally, Kuwait',
    directLabel: 'Talk to us directly',
    directSub: 'Send us a message on WhatsApp',
    imageAltMain: 'Two professional cleaners standing with their equipment in a bright home',
    imageAltSecondary: 'A cleaning professional vacuuming the floor of a modern kitchen',
    captionTitle: 'Professional cleaning',
    captionSub: 'For homes & buildings',
    stampTop: 'CLEAN',
    stampBottom: 'H A W A L L Y',
  },
  services: {
    eyebrow: 'Our services',
    title: 'Cleaning and pest control, handled with care.',
    description:
      'Focused services for homes and buildings in Kuwait. Tell us what your space needs, and we will discuss the right approach and a quote.',
    quoteNote: 'Every space is different — contact us for a quote.',
    enquire: 'Enquire on WhatsApp',
    items: {
      home: {
        tag: 'For homes',
        title: 'Home Cleaning',
        description:
          'Professional cleaning for apartments, villas and family homes. Tell us which rooms and areas you would like cleaned, and we will discuss the right approach for your home.',
        imageAlt: 'A bright, spotless modern bathroom after professional cleaning',
        waMessage:
          'Hello Al-Farasha Clean, I would like to enquire about home cleaning. Could you please share more details and a quote?',
      },
      building: {
        tag: 'For buildings',
        title: 'Building Cleaning',
        description:
          'Cleaning services for buildings. Contact us to describe your property, discuss the scope of work, and request a quote.',
        imageAlt: 'A clean modern office space with large windows and polished floors',
        waMessage:
          'Hello Al-Farasha Clean, I would like to enquire about building cleaning. Could you please share more details and a quote?',
      },
      pest: {
        tag: 'For homes & buildings',
        title: 'Pest Control',
        description:
          'Pest control for homes and buildings. Tell us what you have noticed and where, and the team will discuss the appropriate treatment with you.',
        imageAlt: 'A pest control professional treating a modern living room',
        waMessage:
          'Hello Al-Farasha Clean, I would like to enquire about pest control. Could you please share more details and a quote?',
      },
    },
  },
  about: {
    eyebrow: 'About Al-Farasha Clean',
    title: 'A local cleaning team for homes and buildings in Hawally.',
    lead:
      'Al-Farasha Clean — known on Google Maps as Al-Farasha for Cleaning Homes and Buildings — provides cleaning services and pest control in Hawally, Kuwait.',
    body:
      'Our services cover home cleaning, building cleaning and pest control. Every space is different, so we begin by listening to what you need, then discuss the service that suits your situation.',
    body2:
      'To request a service, ask a question or discuss a quote, message us directly on WhatsApp. It is the simplest way to reach the team and share the details of your space.',
    checklist: [
      'Home cleaning',
      'Building cleaning',
      'Pest control',
      'Direct WhatsApp contact',
    ],
    locationLabel: 'Find us in',
    locationValue: '169 St, Hawally, Kuwait',
    cardTitle: 'Cleaning & pest control',
    cardSub: 'For homes & buildings',
    imageAltMain: 'Two cleaners working together in a bright modern living room',
    imageAltSecondary: 'A cleaner wiping a window in natural light',
    cta: 'Start a WhatsApp conversation',
    quote: 'One point of contact for cleaning and pest control.',
  },
  why: {
    eyebrow: 'Why professional cleaning',
    title: 'The small details make the biggest difference.',
    description:
      'A professional cleaning service brings time, the right tools and a fresh perspective to your space. Here is what that can mean for your home or building.',
    items: [
      {
        title: 'A more comfortable space',
        text: 'Professional cleaning reaches the corners and surfaces that are easy to overlook in a busy week, leaving your space feeling fresher.',
      },
      {
        title: 'The right care for each surface',
        text: 'Different rooms and materials need different products and methods. A professional service can choose the right approach for each area.',
      },
      {
        title: 'Time back for yourself',
        text: 'Hand the cleaning over and spend your time on family, work, or simply resting.',
      },
      {
        title: 'Clear, direct communication',
        text: 'Talk through your requirements, ask questions, and agree on the scope before the service begins.',
      },
      {
        title: 'One contact for both services',
        text: 'Discuss cleaning and pest control together, so you do not need to coordinate several providers.',
      },
      {
        title: 'Convenient WhatsApp contact',
        text: 'Share the details of your space, ask questions, and keep the conversation in one place.',
      },
    ],
    cta: 'Have a question? Ask us on WhatsApp.',
  },
  how: {
    eyebrow: 'How it works',
    title: 'Three simple steps to a cleaner space.',
    description:
      'No lengthy forms or accounts. Start the conversation on WhatsApp and take it from there.',
    steps: [
      {
        number: '01',
        title: 'Choose the service',
        text: 'Home cleaning, building cleaning or pest control — pick the one that fits your space.',
      },
      {
        number: '02',
        title: 'Message us on WhatsApp',
        text: 'Contact the team directly, tell us what you need, and share any details that help.',
      },
      {
        number: '03',
        title: 'Discuss & request a quote',
        text: 'Talk through your requirements with the team, agree on the details, and request your quote.',
      },
    ],
    cta: 'Start on WhatsApp',
  },
  contact: {
    eyebrow: 'Contact & service request',
    title: 'Tell us what you need.',
    description:
      'Send your enquiry through the form and it will open in WhatsApp with your details ready to send. You can also reach us directly using the contact information beside it.',
    info: {
      whatsappLabel: 'WhatsApp',
      whatsappValue: '+965 6505 9502',
      whatsappCta: 'Open WhatsApp chat',
      locationLabel: 'Location',
      locationValue: '169 St, Hawally, Kuwait',
      locationCta: 'View on Google Maps',
      hintTitle: 'What to include in your message',
      hints: [
        'The service you need',
        'The type of space and its size or number of rooms',
        'Any specific areas or concerns to focus on',
      ],
    },
    form: {
      title: 'Service enquiry',
      subtitle: 'Fill in the details below and send them straight to our WhatsApp.',
      nameLabel: 'Full name',
      namePlaceholder: 'Your name',
      serviceLabel: 'Service',
      servicePlaceholder: 'Select a service',
      detailsLabel: 'Your enquiry',
      optional: '(optional)',
      detailsPlaceholder:
        'Tell us about the space, the number of rooms, or what you need help with.',
      submit: 'Send request via WhatsApp',
      note: 'This opens WhatsApp with your message pre-filled. Nothing is stored on this website.',
      errorName: 'Please enter your name.',
      errorService: 'Please select a service.',
      waIntro: 'Hello Al-Farasha Clean, I would like to request a service.',
      waName: 'Name',
      waService: 'Service',
      waDetails: 'Details',
      waEmpty: '—',
      waOutro: 'Thank you.',
    },
  },
  footer: {
    tagline: 'Home cleaning, building cleaning and pest control in Hawally, Kuwait.',
    explore: 'Explore',
    servicesTitle: 'Services',
    contactTitle: 'Contact',
    rights: 'All rights reserved.',
    whatsappCta: 'Chat on WhatsApp',
    locationLabel: 'Location',
    backToTop: 'Back to top',
    floatingWhatsapp: 'Chat with Al-Farasha Clean on WhatsApp',
  },
}

export type Copy = typeof en

const ar: Copy = {
  meta: {
    title: 'الفراشه كلين | تنظيف المنازل والمباني ومكافحة الحشرات في حولي',
    description:
      'الفراشه كلين لخدمات تنظيف المنازل والمباني ومكافحة الحشرات في حولي، الكويت. تواصل مع الفريق عبر واتساب للاستفسار وطلب عرض السعر.',
  },
  brand: {
    name: 'الفراشه كلين',
    descriptor: 'تنظيف ومكافحة حشرات',
    fullName: 'الفراشه لتنظيف المنازل والمباني',
  },
  nav: {
    home: 'الرئيسية',
    services: 'خدماتنا',
    about: 'من نحن',
    contact: 'تواصل معنا',
    whatsapp: 'واتساب',
    menuOpen: 'فتح القائمة',
    menuClose: 'إغلاق القائمة',
    menuLabel: 'القائمة الرئيسية',
    langSwitchLabel: 'تغيير اللغة',
    skipLink: 'تخطَّ إلى المحتوى الرئيسي',
  },
  hero: {
    eyebrow: 'تنظيف ومكافحة حشرات · حولي، الكويت',
    titleTop: 'مساحات أنظف،',
    titleAccent: 'وحياة أكثر راحة.',
    description:
      'خدمات تنظيف المنازل والمباني ومكافحة الحشرات للمنازل والعقارات في حولي، الكويت. أخبرنا بما تحتاجه، ورتّب خدمتك مباشرة عبر واتساب.',
    primaryCta: 'اطلب خدمة',
    secondaryCta: 'تواصل عبر واتساب',
    tags: ['تنظيف المنازل', 'تنظيف المباني', 'مكافحة الحشرات'],
    location: 'حولي، الكويت',
    directLabel: 'تواصل مباشر عبر واتساب',
    directSub: 'أرسل لنا رسالة على واتساب',
    imageAltMain: 'عاملا تنظيف محترفان يقفان مع معدات التنظيف في منزل مشرق',
    imageAltSecondary: 'عامل تنظيف يمشي أرضية مطبخ حديثة',
    captionTitle: 'تنظيف احترافي',
    captionSub: 'للمنازل والمباني',
    stampTop: 'نظافة',
    stampBottom: 'حولي',
  },
  services: {
    eyebrow: 'خدماتنا',
    title: 'تنظيف ومكافحة حشرات بعناية تامة.',
    description:
      'خدمات متخصصة للمنازل والمباني في الكويت. أخبرنا بما يحتاجه مكانك، وسنناقش معك الطريقة المناسبة ونقدّم لك عرض سعر.',
    quoteNote: 'كل مساحة تختلف عن غيرها — تواصل معنا لطلب عرض السعر.',
    enquire: 'استفسر عبر واتساب',
    items: {
      home: {
        tag: 'للمنازل',
        title: 'تنظيف المنازل',
        description:
          'خدمة تنظيف احترافية للشقق والفلل والمنازل العائلية. أخبرنا بالغرف والمساحات التي ترغب في تنظيفها، وسنناقش معك الطريقة المناسبة لمنزلك.',
        imageAlt: 'حمّام حديث ومشرق نظيف تمامًا بعد تنظيف احترافي',
        waMessage:
          'مرحبًا الفراشه كلين، أرغب في الاستفسار عن خدمة تنظيف المنازل. هل يمكنكم إرسال التفاصيل وعرض السعر؟',
      },
      building: {
        tag: 'للمباني',
        title: 'تنظيف المباني',
        description:
          'خدمات تنظيف للمباني. تواصل معنا لوصف المبنى الخاص بك، ومناقشة نطاق العمل المطلوب، وطلب عرض سعر.',
        imageAlt: 'مكتب حديث ونظيف بنوافذ واسعة وأرضيات لامعة',
        waMessage:
          'مرحبًا الفراشه كلين، أرغب في الاستفسار عن خدمة تنظيف المباني. هل يمكنكم إرسال التفاصيل وعرض السعر؟',
      },
      pest: {
        tag: 'للمنازل والمباني',
        title: 'مكافحة الحشرات',
        description:
          'خدمات مكافحة الحشرات للمنازل والمباني. أخبرنا بما لاحظته وأين، وسيناقش معك الفريق المعالجة المناسبة.',
        imageAlt: 'فني مكافحة حشرات يعالج غرفة معيشة حديثة',
        waMessage:
          'مرحبًا الفراشه كلين، أرغب في الاستفسار عن خدمة مكافحة الحشرات. هل يمكنكم إرسال التفاصيل وعرض السعر؟',
      },
    },
  },
  about: {
    eyebrow: 'عن الفراشه كلين',
    title: 'فريق تنظيف محلي للمنازل والمباني في حولي.',
    lead:
      'الفراشه كلين — المعروفة على خرائط جوجل باسم الفراشه لتنظيف المنازل والمباني — تقدّم خدمات التنظيف ومكافحة الحشرات في حولي، الكويت.',
    body:
      'تشمل خدماتنا تنظيف المنازل، وتنظيف المباني، ومكافحة الحشرات. كل مساحة لها احتياجاتها، لذلك نبدأ بالاستماع إلى ما تحتاجه، ثم نناقش معك الخدمة الأنسب لحالتك.',
    body2:
      'لطلب خدمة أو طرح سؤال أو مناقشة عرض السعر، راسلنا مباشرة عبر واتساب. إنها الطريقة الأسهل للوصول إلى الفريق ومشاركة تفاصيل مكانك.',
    checklist: [
      'تنظيف المنازل',
      'تنظيف المباني',
      'مكافحة الحشرات',
      'تواصل مباشر عبر واتساب',
    ],
    locationLabel: 'موقعنا',
    locationValue: 'شارع 169، حولي، الكويت',
    cardTitle: 'تنظيف ومكافحة حشرات',
    cardSub: 'للمنازل والمباني',
    imageAltMain: 'عاملا تنظيف يعملان معًا في غرفة معيشة حديثة ومشرقة',
    imageAltSecondary: 'عاملة تنظيف تمسح نافذة في ضوء طبيعي',
    cta: 'ابدأ محادثة واتساب',
    quote: 'جهة تواصل واحدة لخدمات التنظيف ومكافحة الحشرات.',
  },
  why: {
    eyebrow: 'لماذا الخدمة الاحترافية',
    title: 'التفاصيل الصغيرة تصنع الفرق الكبير.',
    description:
      'تمنحك خدمة التنظيف الاحترافية الوقت والأدوات المناسبة وزاوية نظر جديدة لمكانك. إليك ما يعنيه ذلك لمنزلك أو مبناك.',
    items: [
      {
        title: 'مساحة أكثر راحة',
        text: 'تصل خدمات التنظيف الاحترافية إلى الزوايا والأسطح التي يسهل تجاهلها خلال أسبوع مزدحم، لتترك مكانك أكثر انتعاشًا.',
      },
      {
        title: 'العناية المناسبة لكل سطح',
        text: 'تحتاج الغرف والمواد المختلفة إلى منتجات وطرق مختلفة. يمكن للخدمة الاحترافية اختيار الأسلوب المناسب لكل منطقة.',
      },
      {
        title: 'وقت إضافي لك',
        text: 'دع عنك عناء التنظيف وامنح وقتك لعائلتك أو عملك أو للراحة فقط.',
      },
      {
        title: 'تواصل واضح ومباشر',
        text: 'ناقش متطلباتك، واطرح أسئلتك، واتفق على نطاق العمل قبل بدء الخدمة.',
      },
      {
        title: 'جهة تواصل واحدة',
        text: 'ناقش التنظيف ومكافحة الحشرات معًا، دون الحاجة إلى التنسيق مع أكثر من مزوّد.',
      },
      {
        title: 'تواصل مريح عبر واتساب',
        text: 'شارك تفاصيل مكانك واطرح أسئلتك، وأبقِ المحادثة في مكان واحد.',
      },
    ],
    cta: 'لديك سؤال؟ اسألنا عبر واتساب.',
  },
  how: {
    eyebrow: 'كيف تبدأ',
    title: 'ثلاث خطوات بسيطة لمساحة أنظف.',
    description:
      'لا نماذج طويلة ولا حسابات. ابدأ المحادثة عبر واتساب ودعنا نتولى الباقي معك خطوة بخطوة.',
    steps: [
      {
        number: '01',
        title: 'اختر الخدمة',
        text: 'تنظيف المنازل، تنظيف المباني، أو مكافحة الحشرات — اختر ما يناسب مكانك.',
      },
      {
        number: '02',
        title: 'راسلنا عبر واتساب',
        text: 'تواصل مع الفريق مباشرة، وأخبرنا بما تحتاجه، وشارك أي تفاصيل مفيدة.',
      },
      {
        number: '03',
        title: 'ناقش واطلب عرض السعر',
        text: 'تحدّث مع الفريق في متطلباتك، واتفقوا على التفاصيل، ثم اطلب عرض السعر.',
      },
    ],
    cta: 'ابدأ عبر واتساب',
  },
  contact: {
    eyebrow: 'تواصل وطلب الخدمة',
    title: 'أخبرنا بما تحتاجه.',
    description:
      'أرسل استفسارك عبر النموذج، وسيُفتح واتساب برسالتك جاهزة للإرسال. يمكنك أيضًا التواصل معنا مباشرة عبر بيانات الاتصال.',
    info: {
      whatsappLabel: 'واتساب',
      whatsappValue: '+965 6505 9502',
      whatsappCta: 'افتح محادثة واتساب',
      locationLabel: 'الموقع',
      locationValue: 'شارع 169، حولي، الكويت',
      locationCta: 'عرض على خرائط جوجل',
      hintTitle: 'ماذا تذكر في رسالتك؟',
      hints: [
        'الخدمة التي تحتاجها',
        'نوع المكان وحجمه أو عدد الغرف',
        'أي مناطق أو تفاصيل تود التركيز عليها',
      ],
    },
    form: {
      title: 'طلب خدمة',
      subtitle: 'أكمل التفاصيل التالية وأرسلها مباشرة إلى واتساب.',
      nameLabel: 'الاسم الكامل',
      namePlaceholder: 'اسمك',
      serviceLabel: 'الخدمة',
      servicePlaceholder: 'اختر الخدمة',
      detailsLabel: 'تفاصيل الطلب',
      optional: '(اختياري)',
      detailsPlaceholder:
        'أخبرنا عن المساحة، عدد الغرف، أو ما تحتاج المساعدة فيه.',
      submit: 'أرسل الطلب عبر واتساب',
      note: 'سيفتح هذا واتساب ورسالتك معبّأة مسبقًا. لا تُحفظ أي بيانات على هذا الموقع.',
      errorName: 'الرجاء إدخال اسمك.',
      errorService: 'الرجاء اختيار خدمة.',
      waIntro: 'مرحبًا شركة الفراشه كلين، أرغب في طلب خدمة.',
      waName: 'الاسم',
      waService: 'الخدمة',
      waDetails: 'التفاصيل',
      waEmpty: '—',
      waOutro: 'شكرًا لكم.',
    },
  },
  footer: {
    tagline: 'تنظيف المنازل والمباني ومكافحة الحشرات في حولي، الكويت.',
    explore: 'روابط سريعة',
    servicesTitle: 'الخدمات',
    contactTitle: 'تواصل معنا',
    rights: 'جميع الحقوق محفوظة.',
    whatsappCta: 'تحدث معنا عبر واتساب',
    locationLabel: 'الموقع',
    backToTop: 'العودة إلى الأعلى',
    floatingWhatsapp: 'تواصل مع الفراشه كلين عبر واتساب',
  },
}

export const content: Record<Language, Copy> = { ar, en }

export const serviceOrder: ServiceId[] = ['home', 'building', 'pest']
