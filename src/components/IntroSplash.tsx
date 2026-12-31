import { useEffect, useState, type KeyboardEvent } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export function IntroSplash() {
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => {
    if (!visible) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [visible]);

  const enterSite = () => {
    if (leaving) return;
    setLeaving(true);
    // Navigate to the 4-section MATJAR hub when entering from the root URL
    if (pathname === '/') {
      navigate('/portal', { replace: true });
    }
    window.setTimeout(() => {
      setVisible(false);
    }, 500);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      enterSite();
    }
  };

  if (!visible) return null;

  return (
    <div
      onClick={enterSite}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="button"
      aria-label="Enter MATJAR"
      dir="ltr"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0B392D] islamic-lattice-dark select-none cursor-pointer focus:outline-none transition-opacity duration-500 ease-out ${
        leaving ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Center focal anchor: only MATJAR */}
      <div className="flex flex-col items-center">
        <span className="font-english text-4xl sm:text-6xl font-bold text-[#F7F3E9] tracking-[0.28em] pl-[0.28em] intro-wordmark">
          MATJAR
        </span>
        <span className="block h-[1px] w-20 bg-[#C5A45D] mt-5 intro-hairline origin-center" />
        <span className="mt-6 text-[11px] text-[#F7F3E9]/50 tracking-[0.22em] intro-credit">
          Tap to enter
        </span>
      </div>

      {/* Subtle creator credit at the bottom */}
      <p className="absolute bottom-8 inset-x-0 text-center text-[11px] sm:text-xs text-[#F7F3E9]/65 tracking-[0.18em] intro-credit">
        Created by{' '}
        <span className="text-[#C5A45D] font-medium tracking-[0.14em]">
          Rana &amp; Thasli
        </span>
      </p>
    </div>
  );
}
