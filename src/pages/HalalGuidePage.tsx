import { useMemo, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  Clock,
  LogIn,
  MessageSquarePlus,
  Search,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { useLanguage } from '../context/LanguageContext';
import { halalGuideI18n, type GuideCategory } from '../data/halalGuideI18n';
import { submitQuestion } from '../services/firestoreService';
import type { Language } from '../types/matjar';

const LANGS: { code: Language; label: string }[] = [
  { code: 'ml', label: 'മ' },
  { code: 'ar', label: 'ع' },
  { code: 'en', label: 'EN' },
];

export function HalalGuidePage() {
  const { lang, setLang, dir } = useLanguage();
  const t = halalGuideI18n[lang];
  const BackIcon = dir === 'rtl' ? ArrowRight : ArrowLeft;

  const { user, signInWithGoogle } = useAuth();
  const { answers, categories } = useData();

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<GuideCategory>('all');

  // Question form state
  const [qName, setQName] = useState('');
  const [qTitle, setQTitle] = useState('');
  const [qDetails, setQDetails] = useState('');
  const [qSubmitting, setQSubmitting] = useState(false);
  const [qFeedback, setQFeedback] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);

  const filteredTopics = useMemo(() => {
    const q = search.trim().toLowerCase();
    return t.topics.filter((topic) => {
      if (category === 'pending' && !topic.pendingReview) return false;
      if (category !== 'all' && category !== 'pending' && topic.category !== category) return false;
      if (!q) return true;
      return (
        topic.title.toLowerCase().includes(q) ||
        topic.subtitle.toLowerCase().includes(q) ||
        topic.whatIsIt.toLowerCase().includes(q) ||
        topic.ruling.toLowerCase().includes(q) ||
        topic.alternatives.toLowerCase().includes(q)
      );
    });
  }, [search, category, t.topics]);

  const publishedAnswers = useMemo(
    () => answers.filter((a) => a.published),
    [answers]
  );

  const handleAsk = async (e: FormEvent) => {
    e.preventDefault();
    setQFeedback(null);
    if (!user) {
      setQFeedback({
        kind: 'err',
        text: t.askSection.needSignInErr,
      });
      return;
    }
    if (qTitle.trim().length < 5 || qDetails.trim().length < 10) {
      setQFeedback({
        kind: 'err',
        text: t.askSection.shortErr,
      });
      return;
    }
    setQSubmitting(true);
    try {
      await submitQuestion({
        userId: user.uid,
        askerName: qName.trim() || user.displayName || 'MATJAR User',
        categoryId: categories[0]?.id || 'fiqh-muamalat',
        language: lang,
        title: qTitle.trim(),
        details: qDetails.trim(),
      });
      setQTitle('');
      setQDetails('');
      setQName('');
      setQFeedback({
        kind: 'ok',
        text: t.askSection.successMsg,
      });
    } catch (err) {
      setQFeedback({
        kind: 'err',
        text: err instanceof Error ? err.message : t.askSection.failMsg,
      });
    } finally {
      setQSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F3E9] text-[#242820] flex flex-col">
      <SeoHead
        title={`${t.pageTitle} | MATJAR`}
        description={t.banner}
      />

      {/* Header */}
      <header className="sticky top-0 z-30 bg-[#0B392D] text-[#F7F3E9] border-b border-[#C5A45D]/25">
        <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between gap-2">
          <Link
            to="/portal"
            className="inline-flex items-center gap-1.5 text-xs text-[#C5A45D] hover:text-white shrink-0"
          >
            <BackIcon className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{t.backToHub}</span>
          </Link>

          <div className="text-sm sm:text-base font-bold truncate text-center">
            {t.pageTitle}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="flex items-center border border-[#C5A45D]/30 rounded-lg p-0.5 bg-[#07261E]/60">
              {LANGS.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => setLang(opt.code)}
                  className={`px-2 py-0.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                    lang === opt.code ? 'bg-[#C5A45D] text-[#07261E]' : 'text-[#F7F3E9]/75 hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            {!user && (
              <button
                type="button"
                onClick={() => signInWithGoogle()}
                className="inline-flex items-center gap-1 px-2.5 py-1 text-xs rounded bg-[#C5A45D] text-[#07261E] font-medium cursor-pointer shrink-0"
                aria-label={t.signIn}
              >
                <LogIn className="h-3 w-3" />
                <span className="hidden md:inline">{t.signIn}</span>
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-5xl w-full mx-auto px-4 py-5 sm:py-7 space-y-6 flex-1">
        {/* Honesty & Scholar Notice */}
        <div className="rounded-lg border border-[#C5A45D]/45 bg-[#FCFBF7] px-4 py-3 text-xs sm:text-sm text-[#0B392D] flex items-start gap-2.5">
          <AlertCircle className="h-4 w-4 text-[#A0823E] shrink-0 mt-0.5" />
          <p className="leading-relaxed">{t.banner}</p>
        </div>

        {/* Search & Filter */}
        <section className="space-y-3">
          <div className="relative">
            <Search className="h-4 w-4 text-[#5A6054] absolute start-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full rounded-lg border border-[#0B392D]/20 bg-white ps-10 pe-4 py-2.5 text-sm text-[#242820]"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {t.categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`px-3 py-1.5 rounded-lg border text-xs font-medium cursor-pointer transition-colors ${
                  category === cat.id
                    ? 'bg-[#0B392D] text-[#F7F3E9] border-[#0B392D]'
                    : 'bg-white text-[#5A6054] border-[#0B392D]/15 hover:border-[#C5A45D]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </section>

        {/* Topic Cards */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredTopics.length === 0 ? (
            <div className="md:col-span-2 rounded-lg border border-[#0B392D]/12 bg-white p-8 text-center text-sm text-[#5A6054]">
              {t.emptyTopics}
            </div>
          ) : (
            filteredTopics.map((topic) => (
              <article
                key={topic.id}
                className="rounded-xl border border-[#0B392D]/12 bg-white p-5 space-y-3.5 flex flex-col"
              >
                <div className="border-b border-[#0B392D]/10 pb-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h2 className="text-lg font-bold text-[#0B392D]">{topic.title}</h2>
                      <p className="text-xs text-[#5A6054] mt-0.5">{topic.subtitle}</p>
                    </div>
                    {topic.pendingReview ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-amber-900 bg-amber-50 border border-amber-500/30 rounded px-2 py-0.5 shrink-0">
                        <Clock className="h-3 w-3" />
                        {t.pendingBadge}
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#0B392D] bg-[#0B392D]/5 border border-[#0B392D]/20 rounded px-2 py-0.5 shrink-0">
                        <CheckCircle2 className="h-3 w-3" />
                        {t.consensusBadge}
                      </span>
                    )}
                  </div>
                </div>

                <div className="space-y-3 text-xs sm:text-sm leading-relaxed flex-1">
                  <div>
                    <h3 className="font-semibold text-[#0B392D] text-xs mb-0.5">
                      {t.labels.whatIsIt}
                    </h3>
                    <p className="text-[#242820]">{topic.whatIsIt}</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#0B392D] text-xs mb-0.5">
                      {t.labels.ruling}
                    </h3>
                    <p className="text-[#242820]">{topic.ruling}</p>
                  </div>
                  <div className="rounded-lg bg-[#FCFBF7] border border-[#0B392D]/10 p-3">
                    <h3 className="font-semibold text-[#0B392D] text-xs mb-0.5">
                      {t.labels.evidence}
                    </h3>
                    <p className="text-[#5A6054] text-xs leading-relaxed">{topic.evidence}</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#0B392D] text-xs mb-0.5">
                      {t.labels.differences}
                    </h3>
                    <p className="text-[#5A6054] text-xs leading-relaxed">{topic.differences}</p>
                  </div>
                  <div className="border-t border-[#0B392D]/10 pt-2.5">
                    <h3 className="font-semibold text-[#0B392D] text-xs mb-0.5">
                      {t.labels.alternatives}
                    </h3>
                    <p className="text-[#0B392D] text-xs leading-relaxed">{topic.alternatives}</p>
                  </div>
                </div>
              </article>
            ))
          )}
        </section>

        {/* Scholar-Approved Published Q&A */}
        <section className="rounded-xl border border-[#0B392D]/12 bg-white p-5 space-y-4">
          <div className="flex items-center gap-2 border-b border-[#0B392D]/10 pb-3">
            <BookOpenCheck className="h-5 w-5 text-[#C5A45D]" />
            <div>
              <h2 className="text-lg font-bold text-[#0B392D]">
                {t.qaSection.title}
              </h2>
              <p className="text-xs text-[#5A6054]">
                {t.qaSection.subtitle}
              </p>
            </div>
          </div>

          {publishedAnswers.length === 0 ? (
            <p className="text-sm text-[#5A6054] py-4 text-center">
              {t.qaSection.empty}
            </p>
          ) : (
            <div className="divide-y divide-[#0B392D]/10">
              {publishedAnswers.map((ans) => (
                <div key={ans.id} className="py-3.5 space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-semibold text-sm text-[#0B392D]">
                      {ans.questionTitle[lang] || ans.questionTitle.en || ans.questionTitle.ml}
                    </h3>
                    <span className="text-[11px] text-[#A0823E]">
                      {ans.answerType === 'reviewed_fatwa'
                        ? t.qaSection.fatwaTag
                        : t.qaSection.noteTag}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#242820] leading-relaxed whitespace-pre-line">
                    {ans.answerBody[lang] || ans.answerBody.en || ans.answerBody.ml}
                  </p>
                  {ans.scholarName && (
                    <p className="text-[11px] text-[#5A6054]">
                      {t.qaSection.reviewedBy} {ans.scholarName}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Ask a Question Form (Moderated by Scholar) */}
        <section className="rounded-xl border border-[#0B392D]/15 bg-white p-5 space-y-4">
          <div className="flex items-start gap-2.5">
            <MessageSquarePlus className="h-5 w-5 text-[#C5A45D] shrink-0 mt-0.5" />
            <div>
              <h2 className="text-lg font-bold text-[#0B392D]">{t.askSection.title}</h2>
              <p className="text-xs text-[#5A6054] mt-0.5">
                {t.askSection.subtitle}
              </p>
            </div>
          </div>

          {qFeedback && (
            <div
              className={`rounded-lg border px-4 py-2.5 text-xs sm:text-sm ${
                qFeedback.kind === 'ok'
                  ? 'border-[#0B392D]/25 bg-[#0B392D]/5 text-[#0B392D]'
                  : 'border-red-700/25 bg-red-50 text-red-900'
              }`}
            >
              {qFeedback.text}
            </div>
          )}

          {!user ? (
            <div className="rounded-lg bg-[#FCFBF7] border border-[#C5A45D]/40 p-4 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs sm:text-sm text-[#242820]">
                {t.askSection.signInPrompt}
              </p>
              <button
                type="button"
                onClick={() => signInWithGoogle()}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded bg-[#0B392D] text-[#F7F3E9] cursor-pointer"
              >
                <LogIn className="h-3.5 w-3.5" />
                {t.askSection.signInBtn}
              </button>
            </div>
          ) : (
            <form onSubmit={handleAsk} className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="text-xs font-medium text-[#5A6054] block">
                  {t.askSection.nameLabel}
                  <input
                    value={qName}
                    onChange={(e) => setQName(e.target.value)}
                    placeholder={user.displayName || ''}
                    className="mt-1 w-full rounded border border-[#0B392D]/20 px-3 py-2 text-sm text-[#242820]"
                  />
                </label>
                <label className="text-xs font-medium text-[#5A6054] block">
                  {t.askSection.titleLabel}
                  <input
                    required
                    value={qTitle}
                    onChange={(e) => setQTitle(e.target.value)}
                    placeholder={t.askSection.titlePlaceholder}
                    className="mt-1 w-full rounded border border-[#0B392D]/20 px-3 py-2 text-sm text-[#242820]"
                  />
                </label>
              </div>
              <label className="text-xs font-medium text-[#5A6054] block">
                {t.askSection.detailsLabel}
                <textarea
                  required
                  rows={4}
                  value={qDetails}
                  onChange={(e) => setQDetails(e.target.value)}
                  placeholder={t.askSection.detailsPlaceholder}
                  className="mt-1 w-full rounded border border-[#0B392D]/20 px-3 py-2 text-sm text-[#242820]"
                />
              </label>
              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={qSubmitting}
                  className="px-5 py-2 text-xs sm:text-sm font-semibold rounded bg-[#0B392D] text-[#F7F3E9] hover:bg-[#134E3E] disabled:opacity-60 cursor-pointer"
                >
                  {qSubmitting ? t.askSection.submittingBtn : t.askSection.submitBtn}
                </button>
              </div>
            </form>
          )}
        </section>
      </main>
    </div>
  );
}
