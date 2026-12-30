import type { Answer, Book, BusinessTip, DailyHadith, SiteSettings } from '../types/matjar';

export const SEED_HADITH: DailyHadith[] = [
  {
    id: 'hadith-truthful-merchant',
    arabicText: 'التَّاجِرُ الصَّدُوقُ الأَمِينُ مَعَ النَّبِيِّينَ وَالصِّدِّيقِينَ وَالشُّهَدَاءِ',
    translation: {
      en: 'The truthful, trustworthy merchant is with the prophets, the truthful, and the martyrs.',
      ar: 'التاجر الصدوق الأمين مع النبيين والصديقين والشهداء.',
      ml: 'സത്യസന്ധനും വിശ്വസ്തനുമായ വ്യാപാരി പ്രവാചകന്മാർക്കും സത്യസന്ധർക്കും രക്തസാക്ഷികൾക്കുമൊപ്പമായിരിക്കും.',
    },
    source: 'Jami‘ at-Tirmidhi, 1209 (graded hasan by al-Tirmidhi; scholars note chains with supporting narrations)',
    reflection: {
      en: 'Integrity in weights, descriptions, and promises transforms ordinary trade into an act of lasting dignity.',
      ar: 'الصدق في الوصف والوزن والوفاء بالعهود يرتقي بالتجارة اليومية إلى منزلة رفيعة في الدين.',
      ml: 'തൂക്കത്തിലും വിവരണത്തിലും വാഗ്ദാനങ്ങളിലും സത്യസന്ധത പുലർത്തുന്നത് സാധാരണ കച്ചവടത്തെ ഉന്നതമായ ആരാധനയാക്കി മാറ്റുന്നു.',
    },
    active: true,
  },
  {
    id: 'hadith-disclosure-blessing',
    arabicText: 'الْبَيِّعَانِ بِالْخِيَارِ مَا لَمْ يَتَفَرَّقَا، فَإِنْ صَدَقَا وَبَيَّنَا بُورِكَ لَهُمَا فِي بَيْعِهِمَا، وَإِنْ كَتَمَا وَكَذَبَا مُحِقَتْ بَرَكَةُ بَيْعِهِمَا',
    translation: {
      en: 'The buyer and seller have the option to cancel or confirm as long as they have not separated. If they speak the truth and make things clear, they will be blessed in their sale; if they conceal and lie, the blessing of their sale is erased.',
      ar: 'البيعان بالخيار ما لم يتفرقا، فإن صدقا وبينا بورك لهما في بيعهما، وإن كتما وكذبا محقت بركة بيعهما.',
      ml: 'വാങ്ങുന്നവനും വിൽക്കുന്നവനും വേർപിരിയുന്നത് വരെ ഇടപാട് തുടരാനോ റദ്ദാക്കാനോ അവകാശമുണ്ട്. ഇരുവരും സത്യം പറയുകയും കാര്യങ്ങൾ വ്യക്തമാക്കുകയും ചെയ്താൽ ആ കച്ചവടത്തിൽ ബറകത്ത് ലഭിക്കും; മറച്ചുവെക്കുകയും കളവ് പറയുകയും ചെയ്താൽ അതിന്റെ ബറകത്ത് നീങ്ങുന്നതാണ്.',
    },
    source: 'Sahih al-Bukhari, 2079; Sahih Muslim, 1532',
    reflection: {
      en: 'Transparency about product condition and limitations is the foundation of sustainable blessing (barakah).',
      ar: 'الشفافية في بيان عيوب السلعة ومواصفاتها هي أساس البركة واستدامة الثقة في السوق.',
      ml: 'ഉൽപ്പന്നത്തിന്റെ ഗുണദോഷങ്ങൾ വ്യക്തമാക്കുന്നതാണ് വ്യാപാരത്തിലെ യഥാർത്ഥ ബറകത്തിന്റെയും വിശ്വാസത്തിന്റെയും അടിസ്ഥാനം.',
    },
    active: true,
  },
  {
    id: 'hadith-leniency-trade',
    arabicText: 'رَحِمَ اللَّهُ رَجُلًا سَمْحًا إِذَا بَاعَ، وَإِذَا اشْتَرَى، وَإِذَا اقْتَضَى',
    translation: {
      en: 'May Allah have mercy on a person who is lenient and gracious when selling, when buying, and when asking for what is owed.',
      ar: 'رحم الله رجلاً سمحاً إذا باع، وإذا اشترى، وإذا اقتضى.',
      ml: 'വിൽക്കുമ്പോഴും വാങ്ങുമ്പോഴും കടം തിരിച്ചുചോദിക്കുമ്പോഴും വിട്ടുവീഴ്ചയും സൗമ്യതയും കാണിക്കുന്ന വ്യക്തിക്ക് അല്ലാഹു കരുണ ചെയ്യട്ടെ.',
    },
    source: 'Sahih al-Bukhari, 2076',
    reflection: {
      en: 'Mercy in negotiation and patience with struggling debtors reflect prophetic refinement in commerce.',
      ar: 'السماحة في التفاوض والرفق عند المطالبة بالدين من أرفع مظاهر الأدب النبوي في المعاملات.',
      ml: 'വിലപേശലിലെ മാന്യതയും പ്രയാസപ്പെടുന്ന കടക്കാരോടുള്ള ക്ഷമയും പ്രവാചക മാതൃകയുടെ ഭാഗമാണ്.',
    },
    active: true,
  },
];

export const SEED_TIPS: BusinessTip[] = [
  {
    id: 'tip-write-debts',
    category: 'credit',
    title: {
      en: 'Document every deferred payment clearly',
      ar: 'وثّق جميع الديون والبيوع الآجلة كتابةً',
      ml: 'എല്ലാ കടമിടപാടുകളും വ്യക്തമായി രേഖപ്പെടുത്തുക',
    },
    body: {
      en: 'Following the guidance of Surah Al-Baqarah (2:282), write down amounts, due dates, and payment terms—even among close friends and family—to prevent future disputes.',
      ar: 'عملاً بتوجيه سورة البقرة (282)، احرص على تدوين المبلغ وتاريخ السداد والشروط ولو كان التعامل مع الأقارب والأصدقاء صوناً للحقوق.',
      ml: 'സൂറത്തുൽ ബഖറയിലെ (2:282) നിർദ്ദേശപ്രകാരം തർക്കങ്ങൾ ഒഴിവാക്കാനായി തുകയും തീയതിയും നിബന്ധനകളും—ബന്ധുക്കൾക്കിടയിലായാലും—രേഖപ്പെടുത്തി വെക്കുക.',
    },
    active: true,
  },
  {
    id: 'tip-disclose-defects',
    category: 'ethics',
    title: {
      en: 'Disclose flaws before the customer asks',
      ar: 'أفصح عن العيوب قبل أن يسأل المشتري',
      ml: 'ഉപഭോക്താവ് ചോദിക്കുന്നതിന് മുമ്പ് ന്യൂനതകൾ വ്യക്തമാക്കുക',
    },
    body: {
      en: 'Whether selling a used vehicle or delivering digital software, proactively noting limitations honors Amanah and builds long-term customer trust.',
      ar: 'سواء كنت تبيع سلعة مستعملة أو خدمة رقمية، فإن بيان القيود مسبقاً يحقق الأمانة ويبني ثقة دائمة.',
      ml: 'ഉപയോഗിച്ച സാധനമോ ഡിജിറ്റൽ സേവനമോ ആകട്ടെ, പരിമിതികൾ മുൻകൂട്ടി അറിയിക്കുന്നത് വിശ്വാസ്യത വർദ്ധിപ്പിക്കുന്നു.',
    },
    active: true,
  },
  {
    id: 'tip-timely-wages',
    category: 'employees',
    title: {
      en: 'Pay staff and vendors on agreed schedule',
      ar: 'أدِّ أجور العمال والموردين في موعدها',
      ml: 'തൊഴിലാളികളുടെയും വിതരണക്കാരുടെയും വേതനം കൃത്യസമയത്ത് നൽകുക',
    },
    body: {
      en: 'Delaying wages or supplier invoices when able to pay harms livelihoods. Agree on exact payment dates in writing and honor them faithfully.',
      ar: 'تأخير الأجور أو مستحقات الموردين مع القدرة على السداد ظلم بيّن. حدّد مواعيد الدفع كتابةً والتزم بها.',
      ml: 'കഴിവുണ്ടായിട്ടും ശമ്പളമോ ബില്ലുകളോ വൈകിപ്പിക്കുന്നത് അനീതിയാണ്. കൃത്യമായ പേയ്‌മെന്റ് തീയതികൾ നിശ്ചയിച്ച് പാലിക്കുക.',
    },
    active: true,
  },
];

export const SEED_ANSWERS: Answer[] = [
  {
    id: 'ans-credit-markup',
    questionId: 'q-seed-credit-markup',
    categoryId: 'cat-fiqh-contracts',
    questionTitle: {
      en: 'Is it permissible to charge a higher fixed price for an installment (deferred) sale?',
      ar: 'هل يجوز زيادة الثمن مقابل الأجل في بيع التقسيط؟',
      ml: 'തവണവ്യവസ്ഥയിലുള്ള (ക്രെഡിറ്റ്) വിൽപ്പനയിൽ കൂടിയ വില നിശ്ചയിക്കാമോ?',
    },
    answerBody: {
      en: 'The majority of classical jurists (Hanafi, Maliki, Shafi‘i, and Hanbali schools) and contemporary councils such as the International Islamic Fiqh Academy permit setting a higher total price for a deferred sale compared to the spot cash price, provided the contract settles on ONE unambiguous price and payment schedule at the time of agreement, and no interest-like penalty accrues later for delayed payment. A minority of scholars expressed caution or disagreement. Always verify exact contract wording (especially late-fee clauses and third-party financing) with a qualified scholar.',
      ar: 'ذهب جمهور الفقهاء من المذاهب الأربعة ومجمع الفقه الإسلامي الدولي إلى جواز زيادة الثمن مقابل الأجل في البيع بالتقسيط، بشرط أن يُبرم العقد على ثمن واحد محدد وأجل معلوم عند التعاقد، دون فرض غرامات تأخير ربوية لاحقاً عند التعثر. وقد خالف في ذلك قلة من أهل العلم. ويُنصح بمراجعة نص العقد بدقة مع عالم مختص لا سيما في عقود التمويل الحديثة.',
      ml: 'നാലു മദ്ഹബുകളിലെ ഭൂരിപക്ഷം പണ്ഡിതന്മാരും ഇന്റർനാഷണൽ ഇസ്ലാമിക് ഫിഖ്ഹ് അക്കാദമിയും, കരാർ നടക്കുന്ന സമയത്ത് ഒരു നിശ്ചിത വിലയും കൃത്യമായ തിരിച്ചടവ് കാലാവധിയും ഉറപ്പിക്കുകയാണെങ്കിൽ, ക്യാഷ് വിലയേക്കാൾ കൂടിയ വില തവണ വിൽപ്പനയിൽ നിശ്ചയിക്കുന്നത് അനുവദനീയമാണെന്ന് അഭിപ്രായപ്പെടുന്നു. വൈകിയ അടവിന് പലിശ പോലുള്ള പിഴ ഈടാക്കരുത് എന്നത് പ്രധാന നിബന്ധനയാണ്. ചില പണ്ഡിതർ ഇതിൽ ഭിന്നാഭിപ്രായം രേഖപ്പെടുത്തിയിട്ടുണ്ട്.',
    },
    answerType: 'educational',
    scholarName: 'MATJAR Editorial Research Desk',
    references: [
      'International Islamic Fiqh Academy (Jeddah), Resolution No. 51 (6/2) on Installment Sale',
      'Ibn Qudamah, Al-Mughni (Kitab al-Buyu‘)',
      'Quran 2:275 & 2:282',
    ],
    published: true,
    featured: true,
  },
  {
    id: 'ans-dropshipping',
    questionId: 'q-seed-dropshipping',
    categoryId: 'cat-practical-guide',
    questionTitle: {
      en: 'What are the main Shariah considerations in online dropshipping?',
      ar: 'ما الضوابط الشرعية الأساسية في نموذج الدروب شيبينغ (البيع عبر الإنترنت)؟',
      ml: 'ഓൺലൈൻ ഡ്രോപ്പ്ഷിപ്പിംഗിൽ ശ്രദ്ധിക്കേണ്ട പ്രധാന ശറഈ നിബന്ധനകൾ എന്തെല്ലാമാണ്?',
    },
    answerBody: {
      en: 'Dropshipping often intersects with the Hadith cautioning against selling what one does not possess (Sunan Abi Dawud, 3503). However, jurists examine alternative lawful structures depending on workflow: (1) Salam (prepaid sale with exact specifications and delivery date), (2) Wakalah (acting openly as the supplier’s or buyer’s agent for a disclosed fee/commission), or (3) Promise-to-buy followed by Murabaha after the seller takes actual or constructive possession. Because platforms vary widely, no single blanket verdict covers every dropshipping setup.',
      ar: 'يتقاطع نموذج الدروب شيبينغ غالباً مع حديث النهي عن بيع ما ليس عند الإنسان (سنن أبي داود: 3503). غير أن الفقهاء المعاصرين يبحثون بدائل مشروعة بحسب طبيعة العقد، منها: السلم بضوابطه، أو الوكالة بأجر معلوم ومعلن، أو المواعدة التي يتبعها تملك فعلي أو حكمي قبل إبرام البيع النهائي. ونظراً لتنوع منصات التجارة الإلكترونية، لا يصح إطلاق حكم واحد شامل لجميع الصور دون دراسة العقد.',
      ml: 'കൈവശമില്ലാത്ത വസ്തു വിൽക്കുന്നതിനെക്കുറിച്ചുള്ള ഹദീസിന്റെ (സുനനു അബീ ദാവൂദ് 3503) പശ്ചാത്തലത്തിലാണ് ഡ്രോപ്പ്ഷിപ്പിംഗ് വിലയിരുത്തപ്പെടുന്നത്. പ്ലാറ്റ്‌ഫോമിന്റെ രീതി അനുസരിച്ച് അനുവദനീയമായ വഴികൾ പണ്ഡിതർ ചർച്ച ചെയ്യുന്നു: (1) സലം കരാർ, (2) വ്യക്തമായ കമ്മീഷൻ നിശ്ചയിച്ച വകാലത്ത് (ഏജൻസി), (3) ഉൽപ്പന്നം സ്വന്തമാക്കിയ ശേഷം വിൽക്കുന്ന രീതി. അതിനാൽ എല്ലാ ഡ്രോപ്പ്ഷിപ്പിംഗ് മാതൃകകൾക്കും ഒരേ വിധി പറയാനാവില്ല.',
    },
    answerType: 'educational',
    scholarName: 'MATJAR Editorial Research Desk',
    references: [
      'Sunan Abi Dawud, 3503 (on selling what is not in one’s possession)',
      'Sahih Muslim, 1513 (prohibition of gharar)',
    ],
    published: true,
    featured: true,
  },
  {
    id: 'ans-profit-margin-cap',
    questionId: 'q-seed-profit-margin',
    categoryId: 'cat-amanah-ethics',
    questionTitle: {
      en: 'Does Islam set a fixed maximum percentage limit on profit margins?',
      ar: 'هل حدّد الإسلام نسبة مئوية قصوى للربح في التجارة؟',
      ml: 'ഇസ്ലാം വ്യാപാര ലാഭത്തിന് ഒരു നിശ്ചിത ശതമാന പരിധി നിശ്ചയിച്ചിട്ടുണ്ടോ?',
    },
    answerBody: {
      en: 'The Quran and authentic Sunnah do not fix a universal numeric percentage cap on profit. In normal competitive markets, prices are generally left to mutual consent (Quran 4:29). However, jurists strictly prohibit taking advantage of deception, ignorance of market value (ghabn fahish), monopoly hoarding (ihtikar), or distress during emergencies. Scholars also discuss when a just authority may intervene in pricing (tas‘ir) to protect the public from market abuse.',
      ar: 'لم يحدّد القرآن الكريم ولا السنة الصحيحة نسبة مئوية ثابتة للربح، فالأصل في السوق التنافسية ترك الأسعار للتراضي (النساء: 29). غير أن الفقه الإسلامي يحرّم استغلال جهل المشتري (الغبن الفاحش)، والغش، والاحتكار في أوقات الحاجة. ويناقش الفقهاء حالات التسعير الجبري عند إفساد السوق لحماية عامة الناس.',
      ml: 'ഖുർആനിലോ പ്രാമാണിക ഹദീസുകളിലോ ലാഭത്തിന് ഒരു നിശ്ചിത ശതമാന പരിധി നിശ്ചയിച്ചിട്ടില്ല. സാധാരണ വിപണിയിൽ പരസ്പര സമ്മതത്തിലൂടെയാണ് (ഖുർആൻ 4:29) വില നിശ്ചയിക്കേണ്ടത്. എന്നാൽ വഞ്ചന, അമിത ചൂഷണം (ഗബ്‌നു ഫാഹിശ്), പൂഴ്ത്തിവെപ്പ് (ഇഹ്തികാർ) എന്നിവ കർശനമായി നിരോധിച്ചിരിക്കുന്നു.',
    },
    answerType: 'educational',
    scholarName: 'MATJAR Editorial Research Desk',
    references: [
      'Quran 4:29',
      'Ibn Taymiyyah, Al-Hisbah fi al-Islam (discussion on market pricing and tas‘ir)',
      'Sahih Muslim, 1605 (prohibition of hoarding)',
    ],
    published: true,
    featured: true,
  },
];

export const SEED_BOOKS: Book[] = [
  {
    id: 'book-al-mughni',
    slug: 'al-mughni-kitab-al-buyu',
    categoryId: 'cat-library-classics',
    resourceType: 'book',
    title: {
      en: 'Al-Mughni (Book of Sales & Transactions)',
      ar: 'المغني — كتاب البيوع والمعاملات',
      ml: 'അൽ-മുഗ്നി (കിതാബുൽ ബുയൂഅ്)',
    },
    description: {
      en: 'Ibn Qudamah al-Maqdisi’s monumental comparative jurisprudence encyclopedia detailing Hanbali rulings alongside other classical schools on sales, debts, Rahn, and partnerships.',
      ar: 'موسوعة فقهية مقارنة للإمام ابن قدامة المقدسي، تعرض مسائل البيوع والديون والرهن والشركات مع بيان آراء المذاهب وأدلتها.',
      ml: 'ഇബ്‌നു ഖുദാമയുടെ പ്രസിദ്ധമായ താരതമ്യ ഫിഖ്ഹ് വിജ്ഞാനകോശം. കച്ചവടം, കടം, പണയം, പങ്കാളിത്തം എന്നിവയിലെ മദ്ഹബ് വീക്ഷണങ്ങൾ വിശദീകരിക്കുന്നു.',
    },
    author: 'Ibn Qudamah al-Maqdisi (d. 620 AH)',
    language: 'Arabic',
    downloadUrl: '',
    coverImage: '/src/assets/images/library_manuscripts_1798634307003.jpg',
    pages: 640,
    recommended: true,
    published: true,
  },
  {
    id: 'book-bidayat-al-mujtahid',
    slug: 'bidayat-al-mujtahid-muamalat',
    categoryId: 'cat-library-classics',
    resourceType: 'book',
    title: {
      en: 'Bidayat al-Mujtahid (Commercial Chapters)',
      ar: 'بداية المجتهد ونهاية المقتصد — أبواب المعاملات',
      ml: 'ബിദായത്തുൽ മുജ്തഹിദ് (മുആമലാത്ത് അധ്യായങ്ങൾ)',
    },
    description: {
      en: 'Ibn Rushd’s acclaimed primer clarifying the exact juristic causes behind areas of agreement and disagreement among classical schools in commercial contracts.',
      ar: 'كتاب الإمام ابن رشد الحفيد المتميز ببيان أسباب الاتفاق والاختلاف بين الفقهاء في عقود البيع والشراكة والربا.',
      ml: 'ഇബ്‌നു റുശ്ദിന്റെ ക്ലാസിക്കൽ ഗ്രന്ഥം. വ്യാപാര കരാറുകളിൽ പണ്ഡിതർക്കിടയിലെ യോജിപ്പുകളുടെയും വിയോജിപ്പുകളുടെയും കാരണങ്ങൾ വ്യക്തമാക്കുന്നു.',
    },
    author: 'Ibn Rushd (Averroes, d. 595 AH)',
    language: 'Arabic / English translations',
    downloadUrl: '',
    coverImage: '/src/assets/images/article_muamalat_1798634307413.jpg',
    pages: 510,
    recommended: true,
    published: true,
  },
  {
    id: 'book-aaoifi-standards',
    slug: 'aaoifi-shariah-standards-overview',
    categoryId: 'cat-library-classics',
    resourceType: 'reference_guide',
    title: {
      en: 'AAOIFI Shari‘ah Standards (Study Reference)',
      ar: 'المعايير الشرعية — هيئة المحاسبة والمراجعة (مرجع دراسي)',
      ml: 'AAOIFI ശരീഅത്ത് സ്റ്റാൻഡേർഡ്സ് (പഠന അവലംബം)',
    },
    description: {
      en: 'Contemporary benchmark documentation covering Murabaha, Mudarabah, Musharakah, Salam, Istisna, Ijarah, and modern agency arrangements.',
      ar: 'المرجع المؤسسي المعاصر الذي ينظّم معايير المرابحة والمضاربة والمشاركة والسلم والاستصناع والإجارة والوكالة.',
      ml: 'മുറാബഹ, മുളാറബ, മുശാറക്ക, സലം, ഇസ്തിസ്നാ, ഇജാറ എന്നിവയുടെ ആധുനിക സ്ഥാപന മാനദണ്ഡങ്ങളുടെ പഠന അവലംബം.',
    },
    author: 'AAOIFI',
    language: 'Arabic / English',
    downloadUrl: '',
    coverImage: '/src/assets/images/article_business_models_1798634307456.jpg',
    pages: 1200,
    recommended: true,
    published: true,
  },
  {
    id: 'book-al-hisbah-taymiyyah',
    slug: 'al-hisbah-fi-al-islam',
    categoryId: 'cat-library-classics',
    resourceType: 'research_paper',
    title: {
      en: 'Public Duties in Islam (Al-Hisbah fi al-Islam)',
      ar: 'الحسبة في الإسلام',
      ml: 'അൽ-ഹിസ്ബ ഫിൽ ഇസ്ലാം',
    },
    description: {
      en: 'A classical treatise examining ethical market supervision, prevention of hoarding and fraud, and fair public pricing principles.',
      ar: 'رسالة كلاسيكية تتناول الرقابة الأخلاقية على الأسواق ومنع الغش والاحتكار ومبادئ التسعير العادل.',
      ml: 'വിപണിയിലെ ധാർമ്മിക നിരീക്ഷണം, പൂഴ്ത്തിവെപ്പും വഞ്ചനയും തടയൽ, ന്യായവില തത്ത്വങ്ങൾ എന്നിവ ചർച്ച ചെയ്യുന്ന ക്ലാസിക്കൽ രചന.',
    },
    author: 'Ibn Taymiyyah (d. 728 AH)',
    language: 'Arabic / English translations',
    downloadUrl: '',
    coverImage: '/src/assets/images/article_honest_trade_1798634306210.jpg',
    pages: 185,
    recommended: false,
    published: true,
  },
];

export const SEED_SETTINGS: SiteSettings = {
  siteName: 'MATJAR',
  arabicName: 'مَتْجَر',
  tagline: {
    en: 'Learn Business. Trade Ethically.',
    ar: 'تعلّم التجارة. تاجر بأخلاق.',
    ml: 'വ്യാപാരം പഠിക്കാം. ധാർമ്മികമായി കച്ചവടം ചെയ്യാം.',
  },
  contactEmail: 'editorial@matjar-knowledge.org',
  editorialNotice: {
    en: 'Educational content only. Disputed juristic questions and modern contracts should be verified with a qualified scholar.',
    ar: 'محتوى تعليمي فقط. يُرجى مراجعة أهل العلم المختصين في المسائل الخلافية والعقود المعاصرة.',
    ml: 'വിദ്യാഭ്യാസ ആവശ്യങ്ങൾക്ക് മാത്രമുള്ള ഉള്ളടക്കം. പ്രത്യേക കരാറുകൾക്ക് യോഗ്യരായ പണ്ഡിതന്മാരെ സമീപിക്കുക.',
  },
};
