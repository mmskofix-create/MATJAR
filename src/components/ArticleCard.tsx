import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import type { Article, Category } from '../types/matjar';
import { SmartImage } from './SmartImage';

interface ArticleCardProps {
  article: Article;
  category?: Category;
  variant?: 'default' | 'featured' | 'compact';
}

export function ArticleCard({ article, category, variant = 'default' }: ArticleCardProps) {
  const { pickText, hasText, t } = useLanguage();

  const hasCurrent = hasText(article.title);
  const displayTitle = hasCurrent ? pickText(article.title) : article.title.en || article.title.ar || article.title.ml;
  const displaySummary = hasCurrent ? pickText(article.summary) : t.article.translationUnavailable;
  const catLabel = category ? (pickText(category.title) || category.title.en) : '';

  if (variant === 'compact') {
    return (
      <Link
        to={`/articles/${article.slug}`}
        className="group block py-5 border-b border-[#0B392D]/10 hover:border-[#C5A45D] transition-colors"
      >
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#5A6054] mb-1.5">
          {catLabel && <span>{catLabel}</span>}
          {catLabel && <span aria-hidden="true">·</span>}
          <span className="tabular-nums">{article.readingTime} {t.common.minRead}</span>
          <span aria-hidden="true">·</span>
          <span>{t.article.reviewStatus[article.reviewStatus]}</span>
        </div>
        <h3 className="text-lg font-semibold text-[#0B392D] group-hover:text-[#134E3E] transition-colors leading-snug">
          {displayTitle}
        </h3>
        {article.arabicTitle && (
          <p className="font-arabic text-base text-[#A0823E] mt-0.5" dir="rtl">
            {article.arabicTitle}
          </p>
        )}
      </Link>
    );
  }

  if (variant === 'featured') {
    return (
      <Link
        to={`/articles/${article.slug}`}
        className="group grid md:grid-cols-12 bg-white rounded-xl overflow-hidden shadow-[0_2px_18px_rgba(11,57,45,0.06)] hover:shadow-[0_6px_26px_rgba(11,57,45,0.1)] transition-shadow items-stretch"
      >
        <div className="md:col-span-6 relative overflow-hidden aspect-[4/3] md:aspect-auto">
          <SmartImage
            src={article.featuredImage}
            alt={displayTitle}
            className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
          />
        </div>
        <div className="md:col-span-6 p-6 md:p-8 flex flex-col justify-center">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#5A6054] mb-3">
            {catLabel && <span className="font-medium text-[#0B392D]">{catLabel}</span>}
            {catLabel && <span aria-hidden="true">·</span>}
            <span className="tabular-nums">{article.readingTime} {t.common.minRead}</span>
          </div>
          {article.arabicTitle && (
            <p className="font-arabic text-xl text-[#A0823E] mb-1" dir="rtl">
              {article.arabicTitle}
            </p>
          )}
          <h3 className="text-2xl font-display font-bold text-[#0B392D] leading-snug mb-3">
            {displayTitle}
          </h3>
          <p className="text-sm text-[#5A6054] leading-relaxed mb-5 line-clamp-3">
            {displaySummary}
          </p>
          <span className="text-xs font-medium text-[#0B392D] underline decoration-[#C5A45D] underline-offset-4">
            {t.article.reviewStatus[article.reviewStatus]}
          </span>
        </div>
      </Link>
    );
  }

  return (
    <Link
      to={`/articles/${article.slug}`}
      className="group flex flex-col bg-white rounded-xl overflow-hidden shadow-[0_1px_12px_rgba(11,57,45,0.05)] hover:shadow-[0_6px_22px_rgba(11,57,45,0.09)] transition-shadow h-full"
    >
      <div className="aspect-[4/3] overflow-hidden bg-[#EBE6DA]">
        <SmartImage
          src={article.featuredImage}
          alt={displayTitle}
          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
        />
      </div>
      <div className="p-5 flex flex-col flex-1">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#5A6054] mb-2">
          {catLabel && <span>{catLabel}</span>}
          {catLabel && <span aria-hidden="true">·</span>}
          <span className="tabular-nums">{article.readingTime} {t.common.minRead}</span>
        </div>
        {article.arabicTitle && (
          <p className="font-arabic text-base text-[#A0823E] mb-0.5" dir="rtl">
            {article.arabicTitle}
          </p>
        )}
        <h3 className="text-lg font-semibold text-[#0B392D] group-hover:text-[#134E3E] leading-snug mb-2">
          {displayTitle}
        </h3>
        <p className="text-sm text-[#5A6054] leading-relaxed line-clamp-3 mb-4 flex-1">
          {displaySummary}
        </p>
        <div className="pt-3 border-t border-[#0B392D]/8 text-xs text-[#5A6054]">
          {t.article.reviewStatus[article.reviewStatus]}
        </div>
      </div>
    </Link>
  );
}
