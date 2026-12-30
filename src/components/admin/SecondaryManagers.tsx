import { Plus, Trash2, Upload } from 'lucide-react';
import { useState, type ChangeEvent, type FormEvent } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import {
  deleteBook,
  deleteBusinessTip,
  deleteCategory,
  deleteDailyHadith,
  deleteQuestionAdmin,
  saveAnswer,
  saveBook,
  saveBusinessTip,
  saveCategory,
  saveDailyHadith,
  saveSiteSettings,
  updateQuestionAdmin,
  uploadPdfToStorage,
} from '../../services/firestoreService';
import type {
  Answer,
  AnswerType,
  Book,
  BusinessTip,
  Category,
  DailyHadith,
  Question,
  QuestionStatus,
  ResourceType,
  SectionKey,
  SiteSettings,
} from '../../types/matjar';

interface CommonProps {
  onRefresh: () => Promise<void>;
  notify: (msg: string, isErr?: boolean) => void;
}

export function CategoryManager({ categories, onRefresh, notify }: CommonProps & { categories: Category[] }) {
  const { t } = useLanguage();
  const [slug, setSlug] = useState('');
  const [section, setSection] = useState<SectionKey>('learn');
  const [arabicTerm, setArabicTerm] = useState('');
  const [titleEn, setTitleEn] = useState('');
  const [titleAr, setTitleAr] = useState('');
  const [titleMl, setTitleMl] = useState('');
  const [descEn, setDescEn] = useState('');

  const handleAdd = async (e: FormEvent) => {
    e.preventDefault();
    if (!slug.trim() || !titleEn.trim()) return;
    try {
      await saveCategory(
        {
          id: `cat-${slug}`,
          slug,
          section,
          arabicTerm,
          title: { en: titleEn, ar: titleAr || titleEn, ml: titleMl || titleEn },
          description: { en: descEn, ar: '', ml: '' },
          order: categories.length + 1,
          featured: true,
        },
        true
      );
      setSlug(''); setArabicTerm(''); setTitleEn(''); setTitleAr(''); setTitleMl(''); setDescEn('');
      notify(t.admin.messages.saved);
      await onRefresh();
    } catch {
      notify(t.admin.messages.error, true);
    }
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleAdd} className="bg-white rounded-xl p-6 shadow-[0_1px_12px_rgba(11,57,45,0.04)] space-y-4">
        <h3 className="font-semibold text-[#0B392D]">{t.admin.actions.add} — {t.admin.tabs.categories}</h3>
        <div className="grid sm:grid-cols-3 gap-3">
          <input required placeholder={t.admin.fields.slug} value={slug} onChange={(e) => setSlug(e.target.value)} className="px-3 py-2 text-sm bg-[#F7F3E9] rounded-lg" />
          <select value={section} onChange={(e) => setSection(e.target.value as SectionKey)} className="px-3 py-2 text-sm bg-[#F7F3E9] rounded-lg">
            <option value="learn">learn</option><option value="fiqh">fiqh</option><option value="models">models</option>
            <option value="guide">guide</option><option value="library">library</option><option value="qa">qa</option>
          </select>
          <input dir="rtl" placeholder="المصطلح العربي" value={arabicTerm} onChange={(e) => setArabicTerm(e.target.value)} className="px-3 py-2 text-sm font-arabic bg-[#F7F3E9] rounded-lg" />
        </div>
        <div className="grid sm:grid-cols-3 gap-3">
          <input required placeholder={t.admin.fields.titleEn} value={titleEn} onChange={(e) => setTitleEn(e.target.value)} className="px-3 py-2 text-sm bg-[#F7F3E9] rounded-lg" />
          <input dir="rtl" placeholder={t.admin.fields.titleAr} value={titleAr} onChange={(e) => setTitleAr(e.target.value)} className="px-3 py-2 text-sm font-arabic bg-[#F7F3E9] rounded-lg" />
          <input placeholder={t.admin.fields.titleMl} value={titleMl} onChange={(e) => setTitleMl(e.target.value)} className="px-3 py-2 text-sm bg-[#F7F3E9] rounded-lg" />
        </div>
        <input placeholder="Description (English)" value={descEn} onChange={(e) => setDescEn(e.target.value)} className="w-full px-3 py-2 text-sm bg-[#F7F3E9] rounded-lg" />
        <button type="submit" className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#0B392D] text-[#F7F3E9] text-xs font-medium rounded-lg cursor-pointer">
          <Plus className="w-3.5 h-3.5" /> {t.admin.actions.save}
        </button>
      </form>

      <div className="bg-white rounded-xl divide-y divide-[#0B392D]/8 px-6">
        {categories.map((c) => (
          <div key={c.id} className="py-3.5 flex items-center justify-between gap-4">
            <div>
              <span className="font-medium text-sm text-[#0B392D]">{c.title.en}</span>
              {c.arabicTerm && <span className="font-arabic text-base text-[#A0823E] ms-2">{c.arabicTerm}</span>}
              <p className="text-xs text-[#5A6054]">{c.section} · {c.slug}</p>
            </div>
            <button
              type="button"
              onClick={async () => {
                try { await deleteCategory(c.id); notify(t.admin.messages.deleted); await onRefresh(); }
                catch { notify(t.admin.messages.error, true); }
              }}
              aria-label={t.admin.actions.delete}
              className="p-1.5 text-red-700 hover:bg-red-50 rounded cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export function QaManager({
  questions,
  answers,
  categories,
  onRefresh,
  notify,
}: CommonProps & { questions: Question[]; answers: Answer[]; categories: Category[] }) {
  const { t } = useLanguage();
  const [answeringQ, setAnsweringQ] = useState<Question | null>(null);
  const [bodyEn, setBodyEn] = useState('');
  const [bodyAr, setBodyAr] = useState('');
  const [bodyMl, setBodyMl] = useState('');
  const [answerType, setAnswerType] = useState<AnswerType>('educational');
  const [scholarName, setScholarName] = useState('MATJAR Editorial Research Desk');
  const [refs, setRefs] = useState('');

  const handlePublishAnswer = async (e: FormEvent) => {
    e.preventDefault();
    if (!answeringQ || !bodyEn.trim()) return;
    try {
      await saveAnswer(
        {
          id: `ans-${Date.now()}`,
          questionId: answeringQ.id,
          categoryId: answeringQ.categoryId,
          questionTitle: {
            en: answeringQ.language === 'en' ? answeringQ.title : answeringQ.title,
            ar: answeringQ.language === 'ar' ? answeringQ.title : '',
            ml: answeringQ.language === 'ml' ? answeringQ.title : '',
          },
          answerBody: { en: bodyEn, ar: bodyAr, ml: bodyMl },
          answerType,
          scholarName,
          references: refs.split('\n').map((s) => s.trim()).filter(Boolean),
          published: true,
          featured: true,
        },
        true
      );
      await updateQuestionAdmin(answeringQ.id, { status: 'answered', isPublic: true });
      setAnsweringQ(null); setBodyEn(''); setBodyAr(''); setBodyMl(''); setRefs('');
      notify(t.admin.messages.saved);
      await onRefresh();
    } catch {
      notify(t.admin.messages.error, true);
    }
  };

  return (
    <div className="space-y-6">
      {answeringQ && (
        <form onSubmit={handlePublishAnswer} className="bg-white rounded-xl p-6 border border-[#C5A45D]/45 space-y-4">
          <h3 className="font-semibold text-[#0B392D]">Write Answer: {answeringQ.title}</h3>
          <div className="grid sm:grid-cols-2 gap-3">
            <select value={answerType} onChange={(e) => setAnswerType(e.target.value as AnswerType)} className="px-3 py-2 text-sm bg-[#F7F3E9] rounded-lg">
              <option value="educational">{t.qa.educationalAnswer}</option>
              <option value="reviewed_fatwa">{t.qa.reviewedFatwa}</option>
            </select>
            <input value={scholarName} onChange={(e) => setScholarName(e.target.value)} placeholder="Scholar / Reviewer name" className="px-3 py-2 text-sm bg-[#F7F3E9] rounded-lg" />
          </div>
          <textarea required rows={3} placeholder="Answer (English)" value={bodyEn} onChange={(e) => setBodyEn(e.target.value)} className="w-full px-3 py-2 text-sm bg-[#F7F3E9] rounded-lg" />
          <textarea rows={3} dir="rtl" placeholder="الإجابة (العربية)" value={bodyAr} onChange={(e) => setBodyAr(e.target.value)} className="w-full px-3 py-2 text-sm font-arabic bg-[#F7F3E9] rounded-lg" />
          <textarea rows={3} placeholder="മറുപടി (മലയാളം)" value={bodyMl} onChange={(e) => setBodyMl(e.target.value)} className="w-full px-3 py-2 text-sm bg-[#F7F3E9] rounded-lg" />
          <textarea rows={2} placeholder="References (one per line)" value={refs} onChange={(e) => setRefs(e.target.value)} className="w-full px-3 py-2 text-xs bg-[#F7F3E9] rounded-lg" />
          <div className="flex gap-2">
            <button type="submit" className="px-4 py-2 bg-[#0B392D] text-[#F7F3E9] text-xs font-medium rounded-lg cursor-pointer">{t.admin.actions.publish}</button>
            <button type="button" onClick={() => setAnsweringQ(null)} className="px-4 py-2 text-xs text-[#5A6054] cursor-pointer">{t.admin.actions.cancel}</button>
          </div>
        </form>
      )}

      <div className="bg-white rounded-xl p-6 shadow-[0_1px_12px_rgba(11,57,45,0.04)]">
        <h3 className="font-semibold text-[#0B392D] mb-4">Submitted Questions ({questions.length})</h3>
        {questions.length === 0 ? (
          <p className="text-sm text-[#5A6054]">{t.admin.messages.empty}</p>
        ) : (
          <div className="divide-y divide-[#0B392D]/10">
            {questions.map((q) => (
              <div key={q.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p className="font-medium text-sm text-[#0B392D]">{q.title}</p>
                  <p className="text-xs text-[#5A6054] mt-1">{q.details}</p>
                  <p className="text-xs text-[#A0823E] mt-1">
                    {q.askerName} · {q.language.toUpperCase()} · {categories.find((c) => c.id === q.categoryId)?.title.en || q.categoryId}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <select
                    value={q.status}
                    onChange={async (e) => {
                      await updateQuestionAdmin(q.id, { status: e.target.value as QuestionStatus });
                      await onRefresh();
                    }}
                    className="px-2 py-1 text-xs bg-[#F7F3E9] rounded"
                  >
                    <option value="pending">pending</option><option value="in_review">in_review</option>
                    <option value="answered">answered</option><option value="rejected">rejected</option>
                  </select>
                  <button
                    type="button"
                    onClick={() => setAnsweringQ(q)}
                    className="px-3 py-1.5 text-xs bg-[#0B392D] text-[#F7F3E9] rounded cursor-pointer"
                  >
                    Answer
                  </button>
                  <button
                    type="button"
                    onClick={async () => { await deleteQuestionAdmin(q.id); await onRefresh(); }}
                    className="p-1.5 text-red-700 hover:bg-red-50 rounded cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="bg-white rounded-xl p-6 shadow-[0_1px_12px_rgba(11,57,45,0.04)]">
        <h3 className="font-semibold text-[#0B392D] mb-4">Published Answers ({answers.length})</h3>
        <div className="divide-y divide-[#0B392D]/8">
          {answers.map((a) => (
            <div key={a.id} className="py-3">
              <p className="text-sm font-medium text-[#0B392D]">{a.questionTitle.en || a.questionTitle.ar || a.questionTitle.ml}</p>
              <p className="text-xs text-[#5A6054]">{a.answerType} · {a.scholarName}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function BookManager({ books, categories, onRefresh, notify }: CommonProps & { books: Book[]; categories: Category[] }) {
  const { t } = useLanguage();
  const [slug, setSlug] = useState('');
  const [titleEn, setTitleEn] = useState('');
  const [titleAr, setTitleAr] = useState('');
  const [titleMl, setTitleMl] = useState('');
  const [author, setAuthor] = useState('');
  const [language, setLanguage] = useState('Arabic / English');
  const [resourceType, setResourceType] = useState<ResourceType>('pdf');
  const [downloadUrl, setDownloadUrl] = useState('');
  const [pages, setPages] = useState(0);
  const [descEn, setDescEn] = useState('');
  const [uploadPct, setUploadPct] = useState<number | null>(null);

  const handleUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadPct(0);
    try {
      const url = await uploadPdfToStorage(file, setUploadPct);
      setDownloadUrl(url);
      notify('PDF uploaded to Firebase Storage.');
    } catch {
      notify(t.admin.messages.storageNotice, true);
    } finally {
      setUploadPct(null);
    }
  };

  const handleAdd = async (e: FormEvent) => {
    e.preventDefault();
    if (!slug.trim() || !titleEn.trim() || !author.trim()) return;
    try {
      await saveBook(
        {
          id: `book-${slug}`,
          slug,
          categoryId: categories.find((c) => c.section === 'library')?.id || categories[0]?.id || 'cat-library-classics',
          resourceType,
          title: { en: titleEn, ar: titleAr || '', ml: titleMl || '' },
          description: { en: descEn, ar: '', ml: '' },
          author,
          language,
          downloadUrl,
          coverImage: '/src/assets/images/library_manuscripts_1798634307003.jpg',
          pages,
          recommended: true,
          published: true,
        },
        true
      );
      setSlug(''); setTitleEn(''); setTitleAr(''); setTitleMl(''); setAuthor(''); setDownloadUrl(''); setDescEn(''); setPages(0);
      notify(t.admin.messages.saved);
      await onRefresh();
    } catch {
      notify(t.admin.messages.error, true);
    }
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleAdd} className="bg-white rounded-xl p-6 shadow-[0_1px_12px_rgba(11,57,45,0.04)] space-y-4">
        <h3 className="font-semibold text-[#0B392D]">{t.admin.actions.add} — {t.admin.tabs.library}</h3>
        <div className="grid sm:grid-cols-3 gap-3">
          <input required placeholder={t.admin.fields.slug} value={slug} onChange={(e) => setSlug(e.target.value)} className="px-3 py-2 text-sm bg-[#F7F3E9] rounded-lg" />
          <select value={resourceType} onChange={(e) => setResourceType(e.target.value as ResourceType)} className="px-3 py-2 text-sm bg-[#F7F3E9] rounded-lg">
            <option value="book">Book</option><option value="pdf">PDF</option>
            <option value="research_paper">Research Paper</option><option value="reference_guide">Reference Guide</option>
          </select>
          <input required placeholder={t.admin.fields.author} value={author} onChange={(e) => setAuthor(e.target.value)} className="px-3 py-2 text-sm bg-[#F7F3E9] rounded-lg" />
        </div>
        <div className="grid sm:grid-cols-3 gap-3">
          <input required placeholder={t.admin.fields.titleEn} value={titleEn} onChange={(e) => setTitleEn(e.target.value)} className="px-3 py-2 text-sm bg-[#F7F3E9] rounded-lg" />
          <input dir="rtl" placeholder={t.admin.fields.titleAr} value={titleAr} onChange={(e) => setTitleAr(e.target.value)} className="px-3 py-2 text-sm font-arabic bg-[#F7F3E9] rounded-lg" />
          <input placeholder={t.admin.fields.titleMl} value={titleMl} onChange={(e) => setTitleMl(e.target.value)} className="px-3 py-2 text-sm bg-[#F7F3E9] rounded-lg" />
        </div>
        <div className="grid sm:grid-cols-3 gap-3">
          <input placeholder={t.admin.fields.downloadUrl} value={downloadUrl} onChange={(e) => setDownloadUrl(e.target.value)} className="sm:col-span-2 px-3 py-2 text-sm bg-[#F7F3E9] rounded-lg" />
          <label className="inline-flex items-center justify-center gap-2 px-3 py-2 bg-[#EFE9DA] text-[#0B392D] text-xs font-medium rounded-lg cursor-pointer">
            <Upload className="w-3.5 h-3.5" />
            <span>{uploadPct !== null ? `${uploadPct}%` : t.admin.actions.uploadPdf}</span>
            <input type="file" accept="application/pdf" onChange={handleUpload} className="hidden" />
          </label>
        </div>
        <div className="grid sm:grid-cols-3 gap-3">
          <input placeholder="Language" value={language} onChange={(e) => setLanguage(e.target.value)} className="px-3 py-2 text-sm bg-[#F7F3E9] rounded-lg" />
          <input type="number" min={0} placeholder="Pages" value={pages} onChange={(e) => setPages(Number(e.target.value) || 0)} className="px-3 py-2 text-sm bg-[#F7F3E9] rounded-lg" />
          <input placeholder="Short description (EN)" value={descEn} onChange={(e) => setDescEn(e.target.value)} className="px-3 py-2 text-sm bg-[#F7F3E9] rounded-lg" />
        </div>
        <p className="text-xs text-[#5A6054]">{t.admin.messages.storageNotice}</p>
        <button type="submit" className="px-4 py-2 bg-[#0B392D] text-[#F7F3E9] text-xs font-medium rounded-lg cursor-pointer">{t.admin.actions.save}</button>
      </form>

      <div className="bg-white rounded-xl divide-y divide-[#0B392D]/8 px-6">
        {books.map((b) => (
          <div key={b.id} className="py-3.5 flex items-center justify-between gap-4">
            <div>
              <p className="font-medium text-sm text-[#0B392D]">{b.title.en}</p>
              <p className="text-xs text-[#5A6054]">{b.author} · {b.resourceType}</p>
            </div>
            <button
              type="button"
              onClick={async () => { await deleteBook(b.id); await onRefresh(); notify(t.admin.messages.deleted); }}
              className="p-1.5 text-red-700 hover:bg-red-50 rounded cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export function HadithManager({ hadiths, onRefresh, notify }: CommonProps & { hadiths: DailyHadith[] }) {
  const { t } = useLanguage();
  const [arabicText, setArabicText] = useState('');
  const [en, setEn] = useState('');
  const [ml, setMl] = useState('');
  const [source, setSource] = useState('');
  const [reflectionEn, setReflectionEn] = useState('');

  const handleAdd = async (e: FormEvent) => {
    e.preventDefault();
    if (!arabicText.trim() || !source.trim()) return;
    try {
      await saveDailyHadith(
        {
          id: `hadith-${Date.now()}`,
          arabicText,
          translation: { en, ar: arabicText, ml },
          source,
          reflection: { en: reflectionEn, ar: '', ml: '' },
          active: true,
        },
        true
      );
      setArabicText(''); setEn(''); setMl(''); setSource(''); setReflectionEn('');
      notify(t.admin.messages.saved);
      await onRefresh();
    } catch {
      notify(t.admin.messages.error, true);
    }
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleAdd} className="bg-white rounded-xl p-6 space-y-3 shadow-[0_1px_12px_rgba(11,57,45,0.04)]">
        <h3 className="font-semibold text-[#0B392D]">{t.admin.tabs.hadith}</h3>
        <textarea required rows={2} dir="rtl" placeholder="النص العربي الموثق" value={arabicText} onChange={(e) => setArabicText(e.target.value)} className="w-full px-3 py-2 font-arabic text-base bg-[#F7F3E9] rounded-lg" />
        <input required placeholder="English translation" value={en} onChange={(e) => setEn(e.target.value)} className="w-full px-3 py-2 text-sm bg-[#F7F3E9] rounded-lg" />
        <input placeholder="മലയാളം വിവർത്തനം" value={ml} onChange={(e) => setMl(e.target.value)} className="w-full px-3 py-2 text-sm bg-[#F7F3E9] rounded-lg" />
        <input required placeholder="Exact Source Citation (e.g., Sahih al-Bukhari, 2079)" value={source} onChange={(e) => setSource(e.target.value)} className="w-full px-3 py-2 text-sm bg-[#F7F3E9] rounded-lg" />
        <input placeholder="Short reflection (EN)" value={reflectionEn} onChange={(e) => setReflectionEn(e.target.value)} className="w-full px-3 py-2 text-sm bg-[#F7F3E9] rounded-lg" />
        <button type="submit" className="px-4 py-2 bg-[#0B392D] text-[#F7F3E9] text-xs font-medium rounded-lg cursor-pointer">{t.admin.actions.save}</button>
      </form>
      <div className="bg-white rounded-xl divide-y divide-[#0B392D]/8 px-6">
        {hadiths.map((h) => (
          <div key={h.id} className="py-4 flex justify-between gap-4">
            <div>
              <p className="font-arabic text-lg text-[#0B392D]" dir="rtl">{h.arabicText}</p>
              <p className="text-xs text-[#5A6054] mt-1">{h.source}</p>
            </div>
            <button type="button" onClick={async () => { await deleteDailyHadith(h.id); await onRefresh(); }} className="p-1.5 text-red-700 cursor-pointer"><Trash2 className="w-4 h-4" /></button>
          </div>
        ))}
      </div>
    </div>
  );
}

export function TipsManager({ tips, onRefresh, notify }: CommonProps & { tips: BusinessTip[] }) {
  const { t } = useLanguage();
  const [titleEn, setTitleEn] = useState('');
  const [bodyEn, setBodyEn] = useState('');
  const [category, setCategory] = useState('ethics');

  const handleAdd = async (e: FormEvent) => {
    e.preventDefault();
    if (!titleEn.trim() || !bodyEn.trim()) return;
    try {
      await saveBusinessTip(
        { id: `tip-${Date.now()}`, title: { en: titleEn, ar: '', ml: '' }, body: { en: bodyEn, ar: '', ml: '' }, category, active: true },
        true
      );
      setTitleEn(''); setBodyEn('');
      notify(t.admin.messages.saved);
      await onRefresh();
    } catch {
      notify(t.admin.messages.error, true);
    }
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleAdd} className="bg-white rounded-xl p-6 space-y-3 shadow-[0_1px_12px_rgba(11,57,45,0.04)]">
        <h3 className="font-semibold text-[#0B392D]">{t.admin.tabs.tips}</h3>
        <input required placeholder="Tip title (EN)" value={titleEn} onChange={(e) => setTitleEn(e.target.value)} className="w-full px-3 py-2 text-sm bg-[#F7F3E9] rounded-lg" />
        <textarea required rows={3} placeholder="Tip body (EN)" value={bodyEn} onChange={(e) => setBodyEn(e.target.value)} className="w-full px-3 py-2 text-sm bg-[#F7F3E9] rounded-lg" />
        <input placeholder="Category key" value={category} onChange={(e) => setCategory(e.target.value)} className="w-full px-3 py-2 text-sm bg-[#F7F3E9] rounded-lg" />
        <button type="submit" className="px-4 py-2 bg-[#0B392D] text-[#F7F3E9] text-xs font-medium rounded-lg cursor-pointer">{t.admin.actions.save}</button>
      </form>
      <div className="bg-white rounded-xl divide-y divide-[#0B392D]/8 px-6">
        {tips.map((tip) => (
          <div key={tip.id} className="py-3.5 flex justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-[#0B392D]">{tip.title.en}</p>
              <p className="text-xs text-[#5A6054]">{tip.body.en}</p>
            </div>
            <button type="button" onClick={async () => { await deleteBusinessTip(tip.id); await onRefresh(); }} className="p-1.5 text-red-700 cursor-pointer"><Trash2 className="w-4 h-4" /></button>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SettingsManager({ settings, onRefresh, notify }: CommonProps & { settings: SiteSettings }) {
  const { t } = useLanguage();
  const [form, setForm] = useState<SiteSettings>(settings);

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    try {
      await saveSiteSettings(form);
      notify(t.admin.messages.saved);
      await onRefresh();
    } catch {
      notify(t.admin.messages.error, true);
    }
  };

  return (
    <form onSubmit={handleSave} className="bg-white rounded-xl p-6 space-y-4 shadow-[0_1px_12px_rgba(11,57,45,0.04)]">
      <h3 className="font-semibold text-[#0B392D]">{t.admin.tabs.settings}</h3>
      <div className="grid sm:grid-cols-2 gap-4">
        <input value={form.siteName} onChange={(e) => setForm({ ...form, siteName: e.target.value })} placeholder="Site Name" className="px-3 py-2 text-sm bg-[#F7F3E9] rounded-lg" />
        <input dir="rtl" value={form.arabicName} onChange={(e) => setForm({ ...form, arabicName: e.target.value })} placeholder="الاسم العربي" className="px-3 py-2 text-sm font-arabic bg-[#F7F3E9] rounded-lg" />
      </div>
      <input value={form.contactEmail} onChange={(e) => setForm({ ...form, contactEmail: e.target.value })} placeholder={t.admin.fields.contactEmail} className="w-full px-3 py-2 text-sm bg-[#F7F3E9] rounded-lg" />
      <input value={form.tagline.en} onChange={(e) => setForm({ ...form, tagline: { ...form.tagline, en: e.target.value } })} placeholder="Tagline (EN)" className="w-full px-3 py-2 text-sm bg-[#F7F3E9] rounded-lg" />
      <button type="submit" className="px-5 py-2.5 bg-[#0B392D] text-[#F7F3E9] text-xs font-medium rounded-lg cursor-pointer">{t.admin.actions.save}</button>
    </form>
  );
}
