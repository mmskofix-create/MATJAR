import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { SEED_ARTICLES } from '../data/seedArticles';
import { SEED_CATEGORIES } from '../data/seedCategories';
import { SEED_ANSWERS, SEED_BOOKS, SEED_HADITH, SEED_SETTINGS, SEED_TIPS } from '../data/seedExtras';
import {
  fetchArticles,
  fetchBookmarks,
  fetchBusinessTips,
  fetchCategories,
  fetchDailyHadith,
  fetchPublicAnswers,
  fetchSiteSettings,
  fetchBooks,
} from '../services/firestoreService';
import type {
  Answer,
  Article,
  Book,
  Bookmark,
  BusinessTip,
  Category,
  DailyHadith,
  SiteSettings,
} from '../types/matjar';
import { useAuth } from './AuthContext';

interface DataContextValue {
  categories: Category[];
  articles: Article[];
  answers: Answer[];
  books: Book[];
  hadiths: DailyHadith[];
  tips: BusinessTip[];
  settings: SiteSettings;
  bookmarks: Bookmark[];
  loading: boolean;
  isUsingStarterEdition: boolean;
  refreshPublicData: () => Promise<void>;
  refreshBookmarks: () => Promise<void>;
}

const DataContext = createContext<DataContextValue | null>(null);

export function DataProvider({ children }: { children: ReactNode }) {
  const { user, authReady } = useAuth();
  const [categories, setCategories] = useState<Category[]>(SEED_CATEGORIES);
  const [articles, setArticles] = useState<Article[]>(SEED_ARTICLES);
  const [answers, setAnswers] = useState<Answer[]>(SEED_ANSWERS);
  const [books, setBooks] = useState<Book[]>(SEED_BOOKS);
  const [hadiths, setHadiths] = useState<DailyHadith[]>(SEED_HADITH);
  const [tips, setTips] = useState<BusinessTip[]>(SEED_TIPS);
  const [settings, setSettings] = useState<SiteSettings>(SEED_SETTINGS);
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [loading, setLoading] = useState(true);
  const [isUsingStarterEdition, setIsUsingStarterEdition] = useState(true);

  const refreshPublicData = useCallback(async () => {
    setLoading(true);
    try {
      const [cats, arts, anss, bks, hds, tps, stg] = await Promise.all([
        fetchCategories(),
        fetchArticles(false),
        fetchPublicAnswers(false),
        fetchBooks(false),
        fetchDailyHadith(false),
        fetchBusinessTips(false),
        fetchSiteSettings(),
      ]);

      const hasLiveContent = arts.length > 0 || cats.length > 0;
      setIsUsingStarterEdition(!hasLiveContent);

      if (cats.length > 0) setCategories(cats);
      else setCategories(SEED_CATEGORIES);

      if (arts.length > 0) setArticles(arts);
      else setArticles(SEED_ARTICLES);

      if (anss.length > 0) setAnswers(anss);
      else setAnswers(SEED_ANSWERS);

      if (bks.length > 0) setBooks(bks);
      else setBooks(SEED_BOOKS);

      if (hds.length > 0) setHadiths(hds);
      else setHadiths(SEED_HADITH);

      if (tps.length > 0) setTips(tps);
      else setTips(SEED_TIPS);

      if (stg) setSettings(stg);
      else setSettings(SEED_SETTINGS);
    } finally {
      setLoading(false);
    }
  }, []);

  const refreshBookmarks = useCallback(async () => {
    if (!user) {
      setBookmarks([]);
      return;
    }
    try {
      const bms = await fetchBookmarks(user.uid);
      setBookmarks(bms);
    } catch {
      setBookmarks([]);
    }
  }, [user]);

  useEffect(() => {
    void refreshPublicData();
  }, [refreshPublicData]);

  useEffect(() => {
    if (!authReady) return;
    void refreshBookmarks();
  }, [authReady, refreshBookmarks]);

  return (
    <DataContext.Provider
      value={{
        categories,
        articles,
        answers,
        books,
        hadiths,
        tips,
        settings,
        bookmarks,
        loading,
        isUsingStarterEdition,
        refreshPublicData,
        refreshBookmarks,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData(): DataContextValue {
  const ctx = useContext(DataContext);
  if (!ctx) {
    throw new Error('useData must be used within DataProvider');
  }
  return ctx;
}
