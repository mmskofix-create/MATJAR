import { Database, LogOut } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { ArticleManager } from '../components/admin/ArticleManager';
import {
  BookManager,
  CategoryManager,
  HadithManager,
  QaManager,
  SettingsManager,
  TipsManager,
} from '../components/admin/SecondaryManagers';
import { SeoHead } from '../components/SeoHead';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { useLanguage } from '../context/LanguageContext';
import {
  fetchAllQuestionsAdmin,
  fetchArticles,
  fetchBooks,
  fetchBusinessTips,
  fetchCategories,
  fetchDailyHadith,
  fetchPublicAnswers,
  seedStarterContent,
} from '../services/firestoreService';
import type { Answer, Article, Book, BusinessTip, Category, DailyHadith, Question } from '../types/matjar';

type Tab = 'overview' | 'articles' | 'categories' | 'qa' | 'library' | 'hadith' | 'tips' | 'settings';

export function AdminPage() {
  const { t } = useLanguage();
  const { user, authReady, isAdmin, signInWithGoogle, logOut, authError } = useAuth();
  const { settings, refreshPublicData } = useData();
  const [tab, setTab] = useState<Tab>('overview');
  const [seeding, setSeeding] = useState(false);
  const [toast, setToast] = useState<{ msg: string; err: boolean } | null>(null);

  const [articles, setArticles] = useState<Article[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [books, setBooks] = useState<Book[]>([]);
  const [hadiths, setHadiths] = useState<DailyHadith[]>([]);
  const [tips, setTips] = useState<BusinessTip[]>([]);

  const notify = (msg: string, err = false) => {
    setToast({ msg, err });
    setTimeout(() => setToast(null), 4000);
  };

  const loadAdminData = useCallback(async () => {
    if (!isAdmin) return;
    try {
      const [arts, cats, qs, anss, bks, hds, tps] = await Promise.all([
        fetchArticles(true),
        fetchCategories(),
        fetchAllQuestionsAdmin(),
        fetchPublicAnswers(true),
        fetchBooks(true),
        fetchDailyHadith(true),
        fetchBusinessTips(true),
      ]);
      setArticles(arts);
      setCategories(cats);
      setQuestions(qs);
      setAnswers(anss);
      setBooks(bks);
      setHadiths(hds);
      setTips(tps);
    } catch {
      notify(t.admin.messages.error, true);
    }
  }, [isAdmin, t.admin.messages.error]);

  useEffect(() => {
    if (authReady && isAdmin) {
      void loadAdminData();
    }
  }, [authReady, isAdmin, loadAdminData]);

  const handleRefreshAll = async () => {
    await Promise.all([loadAdminData(), refreshPublicData()]);
  };

  const handleSeed = async () => {
    setSeeding(true);
    try {
      await seedStarterContent();
      notify(t.admin.seededSuccess);
      await handleRefreshAll();
    } catch {
      notify(t.admin.messages.error, true);
    } finally {
      setSeeding(false);
    }
  };

  if (!authReady) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center text-sm text-[#5A6054]">
        {t.common.loading}
      </div>
    );
  }

  if (!user) {
    return (
      <div className="max-w-md mx-auto px-4 py-20">
        <SeoHead title={`${t.admin.signInTitle} | MATJAR`} description={t.admin.signInDesc} />
        <div className="bg-white rounded-xl p-8 shadow-[0_2px_20px_rgba(11,57,45,0.07)] text-center">
          <p className="font-arabic text-3xl text-[#A0823E] mb-2">مَتْجَر</p>
          <h1 className="font-display text-2xl font-bold text-[#0B392D] mb-2">{t.admin.signInTitle}</h1>
          <p className="text-sm text-[#5A6054] mb-6 leading-relaxed">{t.admin.signInDesc}</p>
          {authError && <p className="text-xs text-red-700 bg-red-50 p-3 rounded-lg mb-4">{authError}</p>}
          <button
            type="button"
            onClick={() => void signInWithGoogle()}
            className="w-full py-2.5 bg-[#0B392D] text-[#F7F3E9] text-sm font-medium rounded-lg hover:bg-[#134E3E] cursor-pointer"
          >
            Sign in with Google
          </button>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="max-w-md mx-auto px-4 py-20">
        <div className="bg-white rounded-xl p-8 shadow-[0_2px_20px_rgba(11,57,45,0.07)] text-center">
          <h1 className="font-display text-2xl font-bold text-[#0B392D] mb-2">{t.admin.accessDenied}</h1>
          <p className="text-sm text-[#5A6054] mb-2">{t.admin.accessDeniedDesc}</p>
          <p className="text-xs text-[#5A6054] mb-6">{user.email}</p>
          <button
            type="button"
            onClick={() => void logOut()}
            className="px-5 py-2.5 bg-[#0B392D] text-[#F7F3E9] text-sm font-medium rounded-lg cursor-pointer"
          >
            {t.nav.signOut}
          </button>
        </div>
      </div>
    );
  }

  const tabs: { key: Tab; label: string }[] = [
    { key: 'overview', label: t.admin.tabs.overview },
    { key: 'articles', label: t.admin.tabs.articles },
    { key: 'categories', label: t.admin.tabs.categories },
    { key: 'qa', label: t.admin.tabs.qa },
    { key: 'library', label: t.admin.tabs.library },
    { key: 'hadith', label: t.admin.tabs.hadith },
    { key: 'tips', label: t.admin.tabs.tips },
    { key: 'settings', label: t.admin.tabs.settings },
  ];

  const publishedCount = articles.filter((a) => a.published).length;
  const pendingQuestionsCount = questions.filter((q) => q.status === 'pending' || q.status === 'in_review').length;

  return (
    <>
      <SeoHead title={`${t.admin.title} | MATJAR`} description={t.admin.subtitle} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex flex-wrap items-start justify-between gap-4 pb-6 mb-6 border-b border-[#0B392D]/12">
          <div>
            <h1 className="font-display text-3xl font-bold text-[#0B392D]">{t.admin.title}</h1>
            <p className="text-sm text-[#5A6054] mt-1">{t.admin.subtitle}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => void handleSeed()}
              disabled={seeding}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#C5A45D] text-[#07261E] text-xs font-semibold rounded-lg hover:bg-[#d1b36f] cursor-pointer disabled:opacity-60"
            >
              <Database className="w-3.5 h-3.5" />
              <span>{seeding ? t.admin.seeding : t.admin.seedButton}</span>
            </button>
            <button
              type="button"
              onClick={() => void logOut()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white border border-[#0B392D]/15 text-xs font-medium text-[#0B392D] rounded-lg cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>{t.nav.signOut}</span>
            </button>
          </div>
        </div>

        {toast && (
          <div
            className={`mb-6 px-4 py-3 rounded-lg text-sm ${
              toast.err ? 'bg-red-50 text-red-800 border border-red-200' : 'bg-[#0B392D] text-[#F7F3E9]'
            }`}
          >
            {toast.msg}
          </div>
        )}

        <div className="flex flex-wrap gap-1.5 mb-8">
          {tabs.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setTab(item.key)}
              className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                tab === item.key ? 'bg-[#0B392D] text-[#F7F3E9]' : 'bg-white text-[#5A6054] hover:text-[#0B392D]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {tab === 'overview' && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              { label: t.admin.stats.articles, val: articles.length },
              { label: t.admin.stats.published, val: publishedCount },
              { label: t.admin.stats.categories, val: categories.length },
              { label: t.admin.stats.pendingQuestions, val: pendingQuestionsCount },
              { label: t.admin.stats.books, val: books.length },
            ].map((s) => (
              <div key={s.label} className="bg-white rounded-xl p-6 shadow-[0_1px_10px_rgba(11,57,45,0.04)]">
                <p className="text-xs text-[#5A6054] mb-1">{s.label}</p>
                <p className="text-3xl font-bold text-[#0B392D] tabular-nums">{s.val}</p>
              </div>
            ))}
          </div>
        )}

        {tab === 'articles' && (
          <ArticleManager articles={articles} categories={categories} onRefresh={handleRefreshAll} notify={notify} />
        )}
        {tab === 'categories' && (
          <CategoryManager categories={categories} onRefresh={handleRefreshAll} notify={notify} />
        )}
        {tab === 'qa' && (
          <QaManager questions={questions} answers={answers} categories={categories} onRefresh={handleRefreshAll} notify={notify} />
        )}
        {tab === 'library' && (
          <BookManager books={books} categories={categories} onRefresh={handleRefreshAll} notify={notify} />
        )}
        {tab === 'hadith' && (
          <HadithManager hadiths={hadiths} onRefresh={handleRefreshAll} notify={notify} />
        )}
        {tab === 'tips' && (
          <TipsManager tips={tips} onRefresh={handleRefreshAll} notify={notify} />
        )}
        {tab === 'settings' && (
          <SettingsManager settings={settings} onRefresh={handleRefreshAll} notify={notify} />
        )}
      </div>
    </>
  );
}
