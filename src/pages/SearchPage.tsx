import { Search } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { SeoHead } from '../components/SeoHead';
import { useData } from '../context/DataContext';
import { useLanguage } from '../context/LanguageContext';

type FilterTab = 'all' | 'articles' | 'categories' | 'qa' | 'library';

export function SearchPage() {
  const { t, pickText, hasText } = useLanguage();
  const { articles, categories, answers, books } = useData();
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState(params.get('q') || '');
  const [tab, setTab] = useState<FilterTab>('all');

  useEffect(() => {
    setQuery(params.get('q') || '');
  }, [params]);

  const handleChange = (val: string) => {
    setQuery(val);
    if (val.trim()) setParams({ q: val });
    else setParams({});
  };

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const match = (s: string) => !q || s.toLowerCase().includes(q);

    const matchedArticles = articles.filter((a) =>
      match(`${a.arabicTitle || ''} ${a.title.en} ${a.title.ar} ${a.title.ml} ${a.summary.en} ${a.summary.ar} ${a.summary.ml} ${a.slug}`)
    );
    const matchedCategories = categories.filter((c) =>
      match(`${c.arabicTerm || ''} ${c.title.en} ${c.title.ar} ${c.title.ml} ${c.description.en} ${c.description.ar} ${c.description.ml}`)
    );
    const matchedAnswers = answers.filter((ans) =>
      match(`${ans.questionTitle.en} ${ans.questionTitle.ar} ${ans.questionTitle.ml} ${ans.answerBody.en} ${ans.answerBody.ar} ${ans.answerBody.ml}`)
    );
    const matchedBooks = books.filter((b) =>
      match(`${b.title.en} ${b.title.ar} ${b.title.ml} ${b.author} ${b.description.en} ${b.description.ar} ${b.description.ml}`)
    );

    return { matchedArticles, matchedCategories, matchedAnswers, matchedBooks };
  }, [query, articles, categories, answers, books]);

  const totalCount =
    results.matchedArticles.length +
    results.matchedCategories.length +
    results.matchedAnswers.length +
    results.matchedBooks.length;

  const sectionRoute = (sec: string) => {
    if (sec === 'learn') return '/learn';
    if (sec === 'fiqh') return '/fiqh-al-muamalat';
    if (sec === 'models') return '/business-models';
    if (sec === 'guide') return '/practical-guide';
    if (sec === 'library') return '/library';
    return '/qa';
  };

  return (
    <>
      <SeoHead title={`${t.sections.search.title} | MATJAR`} description={t.sections.search.description} />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0B392D] mb-2">
          {t.sections.search.title}
        </h1>
        <p className="text-sm text-[#5A6054] mb-6">{t.sections.search.description}</p>

        <div className="relative mb-6">
          <Search className="w-5 h-5 text-[#5A6054] absolute top-1/2 -translate-y-1/2 start-4" />
          <input
            type="search"
            autoFocus
            value={query}
            onChange={(e) => handleChange(e.target.value)}
            placeholder={t.search.placeholder}
            className="w-full ps-12 pe-4 py-3.5 bg-white border border-[#0B392D]/15 rounded-xl text-base text-[#242820] shadow-xs focus:outline-none focus:border-[#0B392D]"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 mb-8 border-b border-[#0B392D]/12">
          <div className="flex flex-wrap gap-2">
            {(
              [
                ['all', t.search.allFilter],
                ['articles', t.search.articles],
                ['categories', t.search.categories],
                ['qa', t.search.qa],
                ['library', t.search.library],
              ] as [FilterTab, string][]
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setTab(key)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-lg cursor-pointer transition-colors ${
                  tab === key ? 'bg-[#0B392D] text-[#F7F3E9]' : 'bg-white text-[#5A6054] hover:text-[#0B392D]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <p className="text-xs text-[#5A6054] tabular-nums">
            {totalCount} {t.search.resultsCount}
          </p>
        </div>

        {totalCount === 0 ? (
          <div className="bg-white rounded-xl p-12 text-center">
            <h2 className="text-lg font-semibold text-[#0B392D] mb-2">{t.search.emptyTitle}</h2>
            <p className="text-sm text-[#5A6054]">{t.search.emptyDesc}</p>
          </div>
        ) : (
          <div className="space-y-10">
            {(tab === 'all' || tab === 'articles') && results.matchedArticles.length > 0 && (
              <section>
                <h2 className="text-xs font-semibold text-[#A0823E] mb-3">{t.search.articles}</h2>
                <div className="divide-y divide-[#0B392D]/10 bg-white rounded-xl px-6">
                  {results.matchedArticles.map((art) => (
                    <Link key={art.id} to={`/articles/${art.slug}`} className="block py-4 group">
                      <h3 className="text-base font-semibold text-[#0B392D] group-hover:text-[#134E3E]">
                        {hasText(art.title) ? pickText(art.title) : art.title.en}
                      </h3>
                      <p className="text-xs text-[#5A6054] mt-1 line-clamp-2">
                        {hasText(art.summary) ? pickText(art.summary) : art.summary.en}
                      </p>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {(tab === 'all' || tab === 'categories') && results.matchedCategories.length > 0 && (
              <section>
                <h2 className="text-xs font-semibold text-[#A0823E] mb-3">{t.search.categories}</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {results.matchedCategories.map((c) => (
                    <Link key={c.id} to={sectionRoute(c.section)} className="bg-white rounded-xl p-5 hover:shadow-md transition-shadow">
                      {c.arabicTerm && <p className="font-arabic text-lg text-[#A0823E]" dir="rtl">{c.arabicTerm}</p>}
                      <h3 className="text-base font-semibold text-[#0B392D]">{pickText(c.title) || c.title.en}</h3>
                      <p className="text-xs text-[#5A6054] mt-1">{pickText(c.description) || c.description.en}</p>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {(tab === 'all' || tab === 'qa') && results.matchedAnswers.length > 0 && (
              <section>
                <h2 className="text-xs font-semibold text-[#A0823E] mb-3">{t.search.qa}</h2>
                <div className="divide-y divide-[#0B392D]/10 bg-white rounded-xl px-6">
                  {results.matchedAnswers.map((ans) => (
                    <Link key={ans.id} to="/qa" className="block py-4">
                      <h3 className="text-base font-semibold text-[#0B392D]">
                        {hasText(ans.questionTitle) ? pickText(ans.questionTitle) : ans.questionTitle.en}
                      </h3>
                      <p className="text-xs text-[#5A6054] mt-1 line-clamp-2">
                        {hasText(ans.answerBody) ? pickText(ans.answerBody) : ans.answerBody.en}
                      </p>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {(tab === 'all' || tab === 'library') && results.matchedBooks.length > 0 && (
              <section>
                <h2 className="text-xs font-semibold text-[#A0823E] mb-3">{t.search.library}</h2>
                <div className="divide-y divide-[#0B392D]/10 bg-white rounded-xl px-6">
                  {results.matchedBooks.map((b) => (
                    <Link key={b.id} to="/library" className="block py-4">
                      <h3 className="text-base font-semibold text-[#0B392D]">
                        {hasText(b.title) ? pickText(b.title) : b.title.en}
                      </h3>
                      <p className="text-xs text-[#5A6054] mt-1">{b.author}</p>
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </div>
    </>
  );
}
