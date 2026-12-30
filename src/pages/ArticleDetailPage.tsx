import { ArrowLeft, ArrowRight, Bookmark, BookmarkCheck, Check, Share2 } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArticleCard } from '../components/ArticleCard';
import { parseRichContent, RichContent } from '../components/RichContent';
import { SeoHead } from '../components/SeoHead';
import { SmartImage } from '../components/SmartImage';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { useLanguage } from '../context/LanguageContext';
import { addBookmark, removeBookmark } from '../services/firestoreService';
import type { Language } from '../types/matjar';

const SECTION_ROUTES = {
  learn: '/learn',
  fiqh: '/fiqh-al-muamalat',
  models: '/business-models',
  guide: '/practical-guide',
};

export function ArticleDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { lang, setLang, dir, t, pickText, hasText } = useLanguage();
  const { articles, categories, bookmarks, refreshBookmarks } = useData();
  const { user, signInWithGoogle } = useAuth();
  const [copied, setCopied] = useState(false);
  const [savingBookmark, setSavingBookmark] = useState(false);
  const [progress, setProgress] = useState(0);

  const article = useMemo(() => articles.find((a) => a.slug === slug), [articles, slug]);
  const category = useMemo(
    () => categories.find((c) => c.id === article?.categoryId),
    [categories, article]
  );

  const BackIcon = dir === 'rtl' ? ArrowRight : ArrowLeft;

  const isTranslated = article ? hasText(article.title) && hasText(article.content) : false;
  const availableLangs = useMemo<Language[]>(() => {
    if (!article) return [];
    return (['en', 'ar', 'ml'] as Language[]).filter(
      (code) => article.title[code]?.trim() && article.content[code]?.trim()
    );
  }, [article]);

  const parsed = useMemo(() => {
    if (!article || !isTranslated) return { html: '', toc: [] };
    return parseRichContent(pickText(article.content));
  }, [article, isTranslated, pickText]);

  const existingBookmark = useMemo(
    () => bookmarks.find((b) => b.articleId === article?.id),
    [bookmarks, article]
  );

  const related = useMemo(() => {
    if (!article) return [];
    return articles
      .filter((a) => a.id !== article.id && (a.section === article.section || a.categoryId === article.categoryId))
      .slice(0, 3);
  }, [articles, article]);

  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (total <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(100, Math.max(0, (window.scrollY / total) * 100)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!article) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-24 text-center">
        <p className="font-arabic text-3xl text-[#A0823E] mb-3">مَتْجَر</p>
        <h1 className="font-display text-2xl font-bold text-[#0B392D] mb-4">{t.article.noArticles}</h1>
        <Link to="/" className="text-sm font-medium text-[#0B392D] underline decoration-[#C5A45D] underline-offset-4">
          {t.nav.home}
        </Link>
      </div>
    );
  }

  const displayTitle = isTranslated ? pickText(article.title) : article.title.en || article.title.ar || article.title.ml;
  const displaySummary = isTranslated ? pickText(article.summary) : article.summary.en;

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleBookmark = async () => {
    if (!user) {
      await signInWithGoogle();
      return;
    }
    setSavingBookmark(true);
    try {
      if (existingBookmark) {
        await removeBookmark(existingBookmark.id);
      } else {
        await addBookmark(user.uid, article.id, article.slug);
      }
      await refreshBookmarks();
    } finally {
      setSavingBookmark(false);
    }
  };

  return (
    <>
      <SeoHead title={`${displayTitle} | MATJAR`} description={displaySummary} />

      {/* Subtle reading progress hairline */}
      <div className="fixed top-14 inset-x-0 h-[2px] z-30 bg-transparent pointer-events-none">
        <div className="h-full bg-[#C5A45D] transition-all duration-150" style={{ width: `${progress}%` }} />
      </div>

      <article className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 pb-16">
        <Link
          to={SECTION_ROUTES[article.section]}
          className="inline-flex items-center gap-1.5 text-sm text-[#5A6054] hover:text-[#0B392D] mb-8 transition-colors"
        >
          <BackIcon className="w-4 h-4" />
          <span>{t.article.backToList}</span>
        </Link>

        <header className="max-w-4xl mb-10">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#5A6054] mb-4">
            {category && <span className="font-medium text-[#0B392D]">{pickText(category.title) || category.title.en}</span>}
            {category && <span aria-hidden="true">·</span>}
            <span className="tabular-nums">{article.readingTime} {t.article.readTime}</span>
            <span aria-hidden="true">·</span>
            <span>{t.article.reviewStatus[article.reviewStatus]}</span>
          </div>

          {article.arabicTitle && lang !== 'ar' && (
            <p className="font-arabic text-2xl sm:text-3xl text-[#A0823E] mb-2" dir="rtl" lang="ar">
              {article.arabicTitle}
            </p>
          )}

          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0B392D] leading-[1.2] mb-4">
            {displayTitle}
          </h1>

          {isTranslated && (
            <p className="text-base sm:text-lg text-[#5A6054] leading-relaxed mb-6">
              {displaySummary}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4 py-4 border-y border-[#0B392D]/12 text-xs text-[#5A6054]">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span>{t.article.author}: <strong className="text-[#242820] font-medium">{article.author}</strong></span>
              <span>{t.article.reviewer}: <strong className="text-[#242820] font-medium">{article.reviewer}</strong></span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleBookmark}
                disabled={savingBookmark}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-[#0B392D]/15 rounded-lg text-[#0B392D] hover:bg-[#F7F3E9] transition-colors cursor-pointer disabled:opacity-60"
              >
                {existingBookmark ? <BookmarkCheck className="w-3.5 h-3.5" /> : <Bookmark className="w-3.5 h-3.5" />}
                <span>{existingBookmark ? t.article.bookmarked : t.article.bookmark}</span>
              </button>
              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-[#0B392D]/15 rounded-lg text-[#0B392D] hover:bg-[#F7F3E9] transition-colors cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Share2 className="w-3.5 h-3.5" />}
                <span>{copied ? t.article.copied : t.article.share}</span>
              </button>
            </div>
          </div>
        </header>

        {!isTranslated ? (
          <div className="max-w-2xl bg-white rounded-xl p-8 border border-[#C5A45D]/45">
            <h2 className="font-display text-2xl font-bold text-[#0B392D] mb-2">
              {t.article.translationUnavailable}
            </h2>
            <p className="text-sm text-[#5A6054] leading-relaxed mb-5">
              {t.article.translationUnavailableDesc}
            </p>
            <div className="flex flex-wrap gap-2">
              {availableLangs.map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className="px-4 py-2 bg-[#0B392D] text-[#F7F3E9] text-sm font-medium rounded-lg hover:bg-[#134E3E] cursor-pointer"
                >
                  {t.article.switchToAvailable}: {code === 'ml' ? 'മലയാളം' : code === 'ar' ? 'العربية' : 'English'}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8">
              {article.featuredImage && (
                <div className="aspect-[16/9] rounded-xl overflow-hidden mb-8 bg-[#EBE6DA]">
                  <SmartImage
                    src={article.featuredImage}
                    alt={displayTitle}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <div className="bg-white rounded-xl p-6 sm:p-10 shadow-[0_1px_14px_rgba(11,57,45,0.04)]">
                <RichContent html={pickText(article.content)} />
              </div>

              {/* Citations & Bibliography */}
              {((article.quranRefs?.length || 0) > 0 || (article.hadithRefs?.length || 0) > 0 || article.references.length > 0) && (
                <div className="mt-10 bg-[#FCFBF7] rounded-xl p-6 sm:p-8 border border-[#0B392D]/12 space-y-6">
                  {article.quranRefs && article.quranRefs.length > 0 && (
                    <div>
                      <h3 className="text-sm font-semibold text-[#0B392D] mb-2">{t.article.quranReferences}</h3>
                      <ul className="list-disc ps-5 text-sm text-[#5A6054] space-y-1">
                        {article.quranRefs.map((ref, idx) => <li key={idx}>{ref}</li>)}
                      </ul>
                    </div>
                  )}
                  {article.hadithRefs && article.hadithRefs.length > 0 && (
                    <div>
                      <h3 className="text-sm font-semibold text-[#0B392D] mb-2">{t.article.hadithReferences}</h3>
                      <ul className="list-disc ps-5 text-sm text-[#5A6054] space-y-1">
                        {article.hadithRefs.map((ref, idx) => <li key={idx}>{ref}</li>)}
                      </ul>
                    </div>
                  )}
                  {article.references.length > 0 && (
                    <div>
                      <h3 className="text-sm font-semibold text-[#0B392D] mb-2">{t.article.bibliography}</h3>
                      <ol className="list-decimal ps-5 text-sm text-[#5A6054] space-y-1">
                        {article.references.map((ref, idx) => <li key={idx}>{ref}</li>)}
                      </ol>
                    </div>
                  )}
                </div>
              )}

              <p className="mt-6 text-xs text-[#5A6054] leading-relaxed">
                {t.article.guideDisclaimer}
              </p>
            </div>

            {/* Asymmetric Margin Sidebar */}
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-20">
              {parsed.toc.length > 0 && (
                <div className="bg-white rounded-xl p-6 shadow-[0_1px_10px_rgba(11,57,45,0.04)]">
                  <h2 className="text-xs font-semibold text-[#A0823E] mb-3">{t.article.tableOfContents}</h2>
                  <ul className="space-y-2 text-sm">
                    {parsed.toc.map((item) => (
                      <li key={item.id}>
                        <a href={`#${item.id}`} className="text-[#5A6054] hover:text-[#0B392D] transition-colors">
                          {item.text}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="bg-white rounded-xl p-6 shadow-[0_1px_10px_rgba(11,57,45,0.04)]">
                <h2 className="text-xs font-semibold text-[#A0823E] mb-3">Editions</h2>
                <div className="flex flex-wrap gap-2">
                  {(['ml', 'ar', 'en'] as Language[]).map((code) => {
                    const exists = article.title[code]?.trim() && article.content[code]?.trim();
                    return (
                      <button
                        key={code}
                        type="button"
                        onClick={() => setLang(code)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                          lang === code
                            ? 'bg-[#0B392D] text-[#F7F3E9]'
                            : exists
                              ? 'bg-[#F7F3E9] text-[#0B392D] hover:bg-[#EFE9DA]'
                              : 'bg-[#F7F3E9]/60 text-[#5A6054]/70'
                        }`}
                      >
                        {code === 'ml' ? 'മലയാളം' : code === 'ar' ? 'العربية' : 'English'}
                      </button>
                    );
                  })}
                </div>
              </div>
            </aside>
          </div>
        )}

        {related.length > 0 && (
          <section className="mt-16 pt-12 border-t border-[#0B392D]/12">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B392D] mb-6">
              {t.article.relatedArticles}
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((item) => (
                <ArticleCard
                  key={item.id}
                  article={item}
                  category={categories.find((c) => c.id === item.categoryId)}
                />
              ))}
            </div>
          </section>
        )}
      </article>
    </>
  );
}
