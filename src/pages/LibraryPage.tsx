import { ExternalLink, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { SeoHead } from '../components/SeoHead';
import { SmartImage } from '../components/SmartImage';
import { useData } from '../context/DataContext';
import { useLanguage } from '../context/LanguageContext';
import type { ResourceType } from '../types/matjar';

export function LibraryPage() {
  const { t, pickText, hasText } = useLanguage();
  const { books } = useData();
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<'all' | ResourceType>('all');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return books.filter((b) => {
      if (typeFilter !== 'all' && b.resourceType !== typeFilter) return false;
      if (!q) return true;
      const hay = `${b.title.en} ${b.title.ar} ${b.title.ml} ${b.author} ${b.description.en} ${b.description.ar} ${b.description.ml}`.toLowerCase();
      return hay.includes(q);
    });
  }, [books, search, typeFilter]);

  const types: ('all' | ResourceType)[] = ['all', 'book', 'pdf', 'research_paper', 'reference_guide'];

  return (
    <>
      <SeoHead title={`${t.sections.library.title} | MATJAR`} description={t.sections.library.description} />

      <section className="bg-[#0B392D] text-[#F7F3E9] islamic-lattice-dark py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <p className="font-arabic text-2xl text-[#C5A45D] mb-2" lang="ar">{t.sections.library.subtitle}</p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-white mb-4">{t.sections.library.title}</h1>
          <p className="text-base text-[#F7F3E9]/82 max-w-2xl leading-relaxed">{t.sections.library.description}</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center mb-8 pb-5 border-b border-[#0B392D]/12">
          <div className="flex flex-wrap gap-2">
            {types.map((rt) => (
              <button
                key={rt}
                type="button"
                onClick={() => setTypeFilter(rt)}
                className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                  typeFilter === rt
                    ? 'bg-[#0B392D] text-[#F7F3E9]'
                    : 'bg-white text-[#5A6054] hover:text-[#0B392D]'
                }`}
              >
                {rt === 'all' ? t.library.allTypes : t.library.types[rt]}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-[#5A6054] absolute top-1/2 -translate-y-1/2 start-3" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t.library.searchPlaceholder}
              className="w-full ps-9 pe-4 py-2 bg-white border border-[#0B392D]/15 rounded-lg text-sm focus:outline-none focus:border-[#0B392D]"
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="bg-white rounded-xl p-10 text-center text-sm text-[#5A6054]">{t.library.noResults}</div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-6">
            {filtered.map((book) => (
              <article
                key={book.id}
                className="bg-white rounded-xl p-5 shadow-[0_1px_12px_rgba(11,57,45,0.04)] flex flex-col sm:flex-row gap-5"
              >
                <div className="w-full sm:w-32 aspect-[3/4] rounded-lg overflow-hidden shrink-0 bg-[#0B392D]">
                  <SmartImage
                    src={book.coverImage}
                    alt={book.title.en}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex flex-col flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#5A6054] mb-1.5">
                    <span>{t.library.types[book.resourceType]}</span>
                    <span aria-hidden="true">·</span>
                    <span>{book.language}</span>
                    {book.pages ? (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{book.pages} {t.library.pages}</span>
                      </>
                    ) : null}
                  </div>
                  <h2 className="text-lg font-semibold text-[#0B392D] leading-snug mb-1">
                    {hasText(book.title) ? pickText(book.title) : book.title.en}
                  </h2>
                  <p className="text-xs text-[#A0823E] mb-3">{book.author}</p>
                  <p className="text-sm text-[#5A6054] leading-relaxed flex-1 mb-4">
                    {hasText(book.description) ? pickText(book.description) : book.description.en}
                  </p>
                  <div className="pt-3 border-t border-[#0B392D]/10 flex items-center justify-between">
                    {book.downloadUrl ? (
                      <a
                        href={book.downloadUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0B392D] underline decoration-[#C5A45D] underline-offset-4"
                      >
                        <span>{t.library.download}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <span className="text-xs text-[#5A6054]">{t.library.referenceOnly}</span>
                    )}
                    {book.recommended && (
                      <span className="text-xs font-medium text-[#A0823E]">{t.library.recommended}</span>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
