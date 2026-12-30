import { BookOpen, HelpCircle, Home, Library, Search } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export function BottomNav() {
  const { t } = useLanguage();
  const items = [
    { to: '/', label: t.nav.home, icon: Home },
    { to: '/fiqh-al-muamalat', label: t.nav.fiqh, icon: BookOpen },
    { to: '/search', label: t.nav.search, icon: Search },
    { to: '/qa', label: t.nav.qa, icon: HelpCircle },
    { to: '/library', label: t.nav.library, icon: Library },
  ];

  return (
    <nav
      className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-[#FCFBF7]/95 backdrop-blur-sm border-t border-[#0B392D]/12 h-14 px-2 flex items-center justify-around"
      aria-label="Mobile bottom navigation"
    >
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center min-w-[52px] h-11 rounded-lg text-[11px] leading-tight transition-colors ${
                isActive ? 'text-[#0B392D] font-semibold' : 'text-[#5A6054]'
              }`
            }
          >
            <Icon className="w-4 h-4 mb-0.5" />
            <span className="truncate max-w-[68px]">{item.label}</span>
          </NavLink>
        );
      })}
    </nav>
  );
}
