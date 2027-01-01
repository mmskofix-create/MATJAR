import type { Language } from '../types/matjar';

export interface CalculatorsDict {
  pageTitle: string;
  brandSub: string;
  backToHub: string;
  scholarBanner: string;
  tabs: {
    zakat: string;
    mudaraba: string;
    musharaka: string;
    debt: string;
  };
  zakat: {
    heading: string;
    intro: string;
    cash: string;
    stock: string;
    receivables: string;
    debtsDue: string;
    nisabStandard: string;
    silverLabel: string;
    goldLabel: string;
    silverPrice: string;
    goldPrice: string;
    silverPlaceholder: string;
    goldPlaceholder: string;
    hawlCheck: string;
    totalAssets: string;
    lessDebts: string;
    netZakatable: string;
    nisabLimit: string;
    enterPriceFirst: string;
    zakatDueLabel: string;
    statusNeedPrice: string;
    statusNoHawl: string;
    statusEligible: string;
    statusBelow: string;
    exampleLabel: string;
    exampleText: string;
  };
  mudaraba: {
    heading: string;
    intro: string;
    capital: string;
    investorPctLabel: (mgrPct: number) => string;
    profit: string;
    loss: string;
    totalProfit: string;
    totalLoss: string;
    negligenceCheck: string;
    negligenceSub: string;
    investorTitle: string;
    managerTitle: string;
    agreedShare: (pct: number) => string;
    remainingCapital: string;
    breachNote: string;
    managerBreachNote: string;
    managerNoCashLoss: string;
    exampleLabel: string;
    exampleText: string;
  };
  musharaka: {
    heading: string;
    intro: string;
    addPartner: string;
    partnerDefault: (n: number) => string;
    name: string;
    invested: string;
    profitPct: string;
    removePartner: string;
    ratioWarning: (sum: number) => string;
    profit: string;
    loss: string;
    totalProfitPlaceholder: string;
    totalLossPlaceholder: string;
    resultProfitHeader: string;
    resultLossHeader: string;
    totalLabel: string;
    exampleLabel: string;
    exampleText: string;
  };
  debt: {
    heading: string;
    intro: string;
    payableTotal: string;
    receivableTotal: string;
    personLabel: string;
    personPlaceholder: string;
    typeLabel: string;
    payable: string;
    receivable: string;
    totalAmount: string;
    paidSoFar: string;
    installmentAmount: string;
    dueDate: string;
    notePlaceholder: string;
    addBtn: string;
    empty: string;
    remainingLabel: string;
    paidLabel: string;
    payInstallment: string;
    recordAmount: string;
    amountPlaceholder: string;
    save: string;
    remove: string;
    duePrefix: string;
    exampleLabel: string;
    exampleText: string;
  };
}

export const calculatorsI18n: Record<Language, CalculatorsDict> = {
  en: {
    pageTitle: 'Zakat & Business Calculators',
    brandSub: 'Islamic Kachavadam',
    backToHub: 'MATJAR Hub',
    scholarBanner:
      'These calculators are for initial estimation only. Please always confirm specific business rulings with a qualified Islamic scholar.',
    tabs: {
      zakat: 'Zakat',
      mudaraba: 'Mudaraba',
      musharaka: 'Musharaka',
      debt: 'Debt & EMI',
    },
    zakat: {
      heading: '1. Business Zakat Calculator',
      intro:
        'Add cash, stock at current selling value, and recoverable receivables, then subtract debts due now. If the balance meets nisab and has been held for one lunar year (hawl), 2.5% Zakat applies.',
      cash: 'Cash on hand & Bank balance (₹)',
      stock: 'Stock at current selling value (₹)',
      receivables: 'Recoverable receivables (₹)',
      debtsDue: 'Debts due now — minus (₹)',
      nisabStandard: 'Nisab standard:',
      silverLabel: 'Silver (612.36 g)',
      goldLabel: 'Gold (87.48 g)',
      silverPrice: "Today's silver price per gram (₹)",
      goldPrice: "Today's gold price per gram (₹)",
      silverPlaceholder: 'e.g. 95',
      goldPlaceholder: 'e.g. 7800',
      hawlCheck: 'These assets have completed one lunar year (Hawl)',
      totalAssets: 'Total business assets',
      lessDebts: 'Less debts due now',
      netZakatable: 'Net zakatable amount',
      nisabLimit: 'Nisab threshold',
      enterPriceFirst: 'Enter price per gram',
      zakatDueLabel: 'Zakat payable (2.5%)',
      statusNeedPrice: "Enter today's gold or silver price per gram",
      statusNoHawl: 'One lunar year has not completed yet',
      statusEligible: 'Zakat is obligatory',
      statusBelow: 'Below the nisab threshold',
      exampleLabel: 'Example:',
      exampleText:
        'Cash ₹50,000 + Stock ₹2,00,000 + Receivables ₹30,000 − Debts ₹40,000 = ₹2,40,000. If above nisab, Zakat = ₹2,40,000 × 2.5% = ₹6,000. Confirm with a local scholar whether to apply the gold or silver nisab.',
    },
    mudaraba: {
      heading: '2. Mudaraba Calculator (Capital + Labor)',
      intro:
        'One party provides capital (Rabb al-Mal) and another manages the business (Mudarib). Profit is split by the agreed ratio. Capital loss is borne by the investor unless the manager was negligent or broke the agreed terms.',
      capital: 'Invested capital (₹)',
      investorPctLabel: (mgrPct) => `Investor profit share (%) — Manager: ${mgrPct}%`,
      profit: 'Profit',
      loss: 'Loss',
      totalProfit: 'Total profit (₹)',
      totalLoss: 'Total loss (₹)',
      negligenceCheck: 'Was the manager negligent or did they break the contract terms?',
      negligenceSub: '(Only proven negligence/breach shifts liability — confirm with a scholar.)',
      investorTitle: 'Investor (Rabb al-Mal)',
      managerTitle: 'Manager (Mudarib)',
      agreedShare: (pct) => `Agreed share: ${pct}%`,
      remainingCapital: 'Remaining capital',
      breachNote: 'Negligence / breach case (scholar review needed)',
      managerBreachNote: 'Liability may apply if breach is proven',
      managerNoCashLoss: 'Loses effort only (no financial liability)',
      exampleLabel: 'Example:',
      exampleText:
        'Investor puts ₹5,00,000 with a 60:40 profit split. On ₹1,00,000 profit: investor gets ₹60,000, manager gets ₹40,000. On ₹50,000 loss (without negligence): investor loses ₹50,000 from capital; manager pays ₹0.',
    },
    musharaka: {
      heading: '3. Musharaka Calculator (Joint Capital)',
      intro:
        'All partners contribute capital. Profit is split by the agreed ratio, while financial loss must strictly be shared in proportion to each partner’s invested capital.',
      addPartner: 'Add Partner',
      partnerDefault: (n) => `Partner ${n}`,
      name: 'Name',
      invested: 'Capital (₹)',
      profitPct: 'Profit %',
      removePartner: 'Remove partner',
      ratioWarning: (sum) => `Profit shares must total 100% (currently ${sum.toFixed(1)}%).`,
      profit: 'Profit',
      loss: 'Loss',
      totalProfitPlaceholder: 'Total profit (₹)',
      totalLossPlaceholder: 'Total loss (₹)',
      resultProfitHeader: 'Profit split (by agreed ratio)',
      resultLossHeader: 'Loss split (by capital proportion)',
      totalLabel: 'Total',
      exampleLabel: 'Example:',
      exampleText:
        'Partner 1 invests ₹3,00,000 (60%) and Partner 2 invests ₹2,00,000 (40%). If profit is agreed at 50:50, ₹1,00,000 profit splits ₹50,000 each. On a ₹50,000 loss, Partner 1 bears ₹30,000 (60%) and Partner 2 bears ₹20,000 (40%).',
    },
    debt: {
      heading: '4. Debt & Installment Tracker',
      intro:
        'Keep clear records of money you owe (payable) and money owed to you (receivable) with installment tracking. Saved automatically on this device.',
      payableTotal: 'Total payable',
      receivableTotal: 'Total receivable',
      personLabel: 'Person / Business name *',
      personPlaceholder: 'e.g. Abdullah Wholesale',
      typeLabel: 'Type',
      payable: 'Payable (I owe)',
      receivable: 'Receivable (Owed to me)',
      totalAmount: 'Total amount (₹) *',
      paidSoFar: 'Paid so far (₹)',
      installmentAmount: 'Installment amount (₹)',
      dueDate: 'Next due date',
      notePlaceholder: 'Note (optional)',
      addBtn: '+ Add Debt',
      empty: 'No debts recorded yet.',
      remainingLabel: 'Remaining',
      paidLabel: 'Paid',
      payInstallment: '+1 Installment',
      recordAmount: 'Record payment',
      amountPlaceholder: 'Amount paid (₹)',
      save: 'Save',
      remove: 'Remove',
      duePrefix: 'Due',
      exampleLabel: 'Example:',
      exampleText:
        'If you owe ₹50,000 in 10 installments of ₹5,000, tap "+1 Installment" each month to update paid and remaining balances. Writing down debts is encouraged in Islam (Quran 2:282).',
    },
  },
  ar: {
    pageTitle: 'حاسبات الزكاة والأعمال',
    brandSub: 'التجارة الإسلامية',
    backToHub: 'بوابة متجر',
    scholarBanner:
      'هذه الحاسبات للتقدير المبدئي فقط. يُرجى دائماً التحقق من الأحكام التفصيلية لمعاملاتك مع عالم شرعي مؤهل.',
    tabs: {
      zakat: 'الزكاة',
      mudaraba: 'المضاربة',
      musharaka: 'المشاركة',
      debt: 'الديون والأقساط',
    },
    zakat: {
      heading: '1. حاسبة زكاة التجارة',
      intro:
        'اجمع النقد، وقيمة عروض التجارة بسعر البيع الحالي، والديون المرجوة لك، ثم اطرح الديون الحالة عليك. إذا بلغ الصافي النصاب وحال عليه الحول (سنة قمرية)، تجب زكاة 2.5%.',
      cash: 'النقد في اليد والبنك (₹)',
      stock: 'البضاعة بسعر البيع الحالي (₹)',
      receivables: 'الديون المرجو تحصيلها (₹)',
      debtsDue: 'الديون المستحقة الآن — تُطرح (₹)',
      nisabStandard: 'معيار النصاب:',
      silverLabel: 'الفضة (612.36 جم)',
      goldLabel: 'الذهب (87.48 جم)',
      silverPrice: 'سعر غرام الفضة اليوم (₹)',
      goldPrice: 'سعر غرام الذهب اليوم (₹)',
      silverPlaceholder: 'مثال: 95',
      goldPlaceholder: 'مثال: 7800',
      hawlCheck: 'مضى على هذا المال حول قمري كامل',
      totalAssets: 'إجمالي أصول التجارة',
      lessDebts: 'يُطرح: الديون المستحقة',
      netZakatable: 'الوعاء الزكوي الصافي',
      nisabLimit: 'حد النصاب',
      enterPriceFirst: 'أدخل سعر الغرام',
      zakatDueLabel: 'الزكاة الواجبة (2.5%)',
      statusNeedPrice: 'أدخل سعر الذهب أو الفضة اليوم للغرام',
      statusNoHawl: 'لم يكتمل حول قمري بعد',
      statusEligible: 'الزكاة واجبة',
      statusBelow: 'أقل من النصاب',
      exampleLabel: 'مثال:',
      exampleText:
        'نقد ₹50,000 + بضاعة ₹2,00,000 + ديون لك ₹30,000 − ديون عليك ₹40,000 = ₹2,40,000. إذا بلغ النصاب، الزكاة = ₹2,40,000 × 2.5% = ₹6,000. يُرجى مراجعة عالم لتحديد نصاب الذهب أو الفضة.',
    },
    mudaraba: {
      heading: '2. حاسبة المضاربة (مال وعمل)',
      intro:
        'يقدّم أحد الطرفين رأس المال (رب المال) ويعمل الآخر (المضارب). يُوزَّع الربح بالنسبة المتفق عليها، وتكون الخسارة المالية على رب المال وحده إلا إذا تعدّى المضارب أو قصّر أو خالف الشروط.',
      capital: 'رأس المال المستثمر (₹)',
      investorPctLabel: (mgrPct) => `نسبة ربح رب المال (%) — المضارب: ${mgrPct}%`,
      profit: 'ربح',
      loss: 'خسارة',
      totalProfit: 'إجمالي الربح (₹)',
      totalLoss: 'إجمالي الخسارة (₹)',
      negligenceCheck: 'هل حدث تقصير أو مخالفة للشروط من المضارب؟',
      negligenceSub: '(تتحوّل المسؤولية فقط عند التعدّي أو التقصير المثبت — استشر عالماً.)',
      investorTitle: 'رب المال (المستثمر)',
      managerTitle: 'المضارب (المدير)',
      agreedShare: (pct) => `النسبة المتفق عليها: ${pct}%`,
      remainingCapital: 'رأس المال المتبقي',
      breachNote: 'حالة تقصير/مخالفة (تحتاج مراجعة شرعية)',
      managerBreachNote: 'قد يلزم الضمان عند ثبوت المخالفة',
      managerNoCashLoss: 'يخسر جهده فقط (لا خسارة مالية عليه)',
      exampleLabel: 'مثال:',
      exampleText:
        'رأس المال ₹5,00,000 بنسبة ربح 60:40. عند ربح ₹1,00,000: رب المال ₹60,000 والمضارب ₹40,000. عند خسارة ₹50,000 دون تقصير: تُخصم من مال رب المال ولا يدفع المضارب شيئاً.',
    },
    musharaka: {
      heading: '3. حاسبة المشاركة (رأس مال مشترك)',
      intro:
        'يساهم جميع الشركاء برأس المال. يُوزَّع الربح بالاتفاق، أما الخسارة المالية فتُوزَّع حتماً بنسبة حصة كل شريك في رأس المال.',
      addPartner: 'إضافة شريك',
      partnerDefault: (n) => `شريك ${n}`,
      name: 'الاسم',
      invested: 'رأس المال (₹)',
      profitPct: 'نسبة الربح %',
      removePartner: 'حذف الشريك',
      ratioWarning: (sum) => `يجب أن يكون مجموع نسب الربح 100% (حالياً ${sum.toFixed(1)}%).`,
      profit: 'ربح',
      loss: 'خسارة',
      totalProfitPlaceholder: 'إجمالي الربح (₹)',
      totalLossPlaceholder: 'إجمالي الخسارة (₹)',
      resultProfitHeader: 'توزيع الربح (بالاتفاق)',
      resultLossHeader: 'توزيع الخسارة (بنسبة رأس المال)',
      totalLabel: 'الإجمالي',
      exampleLabel: 'مثال:',
      exampleText:
        'الشريك 1 استثمر ₹3,00,000 (60%) والشريك 2 استثمر ₹2,00,000 (40%). إذا كان الربح 50:50، فإن ربح ₹1,00,000 يُقسم ₹50,000 لكل منهما. أما خسارة ₹50,000 فيتحملها الأول ₹30,000 (60%) والثاني ₹20,000 (40%).',
    },
    debt: {
      heading: '4. متتبع الديون والأقساط',
      intro:
        'سجّل ما عليك من ديون وما لك عند الآخرين مع متابعة الأقساط بسهولة. تُحفظ البيانات تلقائياً على هذا الجهاز.',
      payableTotal: 'إجمالي ما عليك',
      receivableTotal: 'إجمالي ما لك',
      personLabel: 'اسم الشخص / المتجر *',
      personPlaceholder: 'مثال: عبد الله للتجارة',
      typeLabel: 'النوع',
      payable: 'دين عليك',
      receivable: 'دين لك',
      totalAmount: 'المبلغ الإجمالي (₹) *',
      paidSoFar: 'المدفوع حتى الآن (₹)',
      installmentAmount: 'قيمة القسط (₹)',
      dueDate: 'تاريخ الاستحقاق القادم',
      notePlaceholder: 'ملاحظة (اختياري)',
      addBtn: '+ إضافة دين',
      empty: 'لا توجد ديون مسجّلة بعد.',
      remainingLabel: 'المتبقي',
      paidLabel: 'المدفوع',
      payInstallment: '+1 قسط',
      recordAmount: 'تسجيل دفعة',
      amountPlaceholder: 'المبلغ المدفوع (₹)',
      save: 'حفظ',
      remove: 'حذف',
      duePrefix: 'الاستحقاق',
      exampleLabel: 'مثال:',
      exampleText:
        'إذا كان عليك ₹50,000 على 10 أقساط بقيمة ₹5,000، اضغط "+1 قسط" شهرياً لتحديث المدفوع والمتبقي. كتابة الديون وتوثيقها مأمور به في الإسلام (القرآن 2:282).',
    },
  },
  ml: {
    pageTitle: 'സകാത്ത് & ബിസിനസ്സ് കാൽക്കുലേറ്ററുകൾ',
    brandSub: 'Islamic Kachavadam',
    backToHub: 'മത്ജർ ഹബ്',
    scholarBanner:
      'ഈ കാൽക്കുലേറ്ററുകൾ പ്രാഥമിക കണക്കുകൂട്ടലിനുള്ളതാണ്. നിങ്ങളുടെ വ്യാപാരത്തിലെ യഥാർത്ഥ വിധികളും സംശയങ്ങളും എല്ലായ്പ്പോഴും യോഗ്യനായ ഒരു ഇസ്ലാമിക പണ്ഡിതനുമായി സ്ഥിരീകരിക്കുക.',
    tabs: {
      zakat: 'സകാത്ത്',
      mudaraba: 'മുളാറബ',
      musharaka: 'മുശാറക്ക',
      debt: 'കടം & തവണ',
    },
    zakat: {
      heading: '1. ബിസിനസ്സ് സകാത്ത് കാൽക്കുലേറ്റർ',
      intro:
        'കയ്യിലുള്ള പണം, വിൽപ്പനച്ചരക്കുകളുടെ ഇപ്പോഴത്തെ വിൽപ്പന വില, തിരിച്ചു കിട്ടുമെന്ന് ഉറപ്പുള്ള കടങ്ങൾ എന്നിവ കൂട്ടിച്ചേർത്ത്, ഇപ്പോൾ കൊടുത്തുതീർക്കാനുള്ള കടങ്ങൾ കുറയ്ക്കുക. ബാക്കി തുക നിസാബിന് മുകളിലാവുകയും ഒരു ചാന്ദ്രവർഷം (ഹൗൽ) പൂർത്തിയാവുകയും ചെയ്താൽ 2.5% സകാത്ത് നൽകണം.',
      cash: 'കയ്യിലുള്ളതും ബാങ്കിലുമുള്ള പണം (₹)',
      stock: 'വിൽപ്പനച്ചരക്ക് — ഇപ്പോഴത്തെ വിൽപ്പന വിലയിൽ (₹)',
      receivables: 'തിരിച്ചു കിട്ടുമെന്ന് ഉറപ്പുള്ള കടങ്ങൾ (₹)',
      debtsDue: 'ഇപ്പോൾ കൊടുക്കാനുള്ള കടങ്ങൾ — കുറയ്ക്കുക (₹)',
      nisabStandard: 'നിസാബ് മാനദണ്ഡം:',
      silverLabel: 'വെള്ളി (612.36 ഗ്രാം)',
      goldLabel: 'സ്വർണ്ണം (87.48 ഗ്രാം)',
      silverPrice: 'ഇന്നത്തെ വെള്ളി വില — 1 ഗ്രാമിന് (₹)',
      goldPrice: 'ഇന്നത്തെ സ്വർണ്ണ വില — 1 ഗ്രാമിന് (₹)',
      silverPlaceholder: 'ഉദാ: 95',
      goldPlaceholder: 'ഉദാ: 7800',
      hawlCheck: 'ഈ സമ്പത്ത് ഒരു ചാന്ദ്രവർഷം (ഹൗൽ) പൂർത്തിയാക്കിയിട്ടുണ്ട്',
      totalAssets: 'ആകെ ബിസിനസ്സ് സമ്പത്ത്',
      lessDebts: 'കുറയ്ക്കുന്ന കടങ്ങൾ',
      netZakatable: 'സകാത്ത് കണക്കാക്കുന്ന തുക',
      nisabLimit: 'നിസാബ് പരിധി',
      enterPriceFirst: 'ഗ്രാം വില നൽകുക',
      zakatDueLabel: 'നൽകേണ്ട സകാത്ത് (2.5%)',
      statusNeedPrice: 'നിസാബ് കണക്കാക്കാൻ ഇന്നത്തെ വില നൽകുക',
      statusNoHawl: 'ഒരു ചാന്ദ്രവർഷം പൂർത്തിയായിട്ടില്ല',
      statusEligible: 'സകാത്ത് നിർബന്ധമാണ്',
      statusBelow: 'നിസാബ് പരിധിക്ക് താഴെയാണ്',
      exampleLabel: 'ഉദാഹരണം:',
      exampleText:
        'പണം ₹50,000 + ചരക്ക് ₹2,00,000 + കിട്ടാനുള്ള കടം ₹30,000 − കൊടുക്കാനുള്ള കടം ₹40,000 = ₹2,40,000. ഇത് നിസാബിന് മുകളിലാണെങ്കിൽ സകാത്ത് = ₹2,40,000 × 2.5% = ₹6,000. സ്വർണ്ണമാണോ വെള്ളിയാണോ നിസാബായി എടുക്കേണ്ടത് എന്ന് പ്രാദേശിക പണ്ഡിതനോട് ചോദിച്ച് ഉറപ്പിക്കുക.',
    },
    mudaraba: {
      heading: '2. മുളാറബ കാൽക്കുലേറ്റർ (മൂലധനം + അധ്വാനം)',
      intro:
        'ഒരാൾ മൂലധനം നൽകുകയും (റബ്ബുൽ മാൽ) മറ്റൊരാൾ ബിസിനസ്സ് നടത്തുകയും (മുളാരിബ്) ചെയ്യുന്ന കരാർ. ലാഭം മുൻകൂട്ടി നിശ്ചയിച്ച ശതമാനത്തിൽ വീതിക്കും. നഷ്ടം ഉണ്ടായാൽ, നടത്തിപ്പുകാരൻ വീഴ്ച വരുത്തുകയോ കരാർ ലംഘിക്കുകയോ ചെയ്തിട്ടില്ലെങ്കിൽ സാമ്പത്തിക നഷ്ടം മുഴുവൻ നിക്ഷേപകനാണ്.',
      capital: 'നിക്ഷേപിച്ച മൂലധനം (₹)',
      investorPctLabel: (mgrPct) => `നിക്ഷേപകന്റെ ലാഭവിഹിതം (%) — നടത്തിപ്പുകാരൻ: ${mgrPct}%`,
      profit: 'ലാഭം',
      loss: 'നഷ്ടം',
      totalProfit: 'ആകെ ലാഭം (₹)',
      totalLoss: 'ആകെ നഷ്ടം (₹)',
      negligenceCheck: 'നടത്തിപ്പുകാരന്റെ ഭാഗത്ത് നിന്ന് അശ്രദ്ധയോ കരാർ ലംഘനമോ ഉണ്ടായിട്ടുണ്ടോ?',
      negligenceSub: '(തെളിയിക്കപ്പെട്ട വീഴ്ചയാണെങ്കിൽ മാത്രം ബാധ്യത മാറാം — പണ്ഡിതനുമായി സ്ഥിരീകരിക്കുക.)',
      investorTitle: 'നിക്ഷേപകൻ (റബ്ബുൽ മാൽ)',
      managerTitle: 'നടത്തിപ്പുകാരൻ (മുളാരിബ്)',
      agreedShare: (pct) => `കരാർ വിഹിതം: ${pct}%`,
      remainingCapital: 'ബാക്കി മൂലധനം',
      breachNote: 'വീഴ്ച/കരാർ ലംഘന സാഹചര്യം (പണ്ഡിത പരിശോധന ആവശ്യമാണ്)',
      managerBreachNote: 'കരാർ ലംഘനം സ്ഥിരീകരിച്ചാൽ നഷ്ടപരിഹാരം വരാം',
      managerNoCashLoss: 'അധ്വാനം മാത്രമാണ് നഷ്ടം (പണം നൽകേണ്ടതില്ല)',
      exampleLabel: 'ഉദാഹരണം:',
      exampleText:
        'ഒരാൾ ₹5,00,000 നിക്ഷേപിച്ചു; ലാഭം 60:40 അനുപാതത്തിൽ. ₹1,00,000 ലാഭം ഉണ്ടായാൽ നിക്ഷേപകന് ₹60,000, നടത്തിപ്പുകാരന് ₹40,000. ₹50,000 നഷ്ടം (വീഴ്ചയില്ലാതെ) ഉണ്ടായാൽ നിക്ഷേപകന്റെ മൂലധനത്തിൽ നിന്ന് ₹50,000 കുറയും; നടത്തിപ്പുകാരന് സാമ്പത്തിക നഷ്ടമില്ല.',
    },
    musharaka: {
      heading: '3. മുശാറക്ക കാൽക്കുലേറ്റർ (സംയുക്ത നിക്ഷേപം)',
      intro:
        'എല്ലാ പങ്കാളികളും മൂലധനം നിക്ഷേപിക്കുന്ന പങ്കാളിത്തം. ലാഭം കരാറിലുള്ള ശതമാനപ്രകാരം വീതിക്കും. നഷ്ടം എല്ലായ്പ്പോഴും ഓരോരുത്തരും നിക്ഷേപിച്ച തുകയുടെ അനുപാതത്തിൽ മാത്രമായിരിക്കും.',
      addPartner: 'പങ്കാളിയെ ചേർക്കുക',
      partnerDefault: (n) => `പങ്കാളി ${n}`,
      name: 'പേര്',
      invested: 'നിക്ഷേപം (₹)',
      profitPct: 'ലാഭ %',
      removePartner: 'പങ്കാളിയെ നീക്കുക',
      ratioWarning: (sum) => `ലാഭ ശതമാനങ്ങളുടെ ആകെത്തുക 100% ആകണം (ഇപ്പോൾ: ${sum.toFixed(1)}%).`,
      profit: 'ലാഭം',
      loss: 'നഷ്ടം',
      totalProfitPlaceholder: 'ആകെ ലാഭം (₹)',
      totalLossPlaceholder: 'ആകെ നഷ്ടം (₹)',
      resultProfitHeader: 'ലാഭ വിഭജനം (കരാർ അനുപാതത്തിൽ)',
      resultLossHeader: 'നഷ്ട വിഭജനം (മൂലധന അനുപാതത്തിൽ)',
      totalLabel: 'ആകെ',
      exampleLabel: 'ഉദാഹരണം:',
      exampleText:
        'പങ്കാളി 1 ₹3,00,000 (60%), പങ്കാളി 2 ₹2,00,000 (40%). ലാഭം 50:50 എന്ന് കരാറുണ്ടെങ്കിൽ ₹1,00,000 ലാഭം ₹50,000 വീതം കിട്ടും. എന്നാൽ ₹50,000 നഷ്ടം ഉണ്ടായാൽ മൂലധന അനുപാതത്തിൽ തന്നെ പങ്കാളി 1 ₹30,000 (60%), പങ്കാളി 2 ₹20,000 (40%) വഹിക്കണം.',
    },
    debt: {
      heading: '4. കടം & തവണ ട്രാക്കർ',
      intro:
        'വ്യാപാരത്തിൽ കൊടുക്കാനുള്ള കടങ്ങളും മറ്റുള്ളവരിൽ നിന്ന് കിട്ടാനുള്ള കടങ്ങളും തവണകളായി രേഖപ്പെടുത്തി സൂക്ഷിക്കാം. വിവരങ്ങൾ ഈ ഉപകരണത്തിൽ തന്നെ സേവ് ചെയ്യപ്പെടും.',
      payableTotal: 'ആകെ കൊടുക്കാനുള്ളത്',
      receivableTotal: 'ആകെ കിട്ടാനുള്ളത്',
      personLabel: 'വ്യക്തിയുടെ / സ്ഥാപനത്തിന്റെ പേര് *',
      personPlaceholder: 'ഉദാ: അബ്ദുല്ല ഹോൾസെയിൽ',
      typeLabel: 'തരം',
      payable: 'കൊടുക്കാനുള്ള കടം',
      receivable: 'കിട്ടാനുള്ള കടം',
      totalAmount: 'ആകെ തുക (₹) *',
      paidSoFar: 'ഇതുവരെ അടച്ചത് (₹)',
      installmentAmount: 'ഒരു തവണ തുക (₹)',
      dueDate: 'അടുത്ത തീയതി',
      notePlaceholder: 'കുറിപ്പ് (ഓപ്ഷണൽ)',
      addBtn: '+ കടം ചേർക്കുക',
      empty: 'ഇതുവരെ കടങ്ങളൊന്നും ചേർത്തിട്ടില്ല.',
      remainingLabel: 'ബാക്കി തുക',
      paidLabel: 'അടച്ചത്',
      payInstallment: '+1 തവണ',
      recordAmount: 'തുക രേഖപ്പെടുത്തുക',
      amountPlaceholder: 'അടച്ച തുക (₹)',
      save: 'സേവ് ചെയ്യുക',
      remove: 'നീക്കുക',
      duePrefix: 'തീയതി',
      exampleLabel: 'ഉദാഹരണം:',
      exampleText:
        'ഒരാൾക്ക് ₹50,000 കൊടുക്കാനുണ്ട്, മാസം ₹5,000 വീതം 10 തവണ. ഓരോ മാസവും "+1 തവണ" അമർത്തുമ്പോൾ അടച്ച തുകയും ബാക്കി തുകയും തനിയെ അപ്ഡേറ്റ് ആകും. ഇസ്ലാമിൽ കടമിടപാടുകൾ എഴുതി സൂക്ഷിക്കൽ പ്രോത്സാഹിപ്പിക്കപ്പെടുന്ന കാര്യമാണ് (ഖുർആൻ 2:282).',
    },
  },
};
