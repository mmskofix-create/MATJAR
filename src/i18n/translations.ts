import type { Language } from '../types/matjar';

export interface Dictionary {
  brand: {
    name: string;
    arabic: string;
    tagline: string;
    subtitle: string;
  };
  nav: {
    home: string;
    learn: string;
    fiqh: string;
    models: string;
    guide: string;
    qa: string;
    library: string;
    search: string;
    about: string;
    contact: string;
    admin: string;
    signIn: string;
    signOut: string;
    bookmarks: string;
    menu: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    intro: string;
    primaryCta: string;
    secondaryCta: string;
    searchPlaceholder: string;
    searchButton: string;
  };
  home: {
    featuredCategories: string;
    featuredCategoriesDesc: string;
    popularTopics: string;
    latestArticles: string;
    viewAll: string;
    dailyHadith: string;
    dailyTip: string;
    featuredQa: string;
    recommendedBooks: string;
    newsletterTitle: string;
    newsletterDesc: string;
    newsletterPlaceholder: string;
    newsletterButton: string;
    newsletterNote: string;
    newsletterSuccess: string;
    educationalBadge: string;
    sourceLabel: string;
    starterNotice: string;
  };
  sections: {
    learn: { title: string; subtitle: string; description: string };
    fiqh: { title: string; subtitle: string; description: string };
    models: { title: string; subtitle: string; description: string };
    guide: { title: string; subtitle: string; description: string };
    qa: { title: string; subtitle: string; description: string };
    library: { title: string; subtitle: string; description: string };
    search: { title: string; subtitle: string; description: string };
    about: { title: string; subtitle: string; description: string };
    contact: { title: string; subtitle: string; description: string };
  };
  article: {
    backToList: string;
    readTime: string;
    author: string;
    reviewer: string;
    tableOfContents: string;
    quranReferences: string;
    hadithReferences: string;
    bibliography: string;
    relatedArticles: string;
    share: string;
    copied: string;
    bookmark: string;
    bookmarked: string;
    signInToBookmark: string;
    translationUnavailable: string;
    translationUnavailableDesc: string;
    switchToAvailable: string;
    reviewStatus: {
      educational: string;
      under_review: string;
      scholar_reviewed: string;
    };
    guideDisclaimer: string;
    noArticles: string;
  };
  qa: {
    submitTitle: string;
    submitSubtitle: string;
    signInPrompt: string;
    askerName: string;
    category: string;
    language: string;
    questionTitle: string;
    questionDetails: string;
    submitBtn: string;
    submitting: string;
    successMsg: string;
    publishedTitle: string;
    myQuestions: string;
    searchPlaceholder: string;
    allCategories: string;
    educationalAnswer: string;
    reviewedFatwa: string;
    status: {
      pending: string;
      in_review: string;
      answered: string;
      rejected: string;
    };
    noResults: string;
    notice: string;
    scholarLabel: string;
  };
  library: {
    searchPlaceholder: string;
    allTypes: string;
    types: {
      book: string;
      pdf: string;
      research_paper: string;
      reference_guide: string;
    };
    pages: string;
    author: string;
    language: string;
    download: string;
    referenceOnly: string;
    recommended: string;
    noResults: string;
  };
  search: {
    placeholder: string;
    allFilter: string;
    articles: string;
    categories: string;
    qa: string;
    library: string;
    resultsCount: string;
    emptyTitle: string;
    emptyDesc: string;
  };
  about: {
    missionTitle: string;
    missionBody: string;
    policyTitle: string;
    policyPoints: string[];
    pillarsTitle: string;
    pillars: { title: string; desc: string }[];
  };
  contact: {
    formTitle: string;
    nameLabel: string;
    emailLabel: string;
    topicLabel: string;
    messageLabel: string;
    sendButton: string;
    sentSuccess: string;
    directTitle: string;
    directDesc: string;
    reviewNote: string;
  };
  admin: {
    title: string;
    subtitle: string;
    signInTitle: string;
    signInDesc: string;
    accessDenied: string;
    accessDeniedDesc: string;
    seedButton: string;
    seeding: string;
    seededSuccess: string;
    tabs: {
      overview: string;
      articles: string;
      categories: string;
      qa: string;
      library: string;
      hadith: string;
      tips: string;
      settings: string;
    };
    stats: {
      articles: string;
      published: string;
      categories: string;
      pendingQuestions: string;
      books: string;
    };
    actions: {
      add: string;
      edit: string;
      delete: string;
      save: string;
      cancel: string;
      publish: string;
      unpublish: string;
      preview: string;
      backToEditor: string;
      confirmDelete: string;
      uploadPdf: string;
    };
    fields: {
      slug: string;
      category: string;
      section: string;
      arabicTitle: string;
      titleMl: string;
      titleAr: string;
      titleEn: string;
      summaryMl: string;
      summaryAr: string;
      summaryEn: string;
      contentMl: string;
      contentAr: string;
      contentEn: string;
      author: string;
      reviewer: string;
      reviewStatus: string;
      featuredImage: string;
      readingTime: string;
      quranRefs: string;
      hadithRefs: string;
      references: string;
      featured: string;
      popular: string;
      published: string;
      active: string;
      source: string;
      downloadUrl: string;
      pages: string;
      resourceType: string;
      recommended: string;
      contactEmail: string;
    };
    messages: {
      saved: string;
      deleted: string;
      error: string;
      loading: string;
      empty: string;
      storageNotice: string;
    };
  };
  footer: {
    tagline: string;
    explore: string;
    knowledge: string;
    institutional: string;
    disclaimer: string;
    copyright: string;
  };
  common: {
    loading: string;
    error: string;
    retry: string;
    close: string;
    all: string;
    clearFilters: string;
    minRead: string;
    save: string;
    requiredField: string;
  };
}

export const dictionaries: Record<Language, Dictionary> = {
  en: {
    brand: {
      name: 'MATJAR',
      arabic: 'مَتْجَر',
      tagline: 'Learn Business. Trade Ethically.',
      subtitle: 'Islamic Business Knowledge & Fiqh al-Muamalat Platform',
    },
    nav: {
      home: 'Home',
      learn: 'Learn',
      fiqh: 'Fiqh',
      models: 'Models',
      guide: 'Business Guide',
      qa: 'Q&A',
      library: 'Library',
      search: 'Search',
      about: 'About',
      contact: 'Contact',
      admin: 'Admin',
      signIn: 'Sign In',
      signOut: 'Sign Out',
      bookmarks: 'Saved',
      menu: 'Menu',
    },
    hero: {
      eyebrow: 'مَتْجَر · Islamic Commercial Knowledge',
      headline: 'Learn Business. Trade Ethically.',
      intro:
        'A structured, multilingual educational archive exploring Fiqh al-Muamalat, halal trade principles, classical commercial models, and responsible modern enterprise in Malayalam, Arabic, and English.',
      primaryCta: 'Explore Knowledge',
      secondaryCta: 'Study Fiqh al-Muamalat',
      searchPlaceholder: 'Search Riba, Murabaha, pricing ethics, debt rules...',
      searchButton: 'Search',
    },
    home: {
      featuredCategories: 'Learning Disciplines',
      featuredCategoriesDesc: 'Four foundational pathways uniting classical jurisprudence with contemporary commercial practice.',
      popularTopics: 'Popular Topics',
      latestArticles: 'Latest Articles',
      viewAll: 'View all',
      dailyHadith: 'Daily Hadith',
      dailyTip: 'Daily Business Principle',
      featuredQa: 'Selected Questions & Answers',
      recommendedBooks: 'Recommended Reading',
      newsletterTitle: 'Study Updates',
      newsletterDesc: 'Stay informed when new multilingual guides, scholarly reviews, and reference translations are published.',
      newsletterPlaceholder: 'Enter your email address',
      newsletterButton: 'Register Interest',
      newsletterNote: 'Educational updates only. No spam. Unsubscribe anytime.',
      newsletterSuccess: 'Thank you. Your interest has been recorded locally for this session.',
      educationalBadge: 'Educational Resource',
      sourceLabel: 'Source',
      starterNotice: 'Viewing curated starter edition. Sign in as administrator to publish live updates to Firestore.',
    },
    sections: {
      learn: {
        title: 'Learn Islamic Business',
        subtitle: 'أسس التجارة الإسلامية',
        description: 'Foundational principles of halal earnings, honesty, trustworthiness (Amanah), fair pricing, and mutual rights in trade.',
      },
      fiqh: {
        title: 'Fiqh al-Muamalat',
        subtitle: 'فقه المعاملات المالية',
        description: 'Structured explanations of sale contracts, prohibited transactions, conditions of validity, debts, collateral, guarantees, and agency.',
      },
      models: {
        title: 'Islamic Business Models',
        subtitle: 'النماذج التجارية الإسلامية',
        description: 'Commercial structures—Murabaha, Mudarabah, Musharakah, Salam, Istisna, and Ijarah—with conditions, risks, and practical examples.',
      },
      guide: {
        title: 'Practical Business Guide',
        subtitle: 'الدليل العملي للتاجر',
        description: 'Applied ethical guidance for everyday pricing, credit management, online commerce, partnerships, customer rights, and staff fairness.',
      },
      qa: {
        title: 'Questions & Answers',
        subtitle: 'الأسئلة والأجوبة',
        description: 'Submit commercial ethics questions for review. Educational explanations are clearly distinguished from formally reviewed fatwas.',
      },
      library: {
        title: 'Islamic Library',
        subtitle: 'المكتبة الإسلامية',
        description: 'Classical references, research papers, PDF documents, and study materials in Islamic commercial jurisprudence.',
      },
      search: {
        title: 'Search MATJAR',
        subtitle: 'البحث في متجر',
        description: 'Search articles, Fiqh topics, Q&A entries, and library resources across Malayalam, Arabic, and English.',
      },
      about: {
        title: 'About MATJAR',
        subtitle: 'عن متجر',
        description: 'Our mission, multilingual educational approach, and scholarly accuracy policy.',
      },
      contact: {
        title: 'Contact',
        subtitle: 'تواصل معنا',
        description: 'Reach the editorial team for corrections, scholarly review collaboration, or content suggestions.',
      },
    },
    article: {
      backToList: 'Back to section',
      readTime: 'min read',
      author: 'Author',
      reviewer: 'Reviewed by',
      tableOfContents: 'Contents',
      quranReferences: 'Quranic References',
      hadithReferences: 'Hadith References',
      bibliography: 'References & Bibliography',
      relatedArticles: 'Related Reading',
      share: 'Share',
      copied: 'Link copied',
      bookmark: 'Bookmark',
      bookmarked: 'Saved',
      signInToBookmark: 'Sign in with Google to save bookmarks to your account.',
      translationUnavailable: 'Translation not yet available',
      translationUnavailableDesc:
        'This article does not currently have a verified translation in the selected language. We do not display mixed-language machine substitutions.',
      switchToAvailable: 'Read available edition',
      reviewStatus: {
        educational: 'Educational Overview',
        under_review: 'Under Scholarly Review',
        scholar_reviewed: 'Scholar Reviewed',
      },
      guideDisclaimer:
        'Educational content only. Complex modern financial contracts and specific disputes should be reviewed with a qualified local scholar.',
      noArticles: 'No articles found in this section yet.',
    },
    qa: {
      submitTitle: 'Ask a Question',
      submitSubtitle: 'Questions are reviewed before publication. Please avoid sharing sensitive personal or financial account numbers.',
      signInPrompt: 'Sign in with Google to submit a question and track its review status privately.',
      askerName: 'Your Name (or display alias)',
      category: 'Topic Category',
      language: 'Question Language',
      questionTitle: 'Question Summary',
      questionDetails: 'Details & Context',
      submitBtn: 'Submit Question',
      submitting: 'Submitting...',
      successMsg: 'Your question has been submitted for editorial review.',
      publishedTitle: 'Published Questions & Answers',
      myQuestions: 'My Submitted Questions',
      searchPlaceholder: 'Search published questions...',
      allCategories: 'All Categories',
      educationalAnswer: 'Educational Answer',
      reviewedFatwa: 'Reviewed Fatwa',
      status: {
        pending: 'Pending Review',
        in_review: 'In Review',
        answered: 'Answered',
        rejected: 'Declined',
      },
      noResults: 'No published questions match your filter.',
      notice:
        'MATJAR distinguishes between general educational explanations (based on classical texts) and formally reviewed fatwas signed by qualified scholars.',
      scholarLabel: 'Prepared by',
    },
    library: {
      searchPlaceholder: 'Search books, authors, or topics...',
      allTypes: 'All Formats',
      types: {
        book: 'Book',
        pdf: 'PDF Document',
        research_paper: 'Research Paper',
        reference_guide: 'Reference Guide',
      },
      pages: 'pages',
      author: 'Author',
      language: 'Language',
      download: 'Open Resource',
      referenceOnly: 'Catalog Reference',
      recommended: 'Recommended',
      noResults: 'No library resources match your search.',
    },
    search: {
      placeholder: 'Search in Malayalam, Arabic, or English...',
      allFilter: 'All',
      articles: 'Articles',
      categories: 'Categories',
      qa: 'Q&A',
      library: 'Library',
      resultsCount: 'results',
      emptyTitle: 'No matching entries found',
      emptyDesc: 'Try broader keywords or search using Arabic terms such as Bay, Riba, Gharar, or Murabaha.',
    },
    about: {
      missionTitle: 'Purpose & Mission',
      missionBody:
        'MATJAR (مَتْجَر) is dedicated to making authentic Islamic commercial jurisprudence accessible to business owners, traders, students, and everyday readers in Malayalam, Arabic, and English. Commerce holds an honored place in Islamic heritage—when anchored in truthfulness, clarity, and fairness.',
      policyTitle: 'Scholarly Review & Accuracy Policy',
      policyPoints: [
        'Quranic verses and Hadith narrations are cited with Surah/Ayah numbers and classical collection references.',
        'Disputed juristic questions and contemporary financial products are presented with acknowledged differences of opinion rather than blanket rulings.',
        'Every entry clearly indicates whether it is an educational overview, currently under review, or formally scholar-reviewed.',
        'Each language edition (Malayalam, Arabic, English) is edited and maintained independently to preserve precise terminology.',
      ],
      pillarsTitle: 'Four Core Pillars',
      pillars: [
        { title: 'Clarity (Bayan)', desc: 'Removing ambiguity from contracts, pricing, and product descriptions.' },
        { title: 'Trustworthiness (Amanah)', desc: 'Honoring promises, safeguarding deposits, and disclosing defects honestly.' },
        { title: 'Justice (Adl)', desc: 'Balanced rights for buyers, sellers, partners, debtors, and employees.' },
        { title: 'Beneficence (Ihsan)', desc: 'Mercy and dignity in negotiation, debt respite, and customer care.' },
      ],
    },
    contact: {
      formTitle: 'Send a Message',
      nameLabel: 'Full Name',
      emailLabel: 'Email Address',
      topicLabel: 'Subject',
      messageLabel: 'Message',
      sendButton: 'Send Message',
      sentSuccess: 'Your message has been prepared. For direct editorial inquiries, email the team below.',
      directTitle: 'Editorial Desk',
      directDesc: 'We welcome source corrections, scholarly collaborations, and suggestions for Malayalam, Arabic, and English study guides.',
      reviewNote: 'Note: For binding personal fatwas involving complex contracts, please consult a qualified local scholar directly.',
    },
    admin: {
      title: 'Admin Dashboard',
      subtitle: 'Manage multilingual content, scholarly reviews, Q&A, library documents, and site settings.',
      signInTitle: 'Administrator Sign In',
      signInDesc: 'This panel is protected by Firebase Authentication and Firestore role-based access rules.',
      accessDenied: 'Restricted Access',
      accessDeniedDesc: 'Your Google account does not have administrator privileges for MATJAR.',
      seedButton: 'Seed Starter Content',
      seeding: 'Seeding Firestore...',
      seededSuccess: 'Starter content saved to Firestore successfully.',
      tabs: {
        overview: 'Overview',
        articles: 'Articles',
        categories: 'Categories',
        qa: 'Q&A',
        library: 'Library',
        hadith: 'Daily Hadith',
        tips: 'Business Tips',
        settings: 'Settings',
      },
      stats: {
        articles: 'Total Articles',
        published: 'Published',
        categories: 'Categories',
        pendingQuestions: 'Pending Questions',
        books: 'Library Items',
      },
      actions: {
        add: 'Add New',
        edit: 'Edit',
        delete: 'Delete',
        save: 'Save Changes',
        cancel: 'Cancel',
        publish: 'Publish',
        unpublish: 'Unpublish',
        preview: 'Preview',
        backToEditor: 'Back to Editor',
        confirmDelete: 'Confirm permanent deletion?',
        uploadPdf: 'Upload PDF',
      },
      fields: {
        slug: 'URL Slug',
        category: 'Category',
        section: 'Section',
        arabicTitle: 'Original Arabic Term / Title',
        titleMl: 'Title (Malayalam)',
        titleAr: 'Title (Arabic)',
        titleEn: 'Title (English)',
        summaryMl: 'Summary (Malayalam)',
        summaryAr: 'Summary (Arabic)',
        summaryEn: 'Summary (English)',
        contentMl: 'Content (Malayalam HTML / Text)',
        contentAr: 'Content (Arabic HTML / Text)',
        contentEn: 'Content (English HTML / Text)',
        author: 'Author',
        reviewer: 'Reviewer',
        reviewStatus: 'Scholarly Status',
        featuredImage: 'Featured Image URL',
        readingTime: 'Reading Time (min)',
        quranRefs: 'Quran References (one per line)',
        hadithRefs: 'Hadith References (one per line)',
        references: 'Bibliography (one per line)',
        featured: 'Featured on Homepage',
        popular: 'Popular Topic',
        published: 'Published',
        active: 'Active',
        source: 'Source Citation',
        downloadUrl: 'Document / PDF URL',
        pages: 'Pages',
        resourceType: 'Format',
        recommended: 'Recommended on Homepage',
        contactEmail: 'Editorial Contact Email',
      },
      messages: {
        saved: 'Saved to Firestore.',
        deleted: 'Deleted successfully.',
        error: 'Operation failed. Verify permissions and field lengths.',
        loading: 'Loading data...',
        empty: 'No entries yet.',
        storageNotice: 'If Firebase Storage rules are not yet enabled in your console, paste a verified HTTPS PDF link directly.',
      },
    },
    footer: {
      tagline: 'Authentic education in Islamic business ethics and Fiqh al-Muamalat across Malayalam, Arabic, and English.',
      explore: 'Explore',
      knowledge: 'Knowledge Base',
      institutional: 'Platform',
      disclaimer:
        'Educational platform only. Content is compiled for learning and ethical awareness; verify binding rulings with qualified scholars.',
      copyright: 'MATJAR — مَتْجَر. All rights reserved.',
    },
    common: {
      loading: 'Loading...',
      error: 'Unable to load content right now.',
      retry: 'Try again',
      close: 'Close',
      all: 'All',
      clearFilters: 'Clear filters',
      minRead: 'min read',
      save: 'Save',
      requiredField: 'This field is required.',
    },
  },
  ar: {
    brand: {
      name: 'MATJAR',
      arabic: 'مَتْجَر',
      tagline: 'تعلّم التجارة. تاجر بأخلاق.',
      subtitle: 'منصة المعرفة التجارية الإسلامية وفقه المعاملات',
    },
    nav: {
      home: 'الرئيسية',
      learn: 'تعلّم',
      fiqh: 'فقه المعاملات',
      models: 'النماذج',
      guide: 'الدليل العملي',
      qa: 'الأسئلة',
      library: 'المكتبة',
      search: 'بحث',
      about: 'عن المنصة',
      contact: 'تواصل',
      admin: 'الإدارة',
      signIn: 'دخول',
      signOut: 'خروج',
      bookmarks: 'المحفوظات',
      menu: 'القائمة',
    },
    hero: {
      eyebrow: 'مَتْجَر · المعرفة التجارية الإسلامية',
      headline: 'تعلّم التجارة. تاجر بأخلاق.',
      intro:
        'أرشيف تعليمي منظم متعدد اللغات يقدّم فقه المعاملات المالية، وأصول الكسب الحلال، والنماذج التجارية الإسلامية، وأخلاقيات الأعمال المعاصرة باللغات الماليالامية والعربية والإنجليزية.',
      primaryCta: 'استكشف المعرفة',
      secondaryCta: 'ادرس فقه المعاملات',
      searchPlaceholder: 'ابحث عن الربا، المرابحة، التسعير العادل، أحكام الديون...',
      searchButton: 'بحث',
    },
    home: {
      featuredCategories: 'المسارات التعليمية',
      featuredCategoriesDesc: 'أربعة محاور معرفية تجمع بين أصالة الفقه الكلاسيكي ومقتضيات التجارة المعاصرة.',
      popularTopics: 'الموضوعات الشائعة',
      latestArticles: 'أحدث المقالات',
      viewAll: 'عرض الكل',
      dailyHadith: 'حديث اليوم',
      dailyTip: 'قاعدة تجارية يومية',
      featuredQa: 'أسئلة وأجوبة مختارة',
      recommendedBooks: 'قراءات موصى بها',
      newsletterTitle: 'تحديثات المنصة',
      newsletterDesc: 'اطّلع على الأدلة الجديدة والترجمات المحررة والمواد التعليمية فور نشرها.',
      newsletterPlaceholder: 'أدخل بريدك الإلكتروني',
      newsletterButton: 'تسجيل الاهتمام',
      newsletterNote: 'إشعارات تعليمية فقط دون رسائل مزعجة.',
      newsletterSuccess: 'شكراً لك. تم تسجيل رغبتك محلياً في هذه الجلسة.',
      educationalBadge: 'مادة تعليمية',
      sourceLabel: 'المصدر',
      starterNotice: 'يتم عرض النسخة التعليمية التمهيدية. سجّل الدخول كمسؤول لحفظ التحديثات في قاعدة البيانات.',
    },
    sections: {
      learn: {
        title: 'تعلّم التجارة الإسلامية',
        subtitle: 'أسس التجارة وأخلاقها',
        description: 'مبادئ الكسب الحلال، والصدق، والأمانة، والتسعير العادل، وحقوق البائع والمشتري.',
      },
      fiqh: {
        title: 'فقه المعاملات',
        subtitle: 'فقه المعاملات المالية',
        description: 'شروح مفصّلة لعقد البيع، والربا، والغرر، والاحتكار، والخيار، والديون، والرهن، والكفالة، والوكالة.',
      },
      models: {
        title: 'النماذج التجارية الإسلامية',
        subtitle: 'عقود التمويل والشراكة',
        description: 'المرابحة، والمضاربة، والمشاركة، والسلم، والاستصناع، والإجارة مع الشروط والمخاطر والأمثلة العملية.',
      },
      guide: {
        title: 'الدليل العملي للتاجر',
        subtitle: 'التطبيقات التجارية المعاصرة',
        description: 'إرشادات عملية في التسعير، وحساب الربح، والبيع الآجل، والتجارة الإلكترونية، وحقوق العملاء والموظفين.',
      },
      qa: {
        title: 'الأسئلة والأجوبة',
        subtitle: 'استفسارات المعاملات',
        description: 'أرسل استفسارك التجاري للمراجعة. نميّز بوضوح بين الشرح التعليمي العام والفتاوى المراجَعة شرعياً.',
      },
      library: {
        title: 'المكتبة الإسلامية',
        subtitle: 'المراجع والدراسات',
        description: 'كتب تراثية، وأوراق بحثية، وملفات PDF، ومراجع معتمدة في فقه المعاملات المالية.',
      },
      search: {
        title: 'البحث في متجر',
        subtitle: 'ابحث في المحتوى',
        description: 'ابحث في المقالات والموضوعات الفقهية والأسئلة وموارد المكتبة باللغات الثلاث.',
      },
      about: {
        title: 'عن متجر',
        subtitle: 'الرسالة والمنهج',
        description: 'رسالتنا التعليمية وسياسة التوثيق العلمي والمراجعة الشرعية.',
      },
      contact: {
        title: 'تواصل معنا',
        subtitle: 'هيئة التحرير',
        description: 'تواصل معنا لتصويب المصادر أو التعاون العلمي أو اقتراح موضوعات جديدة.',
      },
    },
    article: {
      backToList: 'العودة إلى القسم',
      readTime: 'دقائق قراءة',
      author: 'الكاتب',
      reviewer: 'المراجعة',
      tableOfContents: 'محتويات المقال',
      quranReferences: 'الشواهد القرآنية',
      hadithReferences: 'الأحاديث النبوية',
      bibliography: 'المصادر والمراجع',
      relatedArticles: 'مقالات ذات صلة',
      share: 'مشاركة',
      copied: 'تم نسخ الرابط',
      bookmark: 'حفظ',
      bookmarked: 'محفوظ',
      signInToBookmark: 'سجّل الدخول بحساب Google لحفظ المقالات في قائمتك الخاصة.',
      translationUnavailable: 'الترجمة غير متوفرة حالياً',
      translationUnavailableDesc:
        'لا تتوفر لهذا المقال ترجمة محرّرة موثقة باللغة المختارة حتى الآن، ولا نعرض نصوصاً مختلطة أو ترجمة آلية غير مراجعة.',
      switchToAvailable: 'اقرأ النسخة المتاحة',
      reviewStatus: {
        educational: 'نظرة تعليمية',
        under_review: 'قيد المراجعة العلمية',
        scholar_reviewed: 'راجعه مختص',
      },
      guideDisclaimer:
        'مادة تعليمية للتثقيف العام فقط. يرجى عرض العقود المالية المعقدة أو النزاعات على أهل العلم المختصين في بلدك.',
      noArticles: 'لا توجد مقالات منشورة في هذا القسم حالياً.',
    },
    qa: {
      submitTitle: 'أرسل سؤالاً',
      submitSubtitle: 'تُراجع جميع الأسئلة قبل النشر. يرجى تجنب إدراج أي بيانات مالية أو شخصية حساسة.',
      signInPrompt: 'سجّل الدخول بحساب Google لإرسال سؤال ومتابعة حالة المراجعة بخصوصية.',
      askerName: 'الاسم أو الكنية',
      category: 'التصنيف',
      language: 'لغة السؤال',
      questionTitle: 'عنوان السؤال',
      questionDetails: 'تفاصيل السؤال وسياقه',
      submitBtn: 'إرسال السؤال',
      submitting: 'جارٍ الإرسال...',
      successMsg: 'تم استلام سؤالك بنجاح وهو الآن قيد المراجعة.',
      publishedTitle: 'الأسئلة والأجوبة المنشورة',
      myQuestions: 'أسئلتي المرسلة',
      searchPlaceholder: 'ابحث في الأسئلة المنشورة...',
      allCategories: 'جميع التصنيفات',
      educationalAnswer: 'إجابة تعليمية',
      reviewedFatwa: 'فتوى مراجَعة',
      status: {
        pending: 'بانتظار المراجعة',
        in_review: 'قيد الدراسة',
        answered: 'تمت الإجابة',
        rejected: 'معتذر عنه',
      },
      noResults: 'لا توجد أسئلة مطابقة للبحث.',
      notice:
        'تميّز منصة متجر بوضوح بين الشروح التعليمية العامة المستندة إلى أمهات الكتب وبين الفتاوى الرسمية المراجَعة من أهل العلم.',
      scholarLabel: 'إعداد',
    },
    library: {
      searchPlaceholder: 'ابحث عن كتاب أو مؤلف أو موضوع...',
      allTypes: 'جميع الصيغ',
      types: {
        book: 'كتاب',
        pdf: 'ملف PDF',
        research_paper: 'ورقة بحثية',
        reference_guide: 'دليل مرجعي',
      },
      pages: 'صفحة',
      author: 'المؤلف',
      language: 'اللغة',
      download: 'فتح المورد',
      referenceOnly: 'مرجع مفهرس',
      recommended: 'موصى به',
      noResults: 'لا توجد موارد مطابقة لبحثك.',
    },
    search: {
      placeholder: 'ابحث بالماليالامية أو العربية أو الإنجليزية...',
      allFilter: 'الكل',
      articles: 'المقالات',
      categories: 'الأقسام',
      qa: 'الأسئلة',
      library: 'المكتبة',
      resultsCount: 'نتائج',
      emptyTitle: 'لم يتم العثور على نتائج مطابقة',
      emptyDesc: 'جرّب كلمات أعمّ مثل البيع، الربا، الغرر، أو المرابحة.',
    },
    about: {
      missionTitle: 'الرسالة والهدف',
      missionBody:
        'تسعى منصة مَتْجَر إلى إتاحة المعرفة الأصيلة في فقه المعاملات المالية وأخلاقيات الأعمال للتجار وأصحاب المشاريع والطلاب والجمهور باللغات الماليالامية والعربية والإنجليزية.',
      policyTitle: 'سياسة التوثيق والمراجعة العلمية',
      policyPoints: [
        'توثيق الآيات القرآنية بأسماء السور وأرقامها، والأحاديث النبوية بعزوها الدقيق إلى مصادرها المعتمدة.',
        'بيان الخلاف الفقهي المعتبر في المسائل الخلافية والمنتجات المالية المعاصرة دون إطلاق أحكام قطعية غير مسندة.',
        'الإفصاح الواضح عن حالة المراجعة العلمية لكل مقال وإجابة.',
        'تحرير كل نسخة لغوية بشكل مستقل للحفاظ على دقة المصطلح الشرعي والتجاري.',
      ],
      pillarsTitle: 'أربع ركائز أساسية',
      pillars: [
        { title: 'البيان', desc: 'إزالة الجهالة والغموض عن العقود والأسعار وأوصاف السلع.' },
        { title: 'الأمانة', desc: 'الوفاء بالعهود وحفظ الودائع والإفصاح الصادق عن العيوب.' },
        { title: 'العدل', desc: 'التوازن في الحقوق بين البائع والمشتري والشركاء والعمال.' },
        { title: 'الإحسان', desc: 'السماحة والرفق في التفاوض وإنظار المعسر وحسن التعامل.' },
      ],
    },
    contact: {
      formTitle: 'أرسل رسالة',
      nameLabel: 'الاسم الكامل',
      emailLabel: 'البريد الإلكتروني',
      topicLabel: 'الموضوع',
      messageLabel: 'نص الرسالة',
      sendButton: 'إرسال',
      sentSuccess: 'تم تجهيز رسالتك. للتواصل المباشر مع التحرير استخدم البريد الموضح أدناه.',
      directTitle: 'مكتب التحرير',
      directDesc: 'نرحب بالملاحظات العلمية، وتصويبات المصادر، ومقترحات الموضوعات الجديدة.',
      reviewNote: 'ملاحظة: للاستفتاء الشخصي في عقود معقدة يرجى مراجعة عالم مختص مباشرة.',
    },
    admin: {
      title: 'لوحة التحكم',
      subtitle: 'إدارة المقالات متعددة اللغات والمراجعات والأسئلة والمكتبة وإعدادات الموقع.',
      signInTitle: 'دخول المسؤول',
      signInDesc: 'هذه اللوحة محمية بمصادقة Firebase وقواعد الصلاحيات.',
      accessDenied: 'وصول مقيد',
      accessDeniedDesc: 'هذا الحساب لا يملك صلاحية إدارة منصة متجر.',
      seedButton: 'إدراج المحتوى التأسيسي',
      seeding: 'جارٍ الحفظ في Firestore...',
      seededSuccess: 'تم حفظ المحتوى التأسيسي بنجاح.',
      tabs: {
        overview: 'نظرة عامة',
        articles: 'المقالات',
        categories: 'الأقسام',
        qa: 'الأسئلة',
        library: 'المكتبة',
        hadith: 'حديث اليوم',
        tips: 'نصائح تجارية',
        settings: 'الإعدادات',
      },
      stats: {
        articles: 'إجمالي المقالات',
        published: 'منشور',
        categories: 'الأقسام',
        pendingQuestions: 'أسئلة بانتظار المراجعة',
        books: 'عناصر المكتبة',
      },
      actions: {
        add: 'إضافة جديد',
        edit: 'تعديل',
        delete: 'حذف',
        save: 'حفظ التغييرات',
        cancel: 'إلغاء',
        publish: 'نشر',
        unpublish: 'إلغاء النشر',
        preview: 'معاينة',
        backToEditor: 'العودة للمحرر',
        confirmDelete: 'تأكيد الحذف النهائي؟',
        uploadPdf: 'رفع PDF',
      },
      fields: {
        slug: 'الرابط المختصر',
        category: 'التصنيف',
        section: 'القسم',
        arabicTitle: 'المصطلح العربي الأصلي',
        titleMl: 'العنوان (ماليالامي)',
        titleAr: 'العنوان (عربي)',
        titleEn: 'العنوان (إنجليزي)',
        summaryMl: 'الملخص (ماليالامي)',
        summaryAr: 'الملخص (عربي)',
        summaryEn: 'الملخص (إنجليزي)',
        contentMl: 'المحتوى (ماليالامي)',
        contentAr: 'المحتوى (عربي)',
        contentEn: 'المحتوى (إنجليزي)',
        author: 'الكاتب',
        reviewer: 'المراجع',
        reviewStatus: 'حالة المراجعة',
        featuredImage: 'رابط الصورة',
        readingTime: 'مدة القراءة (دقيقة)',
        quranRefs: 'الآيات القرآنية (سطر لكل مرجع)',
        hadithRefs: 'الأحاديث النبوية (سطر لكل مرجع)',
        references: 'المراجع (سطر لكل مرجع)',
        featured: 'مميز في الرئيسية',
        popular: 'موضوع شائع',
        published: 'منشور',
        active: 'نشط',
        source: 'المصدر',
        downloadUrl: 'رابط الملف / PDF',
        pages: 'الصفحات',
        resourceType: 'النوع',
        recommended: 'موصى به في الرئيسية',
        contactEmail: 'البريد الرسمي',
      },
      messages: {
        saved: 'تم الحفظ في Firestore.',
        deleted: 'تم الحذف بنجاح.',
        error: 'فشلت العملية. تحقق من الصلاحيات وطول الحقول.',
        loading: 'جارٍ التحميل...',
        empty: 'لا توجد عناصر بعد.',
        storageNotice: 'إن لم تكن قواعد Storage مفعّلة بعد، يمكنك إدخال رابط HTTPS مباشر لملف PDF.',
      },
    },
    footer: {
      tagline: 'منصة تعليمية موثقة لأخلاقيات التجارة وفقه المعاملات المالية باللغات الماليالامية والعربية والإنجليزية.',
      explore: 'تصفّح',
      knowledge: 'قاعدة المعرفة',
      institutional: 'المنصة',
      disclaimer:
        'محتوى تعليمي وتوعوي فقط. يُرجى التحقق من الأحكام الخاصة والنوازل لدى أهل العلم المختصين.',
      copyright: 'MATJAR — مَتْجَر. جميع الحقوق محفوظة.',
    },
    common: {
      loading: 'جارٍ التحميل...',
      error: 'تعذّر تحميل المحتوى حالياً.',
      retry: 'إعادة المحاولة',
      close: 'إغلاق',
      all: 'الكل',
      clearFilters: 'مسح الفلاتر',
      minRead: 'دقائق قراءة',
      save: 'حفظ',
      requiredField: 'هذا الحقل مطلوب.',
    },
  },
  ml: {
    brand: {
      name: 'MATJAR',
      arabic: 'مَتْجَر',
      tagline: 'വ്യാപാരം പഠിക്കാം. ധാർമ്മികമായി കച്ചവടം ചെയ്യാം.',
      subtitle: 'ഇസ്ലാമിക വ്യാപാര വിജ്ഞാനവും ഫിഖ്ഹുൽ മുആമലാത്ത് പ്ലാറ്റ്‌ഫോമും',
    },
    nav: {
      home: 'ഹോം',
      learn: 'പഠിക്കുക',
      fiqh: 'ഫിഖ്ഹ്',
      models: 'മാതൃകകൾ',
      guide: 'പ്രായോഗിക ഗൈഡ്',
      qa: 'ചോദ്യോത്തരം',
      library: 'ലൈബ്രറി',
      search: 'തിരയുക',
      about: 'ഞങ്ങളെക്കുറിച്ച്',
      contact: 'ബന്ധപ്പെടുക',
      admin: 'അഡ്മിൻ',
      signIn: 'സൈൻ ഇൻ',
      signOut: 'സൈൻ ഔട്ട്',
      bookmarks: 'സേവ് ചെയ്തവ',
      menu: 'മെനു',
    },
    hero: {
      eyebrow: 'مَتْجَر · ഇസ്ലാമിക വ്യാപാര വിജ്ഞാനം',
      headline: 'വ്യാപാരം പഠിക്കാം. ധാർമ്മികമായി കച്ചവടം ചെയ്യാം.',
      intro:
        'ഫിഖ്ഹുൽ മുആമലാത്ത്, ഹലാൽ സമ്പാദന തത്ത്വങ്ങൾ, ഇസ്ലാമിക വ്യാപാര മാതൃകകൾ, ആധുനിക ഇടപാടുകളിലെ ധാർമ്മികത എന്നിവ മലയാളത്തിലും അറബിയിലും ഇംഗ്ലീഷിലും പഠിക്കാനുള്ള സമഗ്ര വിജ്ഞാന വേദി.',
      primaryCta: 'വിജ്ഞാനം കണ്ടെത്തുക',
      secondaryCta: 'ഫിഖ്ഹുൽ മുആമലാത്ത് പഠിക്കുക',
      searchPlaceholder: 'രിബ, മുറാബഹ, വിലനിർണയം, കടം നിയമങ്ങൾ തിരയുക...',
      searchButton: 'തിരയുക',
    },
    home: {
      featuredCategories: 'പഠന വിഭാഗങ്ങൾ',
      featuredCategoriesDesc: 'പരമ്പരാഗത ഫിഖ്ഹും ആധുനിക വ്യാപാര രീതികളും സമന്വയിപ്പിക്കുന്ന നാല് പഠന പാതകൾ.',
      popularTopics: 'പ്രധാന വിഷയങ്ങൾ',
      latestArticles: 'പുതിയ ലേഖനങ്ങൾ',
      viewAll: 'എല്ലാം കാണുക',
      dailyHadith: 'ഇന്നത്തെ ഹദീസ്',
      dailyTip: 'വ്യാപാര ധാർമ്മിക തത്ത്വം',
      featuredQa: 'തിരഞ്ഞെടുത്ത ചോദ്യോത്തരങ്ങൾ',
      recommendedBooks: 'ശുപാർശ ചെയ്യുന്ന പുസ്തകങ്ങൾ',
      newsletterTitle: 'പഠന അപ്‌ഡേറ്റുകൾ',
      newsletterDesc: 'പുതിയ ലേഖനങ്ങളും ഗൈഡുകളും പ്രസിദ്ധീകരിക്കുമ്പോൾ വിവരം ലഭിക്കാൻ രജിസ്റ്റർ ചെയ്യുക.',
      newsletterPlaceholder: 'ഇമെയിൽ വിലാസം നൽകുക',
      newsletterButton: 'രജിസ്റ്റർ ചെയ്യുക',
      newsletterNote: 'വിദ്യാഭ്യാസ അറിയിപ്പുകൾ മാത്രം.',
      newsletterSuccess: 'നന്ദി. ഈ സെഷനിൽ നിങ്ങളുടെ താൽപ്പര്യം രേഖപ്പെടുത്തിയിട്ടുണ്ട്.',
      educationalBadge: 'പഠന വിഭവം',
      sourceLabel: 'അവലംബം',
      starterNotice: 'പ്രാരംഭ വിദ്യാഭ്യാസ പതിപ്പാണ് കാണുന്നത്. തത്സമയ അപ്‌ഡേറ്റുകൾക്കായി അഡ്മിൻ ലോഗിൻ ചെയ്യുക.',
    },
    sections: {
      learn: {
        title: 'ഇസ്ലാമിക വ്യാപാരം പഠിക്കുക',
        subtitle: 'أسس التجارة الإسلامية',
        description: 'ഹലാൽ സമ്പാദനം, സത്യസന്ധത, അമാനത്ത്, നീതിയുക്തമായ വിലനിർണയം, വാങ്ങുന്നവരുടെയും വിൽക്കുന്നവരുടെയും അവകാശങ്ങൾ.',
      },
      fiqh: {
        title: 'ഫിഖ്ഹുൽ മുആമലാത്ത്',
        subtitle: 'فقه المعاملات المالية',
        description: 'ക്രയവിക്രയ കരാറുകൾ, രിബ, ഗറർ, പൂഴ്ത്തിവെപ്പ്, ഖിയാർ, കടം നിയമങ്ങൾ, പണയം, ജാമ്യം, വകാലത്ത് എന്നിവയുടെ വിശദപഠനം.',
      },
      models: {
        title: 'ഇസ്ലാമിക വ്യാപാര മാതൃകകൾ',
        subtitle: 'النماذج التجارية الإسلامية',
        description: 'മുറാബഹ, മുളാറബ, മുശാറക്ക, സലം, ഇസ്തിസ്നാ, ഇജാറ എന്നീ മാതൃകകളുടെ നിബന്ധനകളും പ്രായോഗിക ഉദാഹരണങ്ങളും.',
      },
      guide: {
        title: 'പ്രായോഗിക വ്യാപാര ഗൈഡ്',
        subtitle: 'الدليل العملي للتاجر',
        description: 'ലാഭക്കണക്ക്, ക്രെഡിറ്റ് ഇടപാടുകൾ, ഓൺലൈൻ വ്യാപാരം, പങ്കാളിത്തം, ഉപഭോക്തൃ-തൊഴിലാളി അവകാശങ്ങൾ.',
      },
      qa: {
        title: 'ചോദ്യോത്തരം',
        subtitle: 'الأسئلة والأجوبة',
        description: 'വ്യാപാര സംബന്ധമായ സംശയങ്ങൾ ചോദിക്കുക. പൊതുവായ വിദ്യാഭ്യാസ വിശദീകരണങ്ങളും പണ്ഡിത പരിശോധന കഴിഞ്ഞ ഫത്‌വകളും വേർതിരിച്ചിരിക്കുന്നു.',
      },
      library: {
        title: 'ഇസ്ലാമിക ലൈബ്രറി',
        subtitle: 'المكتبة الإسلامية',
        description: 'ഇസ്ലാമിക വാണിജ്യ കർമ്മശാസ്ത്രത്തിലെ ആധികാരിക ഗ്രന്ഥങ്ങളും ഗവേഷണ പ്രബന്ധങ്ങളും PDF രേഖകളും.',
      },
      search: {
        title: 'മത്ജറിൽ തിരയുക',
        subtitle: 'البحث في متجر',
        description: 'മലയാളം, അറബി, ഇംഗ്ലീഷ് ഭാഷകളിൽ ലേഖനങ്ങളും ചോദ്യോത്തരങ്ങളും പുസ്തകങ്ങളും തിരയുക.',
      },
      about: {
        title: 'മത്ജറിനെക്കുറിച്ച്',
        subtitle: 'عن متجر',
        description: 'ഞങ്ങളുടെ ലക്ഷ്യവും വിദ്യാഭ്യാസ സമീപനവും പണ്ഡിത പരിശോധനാ നയവും.',
      },
      contact: {
        title: 'ബന്ധപ്പെടുക',
        subtitle: 'تواصل معنا',
        description: 'തിരുത്തലുകൾക്കും പണ്ഡിത സഹകരണങ്ങൾക്കും നിർദ്ദേശങ്ങൾക്കും ഞങ്ങളുമായി ബന്ധപ്പെടുക.',
      },
    },
    article: {
      backToList: 'വിഭാഗത്തിലേക്ക് മടങ്ങുക',
      readTime: 'മിനിറ്റ് വായന',
      author: 'രചയിതാവ്',
      reviewer: 'പരിശോധന',
      tableOfContents: 'ഉള്ളടക്കം',
      quranReferences: 'ഖുർആൻ സൂക്തങ്ങൾ',
      hadithReferences: 'ഹദീസ് അവലംബങ്ങൾ',
      bibliography: 'അവലംബ ഗ്രന്ഥങ്ങൾ',
      relatedArticles: 'ബന്ധപ്പെട്ട ലേഖനങ്ങൾ',
      share: 'പങ്കിടുക',
      copied: 'ലിങ്ക് പകർത്തി',
      bookmark: 'സേവ് ചെയ്യുക',
      bookmarked: 'സേവ് ചെയ്തു',
      signInToBookmark: 'ലേഖനങ്ങൾ സേവ് ചെയ്യാൻ Google അക്കൗണ്ടിൽ സൈൻ ഇൻ ചെയ്യുക.',
      translationUnavailable: 'ഈ ഭാഷയിൽ പരിഭാഷ ഇതുവരെ ലഭ്യമല്ല',
      translationUnavailableDesc:
        'തിരഞ്ഞെടുത്ത ഭാഷയിൽ ഈ ലേഖനത്തിന്റെ പരിശോധിച്ച പരിഭാഷ നിലവിൽ ലഭ്യമല്ല. കലർപ്പുള്ള ഭാഷാ ഉള്ളടക്കം ഞങ്ങൾ നൽകുന്നില്ല.',
      switchToAvailable: 'ലഭ്യമായ പതിപ്പ് വായിക്കുക',
      reviewStatus: {
        educational: 'വിദ്യാഭ്യാസ അവലോകനം',
        under_review: 'പണ്ഡിത പരിശോധനയിൽ',
        scholar_reviewed: 'പണ്ഡിതർ പരിശോധിച്ചത്',
      },
      guideDisclaimer:
        'പൊതുവായ വിദ്യാഭ്യാസ ആവശ്യങ്ങൾക്ക് മാത്രമുള്ള ഉള്ളടക്കം. സങ്കീർണ്ണമായ ആധുനിക കരാറുകൾക്ക് യോഗ്യരായ പണ്ഡിതന്മാരെ സമീപിക്കുക.',
      noArticles: 'ഈ വിഭാഗത്തിൽ ലേഖനങ്ങൾ ലഭ്യമല്ല.',
    },
    qa: {
      submitTitle: 'ചോദ്യം ചോദിക്കുക',
      submitSubtitle: 'പ്രസിദ്ധീകരിക്കുന്നതിന് മുമ്പ് ചോദ്യങ്ങൾ പരിശോധിക്കുന്നതാണ്. സ്വകാര്യ സാമ്പത്തിക വിവരങ്ങൾ നൽകരുത്.',
      signInPrompt: 'ചോദ്യം സമർപ്പിക്കാനും സ്റ്റാറ്റസ് പരിശോധിക്കാനും Google ഉപയോഗിച്ച് സൈൻ ഇൻ ചെയ്യുക.',
      askerName: 'നിങ്ങളുടെ പേര്',
      category: 'വിഷയ വിഭാഗം',
      language: 'ചോദ്യത്തിന്റെ ഭാഷ',
      questionTitle: 'ചോദ്യത്തിന്റെ തലക്കെട്ട്',
      questionDetails: 'വിശദാംശങ്ങളും സാഹചര്യവും',
      submitBtn: 'ചോദ്യം സമർപ്പിക്കുക',
      submitting: 'സമർപ്പിക്കുന്നു...',
      successMsg: 'നിങ്ങളുടെ ചോദ്യം പരിശോധനയ്ക്കായി സമർപ്പിച്ചു.',
      publishedTitle: 'പ്രസിദ്ധീകരിച്ച ചോദ്യോത്തരങ്ങൾ',
      myQuestions: 'എന്റെ ചോദ്യങ്ങൾ',
      searchPlaceholder: 'ചോദ്യോത്തരങ്ങളിൽ തിരയുക...',
      allCategories: 'എല്ലാ വിഭാഗങ്ങളും',
      educationalAnswer: 'വിദ്യാഭ്യാസ മറുപടി',
      reviewedFatwa: 'പരിശോധിച്ച ഫത്‌വ',
      status: {
        pending: 'പരിശോധന കാത്തിരിക്കുന്നു',
        in_review: 'പരിശോധനയിൽ',
        answered: 'മറുപടി നൽകി',
        rejected: 'നിരസിച്ചു',
      },
      noResults: 'നിങ്ങളുടെ ഫിൽട്ടറിന് യോജിച്ച ചോദ്യങ്ങൾ കണ്ടെത്തിയില്ല.',
      notice:
        'പൊതുവായ വിദ്യാഭ്യാസ വിശദീകരണങ്ങളും യോഗ്യരായ പണ്ഡിതർ പരിശോധിച്ച ഫത്‌വകളും മത്ജർ വ്യക്തമായി വേർതിരിക്കുന്നു.',
      scholarLabel: 'തയ്യാറാക്കിയത്',
    },
    library: {
      searchPlaceholder: 'പുസ്തകങ്ങളോ രചയിതാക്കളോ തിരയുക...',
      allTypes: 'എല്ലാ ഇനങ്ങളും',
      types: {
        book: 'പുസ്തകം',
        pdf: 'PDF രേഖ',
        research_paper: 'ഗവേഷണ പ്രബന്ധം',
        reference_guide: 'റഫറൻസ് ഗൈഡ്',
      },
      pages: 'പേജുകൾ',
      author: 'രചയിതാവ്',
      language: 'ഭാഷ',
      download: 'തുറക്കുക',
      referenceOnly: 'കാറ്റലോഗ് അവലംബം',
      recommended: 'ശുപാർശ ചെയ്തത്',
      noResults: 'തിരച്ചിലിന് യോജിച്ച വിഭവങ്ങൾ കണ്ടെത്തിയില്ല.',
    },
    search: {
      placeholder: 'മലയാളം, അറബി, അല്ലെങ്കിൽ ഇംഗ്ലീഷിൽ തിരയുക...',
      allFilter: 'എല്ലാം',
      articles: 'ലേഖനങ്ങൾ',
      categories: 'വിഭാഗങ്ങൾ',
      qa: 'ചോദ്യോത്തരം',
      library: 'ലൈബ്രറി',
      resultsCount: 'ഫലങ്ങൾ',
      emptyTitle: 'യോജിച്ച ഫലങ്ങൾ കണ്ടെത്തിയില്ല',
      emptyDesc: 'ബയ്അ്, രിബ, ഗറർ, മുറാബഹ പോലുള്ള പൊതുവായ പദങ്ങൾ ഉപയോഗിച്ച് വീണ്ടും തിരയുക.',
    },
    about: {
      missionTitle: 'ലക്ഷ്യവും ദൗത്യവും',
      missionBody:
        'മലയാളം, അറബി, ഇംഗ്ലീഷ് ഭാഷകളിലൂടെ ആധികാരികമായ ഇസ്ലാമിക വാണിജ്യ കർമ്മശാസ്ത്രവും വ്യാപാര ധാർമ്മികതയും വ്യാപാരികൾക്കും വിദ്യാർത്ഥികൾക്കും പൊതുജനങ്ങൾക്കും ലളിതമായി എത്തിക്കുകയാണ് മത്ജർ (مَتْجَر) ലക്ഷ്യമിടുന്നത്.',
      policyTitle: 'പണ്ഡിത പരിശോധനയും കൃത്യതയും',
      policyPoints: [
        'ഖുർആൻ സൂക്തങ്ങളും ഹദീസുകളും കൃത്യമായ സൂറത്ത്/ആയത്ത് നമ്പറുകളും ആധികാരിക സമാഹാരങ്ങളുടെ അവലംബവും സഹിതമാണ് ചേർക്കുന്നത്.',
        'അഭിപ്രായവ്യത്യാസമുള്ള കർമ്മശാസ്ത്ര വിഷയങ്ങളിലും ആധുനിക സാമ്പത്തിക ഉൽപ്പന്നങ്ങളിലും ഏകപക്ഷീയമായ വിധികൾ നൽകാതെ പണ്ഡിതാഭിപ്രായങ്ങൾ വ്യക്തമാക്കുന്നു.',
        'ഓരോ ലേഖനത്തിനും മറുപടിക്കും വിദ്യാഭ്യാസ അവലോകനമാണോ പണ്ഡിത പരിശോധന കഴിഞ്ഞതാണോ എന്ന് വ്യക്തമായി രേഖപ്പെടുത്തുന്നു.',
        'മലയാളം, അറബി, ഇംഗ്ലീഷ് പതിപ്പുകൾ സ്വതന്ത്രമായി എഡിറ്റ് ചെയ്ത് കൃത്യത ഉറപ്പാക്കുന്നു.',
      ],
      pillarsTitle: 'നാല് അടിസ്ഥാന തൂണുകൾ',
      pillars: [
        { title: 'വ്യക്തത (ബയാൻ)', desc: 'കരാറുകളിലും വിലയിലും ഉൽപ്പന്ന വിവരണത്തിലും അവ്യക്തത ഒഴിവാക്കുക.' },
        { title: 'വിശ്വസ്തത (അമാനത്ത്)', desc: 'വാക്കുകൾ പാലിക്കുകയും ന്യൂനതകൾ സത്യസന്ധമായി തുറന്നു പറയുകയും ചെയ്യുക.' },
        { title: 'നീതി (അദ്ൽ)', desc: 'വാങ്ങുന്നവൻ, വിൽക്കുന്നവൻ, പങ്കാളികൾ, തൊഴിലാളികൾ എന്നിവരുടെ അവകാശങ്ങൾ സംരക്ഷിക്കുക.' },
        { title: 'കാരുണ്യം (ഇഹ്സാൻ)', desc: 'കച്ചവടത്തിലും കടം തിരിച്ചുപിടിക്കുന്നതിലും മാന്യതയും വിട്ടുവീഴ്ചയും പാലിക്കുക.' },
      ],
    },
    contact: {
      formTitle: 'സന്ദേശം അയക്കുക',
      nameLabel: 'പൂർണ്ണ നാമം',
      emailLabel: 'ഇമെയിൽ വിലാസം',
      topicLabel: 'വിഷയം',
      messageLabel: 'സന്ദേശം',
      sendButton: 'അയക്കുക',
      sentSuccess: 'സന്ദേശം തയ്യാറാക്കിയിട്ടുണ്ട്. നേരിട്ട് ബന്ധപ്പെടാൻ താഴെയുള്ള ഇമെയിൽ ഉപയോഗിക്കുക.',
      directTitle: 'എഡിറ്റോറിയൽ ഡെസ്ക്',
      directDesc: 'അവലംബ തിരുത്തലുകൾ, പണ്ഡിത സഹകരണം, പുതിയ വിഷയ നിർദ്ദേശങ്ങൾ എന്നിവ സ്വാഗതം ചെയ്യുന്നു.',
      reviewNote: 'ശ്രദ്ധിക്കുക: വ്യക്തിപരമായ സങ്കീർണ്ണ കരാറുകളിൽ ഫത്‌വയ്ക്കായി യോഗ്യരായ പ്രാദേശിക പണ്ഡിതരെ നേരിട്ട് സമീപിക്കുക.',
    },
    admin: {
      title: 'അഡ്മിൻ ഡാഷ്ബോർഡ്',
      subtitle: 'മൾട്ടിലംഗ്വൽ ലേഖനങ്ങൾ, വിഭാഗങ്ങൾ, ചോദ്യോത്തരങ്ങൾ, ലൈബ്രറി എന്നിവ നിയന്ത്രിക്കുക.',
      signInTitle: 'അഡ്മിൻ ലോഗിൻ',
      signInDesc: 'ഈ പാനൽ Firebase Authentication വഴി സുരക്ഷിതമാക്കിയിരിക്കുന്നു.',
      accessDenied: 'പ്രവേശനം പരിമിതപ്പെടുത്തിയിരിക്കുന്നു',
      accessDeniedDesc: 'ഈ Google അക്കൗണ്ടിന് മത്ജർ അഡ്മിൻ അനുമതിയില്ല.',
      seedButton: 'പ്രാരംഭ ഉള്ളടക്കം ചേർക്കുക',
      seeding: 'Firestore-ലേക്ക് സേവ് ചെയ്യുന്നു...',
      seededSuccess: 'പ്രാരംഭ ഉള്ളടക്കം Firestore-ൽ വിജയകരമായി സേവ് ചെയ്തു.',
      tabs: {
        overview: 'അവലോകനം',
        articles: 'ലേഖനങ്ങൾ',
        categories: 'വിഭാഗങ്ങൾ',
        qa: 'ചോദ്യോത്തരം',
        library: 'ലൈബ്രറി',
        hadith: 'ദൈനംദിന ഹദീസ്',
        tips: 'വ്യാപാര ടിപ്പുകൾ',
        settings: 'ക്രമീകരണങ്ങൾ',
      },
      stats: {
        articles: 'ആകെ ലേഖനങ്ങൾ',
        published: 'പ്രസിദ്ധീകരിച്ചവ',
        categories: 'വിഭാഗങ്ങൾ',
        pendingQuestions: 'കാത്തിരിക്കുന്ന ചോദ്യങ്ങൾ',
        books: 'ലൈബ്രറി ഇനങ്ങൾ',
      },
      actions: {
        add: 'പുതിയത് ചേർക്കുക',
        edit: 'എഡിറ്റ്',
        delete: 'ഡിലീറ്റ്',
        save: 'മാറ്റങ്ങൾ സേവ് ചെയ്യുക',
        cancel: 'റദ്ദാക്കുക',
        publish: 'പ്രസിദ്ധീകരിക്കുക',
        unpublish: 'ഡ്രാഫ്റ്റാക്കുക',
        preview: 'പ്രിവ്യൂ',
        backToEditor: 'എഡിറ്ററിലേക്ക് മടങ്ങുക',
        confirmDelete: 'സ്ഥിരമായി നീക്കം ചെയ്യണോ?',
        uploadPdf: 'PDF അപ്‌ലോഡ്',
      },
      fields: {
        slug: 'URL സ്ലഗ്',
        category: 'വിഭാഗം',
        section: 'സെക്ഷൻ',
        arabicTitle: 'മൂല അറബി പദം / തലക്കെട്ട്',
        titleMl: 'തലക്കെട്ട് (മലയാളം)',
        titleAr: 'തലക്കെട്ട് (അറബി)',
        titleEn: 'തലക്കെട്ട് (ഇംഗ്ലീഷ്)',
        summaryMl: 'സംഗ്രഹം (മലയാളം)',
        summaryAr: 'സംഗ്രഹം (അറബി)',
        summaryEn: 'സംഗ്രഹം (ഇംഗ്ലീഷ്)',
        contentMl: 'ഉള്ളടക്കം (മലയാളം)',
        contentAr: 'ഉള്ളടക്കം (അറബി)',
        contentEn: 'ഉള്ളടക്കം (ഇംഗ്ലീഷ്)',
        author: 'രചയിതാവ്',
        reviewer: 'പരിശോധകൻ',
        reviewStatus: 'പരിശോധനാ നില',
        featuredImage: 'ചിത്രത്തിന്റെ URL',
        readingTime: 'വായനാ സമയം (മിനിറ്റ്)',
        quranRefs: 'ഖുർആൻ അവലംബങ്ങൾ',
        hadithRefs: 'ഹദീസ് അവലംബങ്ങൾ',
        references: 'ഗ്രന്ഥസൂചി',
        featured: 'ഹോംപേജിൽ പ്രദർശിപ്പിക്കുക',
        popular: 'ജനപ്രിയ വിഷയം',
        published: 'പ്രസിദ്ധീകരിച്ചത്',
        active: 'സജീവം',
        source: 'അവലംബം',
        downloadUrl: 'PDF / രേഖ URL',
        pages: 'പേജുകൾ',
        resourceType: 'ഇനം',
        recommended: 'ശുപാർശ ചെയ്തത്',
        contactEmail: 'ഔദ്യോഗിക ഇമെയിൽ',
      },
      messages: {
        saved: 'Firestore-ൽ സേവ് ചെയ്തു.',
        deleted: 'വിജയകരമായി നീക്കം ചെയ്തു.',
        error: 'പ്രവർത്തനം പരാജയപ്പെട്ടു. അനുമതികൾ പരിശോധിക്കുക.',
        loading: 'ലോഡ് ചെയ്യുന്നു...',
        empty: 'ഇനങ്ങൾ ഒന്നുമില്ല.',
        storageNotice: 'Storage റൂളുകൾ സജ്ജമാക്കിയിട്ടില്ലെങ്കിൽ നേരിട്ടുള്ള HTTPS PDF ലിങ്ക് നൽകുക.',
      },
    },
    footer: {
      tagline: 'മലയാളം, അറബി, ഇംഗ്ലീഷ് ഭാഷകളിൽ ആധികാരിക ഇസ്ലാമിക വ്യാപാര വിദ്യാഭ്യാസം.',
      explore: 'പര്യവേക്ഷണം',
      knowledge: 'വിജ്ഞാന ശേഖരം',
      institutional: 'പ്ലാറ്റ്‌ഫോം',
      disclaimer:
        'വിദ്യാഭ്യാസ ആവശ്യങ്ങൾക്ക് മാത്രമുള്ള പ്ലാറ്റ്‌ഫോം. പ്രത്യേക മതവിധികൾക്കായി യോഗ്യരായ പണ്ഡിതന്മാരെ സമീപിക്കുക.',
      copyright: 'MATJAR — مَتْجَر. എല്ലാ അവകാശങ്ങളും നിക്ഷിപ്തം.',
    },
    common: {
      loading: 'ലോഡ് ചെയ്യുന്നു...',
      error: 'ഉള്ളടക്കം ലോഡ് ചെയ്യാനായില്ല.',
      retry: 'വീണ്ടും ശ്രമിക്കുക',
      close: 'അടയ്ക്കുക',
      all: 'എല്ലാം',
      clearFilters: 'ഫിൽട്ടറുകൾ മായ്ക്കുക',
      minRead: 'മിനിറ്റ് വായന',
      save: 'സേവ്',
      requiredField: 'ഈ ഫീൽഡ് നിർബന്ധമാണ്.',
    },
  },
};
