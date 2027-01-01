import type { Language } from '../types/matjar';

export type GuideCategory = 'all' | 'debt' | 'investment' | 'modern' | 'pending';

export interface GuideTopic {
  id: string;
  category: Exclude<GuideCategory, 'all' | 'pending'>;
  pendingReview: boolean;
  title: string;
  subtitle: string;
  whatIsIt: string;
  ruling: string;
  evidence: string;
  differences: string;
  alternatives: string;
}

export interface HalalGuideDict {
  pageTitle: string;
  brandSub: string;
  backToHub: string;
  signIn: string;
  banner: string;
  searchPlaceholder: string;
  categories: { id: GuideCategory; label: string }[];
  pendingBadge: string;
  consensusBadge: string;
  emptyTopics: string;
  labels: {
    whatIsIt: string;
    ruling: string;
    evidence: string;
    differences: string;
    alternatives: string;
  };
  qaSection: {
    title: string;
    subtitle: string;
    empty: string;
    fatwaTag: string;
    noteTag: string;
    reviewedBy: string;
  };
  askSection: {
    title: string;
    subtitle: string;
    signInPrompt: string;
    signInBtn: string;
    nameLabel: string;
    titleLabel: string;
    titlePlaceholder: string;
    detailsLabel: string;
    detailsPlaceholder: string;
    submitBtn: string;
    submittingBtn: string;
    needSignInErr: string;
    shortErr: string;
    successMsg: string;
    failMsg: string;
  };
  topics: GuideTopic[];
}

export const halalGuideI18n: Record<Language, HalalGuideDict> = {
  en: {
    pageTitle: 'Halal/Haram Guide & Q&A',
    brandSub: 'Islamic Kachavadam',
    backToHub: 'MATJAR Hub',
    signIn: 'Sign In',
    banner:
      'Information here is for initial education only. Unverified contemporary details and references are clearly marked "Pending scholar review". Always consult a qualified scholar for final rulings.',
    searchPlaceholder: 'Search topics... (e.g. riba, EMI, shares, crypto)',
    categories: [
      { id: 'all', label: 'All' },
      { id: 'debt', label: 'Debt & Interest' },
      { id: 'investment', label: 'Investment' },
      { id: 'modern', label: 'Modern Trade' },
      { id: 'pending', label: 'Pending Review' },
    ],
    pendingBadge: 'Pending scholar review',
    consensusBadge: 'Consensus ruling',
    emptyTopics: 'No topics matched your search.',
    labels: {
      whatIsIt: 'What it is',
      ruling: 'Ruling',
      evidence: 'Evidence & references',
      differences: 'Differences of scholarly opinion',
      alternatives: 'Halal alternatives',
    },
    qaSection: {
      title: 'Scholar-Approved Q&A',
      subtitle: 'Answers are published here only after a scholar reviews and approves them.',
      empty: 'No published answers yet. You can submit a new question below.',
      fatwaTag: 'Reviewed Fatwa',
      noteTag: 'Educational Note',
      reviewedBy: 'Reviewed by:',
    },
    askSection: {
      title: 'Ask a Scholar',
      subtitle:
        'Questions are not published automatically — answers appear only after scholar approval.',
      signInPrompt: 'Please sign in with Google to submit a question securely.',
      signInBtn: 'Sign In with Google',
      nameLabel: 'Your Name',
      titleLabel: 'Question Title *',
      titlePlaceholder: 'e.g. Advance payment rules in online trade',
      detailsLabel: 'Question Details *',
      detailsPlaceholder: 'Describe your business situation clearly...',
      submitBtn: 'Submit Question',
      submittingBtn: 'Submitting...',
      needSignInErr: 'Please sign in with Google before submitting a question.',
      shortErr: 'Please enter a clear title and detailed question.',
      successMsg:
        'Your question has been received. It will only be published after scholar review and approval.',
      failMsg: 'Could not submit your question. Please try again.',
    },
    topics: [
      {
        id: 'riba',
        category: 'debt',
        pendingReview: false,
        title: 'Riba (Interest / Usury)',
        subtitle: 'Extra amount charged on loans or unequal exchanges',
        whatIsIt:
          'Riba primarily refers to extra interest stipulated on a loan in return for time (Riba al-Nasee’ah), as well as unequal exchanges of certain ribawi commodities.',
        ruling:
          'Strictly Haram (prohibited). Giving, taking, recording, or witnessing interest-bearing contracts is forbidden.',
        evidence:
          'Quran 2:275 (trade is permitted and riba is forbidden) and Quran 2:278–279. Prohibition of recording/witnessing is cited in Sahih Muslim — exact hadith numbering pending scholar review.',
        differences:
          'There is unanimous consensus that clear interest is Haram. Scholars differ only on specific modern banking fees and service-charge classifications.',
        alternatives:
          'Musharakah (joint partnership), Mudarabah, Qard Hasan (interest-free loan), and genuine Murabaha trade meeting Shariah conditions.',
      },
      {
        id: 'insurance',
        category: 'debt',
        pendingReview: true,
        title: 'Insurance',
        subtitle: 'Commercial insurance and Takaful',
        whatIsIt:
          'A contract where premiums are paid to transfer financial risk of uncertain future events.',
        ruling:
          'Many scholarly councils deem conventional commercial insurance impermissible due to riba and excessive uncertainty (gharar). Legally mandatory third-party motor insurance is often treated under necessity (darurah). Detailed ruling: pending scholar review.',
        evidence:
          'Evaluated under general Quranic prohibitions against riba and gambling (maysir). Specific fatwa citations are pending scholar review.',
        differences:
          'While majority scholars prohibit conventional commercial insurance, many councils permit cooperative mutual insurance (Takaful) structured without interest.',
        alternatives:
          'Islamic Takaful (mutual cooperative protection) and personal or community emergency reserve funds.',
      },
      {
        id: 'emi',
        category: 'debt',
        pendingReview: true,
        title: 'EMI / Installment Sales',
        subtitle: 'Paying for goods over monthly installments',
        whatIsIt:
          'Purchasing items via monthly payments. There is a major difference between an interest-bearing bank loan EMI and a direct installment sale from the seller.',
        ruling:
          'Interest-bearing bank loan EMIs or contracts with late-payment interest penalties are impermissible. Direct seller installment sales with a fixed price and no interest/penalty can be permissible if conditions are met. Specific contract ruling: pending scholar review.',
        evidence:
          'Quran 2:282 notes documenting debt transactions. Rulings on modern “No-Cost EMI” fees and third-party financing are pending scholar review.',
        differences:
          'Majority scholars permit genuine deferred-payment sales with one fixed agreed price and no late interest. Scholars differ on third-party bank/NBFC “No-Cost EMI” structures.',
        alternatives:
          'Saving to buy outright, direct seller installment sales without interest or late penalties, or Qard Hasan.',
      },
      {
        id: 'share-market',
        category: 'investment',
        pendingReview: true,
        title: 'Share Market (Stocks)',
        subtitle: 'Buying and selling ownership stakes in companies',
        whatIsIt:
          'Purchasing partial ownership shares in a business to participate in its real growth and profits.',
        ruling:
          'Investing in businesses whose core activities are halal and free from prohibited financing is permissible. Shares in alcohol, conventional banking, or gambling are prohibited. Screening thresholds: pending scholar review.',
        evidence:
          'Based on general Islamic partnership (Musharakah) principles. Specific contemporary screening ratios are pending scholar review.',
        differences:
          'Some Shariah boards allow minor interest-debt tolerance within strict screening thresholds, while other scholars require zero interest contamination. Day trading and derivatives also carry differing opinions.',
        alternatives:
          'Shariah-screened long-term equities, direct Musharakah/Mudarabah businesses, and compliant real-asset investments.',
      },
      {
        id: 'crypto',
        category: 'modern',
        pendingReview: true,
        title: 'Cryptocurrency',
        subtitle: 'Digital currencies and blockchain assets',
        whatIsIt:
          'Decentralized digital assets operating on blockchain networks (such as Bitcoin and tokens).',
        ruling:
          'No unanimous ruling exists yet. Pending scholar review.',
        evidence:
          'There is no direct Quranic verse or hadith mentioning crypto. Contemporary scholars evaluate it using principles of recognized wealth (maliyyah), uncertainty (gharar), gambling (maysir), and regulation. Detailed ruling: pending scholar review.',
        differences:
          'Some scholars prohibit crypto due to volatility, speculation, and lack of sovereign backing; others permit holding utility-backed, halal-use assets long term under strict conditions. Futures and leverage trading are widely cautioned against.',
        alternatives:
          'Real goods/service businesses, compliant gold or property assets, and halal business partnerships.',
      },
      {
        id: 'dropshipping',
        category: 'modern',
        pendingReview: true,
        title: 'Dropshipping',
        subtitle: 'Selling online without holding stock',
        whatIsIt:
          'An online model where the seller receives an order and instructs a supplier to ship directly to the customer without stocking the item.',
        ruling:
          'Selling goods as your own without owning/possessing them is generally prohibited. Structuring it as agency (Wakalah) or Salam may be permissible if conditions are met. Model-specific ruling: pending scholar review.',
        evidence:
          'Hadith prohibiting selling what one does not possess are recorded in canonical collections (e.g. Sunan Abi Dawud, Tirmidhi) — exact numbering and modern application pending scholar review.',
        differences:
          'Many scholars prohibit conventional dropshipping for lack of ownership/possession; others permit it when properly structured via disclosed commission agency (Wakalah) or supplier-authorized Salam.',
        alternatives:
          'Buying and holding inventory before selling, transparent Wakalah (agent commission) agreements, or compliant Salam contracts.',
      },
    ],
  },
  ar: {
    pageTitle: 'دليل الحلال والحرام والأسئلة',
    brandSub: 'التجارة الإسلامية',
    backToHub: 'بوابة متجر',
    signIn: 'تسجيل الدخول',
    banner:
      'المعلومات هنا للتوعية المبدئية فقط. التفاصيل والمسائل المعاصرة غير المحققة موضّحة بعبارة "بانتظار مراجعة العلماء". استشر عالماً مؤهلاً للحكم النهائي.',
    searchPlaceholder: 'ابحث عن موضوع... (مثال: الربا، التأمين، الأسهم، العملات الرقمية)',
    categories: [
      { id: 'all', label: 'الكل' },
      { id: 'debt', label: 'الديون والربا' },
      { id: 'investment', label: 'الاستثمار' },
      { id: 'modern', label: 'التجارة الحديثة' },
      { id: 'pending', label: 'بانتظار المراجعة' },
    ],
    pendingBadge: 'بانتظار مراجعة العلماء',
    consensusBadge: 'حكم متفق عليه',
    emptyTopics: 'لم يتم العثور على مواضيع مطابقة لبحثك.',
    labels: {
      whatIsIt: 'ما هو؟',
      ruling: 'الحكم الشرعي',
      evidence: 'الأدلة والمراجع',
      differences: 'اختلاف آراء العلماء',
      alternatives: 'البدائل الحلال',
    },
    qaSection: {
      title: 'الأسئلة المعتمدة من العلماء',
      subtitle: 'لا تُنشر الإجابات هنا إلا بعد مراجعتها واعتمادها من عالم شرعي.',
      empty: 'لا توجد إجابات منشورة بعد. يمكنك إرسال سؤال جديد أدناه.',
      fatwaTag: 'فتوى مراجَعة',
      noteTag: 'ملاحظة تعليمية',
      reviewedBy: 'مراجعة:',
    },
    askSection: {
      title: 'اسأل عالماً',
      subtitle: 'لا تُنشر الأسئلة تلقائياً — تظهر الإجابات فقط بعد اعتماد العالم.',
      signInPrompt: 'يرجى تسجيل الدخول بحساب Google لإرسال سؤالك بأمان.',
      signInBtn: 'الدخول بحساب Google',
      nameLabel: 'الاسم',
      titleLabel: 'عنوان السؤال *',
      titlePlaceholder: 'مثال: حكم الدفعة المقدمة في البيع الإلكتروني',
      detailsLabel: 'تفاصيل السؤال *',
      detailsPlaceholder: 'اشرح وضعك التجاري بوضوح...',
      submitBtn: 'إرسال السؤال',
      submittingBtn: 'جارٍ الإرسال...',
      needSignInErr: 'يرجى تسجيل الدخول بحساب Google قبل إرسال السؤال.',
      shortErr: 'يرجى كتابة عنوان واضح وتفاصيل كافية للسؤال.',
      successMsg: 'تم استلام سؤالك بنجاح. لن يُنشر إلا بعد مراجعة العالم واعتماده.',
      failMsg: 'تعذّر إرسال السؤال. يرجى المحاولة مرة أخرى.',
    },
    topics: [
      {
        id: 'riba',
        category: 'debt',
        pendingReview: false,
        title: 'الربا (الفائدة)',
        subtitle: 'الزيادة المشروطة على القرض أو التبادل غير المتكافئ',
        whatIsIt:
          'الربا يعني الزيادة المشروطة في القرض مقابل الأجل (ربا النسيئة)، كما يشمل بعض صور المبادلات غير المتكافئة.',
        ruling:
          'حرام باتفاق العلماء. يُحرّم أخذ الربا وإعطاؤه وكتابته والشهادة عليه.',
        evidence:
          'القرآن 2:275 (إباحة البيع وتحريم الربا) والقرآن 2:278–279. ورد النهي عن الكتابة والشهادة في صحيح مسلم — رقم الحديث الدقيق بانتظار مراجعة العلماء.',
        differences:
          'لا خلاف في حرمة الفائدة الربوية الصريحة، وإنما يختلف العلماء في تكييف بعض الرسوم المصرفية المعاصرة.',
        alternatives:
          'المشاركة، والمضاربة، والقرض الحسن، والمرابحة الحقيقية المستوفية للشروط الشرعية.',
      },
      {
        id: 'insurance',
        category: 'debt',
        pendingReview: true,
        title: 'التأمين',
        subtitle: 'التأمين التجاري والتكافل الإسلامي',
        whatIsIt:
          'عقد يُدفع بموجبه قسط مالي لتحويل مخاطر الخسائر المستقبلية غير المؤكدة.',
        ruling:
          'تمنع العديد من المجامع الفقهية التأمين التجاري التقليدي لاشتماله على الغرر والربا، مع مراعاة الضرورة في التأمين الإلزامي كالمركبات. الحكم التفصيلي: بانتظار مراجعة العلماء.',
        evidence:
          'يُقاس على النصوص العامة في تحريم الربا والميسر والغرر. مراجع الفتاوى الخاصة بانتظار مراجعة العلماء.',
        differences:
          'بينما يُحرّم جمهور العلماء التأمين التجاري، تجيز مجامع متعددة التأمين التعاوني (التكافل) المنضبط شرعاً.',
        alternatives:
          'التكافل الإسلامي وصناديق الطوارئ والتعاون الأسري أو المجتمعي.',
      },
      {
        id: 'emi',
        category: 'debt',
        pendingReview: true,
        title: 'التقسيط (EMI)',
        subtitle: 'شراء السلع بدفعات شهرية',
        whatIsIt:
          'شراء المنتجات عبر أقساط شهرية. ويوجد فرق جوهري بين قرض البنك الربوي والبيع المباشر بالتقسيط من البائع.',
        ruling:
          'الأقساط المرتبطة بقرض ربوي أو غرامة تأخير ربوية غير جائزة. أما البيع المباشر بالتقسيط بسعر معلوم ودون فائدة أو غرامة تأخير فيجوز بشروط. تكييف العقود الخاصة: بانتظار مراجعة العلماء.',
        evidence:
          'أشار القرآن 2:282 إلى توثيق المداينات. تفاصيل عقود "EMI بدون فائدة" بانتظار مراجعة العلماء.',
        differences:
          'يجيز الجمهور البيع المؤجل المباشر بسعر واحد محدد عند العقد، بينما يختلف العلماء حول صيغ التمويل البنكي المسماة "No-Cost EMI".',
        alternatives:
          'الادخار للشراء نقداً، أو البيع المباشر بالتقسيط دون فائدة تأخير، أو القرض الحسن.',
      },
      {
        id: 'share-market',
        category: 'investment',
        pendingReview: true,
        title: 'سوق الأسهم',
        subtitle: 'شراء وبيع حصص ملكية في الشركات',
        whatIsIt:
          'شراء حصة من ملكية شركة حقيقية للمشاركة في نموها وأرباحها.',
        ruling:
          'الاستثمار في شركات نشاطها حلال وخالٍ من التمويل المحرم جائز، وتُحرّم أسهم الخمور والبنوك الربوية والقمار. ضوابط الفرز الدقيق: بانتظار مراجعة العلماء.',
        evidence:
          'يرتكز على أصل المشاركة في الفقه الإسلامي. النسب المعاصرة لفرز الأسهم بانتظار مراجعة العلماء.',
        differences:
          'تجيز بعض الهيئات الشرعية نسباً يسيرة من الديون وفق معايير تطهير دقيقة، بينما يشترط علماء آخرون خلو الشركة تماماً من الفائدة.',
        alternatives:
          'الأسهم المجازة شرعياً للاستثمار طويل الأجل، والمشاركة/المضاربة المباشرة، والأصول الحقيقية.',
      },
      {
        id: 'crypto',
        category: 'modern',
        pendingReview: true,
        title: 'العملات الرقمية (Crypto)',
        subtitle: 'الأصول الرقمية القائمة على البلوكشين',
        whatIsIt:
          'أصول رقمية لامركزية تعمل على شبكات البلوكشين مثل البيتكوين وغيرها.',
        ruling:
          'لا يوجد حكم إجماعي عليها بعد. بانتظار مراجعة العلماء.',
        evidence:
          'لا يوجد نص مباشر عنها في القرآن أو السنة، وتُدرس وفق أصول المالية والغرر والميسر والتنظيم. الحكم المفصّل: بانتظار مراجعة العلماء.',
        differences:
          'يحرّمها بعض العلماء للتقلب العالي والمضاربة، بينما يجيز آخرون اقتناء الأصول ذات المنفعة الحقيقية بشروط، مع التحذير العام من العقود الآجلة والرافعة المالية.',
        alternatives:
          'التجارة الحقيقية، والأصول العينية كالذهب والعقار، والشراكات الحلال.',
      },
      {
        id: 'dropshipping',
        category: 'modern',
        pendingReview: true,
        title: 'الدروب شيبينغ (Dropshipping)',
        subtitle: 'البيع عبر الإنترنت دون تملّك مخزون',
        whatIsIt:
          'نموذج تجاري يستلم فيه البائع الطلب ثم يُرسله المورّد مباشرةً للعميل دون تخزين مسبق.',
        ruling:
          'بيع ما لا يملكه البائع على أنه مِلكه غير جائز أصلاً، وقد يجوز إن نُظّم كوكالة بعمولة (وكالة) أو سلم مستوفٍ للشروط. حكم كل نموذج: بانتظار مراجعة العلماء.',
        evidence:
          'ورد النهي عن بيع ما ليس عند الإنسان في سنن أبي داود والترمذي — رقم الحديث وتنزيله المعاصر بانتظار مراجعة العلماء.',
        differences:
          'يمنعه كثير من العلماء لعدم الملك والقبض، بينما يجيزه آخرون إذا ضُبط بصيغة الوكالة الواضحة أو السلم الشرعي.',
        alternatives:
          'شراء البضاعة وتملكها قبل البيع، أو الوكالة المعلنة بعمولة، أو عقد السلم.',
      },
    ],
  },
  ml: {
    pageTitle: 'ഹലാൽ / ഹറാം ഗൈഡ് & Q&A',
    brandSub: 'Islamic Kachavadam',
    backToHub: 'മത്ജർ ഹബ്',
    signIn: 'സൈൻ ഇൻ',
    banner:
      'ഇവിടെ നൽകിയ വിവരങ്ങൾ പ്രാഥമിക ബോധവൽക്കരണത്തിനുള്ളതാണ്. സ്ഥിരീകരിക്കാത്ത ആധുനിക വിഷയങ്ങളും റഫറൻസുകളും "പണ്ഡിത പരിശോധനയ്ക്കായി കാത്തിരിക്കുന്നു" എന്ന് വ്യക്തമായി അടയാളപ്പെടുത്തിയിട്ടുണ്ട്. അവസാന വിധിക്കായി യോഗ്യനായ പണ്ഡിതനെ സമീപിക്കുക.',
    searchPlaceholder: 'വിഷയം തിരയുക... (ഉദാ: പലിശ, EMI, ഓഹരി, ക്രിപ്‌റ്റോ)',
    categories: [
      { id: 'all', label: 'എല്ലാം' },
      { id: 'debt', label: 'കടം & പലിശ' },
      { id: 'investment', label: 'നിക്ഷേപം' },
      { id: 'modern', label: 'ആധുനിക വ്യാപാരം' },
      { id: 'pending', label: 'പണ്ഡിത പരിശോധനയിൽ' },
    ],
    pendingBadge: 'പണ്ഡിത പരിശോധനയിൽ',
    consensusBadge: 'പൊതുസമ്മത വിധി',
    emptyTopics: 'തിരച്ചിലിന് അനുയോജ്യമായ വിഷയങ്ങൾ കണ്ടെത്താനായില്ല.',
    labels: {
      whatIsIt: 'എന്താണ് ഇത്?',
      ruling: 'വിധി',
      evidence: 'തെളിവുകളും റഫറൻസുകളും',
      differences: 'പണ്ഡിത അഭിപ്രായ വ്യത്യാസങ്ങൾ',
      alternatives: 'ഹലാലായ ബദലുകൾ',
    },
    qaSection: {
      title: 'പണ്ഡിതൻ അംഗീകരിച്ച ചോദ്യോത്തരങ്ങൾ',
      subtitle: 'പണ്ഡിത പരിശോധന പൂർത്തിയായ ഉത്തരങ്ങൾ മാത്രമാണ് ഇവിടെ പ്രസിദ്ധീകരിക്കുന്നത്.',
      empty: 'നിലവിൽ പ്രസിദ്ധീകരിച്ച ഉത്തരങ്ങളൊന്നുമില്ല. പുതിയ ചോദ്യം താഴെ ചോദിക്കാം.',
      fatwaTag: 'പണ്ഡിതൻ പരിശോധിച്ച ഫത്‌വ',
      noteTag: 'പഠനക്കുറിപ്പ്',
      reviewedBy: 'പരിശോധിച്ചത്:',
    },
    askSection: {
      title: 'പണ്ഡിതനോട് ചോദ്യം ചോദിക്കാം',
      subtitle:
        'നിങ്ങളുടെ ചോദ്യങ്ങൾ നേരിട്ട് പ്രസിദ്ധീകരിക്കില്ല — പണ്ഡിതൻ പരിശോധിച്ച് അംഗീകരിച്ച ശേഷം മാത്രമേ ഇവിടെ ഉത്തരങ്ങൾ പ്രസിദ്ധീകരിക്കുകയുള്ളൂ.',
      signInPrompt: 'സുരക്ഷിതമായി ചോദ്യം സമർപ്പിക്കാൻ Google ഉപയോഗിച്ച് സൈൻ ഇൻ ചെയ്യുക.',
      signInBtn: 'Google സൈൻ ഇൻ',
      nameLabel: 'നിങ്ങളുടെ പേര്',
      titleLabel: 'ചോദ്യത്തിന്റെ വിഷയം / തലക്കെട്ട് *',
      titlePlaceholder: 'ഉദാ: ഓൺലൈൻ കച്ചവടത്തിലെ അഡ്വാൻസ് തുക',
      detailsLabel: 'വിശദമായ ചോദ്യം *',
      detailsPlaceholder: 'നിങ്ങളുടെ വ്യാപാര സാഹചര്യം വ്യക്തമായി എഴുതുക...',
      submitBtn: 'ചോദ്യം സമർപ്പിക്കുക',
      submittingBtn: 'സമർപ്പിക്കുന്നു...',
      needSignInErr: 'ചോദ്യം സമർപ്പിക്കാൻ ദയവായി ആദ്യം Google ഉപയോഗിച്ച് സൈൻ ഇൻ ചെയ്യുക.',
      shortErr: 'ചോദ്യത്തിന്റെ തലക്കെട്ടും വിശദവിവരവും വ്യക്തമായി നൽകുക.',
      successMsg:
        'നിങ്ങളുടെ ചോദ്യം സ്വീകരിച്ചു. പണ്ഡിതൻ പരിശോധിച്ച് അംഗീകരിച്ച ശേഷം മാത്രമേ ഉത്തരം പ്രസിദ്ധീകരിക്കുകയുള്ളൂ.',
      failMsg: 'ചോദ്യം സമർപ്പിക്കാനായില്ല. വീണ്ടും ശ്രമിക്കുക.',
    },
    topics: [
      {
        id: 'riba',
        category: 'debt',
        pendingReview: false,
        title: 'റിബ (പലിശ / Riba)',
        subtitle: 'കടത്തിലും ഇടപാടിലും അധികമായി വാങ്ങുന്ന പലിശ',
        whatIsIt:
          'കടം നൽകിയ തുകയ്ക്ക് സമയത്തിന് പകരമായി അധികമായി നിശ്ചയിച്ച് വാങ്ങുന്ന പലിശയാണ് പ്രധാനമായും റിബ (Riba al-Nasee\'ah). അതുപോലെ തുല്യമല്ലാത്ത കൈമാറ്റങ്ങളും റിബയുടെ പരിധിയിൽ വരും.',
        ruling:
          'പൂർണ്ണമായി ഹറാം (നിഷിദ്ധം). റിബ നൽകുന്നതും വാങ്ങുന്നതും എഴുതുന്നതും സാക്ഷിനിൽക്കുന്നതും വിലക്കപ്പെട്ടതാണ്.',
        evidence:
          'ഖുർആൻ 2:275 (അല്ലാഹു കച്ചവടം അനുവദനീയമാക്കുകയും പലിശ നിഷിദ്ധമാക്കുകയും ചെയ്തിരിക്കുന്നു), ഖുർആൻ 2:278–279. സാക്ഷി/എഴുത്തുകാരൻ എന്നിവയെ സംബന്ധിച്ച് പ്രാമാണിക ഹദീസ് ഗ്രന്ഥങ്ങളിൽ (സ്വഹീഹ് മുസ്‌ലിം) പരാമർശമുണ്ട് — കൃത്യമായ ഹദീസ് നമ്പർ പണ്ഡിത പരിശോധനയ്ക്കായി കാത്തിരിക്കുന്നു.',
        differences:
          'വ്യക്തമായ പലിശ ഹറാമാണെന്നതിൽ മുസ്‌ലിം പണ്ഡിതന്മാർക്കിടയിൽ അഭിപ്രായ വ്യത്യാസമില്ല. എന്നാൽ ചില ആധുനിക ബാങ്കിംഗ് ഫീസുകളെയും സർവീസ് ചാർജുകളെയും കുറിച്ചുള്ള വിശദാംശങ്ങളിൽ അഭിപ്രായ വ്യത്യാസങ്ങളുണ്ട്.',
        alternatives:
          'മുശാറക്ക (പങ്കാളിത്തം), മുളാറബ, ഖർള് ഹസൻ (പലിശരഹിത കടം), യഥാർത്ഥ കച്ചവട ലാഭം (മുറാബഹ — കൃത്യമായ ശരീഅത്ത് നിബന്ധനകളോടെ).',
      },
      {
        id: 'insurance',
        category: 'debt',
        pendingReview: true,
        title: 'ഇൻഷുറൻസ് (Insurance)',
        subtitle: 'കൺവെൻഷണൽ ഇൻഷുറൻസും തകാഫുലും',
        whatIsIt:
          'അനിശ്ചിതമായ അപകടങ്ങളിൽ നിന്ന് സാമ്പത്തിക സുരക്ഷയ്ക്കായി പ്രീമിയം അടച്ച് കരാർ ചെയ്യുന്ന സംവിധാനമാണ് ഇൻഷുറൻസ്.',
        ruling:
          'പരമ്പരാഗത (വാണിജ്യ) ഇൻഷുറൻസ് പല പണ്ഡിതസഭകളും അനുവദനീയമല്ലെന്ന് വിലയിരുത്തുന്നു (പലിശ, അനിശ്ചിതത്വം/ഗറർ കാരണങ്ങളാൽ). നിയമപരമായി നിർബന്ധമായ വാഹന തേർഡ്-പാർട്ടി ഇൻഷുറൻസിന് നിർബന്ധിത സാഹചര്യം (ളറൂറത്ത്) എന്ന നിലയിൽ ഇളവുണ്ട്. വിശദവിധി: പണ്ഡിത പരിശോധനയ്ക്കായി കാത്തിരിക്കുന്നു.',
        evidence:
          'ഖുർആനിൽ ചൂതാട്ടവും (മയ്സിർ) പലിശയും (റിബ) നിഷിദ്ധമാക്കിയ പൊതുതത്ത്വങ്ങൾ അടിസ്ഥാനമാക്കിയാണ് പണ്ഡിതർ ഇത് വിലയിരുത്തുന്നത്. പ്രത്യേക ഫത്‌വ റഫറൻസുകൾ പണ്ഡിത പരിശോധനയ്ക്കായി കാത്തിരിക്കുന്നു.',
        differences:
          'പരമ്പരാഗത ഇൻഷുറൻസിന്റെ എല്ലാ രൂപങ്ങളും നിഷിദ്ധമാണെന്ന് ഭൂരിപക്ഷ പണ്ഡിതരും പറയുമ്പോൾ, സാമൂഹിക സഹകരണാടിസ്ഥാനത്തിലുള്ള തകാഫുൽ (Takaful) മോഡൽ അനുവദനീയമാണെന്ന് നിരവധി പണ്ഡിതസഭകൾ വിലയിരുത്തുന്നു.',
        alternatives:
          'ഇസ്ലാമിക് തകാഫുൽ (പരസ്പര സഹകരണ ഇൻഷുറൻസ്), വ്യക്തിപരവും കൂട്ടായതുമായ അടിയന്തര സുരക്ഷാ ഫണ്ടുകൾ.',
      },
      {
        id: 'emi',
        category: 'debt',
        pendingReview: true,
        title: 'ഇ.എം.ഐ (EMI / തവണ വ്യാപാരം)',
        subtitle: 'സാധനങ്ങൾ തവണകളായി വാങ്ങുന്ന രീതി',
        whatIsIt:
          'ഒരു ഉൽപ്പന്നത്തിന്റെ വില മാസതവണകളായി തിരിച്ചടച്ച് വാങ്ങുന്ന സംവിധാനം. ഇതിൽ ബാങ്കിന്റെ പലിശയുള്ള ലോൺ EMI-യും, വിൽപ്പനക്കാരൻ നേരിട്ട് നൽകുന്ന തവണ വിലയും തമ്മിൽ വലിയ വ്യത്യാസമുണ്ട്.',
        ruling:
          'പലിശയുള്ള ബാങ്ക് ലോൺ അല്ലെങ്കിൽ വൈകിയാൽ പിഴപലിശ (Late fee interest) ഈടാക്കുന്ന EMI അനുവദനീയമല്ല. പലിശയും പിഴപലിശയും ഇല്ലാത്ത നേർവിലയുള്ള തവണ കച്ചവടം നിബന്ധനകളോടെ അനുവദനീയമാണ്. കൃത്യമായ കരാർ വിധി: പണ്ഡിത പരിശോധനയ്ക്കായി കാത്തിരിക്കുന്നു.',
        evidence:
          'കടമിടപാടുകൾ എഴുതി സൂക്ഷിക്കുന്നതിനെ കുറിച്ച് ഖുർആൻ 2:282-ൽ പരാമർശമുണ്ട്. ആധുനിക No-Cost EMI കരാറുകളിലെ മറഞ്ഞ ചാർജുകൾ സംബന്ധിച്ച വിശദാംശങ്ങൾ പണ്ഡിത പരിശോധനയ്ക്കായി കാത്തിരിക്കുന്നു.',
        differences:
          'വിക്രയ സമയത്ത് തന്നെ ഒരു വില ഉറപ്പിച്ച്, വൈകിയാൽ അധിക പലിശ വാങ്ങാത്ത തവണ കച്ചവടം ഭൂരിപക്ഷ പണ്ഡിതരും അനുവദിക്കുന്നു. എന്നാൽ മൂന്നാം കക്ഷി (ബാങ്ക്/NBFC) ഫീസോ പിഴപലിശയോ ചേർക്കുന്ന No-Cost EMI-കളെ ചൊല്ലി പണ്ഡിതർക്കിടയിൽ അഭിപ്രായ വ്യത്യാസമുണ്ട്.',
        alternatives:
          'നേരിട്ട് പണം സ്വരൂപിച്ച് വാങ്ങുക, പലിശയും പിഴയും ഇല്ലാത്ത വിൽപ്പനക്കാരന്റെ നേരിട്ടുള്ള തവണ വ്യാപാരം, ഖർള് ഹസൻ.',
      },
      {
        id: 'share-market',
        category: 'investment',
        pendingReview: true,
        title: 'ഓഹരി വിപണി (Share Market)',
        subtitle: 'കമ്പനി ഓഹരികൾ വാങ്ങലും വിൽക്കലും',
        whatIsIt:
          'ഒരു കമ്പനിയുടെ ഉടമസ്ഥാവകാശത്തിന്റെ ചെറിയ പങ്ക് (ഓഹരി) വാങ്ങി ലാഭത്തിലും വളർച്ചയിലും പങ്കാളിയാകുന്ന സംവിധാനം.',
        ruling:
          'ഹലാൽ ഉൽപ്പന്നങ്ങളും സേവനങ്ങളും മാത്രം നൽകുന്ന, പലിശരഹിതമായ കമ്പനികളിലെ നിക്ഷേപം അനുവദനീയമാണ്. മദ്യം, പലിശ ബാങ്കിംഗ്, ചൂതാട്ടം തുടങ്ങിയ ഹറാം മേഖലകളിലെ ഓഹരികൾ നിഷിദ്ധമാണ്. കൃത്യമായ സ്ക്രീനിംഗ് മാനദണ്ഡം: പണ്ഡിത പരിശോധനയ്ക്കായി കാത്തിരിക്കുന്നു.',
        evidence:
          'ഇസ്ലാമിക പങ്കാളിത്ത (മുശാറക്ക) തത്ത്വങ്ങളാണ് ഓഹരി നിക്ഷേപത്തിന്റെ അടിസ്ഥാനം. ആധുനിക ഓഹരി സ്ക്രീനിംഗ് അനുപാതങ്ങളെ കുറിച്ചുള്ള പ്രത്യേക ഫത്‌വകൾ പണ്ഡിത പരിശോധനയ്ക്കായി കാത്തിരിക്കുന്നു.',
        differences:
          'ചെറിയ തോതിൽ പലിശ കടമുള്ള കമ്പനികളുടെ ഓഹരികൾ നിശ്ചിത ശതമാന പരിധിക്കുള്ളിൽ വാങ്ങാമെന്ന് ചില പണ്ഡിതസഭകൾ അനുവദിക്കുന്നു; എന്നാൽ യാതൊരു പലിശ കലർപ്പുമില്ലാത്തവ മാത്രമേ പാടുള്ളൂ എന്ന് മറ്റ് ചില പണ്ഡിതർ കർശനമായി നിലപാടെടുക്കുന്നു.',
        alternatives:
          'ശരീഅത്ത് സ്ക്രീൻ ചെയ്ത ദീർഘകാല ഓഹരികൾ, യഥാർത്ഥ ബിസിനസ്സ് മുശാറക്ക/മുളാറബ നിക്ഷേപങ്ങൾ, വസ്തു/സ്വർണ്ണ വ്യാപാരം.',
      },
      {
        id: 'crypto',
        category: 'modern',
        pendingReview: true,
        title: 'ക്രിപ്‌റ്റോ കറൻസി (Crypto Currency)',
        subtitle: 'ഡിജിറ്റൽ കറൻസികളും ബ്ലോക്ക്ചെയിൻ ആസ്തികളും',
        whatIsIt:
          'ബ്ലോക്ക്ചെയിൻ സാങ്കേതികവിദ്യ അടിസ്ഥാനമാക്കി പ്രവർത്തിക്കുന്ന വികേന്ദ്രീകൃത ഡിജിറ്റൽ ആസ്തികൾ (ഉദാ: ബിറ്റ്‌കോയിൻ, ടോക്കണുകൾ).',
        ruling:
          'വ്യക്തമായ ഏകകണ്ഠമായ വിധി ഇതുവരെയില്ല. പണ്ഡിത പരിശോധനയ്ക്കായി കാത്തിരിക്കുന്നു (Pending scholar review).',
        evidence:
          'ക്രിപ്‌റ്റോ കറൻസികളെ സംബന്ധിച്ച് നേരിട്ടുള്ള ഖുർആൻ വാക്യമോ ഹദീസോ ഇല്ല. ഇസ്ലാമിക കറൻസി (മാലിയ്യത്ത്), അനിശ്ചിതത്വം (ഗറർ), ചൂതാട്ടം (മയ്സിർ), സർക്കാർ അംഗീകാരം തുടങ്ങിയ പൊതുതത്ത്വങ്ങൾ അടിസ്ഥാനമാക്കിയാണ് സമകാലിക പണ്ഡിതർ വിലയിരുത്തുന്നത്. വിശദവിധി: പണ്ഡിത പരിശോധനയ്ക്കായി കാത്തിരിക്കുന്നു.',
        differences:
          'മൂല്യ സ്ഥിരതയില്ലായ്മയും അനിശ്ചിതത്വവും ഊഹക്കച്ചവട സ്വഭാവവും കാരണം ഇത് അനുവദനീയമല്ലെന്ന് ചില പണ്ഡിതസഭകൾ പറയുന്നു. അതേസമയം യഥാർത്ഥ ഉപയോഗവും മൂല്യവുമുള്ള ഹലാൽ പ്രോജക്റ്റുകളിലെ ദീർഘകാല നിക്ഷേപം നിബന്ധനകളോടെ അനുവദനീയമാണെന്ന് മറ്റ് ചില പണ്ഡിതർ വിലയിരുത്തുന്നു.',
        alternatives:
          'യഥാർത്ഥ ഉൽപ്പാദന/സേവന വ്യാപാരം, അംഗീകൃത സ്വർണ്ണ-വസ്തു നിക്ഷേപങ്ങൾ, ഹലാൽ പങ്കാളിത്ത ബിസിനസ്സുകൾ.',
      },
      {
        id: 'dropshipping',
        category: 'modern',
        pendingReview: true,
        title: 'ഡ്രോപ്പ്ഷിപ്പിംഗ് (Dropshipping)',
        subtitle: 'സ്റ്റോക്ക് ഇല്ലാതെ ഓൺലൈനിൽ വിൽപ്പന നടത്തൽ',
        whatIsIt:
          'സാധനം മുൻകൂട്ടി വാങ്ങി സ്റ്റോക്ക് ചെയ്യാതെ, ഓർഡർ കിട്ടിയ ശേഷം സപ്ലയറിൽ നിന്ന് നേരിട്ട് ഉപഭോക്താവിന് അയച്ചുകൊടുക്കുന്ന ഓൺലൈൻ കച്ചവട രീതി.',
        ruling:
          'കൈവശമില്ലാത്ത സാധനം സ്വന്തമെന്ന നിലയിൽ വിൽക്കുന്നത് പൊതുവെ വിലക്കപ്പെട്ടതാണ്. എന്നാൽ ഏജൻസി (വകാല), സലാം (Salam) പോലെയുള്ള അംഗീകൃത കരാർ രീതിയിൽ ക്രമീകരിച്ചാൽ അനുവദനീയമാകാം. കൃത്യമായ ബിസിനസ്സ് മോഡൽ വിധി: പണ്ഡിത പരിശോധനയ്ക്കായി കാത്തിരിക്കുന്നു.',
        evidence:
          'തന്റെ കൈവശമില്ലാത്ത സാധനം വിൽക്കുന്നതിനെ വിലക്കുന്ന ഹദീസ് പ്രാമാണിക ഹദീസ് ഗ്രന്ഥങ്ങളിൽ (സുനനു അബൂദാവൂദ്, തിർമിദി തുടങ്ങിയവ) പരാമർശിക്കപ്പെടുന്നുണ്ട് — കൃത്യമായ ഹദീസ് നമ്പറും വ്യാഖ്യാനവും പണ്ഡിത പരിശോധനയ്ക്കായി കാത്തിരിക്കുന്നു.',
        differences:
          'സാധാരണ ഡ്രോപ്പ്ഷിപ്പിംഗ് ഉടമസ്ഥതയില്ലാത്ത വിൽപ്പനയായതിനാൽ അനുവദനീയമല്ലെന്ന് പല പണ്ഡിതരും പറയുമ്പോൾ, കൃത്യമായ നിബന്ധനകൾ പാലിച്ചുള്ള വകാല (ഏജൻസി കമ്മീഷൻ) അല്ലെങ്കിൽ സലാം കരാർ വഴി ഇത് ഹലാലായി നടത്താമെന്ന് മറ്റു ചില പണ്ഡിതർ അഭിപ്രായപ്പെടുന്നു.',
        alternatives:
          'സാധനം മുൻകൂട്ടി വാങ്ങി കൈവശം വെച്ച ശേഷം വിൽക്കുക, വ്യക്തമായ വകാല (കമ്മീഷൻ ഏജന്റ്) കരാർ, നിബന്ധനകളോടെയുള്ള സലാം കരാർ.',
      },
    ],
  },
};
