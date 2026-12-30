import type { Article } from '../types/matjar';

const IMG_HERO = '/src/assets/images/hero_islamic_archive_1798634304858.jpg';
const IMG_MUAMALAT = '/src/assets/images/article_muamalat_1798634307413.jpg';
const IMG_SCALE = '/src/assets/images/article_honest_trade_1798634306210.jpg';
const IMG_MODELS = '/src/assets/images/article_business_models_1798634307456.jpg';
const IMG_DIGITAL = '/src/assets/images/article_digital_commerce_1798634307799.jpg';

export const SEED_ARTICLES: Article[] = [
  {
    id: 'art-intro-islamic-business',
    slug: 'islamic-business-introduction',
    categoryId: 'cat-business-basics',
    section: 'learn',
    arabicTitle: 'أهمية التجارة في الإسلام',
    title: {
      en: 'Introduction to Islamic Business & the Honor of Trade',
      ar: 'مدخل إلى التجارة الإسلامية ومنزلة الكسب الحلال',
      ml: 'ഇസ്ലാമിക വ്യാപാരത്തിനുള്ള ആമുഖവും ഹലാൽ സമ്പാദനത്തിന്റെ മഹത്വവും',
    },
    summary: {
      en: 'Why Islam views ethical commerce as a noble livelihood anchored in mutual consent, truthfulness, and social benefit.',
      ar: 'كيف ينظر الإسلام إلى التجارة الأخلاقية باعتبارها سبيلاً كريماً للرزق يقوم على التراضي والصدق ونفع المجتمع.',
      ml: 'പരസ്പര സമ്മതം, സത്യസന്ധത, സാമൂഹിക നന്മ എന്നിവയിൽ അധിഷ്ഠിതമായ വ്യാപാരത്തെ ഇസ്ലാം എങ്ങനെയാണ് ആദരവോടെ കാണുന്നത്.',
    },
    content: {
      en: `<h2>Commerce as a Noble Trust</h2>
<p>In Islamic civilization, earning a livelihood through lawful trade is neither spiritually inferior nor detached from worship. Rather, honest enterprise sustains families, funds charity, circulates wealth, and serves communities. The Quran explicitly contrasts lawful exchange with exploitative interest:</p>
<blockquote><span class="ar-quote">وَأَحَلَّ اللَّهُ الْبَيْعَ وَحَرَّمَ الرِّبَا</span>"Allah has permitted trade and forbidden usury." (Surah Al-Baqarah, 2:275)</blockquote>
<h2>The Pillar of Mutual Consent</h2>
<p>Every commercial transaction rests on genuine, informed mutual consent (<em>taradi</em>). Coercion, hidden terms, misleading claims, and deceptive pricing violate the foundational ethical charter expressed in Surah An-Nisa:</p>
<blockquote><span class="ar-quote">يَا أَيُّهَا الَّذِينَ آمَنُوا لَا تَأْكُلُوا أَمْوَالَكُم بَيْنَكُم بِالْبَاطِلِ إِلَّا أَن تَكُونَ تِجَارَةً عَن تَرَاضٍ مِّنكُمْ</span>"O you who have believed, do not consume one another’s wealth unjustly, except through trade conducted by mutual consent." (Surah An-Nisa, 4:29)</blockquote>
<h2>Core Objectives of Halal Earnings</h2>
<ul>
  <li><strong>Honest Value Creation:</strong> Profit must arise from real goods, legitimate services, risk-bearing, or skilled labor.</li>
  <li><strong>Transparency (Bayan):</strong> Buyers must know exact quantities, qualities, prices, and any known defects.</li>
  <li><strong>Fulfilling Obligations:</strong> Contracts and promises carry moral and legal weight (Surah Al-Ma’idah, 5:1).</li>
  <li><strong>Social Dignity:</strong> Fair trade avoids monopoly harm, environmental waste, and exploitation of workers or struggling debtors.</li>
</ul>
<div class="note-box"><strong>Editorial Note:</strong> This article provides a foundational educational overview. Specific legal questions regarding modern commercial contracts should be reviewed with qualified scholars.</div>`,
      ar: `<h2>التجارة رسالة وأمانة حضارية</h2>
<p>لا ينظر الإسلام إلى السعي في طلب الرزق عبر التجارة الحلال باعتباره منفصلاً عن العبادة، بل هو سبب لإعفاف النفس وبناء الأسر وتداول المال ونفع الناس. وقد فرّق القرآن الكريم بوضوح بين البيع المشروع والاستغلال الربوي:</p>
<blockquote><span class="ar-quote">وَأَحَلَّ اللَّهُ الْبَيْعَ وَحَرَّمَ الرِّبَا</span>سورة البقرة: 275</blockquote>
<h2>ركيزة التراضي والوضوح</h2>
<p>يقوم كل عقد مالي صحيح على الرضا الحقيقي المقرون بالعلم، بعيداً عن الإكراه أو التضليل أو إخفاء العيوب. قال الله تعالى:</p>
<blockquote><span class="ar-quote">يَا أَيُّهَا الَّذِينَ آمَنُوا لَا تَأْكُلُوا أَمْوَالَكُم بَيْنَكُم بِالْبَاطِلِ إِلَّا أَن تَكُونَ تِجَارَةً عَن تَرَاضٍ مِّنكُمْ</span>سورة النساء: 29</blockquote>
<h2>مقاصد الكسب الحلال</h2>
<ul>
  <li><strong>إيجاد قيمة حقيقية:</strong> ينشأ الربح عن سلعة مشروعة أو منفعة حقيقية أو عمل وتحمّل للمخاطر.</li>
  <li><strong>البيان والشفافية:</strong> توضيح الكمية والصفة والسعر والعيوب قبل إبرام العقد.</li>
  <li><strong>الوفاء بالعقود:</strong> الالتزام التام بالشروط والوعود عملاً بقوله تعالى في سورة المائدة (1).</li>
  <li><strong>عدالة السوق:</strong> اجتناب الاحتكار الضار وأكل حقوق العمال والتعسّف مع المدينين.</li>
</ul>`,
      ml: `<h2>ഉത്തമമായ ഉപജീവന മാർഗ്ഗമായി വ്യാപാരം</h2>
<p>ഇസ്ലാമിക സംസ്കാരത്തിൽ ഹലാലായ വ്യാപാരം ആരാധനയിൽ നിന്ന് വേറിട്ടുനിൽക്കുന്ന ഒന്നല്ല. സത്യസന്ധമായ സംരംഭകത്വം കുടുംബങ്ങളെ പോറ്റുകയും, സമ്പത്ത് സമൂഹത്തിൽ ചലിപ്പിക്കുകയും, ധർമ്മ പ്രവർത്തനങ്ങൾക്ക് സഹായകമാവുകയും ചെയ്യുന്നു. ഖുർആൻ വ്യാപാരത്തെയും പലിശയെയും വ്യക്തമായി വേർതിരിക്കുന്നു:</p>
<blockquote><span class="ar-quote">وَأَحَلَّ اللَّهُ الْبَيْعَ وَحَرَّمَ الرِّبَا</span>"അല്ലാഹു കച്ചവടം അനുവദിക്കുകയും പലിശ നിരോധിക്കുകയും ചെയ്തിരിക്കുന്നു." (സൂറത്തുൽ ബഖറ, 2:275)</blockquote>
<h2>പരസ്പര സമ്മതം എന്ന അടിസ്ഥാനം</h2>
<p>ഏതൊരു കച്ചവടത്തിന്റെയും ആത്മാവ് വ്യക്തമായ അറിവോടെയുള്ള പരസ്പര സമ്മതമാണ് (തറാളി). നിർബന്ധമോ വഞ്ചനയോ മറച്ചുവെച്ച നിബന്ധനകളോ ഈ തത്ത്വത്തിന് വിരുദ്ധമാണ്:</p>
<blockquote><span class="ar-quote">يَا أَيُّهَا الَّذِينَ آمَنُوا لَا تَأْكُلُوا أَمْوَالَكُم بَيْنَكُم بِالْبَاطِلِ إِلَّا أَن تَكُونَ تِجَارَةً عَن تَرَاضٍ مِّنكُمْ</span>"സത്യവിശ്വാസികളേ, നിങ്ങളുടെ പരസ്പര സമ്മതത്തോടെയുള്ള വ്യാപാരത്തിലൂടെയല്ലാതെ നിങ്ങൾ അന്യായമായി പരസ്പരം സ്വത്തുക്കൾ തിന്നരുത്." (സൂറത്തുന്നിസാഅ്, 4:29)</blockquote>
<h2>ഹലാൽ സമ്പാദനത്തിന്റെ പ്രധാന ലക്ഷ്യങ്ങൾ</h2>
<ul>
  <li><strong>യഥാർത്ഥ മൂല്യനിർമ്മാണം:</strong> യഥാർത്ഥ ഉൽപ്പന്നങ്ങൾ, സേവനങ്ങൾ, അല്ലെങ്കിൽ അധ്വാനം എന്നിവയിലൂടെയാവണം ലാഭം.</li>
  <li><strong>സുതാര്യത (ബയാൻ):</strong> അളവ്, ഗുണമേന്മ, വില, ന്യൂനതകൾ എന്നിവ വ്യക്തമാക്കുക.</li>
  <li><strong>കരാർ പാലനം:</strong> എഴുതിയതും വാക്കാൽ നൽകിയതുമായ വാഗ്ദാനങ്ങൾ കൃത്യമായി പാലിക്കുക (5:1).</li>
  <li><strong>സാമൂഹിക നീതി:</strong> പൂഴ്ത്തിവെപ്പും തൊഴിലാളി ചൂഷണവും ഒഴിവാക്കി മാന്യമായി വ്യാപാരം നടത്തുക.</li>
</ul>`,
    },
    quranRefs: ['Surah Al-Baqarah 2:275', 'Surah An-Nisa 4:29', 'Surah Al-Ma’idah 5:1'],
    hadithRefs: ['Jami‘ at-Tirmidhi, 1209'],
    references: ['Al-Qurtubi, Al-Jami‘ li-Ahkam al-Quran (commentary on 2:275 and 4:29)', 'Ibn Qudamah, Al-Mughni (Kitab al-Buyu‘)'],
    author: 'MATJAR Editorial Desk',
    reviewer: 'Educational Review',
    reviewStatus: 'educational',
    featuredImage: IMG_HERO,
    readingTime: 6,
    featured: true,
    popular: true,
    published: true,
  },
  {
    id: 'art-honesty-amanah',
    slug: 'honesty-and-amanah-in-business',
    categoryId: 'cat-amanah-ethics',
    section: 'learn',
    arabicTitle: 'الصدق والأمانة في البيع',
    title: {
      en: 'Honesty, Amanah & Fair Weights in the Marketplace',
      ar: 'الصدق والأمانة وإيفاء الكيل والميزان في السوق',
      ml: 'വിപണിയിലെ സത്യസന്ധത, അമാനത്ത്, നീതിയുക്തമായ അളവുതൂക്കങ്ങൾ',
    },
    summary: {
      en: 'How truthfulness, full disclosure of defects, and accurate weights build trust and lasting blessing in trade.',
      ar: 'كيف يصنع الصدق والإفصاح عن العيوب وإقامة الوزن بالقسط ثقةً راسخة وبركة دائمة في التجارة.',
      ml: 'സത്യസന്ധത, ന്യൂനതകൾ തുറന്നുപറയൽ, കൃത്യമായ തൂക്കം എന്നിവ വ്യാപാരത്തിൽ ബറകത്ത് കൊണ്ടുവരുന്നത് എങ്ങനെ.',
    },
    content: {
      en: `<h2>The Warning Against Shortchanging</h2>
<p>Few commercial abuses receive sharper Quranic censure than manipulating weights, measures, digital quantities, or deliverables. Surah Al-Mutaffifin opens with an unmistakable warning against those who demand full measure for themselves while giving less to others:</p>
<blockquote><span class="ar-quote">وَيْلٌ لِّلْمُطَفِّفِينَ ۝ الَّذِينَ إِذَا اكْتَالُوا عَلَى النَّاسِ يَسْتَوْفُونَ ۝ وَإِذَا كَالُوهُمْ أَو وَّزَنُوهُمْ يُخْسِرُونَ</span>"Woe to those who give less than due—who, when they take a measure from people, take in full; but if they give by measure or weight, they cause loss." (Surah Al-Mutaffifin, 83:1–3)</blockquote>
<h2>Modern Applications of "Fair Measure"</h2>
<p>Beyond physical scales, <em>tatfif</em> applies equally to contemporary business deliverables: billing hours accurately, delivering promised software features, honoring advertised weights after packaging, and avoiding inflated online reviews.</p>
<h2>Prohibition of Concealing Defects</h2>
<p>The Prophet (peace and blessings be upon him) famously rejected deceptive concealment in the marketplace with the concise maxim: <em>"He who cheats is not one of us"</em> (Sahih Muslim, 102). Disclosing flaws openly protects the buyer and preserves the merchant’s reputation and spiritual reward.</p>
<h2>Rights of Buyers and Sellers</h2>
<table>
  <thead><tr><th>Seller Responsibilities</th><th>Buyer Responsibilities</th></tr></thead>
  <tbody>
    <tr><td>Describe quality, origin, and defects honestly</td><td>Inspect agreed specifications before confirming</td></tr>
    <tr><td>Deliver exact quantity and promised timing</td><td>Pay agreed price on time without unjust delay</td></tr>
    <tr><td>Honor return/option rights fairly</td><td>Avoid malicious cancellations or false defect claims</td></tr>
  </tbody>
</table>`,
      ar: `<h2>التحذير من التطفيف في الكيل والميزان</h2>
<p>جاء التحذير القرآني صريحاً وحازماً ضد كل صورة من صور إنقاص الحقوق في البيع والتسليم:</p>
<blockquote><span class="ar-quote">وَيْلٌ لِّلْمُطَفِّفِينَ ۝ الَّذِينَ إِذَا اكْتَالُوا عَلَى النَّاسِ يَسْتَوْفُونَ ۝ وَإِذَا كَالُوهُمْ أَو وَّزَنُوهُمْ يُخْسِرُونَ</span>سورة المطففين: 1–3</blockquote>
<h2>صور التطفيف المعاصرة</h2>
<p>لا يقتصر إيفاء الميزان على الموازين التقليدية، بل يشمل دقة حساب ساعات العمل، وتسليم مواصفات الخدمات الرقمية كما وُعد بها، والامتناع عن التلاعب بالوزن الصافي أو التقييمات المصطنعة.</p>
<h2>تحريم الغش وكتمان العيوب</h2>
<p>ثبت عن النبي ﷺ قوله: «مَنْ غَشَّ فَلَيْسَ مِنِّي» (صحيح مسلم: 102). فالإفصاح الصادق عن عيوب السلعة صيانةٌ لحق المشتري وسبب لبقاء البركة والسمعة الطيبة.</p>`,
      ml: `<h2>അളവിലും തൂക്കത്തിലും കൃത്രിമം കാണിക്കുന്നതിനെതിരായ മുന്നറിയിപ്പ്</h2>
<p>സൂറത്തുൽ മുതഫ്ഫിഫീൻ ആരംഭിക്കുന്നത് തന്നെ അളവുതൂക്കങ്ങളിൽ കൃത്രിമം കാണിക്കുന്നവർക്കുള്ള കർശന താക്കീതോടെയാണ്:</p>
<blockquote><span class="ar-quote">وَيْلٌ لِّلْمُطَفِّفِينَ ۝ الَّذِينَ إِذَا اكْتَالُوا عَلَى النَّاسِ يَسْتَوْفُونَ ۝ وَإِذَا كَالُوهُمْ أَو وَّزَنُوهُمْ يُخْسِرُونَ</span>സൂറത്തുൽ മുതഫ്ഫിഫീൻ: 83:1–3</blockquote>
<h2>ആധുനിക വ്യാപാരത്തിലെ 'കൃത്യമായ അളവ്'</h2>
<p>സാധാരണ ത്രാസുകൾക്ക് പുറമെ, ജോലി സമയം കൃത്യമായി രേഖപ്പെടുത്തുക, പാക്കേജിംഗ് കഴിഞ്ഞ് യഥാർത്ഥ തൂക്കം ഉറപ്പാക്കുക, വ്യാജ ഓൺലൈൻ റിവ്യൂകൾ ഒഴിവാക്കുക എന്നിവയെല്ലാം ഇതിൽ ഉൾപ്പെടുന്നു.</p>
<h2>ന്യൂനതകൾ മറച്ചുവെക്കുന്നതിനുള്ള വിലക്ക്</h2>
<p><em>"വഞ്ചിക്കുന്നവൻ നമ്മിൽ പെട്ടവനല്ല"</em> (സ്വഹീഹ് മുസ്ലിം, 102) എന്ന പ്രവാചക വചനം വ്യാപാര സത്യസന്ധതയുടെ ആണിക്കല്ലാണ്.</p>`,
    },
    quranRefs: ['Surah Al-Mutaffifin 83:1–3'],
    hadithRefs: ['Sahih Muslim, 102', 'Sahih al-Bukhari, 2079'],
    references: ['Sahih Muslim, Kitab al-Iman (102)', 'Ibn Taymiyyah, Al-Hisbah fi al-Islam'],
    author: 'MATJAR Editorial Desk',
    reviewer: 'Educational Review',
    reviewStatus: 'educational',
    featuredImage: IMG_SCALE,
    readingTime: 5,
    featured: true,
    popular: true,
    published: true,
  },
  {
    id: 'art-fiqh-bay',
    slug: 'fiqh-bay-and-conditions-of-sale',
    categoryId: 'cat-fiqh-contracts',
    section: 'fiqh',
    arabicTitle: 'البيع وشروط البيع والخيار',
    title: {
      en: 'Bay‘ (Sale Contracts), Conditions of Validity & Khiyar',
      ar: 'البيع وشروط صحته وأحكام الخيار',
      ml: 'ബയ്അ് (വിൽപ്പന കരാർ), സാധുതാ നിബന്ധനകൾ, ഖിയാർ',
    },
    summary: {
      en: 'Essential pillars, seven classical conditions for valid sales, and the contractual options of rescission (Khiyar).',
      ar: 'أركان البيع وشروط صحته السبعة وأنواع الخيار التي تحمي حقوق المتعاقدين.',
      ml: 'വിൽപ്പന കരാറിന്റെ തൂണുകൾ, സാധുതയ്ക്കുള്ള നിബന്ധനകൾ, റദ്ദാക്കാനുള്ള അവകാശം (ഖിയാർ).',
    },
    content: {
      en: `<h2>Definition of Bay‘ (البيع)</h2>
<p>In Fiqh al-Muamalat, <em>Bay‘</em> refers to the exchange of owned, permissible property for another counter-value with mutual consent, transferring ownership permanently. The Hanafi school emphasizes offer and acceptance (<em>ijab</em> and <em>qabul</em>), while the majority count three pillars: the contracting parties, the subject matter (goods and price), and the expression of contract.</p>
<h2>Core Conditions of a Valid Sale (شروط البيع)</h2>
<ol>
  <li><strong>Mutual Consent:</strong> Free from coercion or deceit (Quran 4:29).</li>
  <li><strong>Legal Capacity:</strong> Both parties are sane and of sound judgment.</li>
  <li><strong>Lawful Subject Matter:</strong> Goods must be permissible (<em>mubah</em>) and beneficial under Islamic law.</li>
  <li><strong>Ownership / Authority:</strong> The seller owns the item or acts as an authorized agent (<em>wakil</em>).</li>
  <li><strong>Ability to Deliver:</strong> The item can actually be delivered without undue uncertainty.</li>
  <li><strong>Knowledge of Goods:</strong> Clear description, inspection, or sample eliminating gross ambiguity.</li>
  <li><strong>Known Price:</strong> Unambiguous total price and payment schedule at the time of contract.</li>
</ol>
<h2>Options of Rescission (الخيار — Khiyar)</h2>
<p><em>Khiyar</em> gives contracting parties defined windows to confirm or cancel a sale:</p>
<ul>
  <li><strong>Khiyar al-Majlis (Session Option):</strong> Recognized by the Shafi‘i and Hanbali schools (based on Sahih al-Bukhari, 2079) until the parties part ways; the Hanafi and Maliki schools hold the contract binding upon offer and acceptance.</li>
  <li><strong>Khiyar ash-Shart (Stipulated Option):</strong> An agreed inspection or return period (e.g., 3 days or commercial return policy).</li>
  <li><strong>Khiyar al-‘Ayb (Defect Option):</strong> Right to cancel or seek redress if a hidden pre-existing defect is discovered.</li>
</ul>`,
      ar: `<h2>تعريف البيع في فقه المعاملات</h2>
<p>البيع هو مبادلة مالٍ بمالٍ على وجه التمليك بالتراضي. ويعتبر الحنفية أن ركنه الإيجاب والقبول فقط، بينما يجعل الجمهور أركانه ثلاثة: العاقدان، والمعقود عليه (الثمن والمثمن)، والصيغة.</p>
<h2>شروط صحة البيع الأساسية</h2>
<ol>
  <li>التراضي بين المتعاقدين دون إكراه (النساء: 29).</li>
  <li>أهلية التعاقد (التمييز والرشد).</li>
  <li>أن تكون السلعة مباحة النفع شرعاً.</li>
  <li>ملك البائع للمبيع أو وجود وكالة صحيحة.</li>
  <li>القدرة على التسليم الفعلي أو الحكمي.</li>
  <li>العلم بالمبيع بما ينفي الجهالة الفاحشة.</li>
  <li>معلومية الثمن وأجل السداد عند العقد.</li>
</ol>
<h2>أحكام الخيار</h2>
<ul>
  <li><strong>خيار المجلس:</strong> يثبت عند الشافعية والحنابلة ما لم يتفرقا (البخاري: 2079)، بينما يرى الحنفية والمالكية لزوم العقد بمجرد الإيجاب والقبول.</li>
  <li><strong>خيار الشرط:</strong> الاتفاق على مهلة معلومة للتفكير أو الفحص وإرجاع السلعة.</li>
  <li><strong>خيار العيب:</strong> حق المشتري في الفسخ أو الأرش عند ظهور عيب قديم خفي.</li>
</ul>`,
      ml: `<h2>ബയ്അ് (വിൽപ്പന കരാർ) നിർവ്വചനം</h2>
<p>പരസ്പര സമ്മതത്തോടെ അനുവദനീയമായ ഒരു ധനത്തിന് പകരമായി മറ്റൊരു ധനം ഉടമസ്ഥത കൈമാറുന്ന രീതിയാണ് ഫിഖ്ഹിൽ <em>ബയ്അ്</em> എന്നറിയപ്പെടുന്നത്.</p>
<h2>സാധുവായ കച്ചവടത്തിന്റെ പ്രധാന നിബന്ധനകൾ</h2>
<ol>
  <li>നിർബന്ധമില്ലാത്ത പരസ്പര സമ്മതം (ഖുർആൻ 4:29).</li>
  <li>കരാറിലേർപ്പെടുന്നവരുടെ വിവേകവും യോഗ്യതയും.</li>
  <li>വിൽക്കുന്ന വസ്തു ഇസ്ലാമികമായി അനുവദനീയമായിരിക്കുക.</li>
  <li>വിൽക്കുന്നയാൾ ഉൽപ്പന്നത്തിന്റെ ഉടമയോ അധികാരപ്പെടുത്തിയ ഏജന്റോ ആയിരിക്കുക.</li>
  <li>കൈമാറ്റം ചെയ്യാനുള്ള പ്രായോഗിക കഴിവ്.</li>
  <li>ഉൽപ്പന്നത്തെക്കുറിച്ചുള്ള വ്യക്തമായ അറിവ്.</li>
  <li>കൃത്യമായ വിലയും പേയ്‌മെന്റ് സമയവും.</li>
</ol>
<h2>ഖിയാർ (റദ്ദാക്കാനുള്ള അവകാശം)</h2>
<p>കരാറിന് ശേഷം ഇരുകൂട്ടരുടെയും സുരക്ഷിതത്വത്തിനായി നിശ്ചിത സമയത്തിനുള്ളിൽ ഇടപാട് തുടരാനോ റദ്ദാക്കാനോ നൽകുന്ന അവകാശമാണ് ഖിയാർ. ഖിയാറുൽ മജ്‌ലിസിന്റെ കാര്യത്തിൽ ശാഫിഈ-ഹൻബലി മദ്ഹബുകളും ഹനഫി-മാലികി മദ്ഹബുകളും തമ്മിൽ അംഗീകൃത കർമ്മശാസ്ത്ര അഭിപ്രായവ്യത്യാസമുണ്ട്.</p>`,
    },
    quranRefs: ['Surah An-Nisa 4:29', 'Surah Al-Baqarah 2:275'],
    hadithRefs: ['Sahih al-Bukhari, 2079', 'Sahih Muslim, 1532'],
    references: ['Ibn Rushd, Bidayat al-Mujtahid (Kitab al-Buyu‘)', 'Ibn Qudamah, Al-Mughni'],
    author: 'MATJAR Editorial Desk',
    reviewer: 'Educational Review',
    reviewStatus: 'educational',
    featuredImage: IMG_MUAMALAT,
    readingTime: 8,
    featured: true,
    popular: true,
    published: true,
  },
  {
    id: 'art-fiqh-riba',
    slug: 'fiqh-riba-principles',
    categoryId: 'cat-fiqh-prohibitions',
    section: 'fiqh',
    arabicTitle: 'الربا',
    title: {
      en: 'Riba: Understanding the Prohibition of Usury & Interest',
      ar: 'الربا: مفهومه وأقسامه وحكمة تحريمه',
      ml: 'രിബ (പലിശ): നിർവ്വചനവും വിഭാഗങ്ങളും നിരോധന കാരണവും',
    },
    summary: {
      en: 'Clarifying Riba an-Nasi’ah and Riba al-Fadl, their Quranic and Hadith foundations, and how trade differs from interest.',
      ar: 'توضيح ربا النسيئة وربا الفضل وأدلتهما من القرآن والسنة والفرق الجوهري بين الربا والربح التجاري.',
      ml: 'രിബ അന്നസീഅയും രിബ അൽ-ഫള്ലും എന്താണെന്നും വ്യാപാര ലാഭവും പലിശയും തമ്മിലുള്ള വ്യത്യാസവും.',
    },
    content: {
      en: `<h2>Meaning of Riba (الربا)</h2>
<p>Linguistically, <em>riba</em> means increase or growth. Legally, it refers to an unjustified, stipulated excess in a loan or specific exchange contracts without legitimate commercial counter-value or risk-sharing.</p>
<h2>Two Primary Categories</h2>
<ul>
  <li><strong>Riba an-Nasi’ah (Debt/Delay Interest):</strong> Any contractual increase demanded solely in exchange for extending time on a loan or overdue debt.</li>
  <li><strong>Riba al-Fadl (Surplus in Equal-Item Barter):</strong> Unequal exchange of identical ribawi commodities (such as gold for gold, silver for silver, wheat for wheat) in the famous Hadith narrated by ‘Ubadah ibn as-Samit (Sahih Muslim, 1587).</li>
</ul>
<h2>Why Profit Differs from Riba</h2>
<table>
  <thead><tr><th>Lawful Trade Profit</th><th>Riba (Interest)</th></tr></thead>
  <tbody>
    <tr><td>Tied to a real asset, good, or service</td><td>Tied to money lending over time alone</td></tr>
    <tr><td>Seller bears market and ownership risk</td><td>Guaranteed excess regardless of borrower outcome</td></tr>
    <tr><td>Price is fixed upon contract</td><td>Compounds when borrower faces hardship</td></tr>
  </tbody>
</table>
<p>In place of compounding late fees, the Quran urges respite for genuinely struggling debtors (Surah Al-Baqarah, 2:280).</p>`,
      ar: `<h2>معنى الربا في الفقه الإسلامي</h2>
<p>الربا لغةً الزيادة، واصطلاحاً كل زيادة مشروطة في قرض أو مبادلة أصناف ربوية دون عوض تجاري مشروع أو تحمّل لمخاطر الملكية.</p>
<h2>أقسام الربا الرئيسة</h2>
<ul>
  <li><strong>ربا النسيئة (ربا الديون):</strong> الزيادة المشروطة مقابل تأجيل أجل الدين أو القرض.</li>
  <li><strong>ربا الفضل:</strong> الزيادة في مبادلة جنس ربوي بجنسه مع التفاضل (كالذهب بالذهب أو البر بالبر)، كما في حديث عبادة بن الصامت في صحيح مسلم (1587).</li>
</ul>
<h2>الفرق بين الربح والربا</h2>
<p>في التجارة يكتسب البائع الربح مقابل نقل ملكية سلعة حقيقية وتحمّل مخاطرها، أما في الربا فيشترط المقرض زيادة مضمونة لمجرد مرور الزمن دون مشاركة في النتيجة. وقد أرشد القرآن الكريم إلى إنظار المعسر بدلاً من استغلال تعثره (البقرة: 280).</p>`,
      ml: `<h2>രിബ എന്ന പദത്തിന്റെ അർത്ഥം</h2>
<p>ഭാഷാപരമായി <em>രിബ</em> എന്നാൽ വർദ്ധനവ് എന്നാണ്. കർമ്മശാസ്ത്രപരമായി, കടമിടപാടുകളിലോ ചില പ്രത്യേക കൈമാറ്റങ്ങളിലോ യാതൊരു കച്ചവട മൂല്യവുമില്ലാതെ നിബന്ധനയായി വാങ്ങുന്ന അധിക തുകയാണ് പലിശ.</p>
<h2>പ്രധാന വിഭാഗങ്ങൾ</h2>
<ul>
  <li><strong>രിബ അന്നസീഅ:</strong> കടം തിരിച്ചടയ്ക്കാനുള്ള കാലാവധി നീട്ടുന്നതിന് പകരമായി നിശ്ചയിക്കുന്ന അധിക തുക.</li>
  <li><strong>രിബ അൽ-ഫള്ൽ:</strong> സ്വർണ്ണം സ്വർണ്ണത്തിന് പകരമായും ഗോതമ്പ് ഗോതമ്പിന് പകരമായും അളവ് വ്യത്യാസത്തോടെ കൈമാറ്റം ചെയ്യുന്നത് (സ്വഹീഹ് മുസ്ലിം, 1587).</li>
</ul>
<h2>വ്യാപാര ലാഭവും പലിശയും തമ്മിലുള്ള വ്യത്യാസം</h2>
<p>കച്ചവടത്തിൽ ഒരു യഥാർത്ഥ വസ്തുവിന്റെ കൈമാറ്റവും വിപണിയിലെ റിസ്കും ഉണ്ട്. പലിശയിൽ സമയത്തിന് പകരമായി യാതൊരു റിസ്കുമില്ലാതെ ഉറപ്പുള്ള വർദ്ധനവാണ് ഈടാക്കുന്നത്. പ്രയാസപ്പെടുന്ന കടക്കാരന് സാവകാശം നൽകാനാണ് ഖുർആൻ (2:280) കൽപ്പിക്കുന്നത്.</p>`,
    },
    quranRefs: ['Surah Al-Baqarah 2:275', 'Surah Al-Baqarah 2:280'],
    hadithRefs: ['Sahih Muslim, 1587'],
    references: ['Sahih Muslim, Kitab al-Musaqah (1587)', 'Bidayat al-Mujtahid, Chapter on Riba'],
    author: 'MATJAR Editorial Desk',
    reviewer: 'Educational Review',
    reviewStatus: 'educational',
    featuredImage: IMG_MUAMALAT,
    readingTime: 7,
    featured: false,
    popular: true,
    published: true,
  },
  {
    id: 'art-fiqh-gharar',
    slug: 'fiqh-gharar-uncertainty',
    categoryId: 'cat-fiqh-prohibitions',
    section: 'fiqh',
    arabicTitle: 'الغرر',
    title: {
      en: 'Gharar: Excessive Uncertainty in Commercial Agreements',
      ar: 'الغرر الفاحش وأثره في العقود التجارية',
      ml: 'ഗറർ: കരാറുകളിലെ അമിത അനിശ്ചിതത്വം',
    },
    summary: {
      en: 'Distinguishing prohibited major uncertainty (gharar fahish) from minor, unavoidable business risks (gharar yasir).',
      ar: 'الفرق بين الغرر الفاحش المفسد للعقد والغرر اليسير الذي لا تنفك عنه المعاملات اليومية.',
      ml: 'കരാറിനെ അസാധുവാക്കുന്ന വലിയ അനിശ്ചിതത്വവും സാധാരണ വ്യാപാരത്തിലെ ചെറിയ അപകടസാധ്യതയും.',
    },
    content: {
      en: `<h2>The Prophetic Rule</h2>
<p>Abu Hurayrah narrated that the Prophet (peace and blessings be upon him) prohibited a sale involving <em>gharar</em> (Sahih Muslim, 1513). Gharar occurs when essential contract terms—such as existence, quantity, exact specification, price, or delivery—are left dangerously ambiguous.</p>
<h2>Major vs. Minor Uncertainty</h2>
<p>Classical jurists recognized that zero uncertainty is impossible in real-world markets. Therefore, they distinguish:</p>
<ul>
  <li><strong>Gharar Fahish (Major / Excessive):</strong> Destroys fairness and invites disputes (e.g., selling an unspecified box with hidden contents, or pricing left entirely to later unilateral choice).</li>
  <li><strong>Gharar Yasir (Minor / Tolerated):</strong> Customary and practically unavoidable (e.g., slight variations in natural produce or renting a hotel room where exact utility usage varies modestly).</li>
</ul>
<div class="note-box"><strong>Important Distinction:</strong> Ordinary market risk (whether a product sells well) is NOT gharar. Entrepreneurial risk-taking is lawful and encouraged when paired with clear contracts.</div>`,
      ar: `<h2>الأصل النبوي في النهي عن الغرر</h2>
<p>عن أبي هريرة رضي الله عنه أن النبي ﷺ نهى عن بيع الغرر (صحيح مسلم: 1513). ويقع الغرر حين يغيب الوضوح في أركان العقد الأساسية كالمبيع أو الثمن أو الأجل.</p>
<h2>الغرر الفاحش والغرر اليسير</h2>
<ul>
  <li><strong>الغرر الفاحش:</strong> جهالة جسيمة تفضي إلى النزاع وأكل المال بالباطل.</li>
  <li><strong>الغرر اليسير:</strong> ما لا تخلو منه المعاملات عادةً ويعفى عنه رفعاً للحرج، كشراء ثمار مغطاة بقشرها الطبيعي أو اختلاف يسير في استهلاك المنافع.</li>
</ul>
<p>ولا يُعدّ الخطر التجاري المعتاد (كاحتمال كساد السلعة أو تغير سعر السوق) من الغرر المنهي عنه.</p>`,
      ml: `<h2>ഗററിനെക്കുറിച്ചുള്ള പ്രവാചക നിർദ്ദേശം</h2>
<p>ഗറർ (അമിത അനിശ്ചിതത്വം) കലർന്ന കച്ചവടം നബി ﷺ നിരോധിച്ചതായി സ്വഹീഹ് മുസ്ലിം (1513) രേഖപ്പെടുത്തുന്നു. ഉൽപ്പന്നത്തിന്റെ ഗുണമേന്മ, അളവ്, വില, കൈമാറ്റ തീയതി എന്നിവ വ്യക്തമാക്കാതിരിക്കുമ്പോഴാണ് ഗറർ സംഭവിക്കുന്നത്.</p>
<h2>വലിയ ഗററും ചെറിയ ഗററും</h2>
<ul>
  <li><strong>ഗറർ ഫാഹിശ് (അമിതമായത്):</strong> കച്ചവടത്തിൽ തർക്കങ്ങൾക്കും ചൂഷണത്തിനും കാരണമാകുന്ന അവ്യക്തത. ഇത് നിരോധിക്കപ്പെട്ടിരിക്കുന്നു.</li>
  <li><strong>ഗറർ യസീർ (നിസ്സാരമായത്):</strong> നിത്യജീവിതത്തിലെ ഇടപാടുകളിൽ ഒഴിവാക്കാനാവാത്ത ചെറിയ വ്യത്യാസങ്ങൾ. ഇവ പൊറുക്കപ്പെടുന്നതാണ്.</li>
</ul>`,
    },
    quranRefs: ['Surah An-Nisa 4:29'],
    hadithRefs: ['Sahih Muslim, 1513'],
    references: ['Al-Qarafi, Al-Furuq (discussion on minor vs major gharar)', 'Ibn Rushd, Bidayat al-Mujtahid'],
    author: 'MATJAR Editorial Desk',
    reviewer: 'Educational Review',
    reviewStatus: 'educational',
    featuredImage: IMG_SCALE,
    readingTime: 5,
    featured: false,
    popular: false,
    published: true,
  },
  {
    id: 'art-fiqh-ihtikar',
    slug: 'fiqh-ihtikar-hoarding',
    categoryId: 'cat-fiqh-prohibitions',
    section: 'fiqh',
    arabicTitle: 'الاحتكار',
    title: {
      en: 'Ihtikar (Hoarding) & Protecting Essential Public Supply',
      ar: 'الاحتكار وأثره في إفساد الأسواق',
      ml: 'ഇഹ്തികാർ (പൂഴ്ത്തിവെപ്പും) വിപണി സംരക്ഷണവും',
    },
    summary: {
      en: 'When lawful inventory holding crosses into prohibited monopoly hoarding during public need.',
      ar: 'الفرق بين التخزين التجاري المشروع والاحتكار المحرم الذي يضيق على الناس.',
      ml: 'സാധാരണ സ്റ്റോക്ക് സൂക്ഷിക്കുന്നതും നിരോധിക്കപ്പെട്ട പൂഴ്ത്തിവെപ്പും തമ്മിലുള്ള വ്യത്യാസം.',
    },
    content: {
      en: `<h2>Definition of Ihtikar</h2>
<p>The Prophet (peace and blessings be upon him) stated: <em>"Whoever hoards is a sinner"</em> (Sahih Muslim, 1605). In jurisprudence, <em>ihtikar</em> generally means deliberately withholding essential goods from the market specifically to create artificial scarcity and drive up prices to the public’s detriment.</p>
<h2>What Is NOT Hoarding</h2>
<ul>
  <li>Normal seasonal warehousing to stabilize supply chains.</li>
  <li>Storing one’s own harvest or household provisions.</li>
  <li>Holding non-monopolized inventory when abundant alternatives exist in the market.</li>
</ul>
<p>Scholars differ on whether prohibited hoarding applies strictly to staple foods (as emphasized by many classical Shafi‘i and Hanbali texts) or extends to any essential public necessity—such as medicine or fuel during a crisis (a broader view favored by several Maliki and Hanafi jurists).</p>`,
      ar: `<h2>معنى الاحتكار</h2>
<p>قال النبي ﷺ: «لَا يَحْتَكِرُ إِلَّا خَاطِئٌ» (صحيح مسلم: 1605). والمقصود بالاحتكار حبس السلع التي يحتاج إليها الناس بقصد تقليل المعروض ورفع الأسعار إضراراً بالعامة.</p>
<h2>الفرق بين التخزين والاحتكار</h2>
<p>التخزين التجاري المعتاد لحفظ سلاسل الإمداد أو ادخار حاجة الأسرة لا يُعد احتكاراً محرماً. وقد اختلف الفقهاء في شمول التحريم لغير الأقوات الأساسية من الأدوية والمنافع الضرورية التي يتضرر الناس بحبسها.</p>`,
      ml: `<h2>ഇഹ്തികാർ നിർവ്വചനം</h2>
<p><em>"പൂഴ്ത്തിവെപ്പ് നടത്തുന്നവൻ പാപിയാണ്"</em> (സ്വഹീഹ് മുസ്ലിം, 1605). കൃത്രിമ ക്ഷാമം സൃഷ്ടിച്ച് വില ഉയർത്താനായി അവശ്യ സാധനങ്ങൾ വിപണിയിൽ നിന്ന് തടഞ്ഞുവെക്കുന്നതാണ് ഇഹ്തികാർ.</p>
<h2>സാധാരണ സ്റ്റോക്കിംഗും പൂഴ്ത്തിവെപ്പും</h2>
<p>വിതരണ ശൃംഖല നിലനിർത്താൻ സാധനങ്ങൾ സൂക്ഷിക്കുന്നത് പൂഴ്ത്തിവെപ്പല്ല. ഭക്ഷ്യധാന്യങ്ങൾക്ക് പുറമെ മരുന്നുകളും മറ്റ് അവശ്യ വസ്തുക്കളും പൂഴ്ത്തിവെക്കുന്നത് നിരോധനത്തിൽ ഉൾപ്പെടുമോ എന്നതിൽ പണ്ഡിതർക്കിടയിൽ വിശാലമായ ചർച്ചകളുണ്ട്.</p>`,
    },
    quranRefs: ['Surah Al-Ma’idah 5:2'],
    hadithRefs: ['Sahih Muslim, 1605'],
    references: ['Sahih Muslim, Kitab al-Musaqah (1605)', 'Ibn Taymiyyah, Al-Hisbah fi al-Islam'],
    author: 'MATJAR Editorial Desk',
    reviewer: 'Educational Review',
    reviewStatus: 'educational',
    featuredImage: IMG_SCALE,
    readingTime: 4,
    featured: false,
    popular: false,
    published: true,
  },
  {
    id: 'art-fiqh-debts',
    slug: 'fiqh-debts-rahn-kafalah-wakalah',
    categoryId: 'cat-fiqh-obligations',
    section: 'fiqh',
    arabicTitle: 'أحكام الديون والرهن والكفالة والوكالة',
    title: {
      en: 'Rules of Debt, Rahn (Collateral), Kafalah & Wakalah',
      ar: 'أحكام الديون والرهن والكفالة والوكالة',
      ml: 'കടം, പണയം (റഹ്‌ൻ), ജാമ്യം (കഫാല), വകാലത്ത് നിയമങ്ങൾ',
    },
    summary: {
      en: 'Four classical instruments that safeguard credit, trust, and agency in Islamic commercial law.',
      ar: 'أربع أدوات فقهية كلاسيكية لتوثيق الحقوق وتأمين المعاملات الآجلة.',
      ml: 'സാമ്പത്തിക ഇടപാടുകളിൽ അവകാശങ്ങൾ സംരക്ഷിക്കുന്ന നാല് പ്രധാന ഫിഖ്ഹ് കരാറുകൾ.',
    },
    content: {
      en: `<h2>1. Documenting Debts (أحكام الديون)</h2>
<p>The longest verse in the Quran (Surah Al-Baqarah, 2:282) instructs believers to write down deferred obligations clearly with defined amounts, maturity dates, and witnesses. When a debtor experiences genuine hardship, the creditor is urged to grant respite (2:280).</p>
<h2>2. Rahn — Collateral Pledge (الرهن)</h2>
<p><em>Rahn</em> allows holding a lawful asset as security against a confirmed debt. The pledgee may NOT use or profit from the collateral as a disguised loan benefit; its purpose is strictly recovery in case of default.</p>
<h2>3. Kafalah — Guarantee (الكفالة)</h2>
<p>A third party joins liability by guaranteeing payment or fulfillment of an obligation. Under classical rules, a guarantor does not normally charge an interest-like fee strictly for lending credit standing, though actual administrative expenses are discussed separately by modern councils.</p>
<h2>4. Wakalah — Agency (الوكالة)</h2>
<p>One party authorizes another to perform a lawful commercial act—buying, selling, collecting receivables, or managing funds—either gratuitously or for a clearly disclosed fixed or percentage fee.</p>`,
      ar: `<h2>1. توثيق الديون</h2>
<p>أمرت أطول آية في القرآن الكريم (البقرة: 282) بكتابة الديون المؤجلة وتحديد المبلغ والأجل بوضوح صوناً للحقوق ومنعاً للخصومات.</p>
<h2>2. الرهن</h2>
<p>توثيق دين بعين مشروعة يمكن استيفاء الحق من ثمنها عند التعذر، ولا يجوز للمرتهن الانتفاع بها مقابل القرض.</p>
<h2>3. الكفالة والضمان</h2>
<p>ضم ذمة الكفيل إلى ذمة الأصيل في المطالبة أو أداء الحق، ولا يُجعل الضمان وسيلة لربح ربوي مجرد.</p>
<h2>4. الوكالة</h2>
<p>تفويض شخص آخر للقيام بتصرف مالي مشروع كالبيع أو الشراء أو التحصيل، وتصح بأجر معلوم أو تبرعاً.</p>`,
      ml: `<h2>1. കടം രേഖപ്പെടുത്തൽ</h2>
<p>ഖുർആനിലെ ഏറ്റവും വലിയ ആയത്ത് (അൽ-ബഖറ, 2:282) കടമിടപാടുകൾ തുകയും തീയതിയും സഹിതം എഴുതി വെക്കാൻ നിർദ്ദേശിക്കുന്നു.</p>
<h2>2. റഹ്‌ൻ (പണയം)</h2>
<p>കടത്തിന് ഉറപ്പായി ഒരു വസ്തു സൂക്ഷിക്കുന്ന സംവിധാനമാണ് റഹ്‌ൻ. കടം നൽകിയയാൾ പണയ വസ്തുവിൽ നിന്ന് പലിശ സമാനമായ ലാഭം എടുക്കാൻ പാടില്ല.</p>
<h2>3. കഫാല (ജാമ്യം)</h2>
<p>മറ്റൊരാളുടെ ബാധ്യത ഏറ്റെടുക്കുന്ന കരാറാണ് കഫാല. വെറും ജാമ്യം നൽകിയതിന് പലിശ പോലുള്ള പ്രതിഫലം വാങ്ങുന്നത് കർമ്മശാസ്ത്രത്തിൽ വിലക്കപ്പെട്ടതാണ്.</p>
<h2>4. വകാലത്ത് (ഏജൻസി)</h2>
<p>വാങ്ങൽ, വിൽക്കൽ, തുക പിരിക്കൽ പോലുള്ള നിയമാനുസൃത കാര്യങ്ങൾക്കായി മറ്റൊരാളെ നിശ്ചിത പ്രതിഫലത്തിലോ സൗജന്യമായോ അധികാരപ്പെടുത്തുന്ന രീതിയാണ് വകാലത്ത്.</p>`,
    },
    quranRefs: ['Surah Al-Baqarah 2:282', 'Surah Al-Baqarah 2:283', 'Surah Al-Baqarah 2:280'],
    hadithRefs: ['Sahih al-Bukhari, 2068'],
    references: ['AAOIFI Shari‘ah Standards: Guarantees (5), Agency (23)', 'Ibn Qudamah, Al-Mughni'],
    author: 'MATJAR Editorial Desk',
    reviewer: 'Educational Review',
    reviewStatus: 'educational',
    featuredImage: IMG_MUAMALAT,
    readingTime: 6,
    featured: false,
    popular: false,
    published: true,
  },
  {
    id: 'art-model-murabaha',
    slug: 'islamic-model-murabaha',
    categoryId: 'cat-business-models',
    section: 'models',
    arabicTitle: 'المرابحة',
    title: {
      en: 'Murabaha (Cost-Plus Sale): Mechanics, Conditions & Risks',
      ar: 'المرابحة: آلية العمل وشروطها ومخاطرها',
      ml: 'മുറാബഹ (ചെലവ് + ലാഭ വിൽപ്പന): ഘടനയും നിബന്ധനകളും',
    },
    summary: {
      en: 'How transparent cost-plus sales operate lawfully—and why true ownership risk separates Murabaha from interest loans.',
      ar: 'كيف يعمل بيع المرابحة بوضوح وشفافية، ولماذا يفصل تملّك السلعة الفعلي بين المرابحة والقرض الربوي.',
      ml: 'ലാഭം തുറന്നുപറഞ്ഞുള്ള വിൽപ്പനയായ മുറാബഹയുടെ പ്രവർത്തന രീതിയും പലിശ വായ്പയിൽ നിന്നുള്ള വ്യത്യാസവും.',
    },
    content: {
      en: `<h2>What Is Murabaha?</h2>
<p><strong>Murabaha (المرابحة)</strong> is a trust-based sale (<em>bay‘ al-amanah</em>) in which the seller explicitly discloses the true acquisition cost of an asset and sells it to the buyer for that cost plus an agreed fixed profit margin or percentage.</p>
<h2>Essential Conditions</h2>
<ol>
  <li><strong>Prior Ownership & Possession:</strong> The seller must genuinely own and hold risk of the asset (actually or constructively) before executing the Murabaha sale.</li>
  <li><strong>Accurate Cost Disclosure:</strong> Misstating the original purchase cost violates the trust foundation of Murabaha.</li>
  <li><strong>Fixed Final Price:</strong> Once contracted, the deferred price cannot increase due to late payment.</li>
  <li><strong>Separate Promise & Sale:</strong> In Murabaha to the Purchase Orderer, the customer’s initial promise to purchase is distinct from the final binding sale contract.</li>
</ol>
<h2>Key Risks & Shariah Concerns</h2>
<p>When institutions skip genuine possession—merely handing cash to a buyer and adding markup—the structure risks collapsing into prohibited <em>riba</em>. Real asset risk, honest documentation, and proper invoice separation are indispensable.</p>`,
      ar: `<h2>ما هي المرابحة؟</h2>
<p>المرابحة من بيوع الأمانة، يبيع فيها التاجر السلعة برأس مالها الحقيقي مع زيادة ربح معلوم متفق عليه ومعلن للمشتري.</p>
<h2>الشروط الجوهرية لصحة المرابحة</h2>
<ol>
  <li><strong>التملك والقبض قبل البيع:</strong> لا يصح بيع السلعة بالمرابحة قبل أن تدخل في ملك البائع وضمانه.</li>
  <li><strong>الصدق في إعلان التكلفة:</strong> بيان الثمن الأصلي والمصاريف المعتبرة دون زيادة وهمية.</li>
  <li><strong>ثبات الثمن:</strong> لا تجوز زيادة الدين لاحقاً عند التأخر في السداد.</li>
  <li><strong>الفصل بين الوعد والعقد:</strong> التمييز الواضح بين وعد العميل بالشراء وبين إبرام البيع بعد التملك.</li>
</ol>`,
      ml: `<h2>മുറാബഹ എന്നാൽ എന്ത്?</h2>
<p>ഒരു ഉൽപ്പന്നത്തിന്റെ യഥാർത്ഥ വിലയും അതിന് മുകളിൽ ഈടാക്കുന്ന ലാഭവും വാങ്ങുന്നയാളോട് കൃത്യമായി തുറന്നുപറഞ്ഞ് വിൽക്കുന്ന കരാറാണ് <strong>മുറാബഹ</strong>.</p>
<h2>അടിസ്ഥാന നിബന്ധനകൾ</h2>
<ol>
  <li><strong>വിൽപ്പനയ്ക്ക് മുമ്പുള്ള ഉടമസ്ഥാവകാശം:</strong> ഉൽപ്പന്നം യഥാർത്ഥത്തിൽ സ്വന്തമാക്കുകയും അതിന്റെ നഷ്ടസാധ്യത ഏറ്റെടുക്കുകയും വേണം.</li>
  <li><strong>കൃത്യമായ ചെലവ് വെളിപ്പെടുത്തൽ:</strong> വാങ്ങിയ വില സത്യസന്ധമായി അറിയിക്കണം.</li>
  <li><strong>നിശ്ചിത വില:</strong> കരാർ കഴിഞ്ഞാൽ തവണ വൈകിയതിന്റെ പേരിൽ വില വർദ്ധിപ്പിക്കരുത്.</li>
</ol>`,
    },
    quranRefs: ['Surah Al-Baqarah 2:275', 'Surah An-Nisa 4:29'],
    hadithRefs: ['Sahih al-Bukhari, 2079'],
    references: ['AAOIFI Shari‘ah Standard No. 8 (Murabaha)', 'Ibn Rushd, Bidayat al-Mujtahid'],
    author: 'MATJAR Editorial Desk',
    reviewer: 'Educational Review',
    reviewStatus: 'educational',
    featuredImage: IMG_MODELS,
    readingTime: 6,
    featured: true,
    popular: true,
    published: true,
  },
  {
    id: 'art-model-mudarabah',
    slug: 'islamic-model-mudarabah',
    categoryId: 'cat-business-models',
    section: 'models',
    arabicTitle: 'المضاربة',
    title: {
      en: 'Mudarabah (Profit-Sharing Partnership)',
      ar: 'المضاربة: شركة المال والعمل',
      ml: 'മുളാറബ (മൂലധനവും അധ്വാനവും ചേർന്ന പങ്കാളിത്തം)',
    },
    summary: {
      en: 'How capital providers (rabb al-mal) and entrepreneurs (mudarib) share real profits and bear distinct risks.',
      ar: 'ضوابط الشراكة بين رب المال والمضارب في توزيع الأرباح وتحمّل الخسائر.',
      ml: 'മൂലധനം നൽകുന്നയാളും (റബ്ബുൽ മാൽ) സംരംഭകനും (മുളാരിബ്) ലാഭനഷ്ടങ്ങൾ പങ്കിടുന്ന രീതി.',
    },
    content: {
      en: `<h2>Structure of Mudarabah</h2>
<p>In <strong>Mudarabah (المضاربة)</strong>, one party provides 100% of the capital (<em>rabb al-mal</em>) while the other contributes management expertise and labor (<em>mudarib</em>). Profits are shared strictly as an agreed <strong>percentage ratio</strong> (e.g., 60% / 40%)—never a guaranteed fixed dollar amount.</p>
<h2>Loss Allocation Rule</h2>
<p>Unless the <em>mudarib</em> commits negligence, misconduct, or breaches agreed restrictions, financial losses fall exclusively on the capital provider, while the entrepreneur loses the value of their time and effort.</p>
<table>
  <thead><tr><th>Dimension</th><th>Capital Provider (Rabb al-Mal)</th><th>Entrepreneur (Mudarib)</th></tr></thead>
  <tbody>
    <tr><td>Contribution</td><td>Monetary capital</td><td>Management & labor</td></tr>
    <tr><td>Profit Share</td><td>Agreed % of actual profit</td><td>Agreed % of actual profit</td></tr>
    <tr><td>Loss (no negligence)</td><td>Bears financial loss</td><td>Loses uncompensated labor</td></tr>
  </tbody>
</table>`,
      ar: `<h2>هيكل عقد المضاربة</h2>
<p>المضاربة عقد شراكة يقدّم فيه أحد الطرفين رأس المال (رب المال) ويقدّم الآخر العمل والإدارة (المضارب). ويُشترط أن يُحدّد الربح بنسبة شائعة معلومة (مثل 60% و40%) لا بمبلغ مقطوع.</p>
<h2>قاعدة تحمّل الخسارة</h2>
<p>يتحمّل رب المال الخسارة المالية ما لم يقع تعدٍّ أو تقصير من المضارب، بينما يخسر المضارب جهده ووقته.</p>`,
      ml: `<h2>മുളാറബയുടെ ഘടന</h2>
<p>ഒരാൾ പൂർണ്ണ മൂലധനവും മറ്റൊരാൾ അധ്വാനവും മാനേജ്‌മെന്റും നൽകുന്ന കരാറാണ് <strong>മുളാറബ</strong>. ലാഭം ഒരു നിശ്ചിത തുകയായിട്ടല്ല, മറിച്ച് ശതമാനക്കണക്കിലാണ് (ഉദാ: 60% / 40%) നിശ്ചയിക്കേണ്ടത്.</p>
<h2>നഷ്ടം വഹിക്കുന്ന രീതി</h2>
<p>സംരംഭകന്റെ ഭാഗത്ത് വീഴ്ചയോ കരാർ ലംഘനമോ ഇല്ലെങ്കിൽ, സാമ്പത്തിക നഷ്ടം മൂലധനം നൽകിയയാളാണ് വഹിക്കേണ്ടത്; സംരംഭകന് തന്റെ അധ്വാനവും സമയവും നഷ്ടമാകും.</p>`,
    },
    quranRefs: ['Surah Al-Muzzammil 73:20 (context of travel for trade)'],
    hadithRefs: [],
    references: ['AAOIFI Shari‘ah Standard No. 13 (Mudarabah)', 'Ibn Qudamah, Al-Mughni'],
    author: 'MATJAR Editorial Desk',
    reviewer: 'Educational Review',
    reviewStatus: 'educational',
    featuredImage: IMG_MODELS,
    readingTime: 5,
    featured: false,
    popular: true,
    published: true,
  },
  {
    id: 'art-model-musharakah',
    slug: 'islamic-model-musharakah',
    categoryId: 'cat-business-models',
    section: 'models',
    arabicTitle: 'المشاركة',
    title: {
      en: 'Musharakah (Joint Equity Partnership)',
      ar: 'المشاركة: الشركة المالية وضوابط الربح والخسارة',
      ml: 'മുശാറക്ക (സംയുക്ത മൂലധന പങ്കാളിത്തം)',
    },
    summary: {
      en: 'Shared capital, shared governance, mutually agreed profit ratios, and strictly proportionate loss sharing.',
      ar: 'أسس اشتراك عدة أطراف في رأس المال والقرار والأرباح والخسائر بنسبة المساهمة.',
      ml: 'എല്ലാ പങ്കാളികളും മൂലധനം നിക്ഷേപിക്കുന്ന ബിസിനസ്സ് പങ്കാളിത്തത്തിന്റെ നിയമങ്ങൾ.',
    },
    content: {
      en: `<h2>Core Principle</h2>
<p>In <strong>Musharakah (المشاركة)</strong>, two or more partners pool capital (and optionally active labor) into a shared enterprise. Every partner holds proportionate ownership in the assets and outcomes.</p>
<h2>The Golden Rules of Profit & Loss</h2>
<ul>
  <li><strong>Profits:</strong> Distributed according to any mutually agreed ratio specified upfront (active managing partners may earn a larger profit share by agreement).</li>
  <li><strong>Losses:</strong> Must strictly follow each partner’s exact <strong>capital contribution ratio</strong>. Assigning a higher share of loss than equity violates juristic consensus.</li>
</ul>
<p>Clear written bylaws covering valuation, exit terms, annual accounting, and dispute resolution prevent most partnership breakdowns.</p>`,
      ar: `<h2>المبدأ الأساسي للمشاركة</h2>
<p>تجمع المشاركة بين شريكين أو أكثر يساهمون في رأس المال، ولكل شريك حصة مشاعة في أصول المشروع ونشاطه.</p>
<h2>قاعدة الأرباح والخسائر</h2>
<ul>
  <li><strong>الأرباح:</strong> تُوزَّع بحسب النسبة المتفق عليها مسبقاً بين الشركاء.</li>
  <li><strong>الخسائر:</strong> تُحمَّل على الشركاء بقدر حصصهم في رأس المال لا غير.</li>
</ul>`,
      ml: `<h2>മുശാറക്കയുടെ അടിസ്ഥാന തത്ത്വം</h2>
<p>രണ്ടോ അതിലധികമോ പങ്കാളികൾ മൂലധനം ഒരുമിച്ച് ചേർത്ത് നടത്തുന്ന സംയുക്ത സംരംഭമാണ് <strong>മുശാറക്ക</strong>.</p>
<h2>ലാഭനഷ്ട വിഭജനം</h2>
<ul>
  <li><strong>ലാഭം:</strong> കരാറിലേർപ്പെടുന്ന സമയത്ത് പരസ്പര സമ്മതപ്രകാരം നിശ്ചയിച്ച അനുപാതത്തിൽ പങ്കിടാം.</li>
  <li><strong>നഷ്ടം:</strong> ഓരോ പങ്കാളിയുടെയും മൂലധന വിഹിതത്തിന് ആനുപാതികമായി മാത്രമേ നഷ്ടം ചുമത്താവൂ.</li>
</ul>`,
    },
    quranRefs: ['Surah Sad 38:24'],
    hadithRefs: [],
    references: ['AAOIFI Shari‘ah Standard No. 12 (Sharikah / Musharakah)'],
    author: 'MATJAR Editorial Desk',
    reviewer: 'Educational Review',
    reviewStatus: 'educational',
    featuredImage: IMG_MODELS,
    readingTime: 5,
    featured: false,
    popular: false,
    published: true,
  },
  {
    id: 'art-model-salam-istisna-ijarah',
    slug: 'islamic-models-salam-istisna-ijarah',
    categoryId: 'cat-business-models',
    section: 'models',
    arabicTitle: 'السلم والاستصناع والإجارة',
    title: {
      en: 'Salam, Istisna‘ & Ijarah: Production & Leasing Models',
      ar: 'السلم والاستصناع والإجارة: عقود الإنتاج والمنافع',
      ml: 'സലം, ഇസ്തിസ്നാ, ഇജാറ: ഉൽപ്പാദനവും വാടക കരാറുകളും',
    },
    summary: {
      en: 'Forward agricultural supply (Salam), custom manufacturing (Istisna‘), and asset/service leasing (Ijarah).',
      ar: 'شرح عقود التمويل والإنتاج المتخصصة: السلم للسلع الموصوفة، والاستصناع للتصنيع، والإجارة للمنافع.',
      ml: 'മുൻകൂർ പണമടച്ചുള്ള കച്ചവടം (സലം), നിർമ്മാണ കരാർ (ഇസ്തിസ്നാ), വാടക കരാർ (ഇജാറ).',
    },
    content: {
      en: `<h2>Salam (السلم) — Forward Prepaid Sale</h2>
<p><em>Salam</em> allows a buyer to pay the full price upfront for standardized, fungible goods (traditionally agricultural crops or bulk commodities) to be delivered on a specified future date, with exact quality, quantity, and location stated clearly. It provides farmers and producers working capital without debt interest.</p>
<h2>Istisna‘ (الاستصناع) — Manufacturing Contract</h2>
<p>Used for custom-built items—machinery, furniture, buildings, or bespoke software architecture—where payment can be made upfront, in milestones, or upon delivery, provided technical specifications are unambiguous.</p>
<h2>Ijarah (الإجارة) — Leasing & Hiring</h2>
<p><em>Ijarah</em> transfers the right to use (<em>manfa‘ah</em>) an asset (equipment, vehicle, property) or hire human labor for a known period and rent. Because ownership remains with the lessor, major asset maintenance and casualty risk ordinarily stay with the lessor, while ordinary operating expenses fall on the lessee.</p>`,
      ar: `<h2>السلم</h2>
<p>بيع سلعة موصوفة في الذمة بثمن معجّل يُدفع كاملاً في مجلس العقد، مع تحديد الكمية والنوع وتاريخ التسليم ومكانه بدقة.</p>
<h2>الاستصناع</h2>
<p>عقد على صنع شيء موصوف بالمواصفات الفنية الدقيقة (كالأبنية والمعدات)، مع مرونة في سداد الثمن دفعة واحدة أو على مراحل.</p>
<h2>الإجارة</h2>
<p>تمليك منفعة عين معلومة أو عمل معلوم لمدة محددة وبأجرة معلومة، مع بقاء ملكية العين وضمان الصيانة الأساسية على المؤجر.</p>`,
      ml: `<h2>സലം (Salam)</h2>
<p>കൃത്യമായ അളവും ഗുണമേന്മയും വിതരണ തീയതിയും നിശ്ചയിച്ച്, ഭാവിയിൽ നൽകാനുള്ള ഉൽപ്പന്നത്തിന് മുഴുവൻ തുകയും മുൻകൂറായി നൽകുന്ന കരാറാണ് സലം.</p>
<h2>ഇസ്തിസ്നാ (Istisna‘)</h2>
<p>കെട്ടിടങ്ങൾ, ഫർണിച്ചർ, യന്ത്രങ്ങൾ തുടങ്ങിയവ പ്രത്യേക നിബന്ധനകളോടെ നിർമ്മിച്ചു നൽകാനുള്ള കരാറാണിത്. തുക ഘട്ടം ഘട്ടമായോ അവസാനമോ നൽകാം.</p>
<h2>ഇജാറ (Ijarah)</h2>
<p>ഒരു വസ്തുവിന്റെയോ സേവനത്തിന്റെയോ ഉപയോഗാവകാശം നിശ്ചിത കാലത്തേക്ക് നിശ്ചിത വാടകയ്ക്ക് നൽകുന്ന കരാറാണ് ഇജാറ. വസ്തുവിന്റെ പ്രധാന അറ്റകുറ്റപ്പണികളുടെ ഉത്തരവാദിത്തം ഉടമയ്ക്കായിരിക്കും.</p>`,
    },
    quranRefs: ['Surah Al-Qasas 28:26–27 (context of lawful hiring)'],
    hadithRefs: ['Sahih al-Bukhari, 2240 (Salam in Madinah)'],
    references: ['AAOIFI Shari‘ah Standards: Salam (10), Istisna‘ (11), Ijarah (9)'],
    author: 'MATJAR Editorial Desk',
    reviewer: 'Educational Review',
    reviewStatus: 'educational',
    featuredImage: IMG_MODELS,
    readingTime: 6,
    featured: false,
    popular: false,
    published: true,
  },
  {
    id: 'art-guide-ecommerce',
    slug: 'practical-guide-ecommerce-digital-payments',
    categoryId: 'cat-practical-guide',
    section: 'guide',
    arabicTitle: 'التجارة الإلكترونية والمدفوعات الرقمية',
    title: {
      en: 'E-Commerce, Digital Payments & Modern Banking Nuances',
      ar: 'التجارة الإلكترونية والمدفوعات الرقمية وضوابطها المعاصرة',
      ml: 'ഓൺലൈൻ വ്യാപാരം, ഡിജിറ്റൽ പേയ്‌മെന്റുകൾ, ആധുനിക ഇടപാടുകൾ',
    },
    summary: {
      en: 'Applying classical contract clarity to online stores, payment gateways, card fees, returns, and BNPL terms.',
      ar: 'تطبيق ضوابط العقود الشرعية على المتاجر الإلكترونية وبوابات الدفع وبطاقات الشراء وسياسات الاسترجاع.',
      ml: 'ഓൺലൈൻ സ്റ്റോറുകൾ, പേയ്‌മെന്റ് ഗേറ്റ്‌വേകൾ, റീഫണ്ട് നയങ്ങൾ എന്നിവയിൽ ശ്രദ്ധിക്കേണ്ട ധാർമ്മിക കാര്യങ്ങൾ.',
    },
    content: {
      en: `<h2>Accurate Digital Representation</h2>
<p>In e-commerce, photos, dimensions, material descriptions, warranty policies, and shipping timelines substitute for physical inspection. Clear product pages eliminate <em>gharar</em> and honor the prophetic standard of transparency.</p>
<h2>Payment Gateways & Digital Wallets</h2>
<p>Most contemporary scholars evaluate payment gateway transaction fees as lawful agency or service fees (<em>ujrah</em>) for technical settlement and processing, provided they are fixed or transparent percentages not tied to interest-bearing late debt.</p>
<h2>Credit Cards & Buy-Now-Pay-Later (BNPL)</h2>
<p>Modern deferred payment products require careful contract review—particularly around late-payment penalties, compounding interest clauses, and third-party debt assignment. Because structures differ across providers and jurisdictions, MATJAR does not issue blanket halal/haram verdicts on specific brands or apps; verify the exact user agreement with a qualified scholar.</p>
<h2>Employee & Customer Rights Checklist</h2>
<ul>
  <li>Publish plain-language return, refund, and cancellation rules before checkout.</li>
  <li>Protect customer privacy and payment data responsibly as a digital <em>amanah</em>.</li>
  <li>Pay fulfillment workers, couriers, and contractors fairly and promptly (Sunan Ibn Majah, 2443).</li>
</ul>`,
      ar: `<h2>دقة العرض في المتاجر الإلكترونية</h2>
<p>تقوم الصور الصادقة والمواصفات الفنية الدقيقة وبيان سياسة الشحن والإرجاع مقام المعاينة الفعلية، مما ينفي الغرر ويحقق الأمانة.</p>
<h2>بوابات الدفع والمحافظ الرقمية</h2>
<p>يُكيّف كثير من الباحثين المعاصرين رسوم بوابات الدفع بوصفها أجرة خدمة (أو وكالة) لمعالجة التحويلات التقنية، شريطة خلوّها من فوائد التأخير الربوية.</p>
<h2>المنتجات الائتمانية وخدمة اشتر الآن وادفع لاحقاً</h2>
<p>تتباين عقود البطاقات الائتمانية ومنصات التقسيط الرقمية في بنود غرامات التأخير، لذا لا يصح إصدار حكم عام على جميع المنصات دون مراجعة نص العقد مع أهل العلم.</p>`,
      ml: `<h2>ഓൺലൈൻ വിൽപ്പനയിലെ സത്യസന്ധത</h2>
<p>നേരിട്ട് കണ്ട് വാങ്ങാൻ കഴിയാത്തതിനാൽ കൃത്യമായ ചിത്രങ്ങൾ, അളവുകൾ, വാറന്റി, ഡെലിവറി സമയം, റീഫണ്ട് നയം എന്നിവ വ്യക്തമായി നൽകുന്നത് ഗറർ ഒഴിവാക്കാൻ അത്യാവശ്യമാണ്.</p>
<h2>പേയ്‌മെന്റ് ഗേറ്റ്‌വേകൾ</h2>
<p>സാങ്കേതിക സേവനത്തിന് ഈടാക്കുന്ന നിശ്ചിത സർവീസ് ഫീസുകളെ പലിശ രഹിത സേവന വേതനമായി (ഉജ്‌റ) പല ആധുനിക പണ്ഡിതന്മാരും വിലയിരുത്തുന്നു.</p>
<h2>ആധുനിക BNPL / ക്രെഡിറ്റ് കാർഡ് ഉൽപ്പന്നങ്ങൾ</h2>
<p>വൈകിയ അടവിന് ഈടാക്കുന്ന പിഴകളും കരാർ നിബന്ധനകളും പ്ലാറ്റ്‌ഫോം അനുസരിച്ച് വ്യത്യസ്തമായിരിക്കും. അതിനാൽ എല്ലാ ആപ്പുകൾക്കും ഒരേ ഹലാൽ/ഹറാം വിധി പറയാനാവില്ല; കരാർ യോഗ്യരായ പണ്ഡിതരെ കാണിച്ച് ഉറപ്പാക്കുക.</p>`,
    },
    quranRefs: ['Surah An-Nisa 4:29', 'Surah Al-Baqarah 2:282'],
    hadithRefs: ['Sunan Ibn Majah, 2443 (wages)'],
    references: ['International Islamic Fiqh Academy resolutions on electronic contracting', 'AAOIFI Shari‘ah Standards (reference overview)'],
    author: 'MATJAR Editorial Desk',
    reviewer: 'Under Scholarly Review',
    reviewStatus: 'under_review',
    featuredImage: IMG_DIGITAL,
    readingTime: 7,
    featured: true,
    popular: true,
    published: true,
  },
];
