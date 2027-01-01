import { ArrowLeft, ArrowRight, BookOpen, Calculator, Coins, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SeoHead } from '../components/SeoHead';
import { useLanguage } from '../context/LanguageContext';
import { pafmsI18n } from '../pafms/pafmsI18n';
import type { Language } from '../types/matjar';

const LANGS: { code: Language; label: string }[] = [
  { code: 'ml', label: 'മ' },
  { code: 'ar', label: 'ع' },
  { code: 'en', label: 'EN' },
];

export function PortalPage() {
  const { lang, setLang, dir } = useLanguage();
  const dict = pafmsI18n[lang].portal;
  const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

  return (
    <div className="min-h-screen bg-[#0B392D] text-[#F7F3E9] islamic-lattice-dark flex flex-col justify-between">
      <SeoHead
        title="MATJAR — مَتْجَر | Choose Section"
        description={dict.subtitle}
      />

      {/* Top minimal bar */}
      <div className="max-w-2xl w-full mx-auto px-4 sm:px-6 pt-5 pb-3 flex items-center justify-between">
        <div className="flex items-baseline gap-2">
          <span className="font-english text-base font-bold tracking-[0.18em] text-white">MATJAR</span>
          <span className="font-arabic text-lg text-[#C5A45D]" lang="ar">مَتْجَر</span>
        </div>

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
      </div>

      {/* Main Compact 2x2 Section Selector */}
      <main className="max-w-2xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 flex-1 flex flex-col justify-center">
        <div className="text-center max-w-md mx-auto mb-6 sm:mb-8">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white mb-1.5">
            {dict.heading}
          </h1>
          <p className="text-xs sm:text-sm text-[#F7F3E9]/75">
            {dict.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          {/* 01. Learn Business */}
          <Link
            to="/"
            className="group bg-[#FCFBF7] text-[#242820] rounded-lg p-4 sm:p-5 flex flex-col justify-between min-h-[138px] sm:min-h-[148px] hover:-translate-y-0.5 transition-transform shadow-sm"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className="text-[11px] font-semibold text-[#A0823E] tabular-nums">01.</span>
                <BookOpen className="w-4 h-4 text-[#0B392D]" />
              </div>
              <p className="font-arabic text-sm sm:text-base text-[#A0823E] leading-tight mb-0.5" dir="rtl">
                {dict.sections.learn.ar}
              </p>
              <h2 className="font-display text-base sm:text-xl font-bold text-[#0B392D] leading-snug">
                {dict.sections.learn.title}
              </h2>
              <p className="hidden sm:block mt-1.5 text-xs text-[#5A6054] leading-relaxed line-clamp-2">
                {dict.sections.learn.desc}
              </p>
            </div>
            <div className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#0B392D]">
              <span>{dict.enter}</span>
              <ArrowIcon className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </Link>

          {/* 02. PAFMS */}
          <Link
            to="/pafms"
            className="group bg-[#134E3E] border border-[#C5A45D]/40 text-[#F7F3E9] rounded-lg p-4 sm:p-5 flex flex-col justify-between min-h-[138px] sm:min-h-[148px] hover:-translate-y-0.5 transition-transform shadow-sm"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className="text-[11px] font-semibold text-[#C5A45D] tabular-nums">02.</span>
                <Calculator className="w-4 h-4 text-[#C5A45D]" />
              </div>
              <p className="font-arabic text-sm sm:text-base text-[#C5A45D] leading-tight mb-0.5" dir="rtl">
                {dict.sections.pafms.ar}
              </p>
              <h2 className="font-display text-base sm:text-xl font-bold text-white leading-snug tracking-wide">
                {dict.sections.pafms.title}
              </h2>
              <p className="hidden sm:block mt-1.5 text-xs text-[#F7F3E9]/80 leading-relaxed line-clamp-2">
                {dict.sections.pafms.desc}
              </p>
            </div>
            <div className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#C5A45D]">
              <span>{dict.enter}</span>
              <ArrowIcon className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </Link>

          {/* 03. Zakat & Business Calculators */}
          <Link
            to="/calculators"
            className="group bg-[#134E3E] border border-[#C5A45D]/40 text-[#F7F3E9] rounded-lg p-4 sm:p-5 flex flex-col justify-between min-h-[138px] sm:min-h-[148px] hover:-translate-y-0.5 transition-transform shadow-sm"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className="text-[11px] font-semibold text-[#C5A45D] tabular-nums">03.</span>
                <Coins className="w-4 h-4 text-[#C5A45D]" />
              </div>
              <p className="font-arabic text-sm sm:text-base text-[#C5A45D] leading-tight mb-0.5" dir="rtl">
                الزكاة والحاسبات
              </p>
              <h2 className="font-display text-base sm:text-xl font-bold text-white leading-snug">
                {dict.sections.s3.title}
              </h2>
              <p className="hidden sm:block mt-1.5 text-xs text-[#F7F3E9]/80 leading-relaxed line-clamp-2">
                {dict.sections.s3.desc}
              </p>
            </div>
            <div className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#C5A45D]">
              <span>{dict.enter}</span>
              <ArrowIcon className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </Link>

          {/* 04. Halal/Haram Guide & Q&A */}
          <Link
            to="/halal-guide"
            className="group bg-[#FCFBF7] text-[#242820] rounded-lg p-4 sm:p-5 flex flex-col justify-between min-h-[138px] sm:min-h-[148px] hover:-translate-y-0.5 transition-transform shadow-sm"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className="text-[11px] font-semibold text-[#A0823E] tabular-nums">04.</span>
                <ShieldCheck className="w-4 h-4 text-[#0B392D]" />
              </div>
              <p className="font-arabic text-sm sm:text-base text-[#A0823E] leading-tight mb-0.5" dir="rtl">
                الحلال والحرام
              </p>
              <h2 className="font-display text-base sm:text-xl font-bold text-[#0B392D] leading-snug">
                {dict.sections.s4.title}
              </h2>
              <p className="hidden sm:block mt-1.5 text-xs text-[#5A6054] leading-relaxed line-clamp-2">
                {dict.sections.s4.desc}
              </p>
            </div>
            <div className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#0B392D]">
              <span>{dict.enter}</span>
              <ArrowIcon className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </Link>
        </div>
      </main>

      <footer className="py-5 text-center text-[11px] text-[#F7F3E9]/55 tracking-[0.16em]">
        Created by <span className="text-[#C5A45D] font-medium">Rana &amp; Thasli</span>
      </footer>
    </div>
  );
}
