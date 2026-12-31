import { Menu, Search, X } from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import type { Language } from '../types/matjar';

const LANG_OPTIONS: { code: Language; label: string }[] = [
  { code: 'ml', label: 'മലയാളം' },
  { code: 'ar', label: 'العربية' },
  { code: 'en', label: 'English' },
];

export function Header() {
  const { lang, setLang, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  const primaryLinks = [
    { to: '/learn', label: t.nav.learn },
    { to: '/fiqh-al-muamalat', label: t.nav.fiqh },
    { to: '/business-models', label: t.nav.models },
    { to: '/pafms', label: 'PAFMS' },
    { to: '/qa', label: t.nav.qa },
  ];

  const drawerLinks = [
    { to: '/portal', label: 'MATJAR Hub' },
    { to: '/', label: t.nav.home },
    ...primaryLinks,
    { to: '/library', label: t.nav.library },
    { to: '/practical-guide', label: t.nav.guide },
    { to: '/search', label: t.nav.search },
    { to: '/about', label: t.nav.about },
    { to: '/contact', label: t.nav.contact },
    { to: '/admin', label: t.nav.admin },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#F7F3E9]/95 backdrop-blur-sm border-b border-[#0B392D]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Custom Brand Wordmark */}
        <Link
          to="/"
          className="flex items-baseline gap-2 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A45D]"
          onClick={() => setMenuOpen(false)}
        >
          <span className="font-english text-lg font-bold tracking-[0.14em] text-[#0B392D]">
            MATJAR
          </span>
          <span className="font-arabic text-xl font-bold text-[#A0823E] leading-none" lang="ar">
            مَتْجَر
          </span>
        </Link>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary navigation">
          {primaryLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `text-sm whitespace-nowrap shrink-0 py-1 border-b transition-colors ${
                  isActive
                    ? 'text-[#0B392D] font-semibold border-[#C5A45D]'
                    : 'text-[#5A6054] font-medium border-transparent hover:text-[#0B392D] hover:border-[#0B392D]/25'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Language Switcher + Search/Mobile Menu */}
        <div className="flex items-center gap-2 shrink-0">
          <div
            className="flex items-center border border-[#0B392D]/15 rounded-lg p-0.5 bg-white/70"
            role="group"
            aria-label="Language switcher"
          >
            {LANG_OPTIONS.map((opt) => (
              <button
                key={opt.code}
                type="button"
                onClick={() => setLang(opt.code)}
                className={`px-2 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  lang === opt.code
                    ? 'bg-[#0B392D] text-[#F7F3E9]'
                    : 'text-[#5A6054] hover:text-[#0B392D]'
                }`}
              >
                {opt.code === 'ml' ? 'മ' : opt.code === 'ar' ? 'ع' : 'EN'}
              </button>
            ))}
          </div>

          <Link
            to="/search"
            aria-label={t.nav.search}
            className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#0B392D] hover:bg-[#0B392D]/8 transition-colors shrink-0"
          >
            <Search className="w-4 h-4" />
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={t.nav.menu}
            aria-expanded={menuOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#0B392D] hover:bg-[#0B392D]/8 transition-colors shrink-0 cursor-pointer"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Drawer Menu */}
      {menuOpen && (
        <div className="lg:hidden bg-[#FCFBF7] border-b border-[#0B392D]/15 px-4 pb-6 pt-3 shadow-sm">
          <div className="flex flex-wrap gap-2 mb-4 pb-4 border-b border-[#0B392D]/10">
            {LANG_OPTIONS.map((opt) => (
              <button
                key={opt.code}
                type="button"
                onClick={() => setLang(opt.code)}
                className={`px-3 py-2 text-sm rounded-lg transition-colors cursor-pointer ${
                  lang === opt.code
                    ? 'bg-[#0B392D] text-[#F7F3E9] font-medium'
                    : 'bg-[#F7F3E9] text-[#242820]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
          <nav className="grid grid-cols-2 gap-1" aria-label="Mobile navigation">
            {drawerLinks.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMenuOpen(false)}
                className={`px-3 py-2.5 rounded-lg text-sm transition-colors ${
                  pathname === item.to
                    ? 'bg-[#0B392D]/8 text-[#0B392D] font-semibold'
                    : 'text-[#242820] hover:bg-[#0B392D]/5'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
