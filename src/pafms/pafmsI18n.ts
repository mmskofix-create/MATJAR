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
          desc: 'Partnership Accounting & Financial Management System with double-entry ledger, P&L, settlements, and reports.',
        },
        s3: {
          title: 'Section 03',
          desc: 'Reserved for an upcoming MATJAR module. Confirmation pending.',
        },
        s4: {
          title: 'Section 04',
          desc: 'Reserved for an upcoming MATJAR module. Confirmation pending.',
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
          desc: 'نظام محاسبة الشراكات والإدارة المالية بالقيد المزدوج، وتوزيع الأرباح والتسويات والتقارير.',
        },
        s3: {
          title: 'القسم 03',
          desc: 'مخصص لوحدة قادمة ضمن منصة متجر. قيد الإعداد.',
        },
        s4: {
          title: 'القسم 04',
          desc: 'مخصص لوحدة قادمة ضمن منصة متجر. قيد الإعداد.',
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
          desc: 'ഡബിൾ-എൻട്രി ലെഡ്ജർ, ലാഭനഷ്ട വിഭജനം, പങ്കാളി സെറ്റിൽമെന്റുകൾ, PDF/Excel റിപ്പോർട്ടുകൾ.',
        },
        s3: {
          title: 'സെക്ഷൻ 03',
          desc: 'വരാനിരിക്കുന്ന മത്ജർ വിഭാഗം. സ്ഥിരീകരിച്ചിട്ടില്ല.',
        },
        s4: {
          title: 'സെക്ഷൻ 04',
          desc: 'വരാനിരിക്കുന്ന മത്ജർ വിഭാഗം. സ്ഥിരീകരിച്ചിട്ടില്ല.',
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
