import { Search } from 'lucide-react';
import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { SeoHead } from '../components/SeoHead';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { useLanguage } from '../context/LanguageContext';
import { fetchMyQuestions, submitQuestion } from '../services/firestoreService';
import type { Language, Question } from '../types/matjar';

export function QaPage() {
  const { t, lang, pickText, hasText } = useLanguage();
  const { answers, categories } = useData();
  const { user, signInWithGoogle } = useAuth();

  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('all');
  const [myQuestions, setMyQuestions] = useState<Question[]>([]);

  const [askerName, setAskerName] = useState('');
  const [categoryId, setCategoryId] = useState('cat-fiqh-contracts');
  const [qLang, setQLang] = useState<Language>(lang);
  const [title, setTitle] = useState('');
  const [details, setDetails] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  useEffect(() => {
    setQLang(lang);
  }, [lang]);

  useEffect(() => {
    if (user?.displayName && !askerName) setAskerName(user.displayName);
    if (!user) {
      setMyQuestions([]);
      return;
    }
    fetchMyQuestions(user.uid).then(setMyQuestions).catch(() => setMyQuestions([]));
  }, [user, askerName]);

  const filteredAnswers = useMemo(() => {
    const q = search.trim().toLowerCase();
    return answers.filter((ans) => {
      if (catFilter !== 'all' && ans.categoryId !== catFilter) return false;
      if (!q) return true;
      const hay = `${ans.questionTitle.en} ${ans.questionTitle.ar} ${ans.questionTitle.ml} ${ans.answerBody.en} ${ans.answerBody.ar} ${ans.answerBody.ml}`.toLowerCase();
      return hay.includes(q);
    });
  }, [answers, search, catFilter]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!user) return;
    if (title.trim().length < 5 || details.trim().length < 10) {
      setFeedback({ type: 'err', text: t.common.requiredField });
      return;
    }
    setSubmitting(true);
    setFeedback(null);
    try {
      await submitQuestion({
        userId: user.uid,
        askerName: askerName.trim() || user.displayName || 'Reader',
        categoryId,
        language: qLang,
        title: title.trim(),
        details: details.trim(),
      });
      setTitle('');
      setDetails('');
      setFeedback({ type: 'ok', text: t.qa.successMsg });
      const updated = await fetchMyQuestions(user.uid);
      setMyQuestions(updated);
    } catch {
      setFeedback({ type: 'err', text: t.admin.messages.error });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <SeoHead title={`${t.sections.qa.title} | MATJAR`} description={t.sections.qa.description} />

      <section className="bg-[#0B392D] text-[#F7F3E9] islamic-lattice-dark py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <p className="font-arabic text-2xl text-[#C5A45D] mb-2" lang="ar">{t.sections.qa.subtitle}</p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-white mb-4">{t.sections.qa.title}</h1>
          <p className="text-base text-[#F7F3E9]/82 max-w-2xl leading-relaxed">{t.sections.qa.description}</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="mb-10 bg-[#FCFBF7] border border-[#C5A45D]/45 rounded-xl p-5 text-sm text-[#242820]">
          {t.qa.notice}
        </div>

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Published Answers */}
          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl font-bold text-[#0B392D] mb-4">{t.qa.publishedTitle}</h2>

            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-[#5A6054] absolute top-1/2 -translate-y-1/2 start-3" />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={t.qa.searchPlaceholder}
                  className="w-full ps-9 pe-4 py-2.5 bg-white border border-[#0B392D]/15 rounded-lg text-sm focus:outline-none focus:border-[#0B392D]"
                />
              </div>
              <select
                value={catFilter}
                onChange={(e) => setCatFilter(e.target.value)}
                aria-label={t.qa.category}
                className="px-3 py-2.5 bg-white border border-[#0B392D]/15 rounded-lg text-sm text-[#242820] focus:outline-none focus:border-[#0B392D]"
              >
                <option value="all">{t.qa.allCategories}</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {pickText(cat.title) || cat.title.en}
                  </option>
                ))}
              </select>
            </div>

            {filteredAnswers.length === 0 ? (
              <div className="bg-white rounded-xl p-8 text-center text-sm text-[#5A6054]">{t.qa.noResults}</div>
            ) : (
              <div className="space-y-5">
                {filteredAnswers.map((ans) => (
                  <article key={ans.id} className="bg-white rounded-xl p-6 shadow-[0_1px_12px_rgba(11,57,45,0.04)]">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#5A6054] mb-2">
                      <span className="font-medium text-[#0B392D]">
                        {ans.answerType === 'reviewed_fatwa' ? t.qa.reviewedFatwa : t.qa.educationalAnswer}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{t.qa.scholarLabel}: {ans.scholarName}</span>
                    </div>
                    <h3 className="text-lg font-semibold text-[#0B392D] mb-3 leading-snug">
                      {hasText(ans.questionTitle) ? pickText(ans.questionTitle) : ans.questionTitle.en}
                    </h3>
                    <p className="text-sm text-[#242820] leading-relaxed whitespace-pre-line">
                      {hasText(ans.answerBody) ? pickText(ans.answerBody) : ans.answerBody.en}
                    </p>
                    {ans.references.length > 0 && (
                      <div className="mt-4 pt-3 border-t border-[#0B392D]/10 text-xs text-[#5A6054]">
                        <span className="font-medium text-[#0B392D]">{t.article.bibliography}: </span>
                        {ans.references.join(' · ')}
                      </div>
                    )}
                  </article>
                ))}
              </div>
            )}
          </div>

          {/* Submit Question Form */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-xl p-6 sm:p-8 shadow-[0_1px_14px_rgba(11,57,45,0.05)]">
              <h2 className="font-display text-2xl font-bold text-[#0B392D] mb-2">{t.qa.submitTitle}</h2>
              <p className="text-xs text-[#5A6054] leading-relaxed mb-6">{t.qa.submitSubtitle}</p>

              {!user ? (
                <div className="bg-[#F7F3E9] rounded-lg p-5 text-center">
                  <p className="text-sm text-[#242820] mb-4">{t.qa.signInPrompt}</p>
                  <button
                    type="button"
                    onClick={() => void signInWithGoogle()}
                    className="px-5 py-2.5 bg-[#0B392D] text-[#F7F3E9] text-sm font-medium rounded-lg hover:bg-[#134E3E] cursor-pointer"
                  >
                    {t.nav.signIn}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-[#242820] mb-1">{t.qa.askerName}</label>
                    <input
                      type="text"
                      required
                      maxLength={120}
                      value={askerName}
                      onChange={(e) => setAskerName(e.target.value)}
                      className="w-full px-3.5 py-2 bg-[#F7F3E9] border border-[#0B392D]/15 rounded-lg text-sm"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-[#242820] mb-1">{t.qa.category}</label>
                      <select
                        value={categoryId}
                        onChange={(e) => setCategoryId(e.target.value)}
                        className="w-full px-3 py-2 bg-[#F7F3E9] border border-[#0B392D]/15 rounded-lg text-sm"
                      >
                        {categories.map((c) => (
                          <option key={c.id} value={c.id}>{pickText(c.title) || c.title.en}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#242820] mb-1">{t.qa.language}</label>
                      <select
                        value={qLang}
                        onChange={(e) => setQLang(e.target.value as Language)}
                        className="w-full px-3 py-2 bg-[#F7F3E9] border border-[#0B392D]/15 rounded-lg text-sm"
                      >
                        <option value="ml">മലയാളം</option>
                        <option value="ar">العربية</option>
                        <option value="en">English</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#242820] mb-1">{t.qa.questionTitle}</label>
                    <input
                      type="text"
                      required
                      minLength={5}
                      maxLength={240}
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="w-full px-3.5 py-2 bg-[#F7F3E9] border border-[#0B392D]/15 rounded-lg text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#242820] mb-1">{t.qa.questionDetails}</label>
                    <textarea
                      rows={4}
                      required
                      minLength={10}
                      maxLength={4000}
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      className="w-full px-3.5 py-2 bg-[#F7F3E9] border border-[#0B392D]/15 rounded-lg text-sm"
                    />
                  </div>

                  {feedback && (
                    <p
                      className={`text-xs p-3 rounded-lg ${
                        feedback.type === 'ok'
                          ? 'bg-[#0B392D]/8 text-[#0B392D]'
                          : 'bg-red-50 text-red-800'
                      }`}
                    >
                      {feedback.text}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-2.5 bg-[#0B392D] text-[#F7F3E9] text-sm font-medium rounded-lg hover:bg-[#134E3E] disabled:opacity-60 cursor-pointer"
                  >
                    {submitting ? t.qa.submitting : t.qa.submitBtn}
                  </button>
                </form>
              )}
            </div>

            {user && myQuestions.length > 0 && (
              <div className="bg-white rounded-xl p-6 shadow-[0_1px_12px_rgba(11,57,45,0.04)]">
                <h3 className="text-base font-semibold text-[#0B392D] mb-3">{t.qa.myQuestions}</h3>
                <div className="divide-y divide-[#0B392D]/10">
                  {myQuestions.map((q) => (
                    <div key={q.id} className="py-3">
                      <p className="text-sm font-medium text-[#242820]">{q.title}</p>
                      <p className="text-xs text-[#5A6054] mt-1">{t.qa.status[q.status]}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
