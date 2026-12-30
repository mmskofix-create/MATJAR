import { Eye, Pencil, Plus, Trash2 } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { deleteArticle, saveArticle } from '../../services/firestoreService';
import type { Article, ArticleSection, Category, Language, ReviewStatus } from '../../types/matjar';
import { RichContent } from '../RichContent';
import { RichTextEditor } from './RichTextEditor';

interface Props {
  articles: Article[];
  categories: Category[];
  onRefresh: () => Promise<void>;
  notify: (msg: string, isErr?: boolean) => void;
}

const emptyArticle = (categories: Category[]): Omit<Article, 'createdAt' | 'updatedAt'> => ({
  id: '',
  slug: '',
  categoryId: categories[0]?.id || 'cat-business-basics',
  section: 'learn',
  arabicTitle: '',
  title: { ml: '', ar: '', en: '' },
  summary: { ml: '', ar: '', en: '' },
  content: { ml: '', ar: '', en: '' },
  quranRefs: [],
  hadithRefs: [],
  references: [],
  author: 'MATJAR Editorial Desk',
  reviewer: 'Educational Review',
  reviewStatus: 'educational',
  featuredImage: '/src/assets/images/article_muamalat_1798634307413.jpg',
  readingTime: 5,
  featured: false,
  popular: false,
  published: false,
});

export function ArticleManager({ articles, categories, onRefresh, notify }: Props) {
  const { t, pickText } = useLanguage();
  const [editing, setEditing] = useState<Omit<Article, 'createdAt' | 'updatedAt'> | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [editorLang, setEditorLang] = useState<Language>('en');
  const [preview, setPreview] = useState(false);
  const [saving, setSaving] = useState(false);
  const [quranText, setQuranText] = useState('');
  const [hadithText, setHadithText] = useState('');
  const [refsText, setRefsText] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const openNew = () => {
    setIsNew(true);
    setPreview(false);
    setEditing(emptyArticle(categories));
    setQuranText('');
    setHadithText('');
    setRefsText('');
  };

  const openEdit = (art: Article) => {
    setIsNew(false);
    setPreview(false);
    setEditing({ ...art });
    setQuranText((art.quranRefs || []).join('\n'));
    setHadithText((art.hadithRefs || []).join('\n'));
    setRefsText((art.references || []).join('\n'));
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    if (!editing || !editing.slug.trim()) {
      notify(t.common.requiredField, true);
      return;
    }
    setSaving(true);
    try {
      await saveArticle(
        {
          ...editing,
          id: isNew ? editing.slug : editing.id,
          quranRefs: quranText.split('\n').map((s) => s.trim()).filter(Boolean),
          hadithRefs: hadithText.split('\n').map((s) => s.trim()).filter(Boolean),
          references: refsText.split('\n').map((s) => s.trim()).filter(Boolean),
        },
        isNew
      );
      notify(t.admin.messages.saved);
      setEditing(null);
      await onRefresh();
    } catch {
      notify(t.admin.messages.error, true);
    } finally {
      setSaving(false);
    }
  };

  const handleTogglePublish = async (art: Article) => {
    try {
      await saveArticle({ ...art, published: !art.published }, false);
      notify(t.admin.messages.saved);
      await onRefresh();
    } catch {
      notify(t.admin.messages.error, true);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteArticle(id);
      setConfirmDeleteId(null);
      notify(t.admin.messages.deleted);
      await onRefresh();
    } catch {
      notify(t.admin.messages.error, true);
    }
  };

  if (editing) {
    return (
      <div className="bg-white rounded-xl p-6 sm:p-8 shadow-[0_1px_12px_rgba(11,57,45,0.05)]">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 mb-6 border-b border-[#0B392D]/12">
          <h2 className="font-display text-2xl font-bold text-[#0B392D]">
            {isNew ? t.admin.actions.add : t.admin.actions.edit}
          </h2>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPreview((p) => !p)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-[#F7F3E9] text-[#0B392D] rounded-lg cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>{preview ? t.admin.actions.backToEditor : t.admin.actions.preview}</span>
            </button>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="px-3.5 py-2 text-xs font-medium text-[#5A6054] hover:text-[#0B392D] cursor-pointer"
            >
              {t.admin.actions.cancel}
            </button>
          </div>
        </div>

        {/* Language Tab Switcher */}
        <div className="flex items-center gap-2 mb-6">
          {(['en', 'ar', 'ml'] as Language[]).map((code) => (
            <button
              key={code}
              type="button"
              onClick={() => setEditorLang(code)}
              className={`px-4 py-2 text-xs font-medium rounded-lg cursor-pointer transition-colors ${
                editorLang === code ? 'bg-[#0B392D] text-[#F7F3E9]' : 'bg-[#F7F3E9] text-[#5A6054]'
              }`}
            >
              {code === 'en' ? 'English' : code === 'ar' ? 'العربية' : 'മലയാളം'}
            </button>
          ))}
        </div>

        {preview ? (
          <div className="bg-[#FCFBF7] rounded-xl p-6 sm:p-8 border border-[#0B392D]/12" dir={editorLang === 'ar' ? 'rtl' : 'ltr'}>
            <p className="text-xs text-[#A0823E] mb-2">{editing.arabicTitle}</p>
            <h3 className="font-display text-3xl font-bold text-[#0B392D] mb-3">
              {editing.title[editorLang] || '(Empty title)'}
            </h3>
            <p className="text-sm text-[#5A6054] mb-6">{editing.summary[editorLang]}</p>
            <RichContent html={editing.content[editorLang] || '<p>(No content in this language yet)</p>'} />
          </div>
        ) : (
          <form onSubmit={handleSave} className="space-y-5">
            <div className="grid sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-medium mb-1">{t.admin.fields.slug}</label>
                <input
                  type="text"
                  required
                  disabled={!isNew}
                  value={editing.slug}
                  onChange={(e) => setEditing({ ...editing, slug: e.target.value })}
                  placeholder="islamic-business-intro"
                  className="w-full px-3 py-2 text-sm bg-[#F7F3E9] border border-[#0B392D]/15 rounded-lg disabled:opacity-60"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">{t.admin.fields.section}</label>
                <select
                  value={editing.section}
                  onChange={(e) => setEditing({ ...editing, section: e.target.value as ArticleSection })}
                  className="w-full px-3 py-2 text-sm bg-[#F7F3E9] border border-[#0B392D]/15 rounded-lg"
                >
                  <option value="learn">Learn</option>
                  <option value="fiqh">Fiqh</option>
                  <option value="models">Models</option>
                  <option value="guide">Guide</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">{t.admin.fields.category}</label>
                <select
                  value={editing.categoryId}
                  onChange={(e) => setEditing({ ...editing, categoryId: e.target.value })}
                  className="w-full px-3 py-2 text-sm bg-[#F7F3E9] border border-[#0B392D]/15 rounded-lg"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>{pickText(c.title) || c.title.en}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium mb-1">{t.admin.fields.arabicTitle}</label>
                <input
                  type="text"
                  dir="rtl"
                  value={editing.arabicTitle || ''}
                  onChange={(e) => setEditing({ ...editing, arabicTitle: e.target.value })}
                  className="w-full px-3 py-2 text-sm font-arabic bg-[#F7F3E9] border border-[#0B392D]/15 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">{t.admin.fields.featuredImage}</label>
                <input
                  type="text"
                  value={editing.featuredImage}
                  onChange={(e) => setEditing({ ...editing, featuredImage: e.target.value })}
                  className="w-full px-3 py-2 text-sm bg-[#F7F3E9] border border-[#0B392D]/15 rounded-lg"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium mb-1">
                {editorLang === 'en' ? t.admin.fields.titleEn : editorLang === 'ar' ? t.admin.fields.titleAr : t.admin.fields.titleMl}
              </label>
              <input
                type="text"
                dir={editorLang === 'ar' ? 'rtl' : 'ltr'}
                value={editing.title[editorLang]}
                onChange={(e) => setEditing({ ...editing, title: { ...editing.title, [editorLang]: e.target.value } })}
                className="w-full px-3 py-2 text-sm bg-[#F7F3E9] border border-[#0B392D]/15 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-xs font-medium mb-1">
                {editorLang === 'en' ? t.admin.fields.summaryEn : editorLang === 'ar' ? t.admin.fields.summaryAr : t.admin.fields.summaryMl}
              </label>
              <textarea
                rows={2}
                dir={editorLang === 'ar' ? 'rtl' : 'ltr'}
                value={editing.summary[editorLang]}
                onChange={(e) => setEditing({ ...editing, summary: { ...editing.summary, [editorLang]: e.target.value } })}
                className="w-full px-3 py-2 text-sm bg-[#F7F3E9] border border-[#0B392D]/15 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-xs font-medium mb-1">
                {editorLang === 'en' ? t.admin.fields.contentEn : editorLang === 'ar' ? t.admin.fields.contentAr : t.admin.fields.contentMl}
              </label>
              <RichTextEditor
                dir={editorLang === 'ar' ? 'rtl' : 'ltr'}
                value={editing.content[editorLang]}
                onChange={(val) => setEditing({ ...editing, content: { ...editing.content, [editorLang]: val } })}
              />
            </div>

            <div className="grid sm:grid-cols-4 gap-4">
              <div>
                <label className="block text-xs font-medium mb-1">{t.admin.fields.author}</label>
                <input
                  type="text"
                  value={editing.author}
                  onChange={(e) => setEditing({ ...editing, author: e.target.value })}
                  className="w-full px-3 py-2 text-sm bg-[#F7F3E9] border border-[#0B392D]/15 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">{t.admin.fields.reviewer}</label>
                <input
                  type="text"
                  value={editing.reviewer}
                  onChange={(e) => setEditing({ ...editing, reviewer: e.target.value })}
                  className="w-full px-3 py-2 text-sm bg-[#F7F3E9] border border-[#0B392D]/15 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">{t.admin.fields.reviewStatus}</label>
                <select
                  value={editing.reviewStatus}
                  onChange={(e) => setEditing({ ...editing, reviewStatus: e.target.value as ReviewStatus })}
                  className="w-full px-3 py-2 text-sm bg-[#F7F3E9] border border-[#0B392D]/15 rounded-lg"
                >
                  <option value="educational">{t.article.reviewStatus.educational}</option>
                  <option value="under_review">{t.article.reviewStatus.under_review}</option>
                  <option value="scholar_reviewed">{t.article.reviewStatus.scholar_reviewed}</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">{t.admin.fields.readingTime}</label>
                <input
                  type="number"
                  min={1}
                  max={180}
                  value={editing.readingTime}
                  onChange={(e) => setEditing({ ...editing, readingTime: Number(e.target.value) || 5 })}
                  className="w-full px-3 py-2 text-sm bg-[#F7F3E9] border border-[#0B392D]/15 rounded-lg tabular-nums"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-medium mb-1">{t.admin.fields.quranRefs}</label>
                <textarea rows={3} value={quranText} onChange={(e) => setQuranText(e.target.value)} className="w-full px-3 py-2 text-xs bg-[#F7F3E9] border border-[#0B392D]/15 rounded-lg" />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">{t.admin.fields.hadithRefs}</label>
                <textarea rows={3} value={hadithText} onChange={(e) => setHadithText(e.target.value)} className="w-full px-3 py-2 text-xs bg-[#F7F3E9] border border-[#0B392D]/15 rounded-lg" />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">{t.admin.fields.references}</label>
                <textarea rows={3} value={refsText} onChange={(e) => setRefsText(e.target.value)} className="w-full px-3 py-2 text-xs bg-[#F7F3E9] border border-[#0B392D]/15 rounded-lg" />
              </div>
            </div>

            <div className="flex flex-wrap gap-6 pt-2 text-sm">
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={editing.published} onChange={(e) => setEditing({ ...editing, published: e.target.checked })} />
                <span>{t.admin.fields.published}</span>
              </label>
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={editing.featured} onChange={(e) => setEditing({ ...editing, featured: e.target.checked })} />
                <span>{t.admin.fields.featured}</span>
              </label>
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={editing.popular} onChange={(e) => setEditing({ ...editing, popular: e.target.checked })} />
                <span>{t.admin.fields.popular}</span>
              </label>
            </div>

            <div className="pt-4 border-t border-[#0B392D]/12 flex items-center gap-3">
              <button
                type="submit"
                disabled={saving}
                className="px-6 py-2.5 bg-[#0B392D] text-[#F7F3E9] text-sm font-medium rounded-lg hover:bg-[#134E3E] disabled:opacity-60 cursor-pointer"
              >
                {saving ? t.common.loading : t.admin.actions.save}
              </button>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="px-4 py-2.5 text-sm text-[#5A6054] cursor-pointer"
              >
                {t.admin.actions.cancel}
              </button>
            </div>
          </form>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="font-display text-2xl font-bold text-[#0B392D]">{t.admin.tabs.articles}</h2>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#0B392D] text-[#F7F3E9] text-xs font-medium rounded-lg hover:bg-[#134E3E] cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>{t.admin.actions.add}</span>
        </button>
      </div>

      <div className="bg-white rounded-xl overflow-x-auto shadow-[0_1px_12px_rgba(11,57,45,0.04)]">
        <table className="w-full text-sm text-start">
          <thead>
            <tr className="border-b border-[#0B392D]/12 text-xs text-[#5A6054]">
              <th className="py-3 px-4 text-start font-medium">Title</th>
              <th className="py-3 px-4 text-start font-medium">Section</th>
              <th className="py-3 px-4 text-start font-medium">Status</th>
              <th className="py-3 px-4 text-end font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#0B392D]/8">
            {articles.length === 0 ? (
              <tr>
                <td colSpan={4} className="py-8 text-center text-[#5A6054] text-sm">{t.admin.messages.empty}</td>
              </tr>
            ) : (
              articles.map((art) => (
                <tr key={art.id} className="hover:bg-[#FCFBF7]">
                  <td className="py-3.5 px-4">
                    <div className="font-medium text-[#0B392D]">{art.title.en || art.title.ar || art.title.ml}</div>
                    <div className="text-xs text-[#5A6054] mt-0.5">{art.slug}</div>
                  </td>
                  <td className="py-3.5 px-4 text-xs text-[#5A6054] capitalize">{art.section}</td>
                  <td className="py-3.5 px-4">
                    <button
                      type="button"
                      onClick={() => void handleTogglePublish(art)}
                      className={`text-xs font-medium underline underline-offset-4 cursor-pointer ${
                        art.published ? 'text-[#0B392D] decoration-[#C5A45D]' : 'text-[#5A6054] decoration-[#5A6054]/40'
                      }`}
                    >
                      {art.published ? t.admin.fields.published : 'Draft'}
                    </button>
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => openEdit(art)}
                        aria-label={t.admin.actions.edit}
                        className="p-1.5 text-[#0B392D] hover:bg-[#F7F3E9] rounded cursor-pointer"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      {confirmDeleteId === art.id ? (
                        <button
                          type="button"
                          onClick={() => void handleDelete(art.id)}
                          className="px-2.5 py-1 text-xs bg-red-700 text-white rounded cursor-pointer"
                        >
                          {t.admin.actions.delete}
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(art.id)}
                          aria-label={t.admin.actions.delete}
                          className="p-1.5 text-red-700 hover:bg-red-50 rounded cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
