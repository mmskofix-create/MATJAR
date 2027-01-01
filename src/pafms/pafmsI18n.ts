import type { Language } from '../types/matjar';

export interface PafmsDict {
  portal: {
    heading: string;
    subtitle: string;
    enter: string;
    comingSoon: string;
    sections: {
      learn: { title: string; ar: string; desc: string };
      pafms: { title: string; ar: string; desc: string };
      s3: { title: string; desc: string };
      s4: { title: string; desc: string };
    };
  };
  title: string;
  subtitle: string;
  backToPortal: string;
  demoBanner: string;
  signInToSave: string;
  loadSampleBtn: string;
  createBusinessBtn: string;
  tabs: {
    dashboard: string;
    businesses: string;
    partners: string;
    vouchers: string;
    accounts: string;
    ledger: string;
    profitLoss: string;
    settlements: string;
    reports: string;
    audit: string;
  };
  kpi: {
    totalCapital: string;
    totalIncome: string;
    totalExpenses: string;
    netProfit: string;
    netLoss: string;
    availableCash: string;
    bankBalance: string;
    partnerInvestments: string;
    receivables: string;
    payables: string;
  };
  common: {
    date: string;
    amount: string;
    description: string;
    reference: string;
    debit: string;
    credit: string;
    balance: string;
    total: string;
    status: string;
    balanced: string;
    unbalanced: string;
    save: string;
    cancel: string;
    print: string;
    exportPdf: string;
    exportExcel: string;
    noData: string;
    reverse: string;
    currency: string;
    search: string;
    role: string;
  };
  rulesNote: string;
}

export const pafmsI18n: Record<Language, PafmsDict> = {
  en: {
    portal: {
      heading: 'Choose a MATJAR Section',
      subtitle: 'Islamic Business Education & Financial Management Suite',
      enter: 'Open Section',
      comingSoon: 'Not confirmed yet',
      sections: {
        learn: {
          title: 'Learn Business',
          ar: 'تعلّم التجارة',
          desc: 'Fiqh al-Muamalat, halal trade ethics, commercial models, Q&A, and scholarly library in three languages.',
        },
        pafms: {
          title: 'P A F M S',
          ar: 'نظام محاسبة الشراكات',
          desc: 'Simple halal Musharakah & Mudarabah tracker for companies, partners, investments, profit & loss.',
        },
        s3: {
          title: 'Zakat & Calculators',
          desc: 'Business Zakat, Mudaraba, Musharaka & Debt tracker in Malayalam.',
        },
        s4: {
          title: 'Halal/Haram & Q&A',
          desc: 'Riba, insurance, EMI, stocks, crypto, dropshipping & scholar Q&A.',
        },
      },
    },
    title: 'P A F M S',
    subtitle: 'Partnership Accounting & Financial Management System',
    backToPortal: 'MATJAR Hub',
    demoBanner: 'Previewing sample Musharakah workspace locally. Sign in with Google to persist businesses securely in Firestore.',
    signInToSave: 'Sign In with Google',
    loadSampleBtn: 'Load Sample Business',
    createBusinessBtn: 'New Business',
    tabs: {
      dashboard: 'Dashboard',
      businesses: 'Businesses',
      partners: 'Partners',
      vouchers: 'Income / Expenses & Journal',
      accounts: 'Chart of Accounts',
      ledger: 'Ledger & Cash/Bank',
      profitLoss: 'Profit & Loss Distribution',
      settlements: 'Settlements',
      reports: 'Financial Reports',
      audit: 'Audit Log',
    },
    kpi: {
      totalCapital: 'Total Business Capital',
      totalIncome: 'Total Income',
      totalExpenses: 'Total Expenses',
      netProfit: 'Net Profit',
      netLoss: 'Net Loss',
      availableCash: 'Available Cash',
      bankBalance: 'Bank Balance',
      partnerInvestments: 'Partner Investments',
      receivables: 'Receivables',
      payables: 'Payables',
    },
    common: {
      date: 'Date',
      amount: 'Amount',
      description: 'Description',
      reference: 'Reference',
      debit: 'Debit',
      credit: 'Credit',
      balance: 'Balance',
      total: 'Total',
      status: 'Status',
      balanced: 'Balanced',
      unbalanced: 'Unbalanced',
      save: 'Save',
      cancel: 'Cancel',
      print: 'Print',
      exportPdf: 'Export PDF',
      exportExcel: 'Export Excel',
      noData: 'No records found yet.',
      reverse: 'Reverse Entry',
      currency: 'Currency',
      search: 'Search',
      role: 'Role',
    },
    rulesNote: 'Double-entry enforced: capital contributions never post as income, partner withdrawals never post as operating expenses, and finalized entries cannot be permanently deleted.',
  },
  ar: {
    portal: {
      heading: 'اختر قسماً من متجر',
      subtitle: 'منظومة التعليم التجاري الإسلامي وإدارة الشراكات المالية',
      enter: 'دخول القسم',
      comingSoon: 'قيد التأكيد لاحقاً',
      sections: {
        learn: {
          title: 'تعلّم التجارة',
          ar: 'Learn Business',
          desc: 'فقه المعاملات المالية، وأخلاقيات الكسب الحلال، والنماذج التجارية، والأسئلة والمكتبة.',
        },
        pafms: {
          title: 'P A F M S',
          ar: 'نظام محاسبة الشراكات',
          desc: 'تتبع بسيط وحلال للشركات والشركاء ورأس المال وتوزيع الأرباح والخسائر.',
        },
        s3: {
          title: 'الزكاة والحاسبات',
          desc: 'حاسبة زكاة التجارة والمضاربة والمشاركة ومتتبع الديون.',
        },
        s4: {
          title: 'الحلال والحرام والأسئلة',
          desc: 'دليل الربا والتأمين والأسهم والعملات الرقمية وأسئلة العلماء.',
        },
      },
    },
    title: 'P A F M S',
    subtitle: 'نظام محاسبة الشراكات والإدارة المالية',
    backToPortal: 'بوابة متجر',
    demoBanner: 'معاينة مساحة عمل تجريبية لمشاركة محلياً. سجّل الدخول بحساب Google لحفظ بيانات شركتك بأمان في Firestore.',
    signInToSave: 'الدخول بحساب Google',
    loadSampleBtn: 'تحميل شركة نموذجية',
    createBusinessBtn: 'شركة جديدة',
    tabs: {
      dashboard: 'لوحة التحكم',
      businesses: 'الشركات',
      partners: 'الشركاء',
      vouchers: 'القيود والإيرادات والمصروفات',
      accounts: 'دليل الحسابات',
      ledger: 'الأستاذ والصندوق والبنك',
      profitLoss: 'توزيع الأرباح والخسائر',
      settlements: 'تسويات الشركاء',
      reports: 'التقارير المالية',
      audit: 'سجل التدقيق',
    },
    kpi: {
      totalCapital: 'إجمالي رأس المال',
      totalIncome: 'إجمالي الإيرادات',
      totalExpenses: 'إجمالي المصروفات',
      netProfit: 'صافي الربح',
      netLoss: 'صافي الخسارة',
      availableCash: 'النقد المتاح',
      bankBalance: 'رصيد البنك',
      partnerInvestments: 'استثمارات الشركاء',
      receivables: 'الذمم المدينة',
      payables: 'الذمم الدائنة',
    },
    common: {
      date: 'التاريخ',
      amount: 'المبلغ',
      description: 'الوصف',
      reference: 'المرجع',
      debit: 'مدين',
      credit: 'دائن',
      balance: 'الرصيد',
      total: 'الإجمالي',
      status: 'الحالة',
      balanced: 'متوازن',
      unbalanced: 'غير متوازن',
      save: 'حفظ',
      cancel: 'إلغاء',
      print: 'طباعة',
      exportPdf: 'تصدير PDF',
      exportExcel: 'تصدير Excel',
      noData: 'لا توجد سجلات بعد.',
      reverse: 'عكس القيد',
      currency: 'العملة',
      search: 'بحث',
      role: 'الصلاحية',
    },
    rulesNote: 'تُطبّق قواعد القيد المزدوج بدقة: لا يُسجّل رأس المال كإيراد، ولا تُسجّل مسحوبات الشركاء كمصروف تشغيلي، ولا يمكن حذف القيود النهائية.',
  },
  ml: {
    portal: {
      heading: 'മത്ജർ വിഭാഗം തിരഞ്ഞെടുക്കുക',
      subtitle: 'ഇസ്ലാമിക വ്യാപാര വിദ്യാഭ്യാസവും പങ്കാളിത്ത സാമ്പത്തിക മാനേജ്‌മെന്റും',
      enter: 'വിഭാഗം തുറക്കുക',
      comingSoon: 'ഉടൻ വരുന്നു',
      sections: {
        learn: {
          title: 'Learn Business',
          ar: 'വ്യാപാരം പഠിക്കാം',
          desc: 'ഫിഖ്ഹുൽ മുആമലാത്ത്, ഹലാൽ വ്യാപാര ധാർമ്മികത, വാണിജ്യ മാതൃകകൾ, ചോദ്യോത്തരം, ലൈബ്രറി.',
        },
        pafms: {
          title: 'P A F M S',
          ar: 'പങ്കാളിത്ത അക്കൗണ്ടിംഗ്',
          desc: 'കമ്പനികൾ, പങ്കാളികൾ, നിക്ഷേപം, ഹലാൽ ലാഭനഷ്ട വിഭജനം എന്നിവ ലളിതമായി ട്രാക്ക് ചെയ്യാം.',
        },
        s3: {
          title: 'സകാത്ത് & കാൽക്കുലേറ്റർ',
          desc: 'ബിസിനസ്സ് സകാത്ത്, മുളാറബ, മുശാറക്ക & കടം ട്രാക്കർ.',
        },
        s4: {
          title: 'ഹലാൽ / ഹറാം & Q&A',
          desc: 'പലിശ, ഇൻഷുറൻസ്, EMI, ഓഹരി, ക്രിപ്‌റ്റോ & ചോദ്യോത്തരം.',
        },
      },
    },
    title: 'P A F M S',
    subtitle: 'പങ്കാളിത്ത അക്കൗണ്ടിംഗും സാമ്പത്തിക മാനേജ്‌മെന്റും',
    backToPortal: 'മത്ജർ ഹബ്',
    demoBanner: 'സാമ്പിൾ വർക്ക്‌സ്‌പേസ് പ്രിവ്യൂ ആണ് കാണുന്നത്. Firestore-ൽ സുരക്ഷിതമായി സേവ് ചെയ്യാൻ Google ഉപയോഗിച്ച് സൈൻ ഇൻ ചെയ്യുക.',
    signInToSave: 'Google സൈൻ ഇൻ',
    loadSampleBtn: 'സാമ്പിൾ ബിസിനസ്സ് ലോഡ് ചെയ്യുക',
    createBusinessBtn: 'പുതിയ ബിസിനസ്സ്',
    tabs: {
      dashboard: 'ഡാഷ്‌ബോർഡ്',
      businesses: 'ബിസിനസ്സുകൾ',
      partners: 'പങ്കാളികൾ',
      vouchers: 'വരുമാനം / ചെലവ് & ജേർണൽ',
      accounts: 'ചാർട്ട് ഓഫ് അക്കൗണ്ട്സ്',
      ledger: 'ലെഡ്ജർ & കാഷ്/ബാങ്ക്',
      profitLoss: 'ലാഭനഷ്ട വിഭജനം',
      settlements: 'സെറ്റിൽമെന്റുകൾ',
      reports: 'സാമ്പത്തിക റിപ്പോർട്ടുകൾ',
      audit: 'ഓഡിറ്റ് ലോഗ്',
    },
    kpi: {
      totalCapital: 'ആകെ മൂലധനം',
      totalIncome: 'ആകെ വരുമാനം',
      totalExpenses: 'ആകെ ചെലവുകൾ',
      netProfit: 'അറ്റാദായം',
      netLoss: 'അറ്റനഷ്ടം',
      availableCash: 'ലഭ്യമായ കാഷ്',
      bankBalance: 'ബാങ്ക് ബാലൻസ്',
      partnerInvestments: 'പങ്കാളി നിക്ഷേപങ്ങൾ',
      receivables: 'ലഭിക്കാനുള്ള തുക',
      payables: 'നൽകാനുള്ള തുക',
    },
    common: {
      date: 'തീയതി',
      amount: 'തുക',
      description: 'വിവരണം',
      reference: 'റഫറൻസ്',
      debit: 'ഡെബിറ്റ്',
      credit: 'ക്രെഡിറ്റ്',
      balance: 'ബാലൻസ്',
      total: 'ആകെ',
      status: 'നില',
      balanced: 'സന്തുലിതം',
      unbalanced: 'അസന്തുലിതം',
      save: 'സേവ് ചെയ്യുക',
      cancel: 'റദ്ദാക്കുക',
      print: 'പ്രിന്റ്',
      exportPdf: 'PDF എക്സ്പോർട്ട്',
      exportExcel: 'Excel എക്സ്പോർട്ട്',
      noData: 'രേഖകൾ ലഭ്യമല്ല.',
      reverse: 'റിവേഴ്സ് എൻട്രി',
      currency: 'കറൻസി',
      search: 'തിരയുക',
      role: 'റോൾ',
    },
    rulesNote: 'ഡബിൾ-എൻട്രി നിയമങ്ങൾ കർശനമാണ്: മൂലധനം വരുമാനമായി ചേർക്കില്ല, പിൻവലിക്കലുകൾ ചെലവായി കണക്കാക്കില്ല, അന്തിമമാക്കിയ എൻട്രികൾ സ്ഥിരമായി നീക്കം ചെയ്യാനാവില്ല.',
  },
};

export interface SimplePafmsDict {
  pageTitle: string;
  pageSubtitle: string;
  backToHub: string;
  addCompany: string;
  companyName: string;
  partnershipType: string;
  musharakah: string;
  musharakahSub: string;
  mudarabah: string;
  mudarabahSub: string;
  musharakahRule: string;
  mudarabahRule: string;
  totalCapital: string;
  totalProfit: string;
  totalLoss: string;
  netProfit: string;
  netLoss: string;
  partnersTitle: string;
  addPartner: string;
  editPartner: string;
  partnerName: string;
  role: string;
  activePartner: string;
  capitalProvider: string;
  mudarib: string;
  invested: string;
  capitalShare: string;
  profitShare: string;
  lossShare: string;
  profitEarned: string;
  lossShared: string;
  currentBalance: string;
  matchCapital: string;
  ratioWarning: string;
  recordTitle: string;
  profit: string;
  loss: string;
  amount: string;
  date: string;
  note: string;
  notePlaceholder: string;
  sharePreview: string;
  saveProfit: string;
  saveLoss: string;
  historyTitle: string;
  noCompanies: string;
  noPartners: string;
  noRecords: string;
  save: string;
  cancel: string;
  edit: string;
  undo: string;
  reversed: string;
  pdf: string;
  excel: string;
  print: string;
  demoNotice: string;
  signIn: string;
  signOut: string;
  loadSample: string;
  currency: string;
  partnersCount: string;
  noMudarabahLoss: string;
  yourCompanies: string;
  selectCompanyHint: string;
  allCompanies: string;
  openCompany: string;
  deleteCompany: string;
  deleteConfirmTitle: string;
  deleteConfirmDesc: string;
  deleting: string;
  companyDeleted: string;
}

export const simplePafmsI18n: Record<Language, SimplePafmsDict> = {
  en: {
    pageTitle: 'Partnership Accounts',
    pageSubtitle: 'Simple halal profit & loss tracking for your companies',
    backToHub: 'MATJAR Hub',
    addCompany: 'Add Company',
    companyName: 'Company Name',
    partnershipType: 'Partnership Type',
    musharakah: 'Musharakah',
    musharakahSub: 'Joint capital — profit agreed, loss by investment',
    mudarabah: 'Mudarabah',
    mudarabahSub: 'Capital + work — loss only by investor',
    musharakahRule: 'Halal Musharakah Rule: Profit follows the agreed ratio. Financial loss is always shared strictly according to each partner’s investment percentage.',
    mudarabahRule: 'Halal Mudarabah Rule: Profit follows the agreed ratio. Financial loss is borne only by the capital provider(s); the working partner (Mudarib) loses only effort.',
    totalCapital: 'Total Investment',
    totalProfit: 'Total Profit',
    totalLoss: 'Total Loss',
    netProfit: 'Net Profit',
    netLoss: 'Net Loss',
    partnersTitle: 'Partners & Investments',
    addPartner: 'Add Partner',
    editPartner: 'Edit Partner',
    partnerName: 'Partner Name',
    role: 'Role',
    activePartner: 'Partner',
    capitalProvider: 'Investor (Rabb al-Mal)',
    mudarib: 'Worker (Mudarib)',
    invested: 'Invested',
    capitalShare: 'Capital %',
    profitShare: 'Profit %',
    lossShare: 'Loss %',
    profitEarned: 'Profit Earned',
    lossShared: 'Loss Shared',
    currentBalance: 'Balance',
    matchCapital: 'Match Capital %',
    ratioWarning: 'Profit shares should total 100%',
    recordTitle: 'Add Profit or Loss',
    profit: 'Profit',
    loss: 'Loss',
    amount: 'Amount',
    date: 'Date',
    note: 'Note',
    notePlaceholder: 'e.g. January sales profit or damaged stock loss',
    sharePreview: 'Partner Share Preview',
    saveProfit: 'Save Profit',
    saveLoss: 'Save Loss',
    historyTitle: 'Profit & Loss History',
    noCompanies: 'No companies added yet. Create your first company or load the sample.',
    noPartners: 'Add partners and their investments to calculate shares automatically.',
    noRecords: 'No profit or loss entries recorded yet.',
    save: 'Save',
    cancel: 'Cancel',
    edit: 'Edit',
    undo: 'Undo',
    reversed: 'Undone',
    pdf: 'PDF',
    excel: 'Excel',
    print: 'Print',
    demoNotice: 'Saved locally on this device. Sign in with Google to save securely to the cloud.',
    signIn: 'Sign In',
    signOut: 'Sign Out',
    loadSample: 'Load Sample',
    currency: 'Currency',
    partnersCount: 'Partners',
    noMudarabahLoss: 'Loss borne by investor(s)',
    yourCompanies: 'Your Companies',
    selectCompanyHint: 'Tap a company box to view partners, investments, and profit & loss details.',
    allCompanies: 'All Companies',
    openCompany: 'Open Details',
    deleteCompany: 'Delete Company',
    deleteConfirmTitle: 'Delete this company?',
    deleteConfirmDesc: 'This will remove the company from your list. Are you sure you want to continue?',
    deleting: 'Deleting...',
    companyDeleted: 'Company deleted.',
  },
  ar: {
    pageTitle: 'حسابات الشراكة',
    pageSubtitle: 'تتبع بسيط وحلال للأرباح والخسائر لشركاتك',
    backToHub: 'بوابة متجر',
    addCompany: 'إضافة شركة',
    companyName: 'اسم الشركة',
    partnershipType: 'نوع الشراكة',
    musharakah: 'مشاركة',
    musharakahSub: 'رأس مال مشترك — الربح بالاتفاق والخسارة بنسبة المال',
    mudarabah: 'مضاربة',
    mudarabahSub: 'مال وعمل — الخسارة المالية على رب المال فقط',
    musharakahRule: 'قاعدة المشاركة الشرعية: الربح على ما اتفق عليه الشركاء، أما الخسارة المالية فتُوزّع حتماً بنسبة حصة كل شريك في رأس المال.',
    mudarabahRule: 'قاعدة المضاربة الشرعية: الربح على ما اتفق عليه، أما الخسارة المالية فيتحملها رب المال وحده، ويخسر المضارب جهده فقط.',
    totalCapital: 'إجمالي رأس المال',
    totalProfit: 'إجمالي الربح',
    totalLoss: 'إجمالي الخسارة',
    netProfit: 'صافي الربح',
    netLoss: 'صافي الخسارة',
    partnersTitle: 'الشركاء ورأس المال',
    addPartner: 'إضافة شريك',
    editPartner: 'تعديل شريك',
    partnerName: 'اسم الشريك',
    role: 'الدور',
    activePartner: 'شريك',
    capitalProvider: 'رب المال',
    mudarib: 'مضارب (عامل)',
    invested: 'المبلغ المستثمر',
    capitalShare: 'نسبة المال',
    profitShare: 'نسبة الربح',
    lossShare: 'نسبة الخسارة',
    profitEarned: 'الربح المكتسب',
    lossShared: 'حصة الخسارة',
    currentBalance: 'الرصيد الحالي',
    matchCapital: 'مطابقة نسبة المال',
    ratioWarning: 'يجب أن يكون مجموع نسب الربح 100%',
    recordTitle: 'تسجيل ربح أو خسارة',
    profit: 'ربح',
    loss: 'خسارة',
    amount: 'المبلغ',
    date: 'التاريخ',
    note: 'ملاحظة',
    notePlaceholder: 'مثال: ربح مبيعات يناير أو خسارة بضاعة',
    sharePreview: 'معاينة توزيع الحصص',
    saveProfit: 'حفظ الربح',
    saveLoss: 'حفظ الخسارة',
    historyTitle: 'سجل الأرباح والخسائر',
    noCompanies: 'لا توجد شركات بعد. أضف شركتك الأولى أو حمّل النموذج.',
    noPartners: 'أضف الشركاء ومبالغ استثمارهم ليتم الحساب تلقائياً.',
    noRecords: 'لا توجد سجلات أرباح أو خسائر بعد.',
    save: 'حفظ',
    cancel: 'إلغاء',
    edit: 'تعديل',
    undo: 'تراجع',
    reversed: 'ملغى',
    pdf: 'PDF',
    excel: 'Excel',
    print: 'طباعة',
    demoNotice: 'محفوظ محلياً على هذا الجهاز. سجّل الدخول بحساب Google للحفظ السحابي الآمن.',
    signIn: 'تسجيل الدخول',
    signOut: 'خروج',
    loadSample: 'تحميل نموذج',
    currency: 'العملة',
    partnersCount: 'شركاء',
    noMudarabahLoss: 'الخسارة على رب المال فقط',
    yourCompanies: 'شركاتك',
    selectCompanyHint: 'اضغط على بطاقة الشركة لعرض الشركاء والاستثمارات وتفاصيل الأرباح والخسائر.',
    allCompanies: 'جميع الشركات',
    openCompany: 'عرض التفاصيل',
    deleteCompany: 'حذف الشركة',
    deleteConfirmTitle: 'هل تريد حذف هذه الشركة؟',
    deleteConfirmDesc: 'سيتم إزالة هذه الشركة من قائمتك. هل أنت متأكد من المتابعة؟',
    deleting: 'جارٍ الحذف...',
    companyDeleted: 'تم حذف الشركة.',
  },
  ml: {
    pageTitle: 'പങ്കാളിത്ത കണക്കുകൾ',
    pageSubtitle: 'കമ്പനികളുടെ ഹലാൽ ലാഭനഷ്ട വിഭജനം ലളിതമായി കൈകാര്യം ചെയ്യാം',
    backToHub: 'മത്ജർ ഹബ്',
    addCompany: 'കമ്പനി ചേർക്കുക',
    companyName: 'കമ്പനിയുടെ പേര്',
    partnershipType: 'പങ്കാളിത്ത രീതി',
    musharakah: 'മുശാറക്ക',
    musharakahSub: 'പങ്കാളികളുടെ മൂലധനം — ലാഭം കരാർ പ്രകാരം, നഷ്ടം മൂലധന അനുപാതത്തിൽ',
    mudarabah: 'മുളാറബ',
    mudarabahSub: 'മൂലധനവും അധ്വാനവും — നഷ്ടം മൂലധനദാതാവിന് മാത്രം',
    musharakahRule: 'ഹലാൽ മുശാറക്ക നിയമം: ലാഭം കരാറിലുള്ള ശതമാനമനുസരിച്ചും, സാമ്പത്തിക നഷ്ടം ഓരോ പങ്കാളിയും നിക്ഷേപിച്ച തുകയുടെ അനുപാതത്തിലും മാത്രമായിരിക്കും.',
    mudarabahRule: 'ഹലാൽ മുളാറബ നിയമം: ലാഭം കരാറിലുള്ള ശതമാനമനുസരിച്ചായിരിക്കും. സാമ്പത്തിക നഷ്ടം മൂലധനം നൽകിയവർക്ക് മാത്രം ബാധകമാണ്.',
    totalCapital: 'ആകെ നിക്ഷേപം',
    totalProfit: 'ആകെ ലാഭം',
    totalLoss: 'ആകെ നഷ്ടം',
    netProfit: 'അറ്റാദായം',
    netLoss: 'അറ്റനഷ്ടം',
    partnersTitle: 'പങ്കാളികളും നിക്ഷേപവും',
    addPartner: 'പങ്കാളിയെ ചേർക്കുക',
    editPartner: 'വിവരം മാറ്റുക',
    partnerName: 'പങ്കാളിയുടെ പേര്',
    role: 'റോൾ',
    activePartner: 'പങ്കാളി',
    capitalProvider: 'മൂലധനദാതാവ്',
    mudarib: 'മുളാരിബ് (ജോലി)',
    invested: 'നിക്ഷേപിച്ച തുക',
    capitalShare: 'മൂലധന %',
    profitShare: 'ലാഭ %',
    lossShare: 'നഷ്ട %',
    profitEarned: 'ലഭിച്ച ലാഭം',
    lossShared: 'നഷ്ടവിഹിതം',
    currentBalance: 'നിലവിലെ ബാലൻസ്',
    matchCapital: 'മൂലധന % ആക്കുക',
    ratioWarning: 'ലാഭ ശതമാനങ്ങളുടെ ആകെത്തുക 100% ആകണം',
    recordTitle: 'ലാഭം / നഷ്ടം ചേർക്കുക',
    profit: 'ലാഭം',
    loss: 'നഷ്ടം',
    amount: 'തുക',
    date: 'തീയതി',
    note: 'കുറിപ്പ്',
    notePlaceholder: 'ഉദാ: ജനുവരി വിൽപ്പന ലാഭം',
    sharePreview: 'ഓരോരുത്തരുടെയും വിഹിതം',
    saveProfit: 'ലാഭം സേവ് ചെയ്യുക',
    saveLoss: 'നഷ്ടം സേവ് ചെയ്യുക',
    historyTitle: 'ലാഭനഷ്ട ചരിത്രം',
    noCompanies: 'കമ്പനികൾ ഒന്നും ചേർത്തിട്ടില്ല. ആദ്യത്തെ കമ്പനി ചേർക്കാം അല്ലെങ്കിൽ സാമ്പിൾ ലോഡ് ചെയ്യാം.',
    noPartners: 'വിഹിതം കണക്കാക്കാൻ പങ്കാളികളെയും അവരുടെ നിക്ഷേപത്തുകയും ചേർക്കുക.',
    noRecords: 'ഇതുവരെ ലാഭനഷ്ട വിവരങ്ങൾ ചേർത്തിട്ടില്ല.',
    save: 'സേവ് ചെയ്യുക',
    cancel: 'റദ്ദാക്കുക',
    edit: 'തിരുത്തുക',
    undo: 'റദ്ദാക്കുക',
    reversed: 'റദ്ദാക്കിയത്',
    pdf: 'PDF',
    excel: 'Excel',
    print: 'പ്രിന്റ്',
    demoNotice: 'ഈ ഉപകരണത്തിൽ സേവ് ചെയ്തിരിക്കുന്നു. ക്ലൗഡിൽ സുരക്ഷിതമായി സൂക്ഷിക്കാൻ Google സൈൻ ഇൻ ചെയ്യുക.',
    signIn: 'സൈൻ ഇൻ',
    signOut: 'സൈൻ ഔട്ട്',
    loadSample: 'സാമ്പിൾ',
    currency: 'കറൻസി',
    partnersCount: 'പങ്കാളികൾ',
    noMudarabahLoss: 'നഷ്ടം മൂലധനദാതാവിന് മാത്രം',
    yourCompanies: 'നിങ്ങളുടെ കമ്പനികൾ',
    selectCompanyHint: 'പങ്കാളികൾ, നിക്ഷേപം, ലാഭനഷ്ട കണക്കുകൾ എന്നിവ കാണാൻ കമ്പനി ബോക്സിൽ ക്ലിക്ക് ചെയ്യുക.',
    allCompanies: 'എല്ലാ കമ്പനികളും',
    openCompany: 'വിശദാംശങ്ങൾ കാണുക',
    deleteCompany: 'കമ്പനി ഡിലീറ്റ് ചെയ്യുക',
    deleteConfirmTitle: 'ഈ കമ്പനി ഡിലീറ്റ് ചെയ്യണോ?',
    deleteConfirmDesc: 'ഈ കമ്പനി നിങ്ങളുടെ ലിസ്റ്റിൽ നിന്ന് നീക്കം ചെയ്യപ്പെടും. തുടരണോ?',
    deleting: 'നീക്കം ചെയ്യുന്നു...',
    companyDeleted: 'കമ്പനി ഡിലീറ്റ് ചെയ്തു.',
  },
};
