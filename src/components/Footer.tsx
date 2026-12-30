import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export function Footer() {
  const { t, setLang, lang } = useLanguage();

  return (
    <footer className="bg-[#0B392D] text-[#F7F3E9] islamic-lattice-dark pb-20 md:pb-12 pt-14 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#C5A45D]/20">
          <div className="md:col-span-5">
            <div className="flex items-baseline gap-3 mb-4">
              <span className="font-english text-2xl font-bold tracking-[0.16em] text-white">
                MATJAR
              </span>
              <span className="font-arabic text-3xl text-[#C5A45D]" lang="ar">
                مَتْجَر
              </span>
            </div>
            <p className="text-sm text-[#F7F3E9]/80 leading-relaxed max-w-md mb-5">
              {t.footer.tagline}
            </p>
            <div className="flex items-center gap-3 text-xs">
              {(['ml', 'ar', 'en'] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className={`py-1 border-b transition-colors cursor-pointer ${
                    lang === code
                      ? 'text-[#C5A45D] border-[#C5A45D] font-semibold'
                      : 'text-[#F7F3E9]/70 border-transparent hover:text-white'
                  }`}
                >
                  {code === 'ml' ? 'മലയാളം' : code === 'ar' ? 'العربية' : 'English'}
                </button>
              ))}
            </div>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-sm font-semibold text-[#C5A45D] mb-4">{t.footer.explore}</h3>
            <ul className="space-y-2.5 text-sm text-[#F7F3E9]/80">
              <li><Link to="/learn" className="hover:text-white transition-colors">{t.nav.learn}</Link></li>
              <li><Link to="/fiqh-al-muamalat" className="hover:text-white transition-colors">{t.nav.fiqh}</Link></li>
              <li><Link to="/business-models" className="hover:text-white transition-colors">{t.nav.models}</Link></li>
              <li><Link to="/practical-guide" className="hover:text-white transition-colors">{t.nav.guide}</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-sm font-semibold text-[#C5A45D] mb-4">{t.footer.knowledge}</h3>
            <ul className="space-y-2.5 text-sm text-[#F7F3E9]/80">
              <li><Link to="/qa" className="hover:text-white transition-colors">{t.nav.qa}</Link></li>
              <li><Link to="/library" className="hover:text-white transition-colors">{t.nav.library}</Link></li>
              <li><Link to="/search" className="hover:text-white transition-colors">{t.nav.search}</Link></li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-[#C5A45D] mb-4">{t.footer.institutional}</h3>
            <ul className="space-y-2.5 text-sm text-[#F7F3E9]/80">
              <li><Link to="/about" className="hover:text-white transition-colors">{t.nav.about}</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">{t.nav.contact}</Link></li>
              <li><Link to="/admin" className="hover:text-white transition-colors">{t.nav.admin}</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-[#F7F3E9]/65">
          <p className="max-w-2xl leading-relaxed">{t.footer.disclaimer}</p>
          <p className="whitespace-nowrap">© {new Date().getFullYear()} {t.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
