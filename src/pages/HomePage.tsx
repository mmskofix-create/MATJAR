import { ArrowLeft, ArrowRight, BookOpen, Search } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArticleCard } from '../components/ArticleCard';
import { SeoHead } from '../components/SeoHead';
import { SmartImage } from '../components/SmartImage';
import { useData } from '../context/DataContext';
import { useLanguage } from '../context/LanguageContext';

const HERO_IMG = '/src/assets/images/hero_islamic_archive_1798634304858.jpg';

const PATHWAYS = [
  { key: 'learn' as const, index: '01', to: '/learn', ar: 'أسس التجارة' },
  { key: 'fiqh' as const, index: '02', to: '/fiqh-al-muamalat', ar: 'فقه المعاملات' },
  { key: 'models' as const, index: '03', to: '/business-models', ar: 'النماذج التجارية' },
  { key: 'guide' as const, index: '04', to: '/practical-guide', ar: 'الدليل العملي' },
];

export function HomePage() {
  const { t, dir, pickText, hasText } = useLanguage();
  const { articles, categories, answers, books, hadiths, tips, isUsingStarterEdition } = useData();
  const [query, setQuery] = useState('');
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const navigate = useNavigate();

  const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    navigate(trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : '/search');
  };

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
    setEmail('');
  };

  const getCategory = (catId: string) => categories.find((c) => c.id === catId);

  const featuredArticle = articles.find((a) => a.featured) || articles[0];
  const popularArticles = articles.filter((a) => a.popular && a.id !== featuredArticle?.id).slice(0, 3);
  const latestArticles = articles.slice(0, 6);
  const dailyHadith = hadiths[0];
  const dailyTip = tips[0];
  const featuredAnswers = answers.filter((a) => a.featured).slice(0, 3);
  const recommendedBooks = books.filter((b) => b.recommended).slice(0, 3);

  return (
    <>
      <SeoHead
        title={`${t.brand.name} — ${t.brand.arabic} | ${t.brand.tagline}`}
        description={t.hero.intro}
      />

      {/* Editorial Hero Split */}
      <section className="bg-[#0B392D] text-[#F7F3E9] islamic-lattice-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-16 grid lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm text-[#C5A45D] mb-3 font-medium">
              {t.hero.eyebrow}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-bold leading-[1.16] text-white mb-5">
              {t.hero.headline}
            </h1>
            <p className="text-base text-[#F7F3E9]/82 leading-relaxed max-w-xl mb-8">
              {t.hero.intro}
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-8">
              <Link
                to="/learn"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#C5A45D] text-[#07261E] font-semibold text-sm rounded-lg hover:bg-[#d1b36f] transition-colors whitespace-nowrap"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowIcon className="w-4 h-4" />
              </Link>
              <Link
                to="/fiqh-al-muamalat"
                className="inline-flex items-center gap-2 px-4 py-3 text-[#F7F3E9] text-sm font-medium border-b border-[#C5A45D]/60 hover:border-[#C5A45D] transition-colors whitespace-nowrap"
              >
                {t.hero.secondaryCta}
              </Link>
            </div>

            {/* Integrated Search Bar */}
            <form onSubmit={handleSearch} className="max-w-xl flex items-center bg-[#FCFBF7] rounded-lg p-1.5 shadow-sm">
              <Search className="w-4 h-4 text-[#5A6054] mx-2.5 shrink-0" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.hero.searchPlaceholder}
                aria-label={t.hero.searchPlaceholder}
                className="w-full bg-transparent text-sm text-[#242820] placeholder:text-[#5A6054]/75 focus:outline-none py-2"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-[#0B392D] text-[#F7F3E9] text-xs font-medium rounded-md hover:bg-[#134E3E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.hero.searchButton}
              </button>
            </form>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[260px] sm:min-h-[340px] lg:min-h-[420px] rounded-xl overflow-hidden shadow-lg">
              <SmartImage
                src={HERO_IMG}
                alt="Sunlit Islamic scholarly library courtyard with manuscripts and brass balance scale"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {isUsingStarterEdition && (
        <div className="bg-[#EFE9DA] border-b border-[#0B392D]/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#242820]">
            <span>{t.home.starterNotice}</span>
            <Link to="/admin" className="font-semibold text-[#0B392D] underline decoration-[#C5A45D] underline-offset-4 whitespace-nowrap">
              {t.nav.admin}
            </Link>
          </div>
        </div>
      )}

      {/* Learning Disciplines */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 pb-5 border-b border-[#0B392D]/12">
          <div>
            <h2 className="font-display text-3xl font-bold text-[#0B392D]">{t.home.featuredCategories}</h2>
            <p className="text-sm text-[#5A6054] mt-2 max-w-2xl">{t.home.featuredCategoriesDesc}</p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PATHWAYS.map((item) => (
            <Link
              key={item.key}
              to={item.to}
              className="group bg-white rounded-xl p-6 shadow-[0_1px_12px_rgba(11,57,45,0.04)] hover:shadow-[0_6px_22px_rgba(11,57,45,0.09)] transition-shadow flex flex-col justify-between min-h-[210px]"
            >
              <div>
                <div className="flex items-baseline justify-between gap-2 mb-4">
                  <span className="text-xs font-medium text-[#5A6054] tabular-nums">{item.index}.</span>
                  <span className="font-arabic text-xl text-[#A0823E]" lang="ar" dir="rtl">
                    {item.ar}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-[#0B392D] group-hover:text-[#134E3E] mb-2">
                  {t.sections[item.key].title}
                </h3>
                <p className="text-sm text-[#5A6054] leading-relaxed">
                  {t.sections[item.key].description}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0B392D] mt-5">
                {t.home.viewAll}
                <ArrowIcon className="w-3.5 h-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Lead Story + Popular Topics */}
      {featuredArticle && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8">
              <ArticleCard
                article={featuredArticle}
                category={getCategory(featuredArticle.categoryId)}
                variant="featured"
              />
            </div>
            <div className="lg:col-span-4">
              <h2 className="font-display text-2xl font-bold text-[#0B392D] pb-3 border-b border-[#0B392D]/15 mb-1">
                {t.home.popularTopics}
              </h2>
              {popularArticles.map((art) => (
                <ArticleCard key={art.id} article={art} category={getCategory(art.categoryId)} variant="compact" />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Daily Hadith & Daily Business Tip */}
      {(dailyHadith || dailyTip) && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <div className="grid lg:grid-cols-12 gap-8 items-stretch">
            {dailyHadith && (
              <div className="lg:col-span-7 bg-[#0B392D] text-[#F7F3E9] rounded-xl p-8 md:p-10 islamic-lattice-dark flex flex-col justify-between">
                <div>
                  <p className="text-xs text-[#C5A45D] font-medium mb-4">{t.home.dailyHadith}</p>
                  <p
                    className="font-arabic text-2xl sm:text-3xl leading-[2] text-white mb-5 text-right"
                    dir="rtl"
                    lang="ar"
                  >
                    {dailyHadith.arabicText}
                  </p>
                  <p className="text-base text-[#F7F3E9]/90 leading-relaxed mb-4">
                    “{hasText(dailyHadith.translation) ? pickText(dailyHadith.translation) : dailyHadith.translation.en}”
                  </p>
                  <p className="text-sm text-[#F7F3E9]/72 leading-relaxed">
                    {hasText(dailyHadith.reflection) ? pickText(dailyHadith.reflection) : dailyHadith.reflection.en}
                  </p>
                </div>
                <p className="text-xs text-[#C5A45D] mt-6 pt-4 border-t border-[#C5A45D]/20">
                  {t.home.sourceLabel}: {dailyHadith.source}
                </p>
              </div>
            )}

            {dailyTip && (
              <div className="lg:col-span-5 bg-white rounded-xl p-8 md:p-10 shadow-[0_1px_12px_rgba(11,57,45,0.05)] flex flex-col justify-between">
                <div>
                  <p className="text-xs text-[#A0823E] font-medium mb-4">{t.home.dailyTip}</p>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0B392D] leading-snug mb-4">
                    {hasText(dailyTip.title) ? pickText(dailyTip.title) : dailyTip.title.en}
                  </h3>
                  <p className="text-sm sm:text-base text-[#5A6054] leading-relaxed">
                    {hasText(dailyTip.body) ? pickText(dailyTip.body) : dailyTip.body.en}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#0B392D]/10">
                  <Link
                    to="/practical-guide"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0B392D] hover:text-[#134E3E]"
                  >
                    {t.sections.guide.title}
                    <ArrowIcon className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Latest Articles */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex items-end justify-between gap-4 mb-8 pb-4 border-b border-[#0B392D]/12">
          <h2 className="font-display text-3xl font-bold text-[#0B392D]">{t.home.latestArticles}</h2>
          <Link to="/fiqh-al-muamalat" className="text-sm font-medium text-[#0B392D] hover:text-[#A0823E] whitespace-nowrap">
            {t.home.viewAll}
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {latestArticles.map((article) => (
            <ArticleCard key={article.id} article={article} category={getCategory(article.categoryId)} />
          ))}
        </div>
      </section>

      {/* Featured Q&A & Recommended Reading */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            <div className="flex items-end justify-between gap-4 pb-3 border-b border-[#0B392D]/15 mb-2">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B392D]">{t.home.featuredQa}</h2>
              <Link to="/qa" className="text-xs font-medium text-[#0B392D] whitespace-nowrap">
                {t.home.viewAll}
              </Link>
            </div>
            <div>
              {featuredAnswers.map((ans) => (
                <Link
                  key={ans.id}
                  to="/qa"
                  className="block py-5 border-b border-[#0B392D]/10 hover:border-[#C5A45D] transition-colors"
                >
                  <div className="text-xs text-[#5A6054] mb-1.5 flex items-center gap-2">
                    <span>{ans.answerType === 'reviewed_fatwa' ? t.qa.reviewedFatwa : t.qa.educationalAnswer}</span>
                    <span aria-hidden="true">·</span>
                    <span>{ans.scholarName}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-[#0B392D] mb-1.5">
                    {hasText(ans.questionTitle) ? pickText(ans.questionTitle) : ans.questionTitle.en}
                  </h3>
                  <p className="text-sm text-[#5A6054] line-clamp-2 leading-relaxed">
                    {hasText(ans.answerBody) ? pickText(ans.answerBody) : ans.answerBody.en}
                  </p>
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="flex items-end justify-between gap-4 pb-3 border-b border-[#0B392D]/15 mb-4">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B392D]">{t.home.recommendedBooks}</h2>
              <Link to="/library" className="text-xs font-medium text-[#0B392D] whitespace-nowrap">
                {t.home.viewAll}
              </Link>
            </div>
            <div className="space-y-4">
              {recommendedBooks.map((book) => (
                <Link
                  key={book.id}
                  to="/library"
                  className="group flex gap-4 bg-white rounded-xl p-4 shadow-[0_1px_10px_rgba(11,57,45,0.04)] hover:shadow-[0_4px_18px_rgba(11,57,45,0.08)] transition-shadow"
                >
                  <div className="w-16 h-20 rounded-md overflow-hidden shrink-0 bg-[#0B392D]">
                    <SmartImage
                      src={book.coverImage}
                      alt={book.title.en}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-[#0B392D] group-hover:text-[#134E3E] line-clamp-2">
                      {hasText(book.title) ? pickText(book.title) : book.title.en}
                    </h3>
                    <p className="text-xs text-[#5A6054] mt-1">{book.author}</p>
                    <p className="text-xs text-[#A0823E] mt-1 inline-flex items-center gap-1">
                      <BookOpen className="w-3 h-3" />
                      {t.library.types[book.resourceType]}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Optional Updates Subscription */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 pt-10 pb-4">
        <div className="bg-white rounded-xl p-8 sm:p-10 shadow-[0_1px_14px_rgba(11,57,45,0.05)] text-center">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B392D] mb-2">
            {t.home.newsletterTitle}
          </h2>
          <p className="text-sm text-[#5A6054] max-w-lg mx-auto mb-6">
            {t.home.newsletterDesc}
          </p>
          {subscribed ? (
            <p className="text-sm font-medium text-[#0B392D] bg-[#F7F3E9] px-4 py-3 rounded-lg inline-block">
              {t.home.newsletterSuccess}
            </p>
          ) : (
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.home.newsletterPlaceholder}
                className="flex-1 px-4 py-2.5 text-sm bg-[#F7F3E9] border border-[#0B392D]/15 rounded-lg text-[#242820] focus:outline-none focus:border-[#0B392D]"
              />
              <button
                type="submit"
                className="px-5 py-2.5 bg-[#0B392D] text-[#F7F3E9] text-sm font-medium rounded-lg hover:bg-[#134E3E] transition-colors whitespace-nowrap cursor-pointer"
              >
                {t.home.newsletterButton}
              </button>
            </form>
          )}
          <p className="text-xs text-[#5A6054] mt-3">{t.home.newsletterNote}</p>
        </div>
      </section>
    </>
  );
}
