import { Mail } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { SeoHead } from '../components/SeoHead';
import { useData } from '../context/DataContext';
import { useLanguage } from '../context/LanguageContext';

export function ContactPage() {
  const { t } = useLanguage();
  const { settings } = useData();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes('@') || message.trim().length < 5) return;
    setSent(true);
    setName('');
    setEmail('');
    setTopic('');
    setMessage('');
  };

  return (
    <>
      <SeoHead title={`${t.sections.contact.title} | MATJAR`} description={t.sections.contact.description} />

      <section className="bg-[#0B392D] text-[#F7F3E9] islamic-lattice-dark py-12 sm:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <p className="font-arabic text-2xl text-[#C5A45D] mb-2" lang="ar">{t.sections.contact.subtitle}</p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-white mb-4">{t.sections.contact.title}</h1>
          <p className="text-base text-[#F7F3E9]/82 max-w-2xl leading-relaxed">{t.sections.contact.description}</p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-14 grid md:grid-cols-12 gap-10 items-start">
        <div className="md:col-span-7 bg-white rounded-xl p-8 shadow-[0_1px_12px_rgba(11,57,45,0.04)]">
          <h2 className="font-display text-2xl font-bold text-[#0B392D] mb-6">{t.contact.formTitle}</h2>
          {sent ? (
            <div className="bg-[#F7F3E9] rounded-lg p-5 text-sm text-[#0B392D] leading-relaxed">
              {t.contact.sentSuccess}
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#242820] mb-1">{t.contact.nameLabel}</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#F7F3E9] border border-[#0B392D]/15 rounded-lg text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#242820] mb-1">{t.contact.emailLabel}</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#F7F3E9] border border-[#0B392D]/15 rounded-lg text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#242820] mb-1">{t.contact.topicLabel}</label>
                <input
                  type="text"
                  required
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#F7F3E9] border border-[#0B392D]/15 rounded-lg text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#242820] mb-1">{t.contact.messageLabel}</label>
                <textarea
                  rows={5}
                  required
                  minLength={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#F7F3E9] border border-[#0B392D]/15 rounded-lg text-sm"
                />
              </div>
              <button
                type="submit"
                className="px-6 py-2.5 bg-[#0B392D] text-[#F7F3E9] text-sm font-medium rounded-lg hover:bg-[#134E3E] cursor-pointer"
              >
                {t.contact.sendButton}
              </button>
            </form>
          )}
        </div>

        <aside className="md:col-span-5 space-y-6">
          <div className="bg-white rounded-xl p-7 shadow-[0_1px_12px_rgba(11,57,45,0.04)]">
            <h2 className="font-display text-xl font-bold text-[#0B392D] mb-2">{t.contact.directTitle}</h2>
            <p className="text-sm text-[#5A6054] leading-relaxed mb-5">{t.contact.directDesc}</p>
            <a
              href={`mailto:${settings.contactEmail}`}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#0B392D] underline decoration-[#C5A45D] underline-offset-4 break-all"
            >
              <Mail className="w-4 h-4 shrink-0" />
              <span>{settings.contactEmail}</span>
            </a>
          </div>
          <div className="bg-[#FCFBF7] border border-[#C5A45D]/40 rounded-xl p-6 text-xs text-[#5A6054] leading-relaxed">
            {t.contact.reviewNote}
          </div>
        </aside>
      </div>
    </>
  );
}
