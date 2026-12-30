import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArticleCard } from '../components/ArticleCard';
import { SeoHead } from '../components/SeoHead';
import { useData } from '../context/DataContext';
import { useLanguage } from '../context/LanguageContext';
import type { ArticleSection } from '../types/matjar';

const FIQH_TERMS = [
  { ar: 'البيع', en: "Bay'", ml: 'ബയ്അ്', slug: 'fiqh-bay-and-conditions-of-sale' },
  { ar: 'الربا', en: 'Riba', ml: 'രിബ', slug: 'fiqh-riba-principles' },
  { ar: 'الغرر', en: 'Gharar', ml: 'ഗറർ', slug: 'fiqh-gharar-uncertainty' },
  { ar: 'الاحتكار', en: 'Ihtikar', ml: 'ഇഹ്തികാർ', slug: 'fiqh-ihtikar-hoarding' },
  { ar: 'الخيار', en: 'Khiyar', ml: 'ഖിയാർ', slug: 'fiqh-bay-and-conditions-of-sale' },
  { ar: 'شروط البيع', en: 'Conditions of Sale', ml: 'വിൽപ്പന നിബന്ധനകൾ', slug: 'fiqh-bay-and-conditions-of-sale' },
  { ar: 'أحكام الديون', en: 'Rules of Debt', ml: 'കടം നിയമങ്ങൾ', slug: 'fiqh-debts-rahn-kafalah-wakalah' },
  { ar: 'الرهن', en: 'Rahn', ml: 'റഹ്‌ൻ', slug: 'fiqh-debts-rahn-kafalah-wakalah' },
  { ar: 'الكفالة', en: 'Kafalah', ml: 'കഫാല', slug: 'fiqh-debts-rahn-kafalah-wakalah' },
  { ar: 'الوكالة', en: 'Wakalah', ml: 'വകാലത്ത്', slug: 'fiqh-debts-rahn-kafalah-wakalah' },
];

const MODEL_TERMS = [
  { ar: 'المرابحة', en: 'Murabaha', ml: 'മുറാബഹ', slug: 'islamic-model-murabaha' },
  { ar: 'المضاربة', en: 'Mudarabah', ml: 'മുളാറബ', slug: 'islamic-model-mudarabah' },
  { ar: 'المشاركة', en: 'Musharakah', ml: 'മുശാറക്ക', slug: 'islamic-model-musharakah' },
  { ar: 'السلم', en: 'Salam', ml: 'സലം', slug: 'islamic-models-salam-istisna-ijarah' },
  { ar: 'الاستصناع', en: "Istisna'", ml: 'ഇസ്തിസ്നാ', slug: 'islamic-models-salam-istisna-ijarah' },
  { ar: 'الإجارة', en: 'Ijarah', ml: 'ഇജാറ', slug: 'islamic-models-salam-istisna-ijarah' },
];

export function SectionPage({ section }: { section: ArticleSection }) {
  const { t, lang, pickText } = useLanguage();
  const { articles, categories } = useData();
  const [selectedCat, setSelectedCat] = useState<string>('all');

  const meta = t.sections[section];
  const sectionCategories = useMemo(
    () => categories.filter((c) => c.section === section),
    [categories, section]
  );

  const sectionArticles = useMemo(() => {
    return articles.filter((a) => {
      if (a.section !== section) return false;
      if (selectedCat !== 'all' && a.categoryId !== selectedCat) return false;
      return true;
    });
  }, [articles, section, selectedCat]);

  const termIndex = section === 'fiqh' ? FIQH_TERMS : section === 'models' ? MODEL_TERMS : null;

  return (
    <>
      <SeoHead title={`${meta.title} | MATJAR — مَتْجَر`} description={meta.description} />

      <section className="bg-[#0B392D] text-[#F7F3E9] islamic-lattice-dark py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <p className="font-arabic text-2xl text-[#C5A45D] mb-2" lang="ar">
            {meta.subtitle}
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-white mb-4">
            {meta.title}
          </h1>
          <p className="text-base text-[#F7F3E9]/82 max-w-2xl leading-relaxed">
            {meta.description}
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        {section === 'guide' && (
          <div className="mb-10 bg-[#FCFBF7] border border-[#C5A45D]/45 rounded-xl p-5 text-sm text-[#242820] leading-relaxed">
            {t.article.guideDisclaimer}
          </div>
        )}

        {termIndex && (
          <div className="mb-12">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {termIndex.map((term) => (
                <Link
                  key={`${term.ar}-${term.en}`}
                  to={`/articles/${term.slug}`}
                  className="bg-white rounded-xl p-4 shadow-[0_1px_10px_rgba(11,57,45,0.04)] hover:shadow-[0_4px_16px_rgba(11,57,45,0.09)] transition-shadow"
                >
                  <p className="font-arabic text-xl text-[#0B392D] mb-1" dir="rtl" lang="ar">
                    {term.ar}
                  </p>
                  <p className="text-xs font-medium text-[#5A6054]">
                    {lang === 'ml' ? term.ml : lang === 'ar' ? term.en : term.en}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        )}

        {sectionCategories.length > 1 && (
          <div className="flex flex-wrap items-center gap-2 mb-8 pb-4 border-b border-[#0B392D]/10">
            <button
              type="button"
              onClick={() => setSelectedCat('all')}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                selectedCat === 'all'
                  ? 'bg-[#0B392D] text-[#F7F3E9]'
                  : 'bg-white text-[#5A6054] hover:text-[#0B392D]'
              }`}
            >
              {t.common.all}
            </button>
            {sectionCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCat(cat.id)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                  selectedCat === cat.id
                    ? 'bg-[#0B392D] text-[#F7F3E9]'
                    : 'bg-white text-[#5A6054] hover:text-[#0B392D]'
                }`}
              >
                {pickText(cat.title) || cat.title.en}
              </button>
            ))}
          </div>
        )}

        {sectionArticles.length === 0 ? (
          <div className="bg-white rounded-xl p-10 text-center text-sm text-[#5A6054]">
            {t.article.noArticles}
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {sectionArticles.map((article) => (
              <ArticleCard
                key={article.id}
                article={article}
                category={categories.find((c) => c.id === article.categoryId)}
              />
            ))}
          </div>
        )}
      </div>
    </>
  );
}
