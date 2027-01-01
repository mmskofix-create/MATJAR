import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { BottomNav } from './components/BottomNav';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { IntroSplash } from './components/IntroSplash';
import { AuthProvider } from './context/AuthContext';
import { DataProvider } from './context/DataContext';
import { LanguageProvider } from './context/LanguageContext';
import { AboutPage } from './pages/AboutPage';
import { AdminPage } from './pages/AdminPage';
import { ArticleDetailPage } from './pages/ArticleDetailPage';
import { CalculatorsPage } from './pages/CalculatorsPage';
import { ContactPage } from './pages/ContactPage';
import { HalalGuidePage } from './pages/HalalGuidePage';
import { HomePage } from './pages/HomePage';
import { LibraryPage } from './pages/LibraryPage';
import { PafmsPage } from './pages/PafmsPage';
import { PortalPage } from './pages/PortalPage';
import { QaPage } from './pages/QaPage';
import { SearchPage } from './pages/SearchPage';
import { SectionPage } from './pages/SectionPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

function AppShell() {
  const { pathname } = useLocation();
  const isStandalone =
    pathname === '/portal' ||
    pathname.startsWith('/pafms') ||
    pathname === '/calculators' ||
    pathname === '/halal-guide';

  if (isStandalone) {
    return (
      <Routes>
        <Route path="/portal" element={<PortalPage />} />
        <Route path="/pafms" element={<PafmsPage />} />
        <Route path="/pafms/*" element={<PafmsPage />} />
        <Route path="/calculators" element={<CalculatorsPage />} />
        <Route path="/halal-guide" element={<HalalGuidePage />} />
      </Routes>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F3E9] text-[#242820]">
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/learn" element={<SectionPage section="learn" />} />
          <Route path="/fiqh-al-muamalat" element={<SectionPage section="fiqh" />} />
          <Route path="/business-models" element={<SectionPage section="models" />} />
          <Route path="/practical-guide" element={<SectionPage section="guide" />} />
          <Route path="/articles/:slug" element={<ArticleDetailPage />} />
          <Route path="/qa" element={<QaPage />} />
          <Route path="/library" element={<LibraryPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>
      <Footer />
      <BottomNav />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <LanguageProvider>
        <AuthProvider>
          <DataProvider>
            <BrowserRouter>
              <ScrollToTop />
              <IntroSplash />
              <AppShell />
            </BrowserRouter>
          </DataProvider>
        </AuthProvider>
      </LanguageProvider>
    </ErrorBoundary>
  );
}
