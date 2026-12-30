export type Language = 'ml' | 'ar' | 'en';

export interface LocalizedText {
  ml: string;
  ar: string;
  en: string;
}

export type SectionKey = 'learn' | 'fiqh' | 'models' | 'guide' | 'library' | 'qa';
export type ArticleSection = 'learn' | 'fiqh' | 'models' | 'guide';
export type ReviewStatus = 'educational' | 'under_review' | 'scholar_reviewed';
export type QuestionStatus = 'pending' | 'in_review' | 'answered' | 'rejected';
export type AnswerType = 'educational' | 'reviewed_fatwa';
export type ResourceType = 'book' | 'pdf' | 'research_paper' | 'reference_guide';

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  photoURL?: string;
  preferredLang: Language;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface Category {
  id: string;
  slug: string;
  section: SectionKey;
  title: LocalizedText;
  description: LocalizedText;
  arabicTerm?: string;
  order: number;
  featured: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface Article {
  id: string;
  slug: string;
  categoryId: string;
  section: ArticleSection;
  arabicTitle?: string;
  title: LocalizedText;
  summary: LocalizedText;
  content: LocalizedText;
  quranRefs?: string[];
  hadithRefs?: string[];
  references: string[];
  author: string;
  reviewer: string;
  reviewStatus: ReviewStatus;
  featuredImage: string;
  readingTime: number;
  featured: boolean;
  popular: boolean;
  published: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface Question {
  id: string;
  userId: string;
  askerName: string;
  categoryId: string;
  language: Language;
  title: string;
  details: string;
  status: QuestionStatus;
  isPublic: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface Answer {
  id: string;
  questionId: string;
  categoryId: string;
  questionTitle: LocalizedText;
  answerBody: LocalizedText;
  answerType: AnswerType;
  scholarName: string;
  references: string[];
  published: boolean;
  featured: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface Book {
  id: string;
  slug: string;
  categoryId: string;
  resourceType: ResourceType;
  title: LocalizedText;
  description: LocalizedText;
  author: string;
  language: string;
  downloadUrl: string;
  coverImage?: string;
  pages?: number;
  recommended: boolean;
  published: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface DailyHadith {
  id: string;
  arabicText: string;
  translation: LocalizedText;
  source: string;
  reflection: LocalizedText;
  active: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface BusinessTip {
  id: string;
  title: LocalizedText;
  body: LocalizedText;
  category: string;
  active: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface Bookmark {
  id: string;
  userId: string;
  articleId: string;
  articleSlug: string;
  createdAt?: unknown;
}

export interface SiteSettings {
  siteName: string;
  arabicName: string;
  tagline: LocalizedText;
  contactEmail: string;
  editorialNotice: LocalizedText;
  updatedAt?: unknown;
}

export const ADMIN_BOOTSTRAP_EMAIL = 'mmskofix@gmail.com';
export const ID_PATTERN = /^[a-zA-Z0-9_-]+$/;
