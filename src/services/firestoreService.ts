import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { getDownloadURL, ref, uploadBytesResumable } from 'firebase/storage';
import { db, handleFirestoreError, OperationType, storage } from '../lib/firebase';
import type {
  Answer,
  Article,
  Book,
  Bookmark,
  BusinessTip,
  Category,
  DailyHadith,
  Question,
  SiteSettings,
} from '../types/matjar';
import { SEED_ARTICLES } from '../data/seedArticles';
import { SEED_CATEGORIES } from '../data/seedCategories';
import { SEED_ANSWERS, SEED_BOOKS, SEED_HADITH, SEED_SETTINGS, SEED_TIPS } from '../data/seedExtras';

function sanitizeId(raw: string): string {
  const cleaned = raw
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 120);
  return cleaned || `item-${Date.now()}`;
}

function clamp(str: string, max: number): string {
  return (str || '').slice(0, max);
}

function clampLocalized(obj: { ml: string; ar: string; en: string }, max: number) {
  return {
    ml: clamp(obj.ml, max),
    ar: clamp(obj.ar, max),
    en: clamp(obj.en, max),
  };
}

function clampList(arr: string[] | undefined, maxItems: number, maxLen: number): string[] {
  return (arr || [])
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, maxItems)
    .map((s) => clamp(s, maxLen));
}

// ------------------------------------------------------------------
// Public Reads (bounded with limit() for quota efficiency)
// ------------------------------------------------------------------
export async function fetchCategories(): Promise<Category[]> {
  try {
    const snap = await getDocs(query(collection(db, 'categories'), limit(50)));
    const items = snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Category, 'id'>) }));
    return items.sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
  } catch (err) {
    console.warn('Firestore categories read failed, falling back cleanly:', err);
    return [];
  }
}

export async function fetchArticles(includeDrafts = false): Promise<Article[]> {
  try {
    const q = includeDrafts
      ? query(collection(db, 'articles'), limit(100))
      : query(collection(db, 'articles'), where('published', '==', true), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Article, 'id'>) }));
  } catch (err) {
    if (includeDrafts) handleFirestoreError(err, OperationType.LIST, 'articles');
    console.warn('Firestore articles read failed:', err);
    return [];
  }
}

export async function fetchPublicAnswers(includeDrafts = false): Promise<Answer[]> {
  try {
    const q = includeDrafts
      ? query(collection(db, 'answers'), limit(100))
      : query(collection(db, 'answers'), where('published', '==', true), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Answer, 'id'>) }));
  } catch (err) {
    if (includeDrafts) handleFirestoreError(err, OperationType.LIST, 'answers');
    return [];
  }
}

export async function fetchBooks(includeDrafts = false): Promise<Book[]> {
  try {
    const q = includeDrafts
      ? query(collection(db, 'books'), limit(100))
      : query(collection(db, 'books'), where('published', '==', true), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Book, 'id'>) }));
  } catch (err) {
    if (includeDrafts) handleFirestoreError(err, OperationType.LIST, 'books');
    return [];
  }
}

export async function fetchDailyHadith(includeInactive = false): Promise<DailyHadith[]> {
  try {
    const q = includeInactive
      ? query(collection(db, 'daily_hadith'), limit(50))
      : query(collection(db, 'daily_hadith'), where('active', '==', true), limit(20));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<DailyHadith, 'id'>) }));
  } catch (err) {
    if (includeInactive) handleFirestoreError(err, OperationType.LIST, 'daily_hadith');
    return [];
  }
}

export async function fetchBusinessTips(includeInactive = false): Promise<BusinessTip[]> {
  try {
    const q = includeInactive
      ? query(collection(db, 'business_tips'), limit(50))
      : query(collection(db, 'business_tips'), where('active', '==', true), limit(20));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<BusinessTip, 'id'>) }));
  } catch (err) {
    if (includeInactive) handleFirestoreError(err, OperationType.LIST, 'business_tips');
    return [];
  }
}

export async function fetchSiteSettings(): Promise<SiteSettings | null> {
  try {
    const snap = await getDoc(doc(db, 'site_settings', 'global'));
    return snap.exists() ? (snap.data() as SiteSettings) : null;
  } catch {
    return null;
  }
}

// ------------------------------------------------------------------
// User Scoped Operations (Questions & Bookmarks)
// ------------------------------------------------------------------
export async function fetchMyQuestions(uid: string): Promise<Question[]> {
  try {
    const q = query(collection(db, 'questions'), where('userId', '==', uid), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Question, 'id'>) }));
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, 'questions');
  }
}

export async function fetchAllQuestionsAdmin(): Promise<Question[]> {
  try {
    const snap = await getDocs(query(collection(db, 'questions'), limit(100)));
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Question, 'id'>) }));
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, 'questions');
  }
}

export async function submitQuestion(payload: {
  userId: string;
  askerName: string;
  categoryId: string;
  language: 'ml' | 'ar' | 'en';
  title: string;
  details: string;
}): Promise<string> {
  try {
    const docRef = await addDoc(collection(db, 'questions'), {
      userId: sanitizeId(payload.userId),
      askerName: clamp(payload.askerName.trim(), 120),
      categoryId: sanitizeId(payload.categoryId),
      language: payload.language,
      title: clamp(payload.title.trim(), 240),
      details: clamp(payload.details.trim(), 4000),
      status: 'pending',
      isPublic: false,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return docRef.id;
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, 'questions');
  }
}

export async function fetchBookmarks(uid: string): Promise<Bookmark[]> {
  try {
    const q = query(collection(db, 'bookmarks'), where('userId', '==', uid), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Bookmark, 'id'>) }));
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, 'bookmarks');
  }
}

export async function addBookmark(uid: string, articleId: string, articleSlug: string): Promise<string> {
  const bookmarkId = sanitizeId(`${uid}_${articleId}`);
  try {
    await setDoc(doc(db, 'bookmarks', bookmarkId), {
      userId: sanitizeId(uid),
      articleId: sanitizeId(articleId),
      articleSlug: sanitizeId(articleSlug),
      createdAt: serverTimestamp(),
    });
    return bookmarkId;
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `bookmarks/${bookmarkId}`);
  }
}

export async function removeBookmark(bookmarkId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'bookmarks', bookmarkId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `bookmarks/${bookmarkId}`);
  }
}

// ------------------------------------------------------------------
// Admin Mutations
// ------------------------------------------------------------------
export async function saveArticle(article: Omit<Article, 'createdAt' | 'updatedAt'>, isNew: boolean): Promise<string> {
  const id = sanitizeId(article.id || article.slug);
  const basePayload = {
    slug: sanitizeId(article.slug || id),
    categoryId: sanitizeId(article.categoryId),
    section: article.section,
    arabicTitle: clamp(article.arabicTitle || '', 200),
    title: clampLocalized(article.title, 240),
    summary: clampLocalized(article.summary, 800),
    content: clampLocalized(article.content, 40000),
    quranRefs: clampList(article.quranRefs, 15, 300),
    hadithRefs: clampList(article.hadithRefs, 15, 300),
    references: clampList(article.references, 20, 400),
    author: clamp(article.author, 160),
    reviewer: clamp(article.reviewer, 160),
    reviewStatus: article.reviewStatus,
    featuredImage: clamp(article.featuredImage, 600),
    readingTime: Math.min(180, Math.max(1, Math.round(Number(article.readingTime) || 5))),
    featured: Boolean(article.featured),
    popular: Boolean(article.popular),
    published: Boolean(article.published),
    updatedAt: serverTimestamp(),
  };

  try {
    if (isNew) {
      await setDoc(doc(db, 'articles', id), { ...basePayload, createdAt: serverTimestamp() });
    } else {
      await updateDoc(doc(db, 'articles', id), basePayload);
    }
    return id;
  } catch (err) {
    handleFirestoreError(err, isNew ? OperationType.CREATE : OperationType.UPDATE, `articles/${id}`);
  }
}

export async function deleteArticle(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'articles', id));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `articles/${id}`);
  }
}

export async function saveCategory(cat: Omit<Category, 'createdAt' | 'updatedAt'>, isNew: boolean): Promise<string> {
  const id = sanitizeId(cat.id || cat.slug);
  const payload = {
    slug: sanitizeId(cat.slug || id),
    section: cat.section,
    arabicTerm: clamp(cat.arabicTerm || '', 120),
    title: clampLocalized(cat.title, 160),
    description: clampLocalized(cat.description, 600),
    order: Math.min(9999, Math.max(0, Number(cat.order) || 1)),
    featured: Boolean(cat.featured),
    updatedAt: serverTimestamp(),
  };
  try {
    if (isNew) {
      await setDoc(doc(db, 'categories', id), { ...payload, createdAt: serverTimestamp() });
    } else {
      await updateDoc(doc(db, 'categories', id), payload);
    }
    return id;
  } catch (err) {
    handleFirestoreError(err, isNew ? OperationType.CREATE : OperationType.UPDATE, `categories/${id}`);
  }
}

export async function deleteCategory(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'categories', id));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `categories/${id}`);
  }
}

export async function updateQuestionAdmin(
  id: string,
  patch: Partial<Pick<Question, 'categoryId' | 'language' | 'title' | 'details' | 'status' | 'isPublic'>>
): Promise<void> {
  try {
    await updateDoc(doc(db, 'questions', id), {
      ...patch,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `questions/${id}`);
  }
}

export async function deleteQuestionAdmin(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'questions', id));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `questions/${id}`);
  }
}

export async function saveAnswer(ans: Omit<Answer, 'createdAt' | 'updatedAt'>, isNew: boolean): Promise<string> {
  const id = sanitizeId(ans.id || `ans-${Date.now()}`);
  const payload = {
    categoryId: sanitizeId(ans.categoryId),
    questionTitle: clampLocalized(ans.questionTitle, 240),
    answerBody: clampLocalized(ans.answerBody, 20000),
    answerType: ans.answerType,
    scholarName: clamp(ans.scholarName, 160),
    references: clampList(ans.references, 15, 400),
    published: Boolean(ans.published),
    featured: Boolean(ans.featured),
    updatedAt: serverTimestamp(),
  };
  try {
    if (isNew) {
      await setDoc(doc(db, 'answers', id), {
        ...payload,
        questionId: sanitizeId(ans.questionId),
        createdAt: serverTimestamp(),
      });
    } else {
      await updateDoc(doc(db, 'answers', id), payload);
    }
    return id;
  } catch (err) {
    handleFirestoreError(err, isNew ? OperationType.CREATE : OperationType.UPDATE, `answers/${id}`);
  }
}

export async function deleteAnswer(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'answers', id));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `answers/${id}`);
  }
}

export async function saveBook(book: Omit<Book, 'createdAt' | 'updatedAt'>, isNew: boolean): Promise<string> {
  const id = sanitizeId(book.id || book.slug);
  const payload = {
    slug: sanitizeId(book.slug || id),
    categoryId: sanitizeId(book.categoryId),
    resourceType: book.resourceType,
    title: clampLocalized(book.title, 240),
    description: clampLocalized(book.description, 1200),
    author: clamp(book.author, 180),
    language: clamp(book.language, 40),
    downloadUrl: clamp(book.downloadUrl, 800),
    coverImage: clamp(book.coverImage || '', 600),
    pages: Math.min(10000, Math.max(0, Math.round(Number(book.pages) || 0))),
    recommended: Boolean(book.recommended),
    published: Boolean(book.published),
    updatedAt: serverTimestamp(),
  };
  try {
    if (isNew) {
      await setDoc(doc(db, 'books', id), { ...payload, createdAt: serverTimestamp() });
    } else {
      await updateDoc(doc(db, 'books', id), payload);
    }
    return id;
  } catch (err) {
    handleFirestoreError(err, isNew ? OperationType.CREATE : OperationType.UPDATE, `books/${id}`);
  }
}

export async function deleteBook(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'books', id));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `books/${id}`);
  }
}

export async function saveDailyHadith(item: Omit<DailyHadith, 'createdAt' | 'updatedAt'>, isNew: boolean): Promise<string> {
  const id = sanitizeId(item.id || `hadith-${Date.now()}`);
  const payload = {
    arabicText: clamp(item.arabicText, 2000),
    translation: clampLocalized(item.translation, 2000),
    source: clamp(item.source, 240),
    reflection: clampLocalized(item.reflection, 1000),
    active: Boolean(item.active),
    updatedAt: serverTimestamp(),
  };
  try {
    if (isNew) {
      await setDoc(doc(db, 'daily_hadith', id), { ...payload, createdAt: serverTimestamp() });
    } else {
      await updateDoc(doc(db, 'daily_hadith', id), payload);
    }
    return id;
  } catch (err) {
    handleFirestoreError(err, isNew ? OperationType.CREATE : OperationType.UPDATE, `daily_hadith/${id}`);
  }
}

export async function deleteDailyHadith(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'daily_hadith', id));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `daily_hadith/${id}`);
  }
}

export async function saveBusinessTip(item: Omit<BusinessTip, 'createdAt' | 'updatedAt'>, isNew: boolean): Promise<string> {
  const id = sanitizeId(item.id || `tip-${Date.now()}`);
  const payload = {
    title: clampLocalized(item.title, 200),
    body: clampLocalized(item.body, 1500),
    category: clamp(item.category, 80),
    active: Boolean(item.active),
    updatedAt: serverTimestamp(),
  };
  try {
    if (isNew) {
      await setDoc(doc(db, 'business_tips', id), { ...payload, createdAt: serverTimestamp() });
    } else {
      await updateDoc(doc(db, 'business_tips', id), payload);
    }
    return id;
  } catch (err) {
    handleFirestoreError(err, isNew ? OperationType.CREATE : OperationType.UPDATE, `business_tips/${id}`);
  }
}

export async function deleteBusinessTip(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'business_tips', id));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `business_tips/${id}`);
  }
}

export async function saveSiteSettings(settings: Omit<SiteSettings, 'updatedAt'>): Promise<void> {
  try {
    await setDoc(doc(db, 'site_settings', 'global'), {
      siteName: clamp(settings.siteName, 120),
      arabicName: clamp(settings.arabicName, 120),
      tagline: clampLocalized(settings.tagline, 200),
      contactEmail: clamp(settings.contactEmail, 200),
      editorialNotice: clampLocalized(settings.editorialNotice, 1000),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, 'site_settings/global');
  }
}

export async function uploadPdfToStorage(file: File, onProgress?: (pct: number) => void): Promise<string> {
  const safeName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
  const storageRef = ref(storage, `library/${safeName}`);
  return new Promise((resolve, reject) => {
    const task = uploadBytesResumable(storageRef, file, { contentType: file.type || 'application/pdf' });
    task.on(
      'state_changed',
      (snap) => {
        if (onProgress && snap.totalBytes > 0) {
          onProgress(Math.round((snap.bytesTransferred / snap.totalBytes) * 100));
        }
      },
      (error) => reject(error),
      async () => {
        try {
          const url = await getDownloadURL(task.snapshot.ref);
          resolve(url);
        } catch (err) {
          reject(err);
        }
      }
    );
  });
}

// Explicit admin-triggered seeding (never runs automatically on mount)
export async function seedStarterContent(): Promise<void> {
  const batch = writeBatch(db);
  for (const cat of SEED_CATEGORIES) {
    batch.set(doc(db, 'categories', cat.id), {
      slug: cat.slug,
      section: cat.section,
      arabicTerm: cat.arabicTerm || '',
      title: cat.title,
      description: cat.description,
      order: cat.order,
      featured: cat.featured,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  }
  for (const h of SEED_HADITH) {
    batch.set(doc(db, 'daily_hadith', h.id), {
      arabicText: h.arabicText,
      translation: h.translation,
      source: h.source,
      reflection: h.reflection,
      active: h.active,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  }
  for (const tip of SEED_TIPS) {
    batch.set(doc(db, 'business_tips', tip.id), {
      title: tip.title,
      body: tip.body,
      category: tip.category,
      active: tip.active,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  }
  for (const b of SEED_BOOKS) {
    batch.set(doc(db, 'books', b.id), {
      slug: b.slug,
      categoryId: b.categoryId,
      resourceType: b.resourceType,
      title: b.title,
      description: b.description,
      author: b.author,
      language: b.language,
      downloadUrl: b.downloadUrl,
      coverImage: b.coverImage || '',
      pages: b.pages || 0,
      recommended: b.recommended,
      published: b.published,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  }
  for (const ans of SEED_ANSWERS) {
    batch.set(doc(db, 'answers', ans.id), {
      questionId: ans.questionId,
      categoryId: ans.categoryId,
      questionTitle: ans.questionTitle,
      answerBody: ans.answerBody,
      answerType: ans.answerType,
      scholarName: ans.scholarName,
      references: ans.references,
      published: ans.published,
      featured: ans.featured,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  }
  batch.set(doc(db, 'site_settings', 'global'), {
    ...SEED_SETTINGS,
    updatedAt: serverTimestamp(),
  });

  try {
    await batch.commit();
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, 'seed_batch_metadata');
  }

  // Write articles in a second batch to stay well under per-batch payload bounds
  const articleBatch = writeBatch(db);
  for (const art of SEED_ARTICLES) {
    articleBatch.set(doc(db, 'articles', art.id), {
      slug: art.slug,
      categoryId: art.categoryId,
      section: art.section,
      arabicTitle: art.arabicTitle || '',
      title: art.title,
      summary: art.summary,
      content: art.content,
      quranRefs: art.quranRefs || [],
      hadithRefs: art.hadithRefs || [],
      references: art.references,
      author: art.author,
      reviewer: art.reviewer,
      reviewStatus: art.reviewStatus,
      featuredImage: art.featuredImage,
      readingTime: art.readingTime,
      featured: art.featured,
      popular: art.popular,
      published: art.published,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  }
  try {
    await articleBatch.commit();
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, 'seed_batch_articles');
  }
}
