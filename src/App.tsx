import { useCallback, useEffect, useState } from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { LightboxModal } from './components/LightboxModal';
import { SearchModal } from './components/SearchModal';
import type { GalleryPhoto } from './data/outreach';
import { AboutPage, EstablishmentPage, ProjectsPage, StaffPage } from './pages/AboutPages';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { DistrictPage, ProblemsPage } from './pages/DistrictPages';
import { FarmerRegistrationPage } from './pages/FarmerRegistrationPage';
import { HomePage } from './pages/HomePage';
import {
  ContactPage,
  DownloadsPage,
  GalleryPage,
  TrainingPage,
  VideosPage,
} from './pages/OutreachPages';
import { FarmPage, FldPage, InfrastructurePage, OftPage } from './pages/ResearchPages';
import { normalizePath, ROUTES, type PagePath } from './routes';

export default function App() {
  const [currentPath, setCurrentPath] = useState<PagePath>(() =>
    normalizePath(window.location.pathname),
  );
  const [searchOpen, setSearchOpen] = useState(false);
  const [lightboxPhotos, setLightboxPhotos] = useState<GalleryPhoto[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const navigate = useCallback((path: PagePath) => {
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Keyboard shortcut Cmd/Ctrl+K for global search
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Update page title, meta description & robots directive per route
  useEffect(() => {
    const meta = ROUTES[currentPath] ?? ROUTES['/'];
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', meta.description);

    let robotsEl = document.querySelector('meta[name="robots"]');
    if (!robotsEl) {
      robotsEl = document.createElement('meta');
      robotsEl.setAttribute('name', 'robots');
      document.head.appendChild(robotsEl);
    }
    robotsEl.setAttribute(
      'content',
      currentPath === '/admin' ? 'noindex, nofollow' : 'index, follow',
    );
  }, [currentPath]);

  const openLightbox = useCallback((photos: GalleryPhoto[], index: number) => {
    setLightboxPhotos(photos);
    setLightboxIndex(index);
  }, []);

  const renderPage = () => {
    switch (currentPath) {
      case '/':
        return <HomePage onNavigate={navigate} onOpenLightbox={openLightbox} />;
      case '/about':
        return <AboutPage onNavigate={navigate} />;
      case '/establishment':
        return <EstablishmentPage onNavigate={navigate} />;
      case '/staff':
        return <StaffPage onNavigate={navigate} />;
      case '/projects':
        return <ProjectsPage onNavigate={navigate} />;
      case '/district':
        return <DistrictPage onNavigate={navigate} />;
      case '/problems':
        return <ProblemsPage onNavigate={navigate} />;
      case '/oft':
        return <OftPage onNavigate={navigate} />;
      case '/fld':
        return <FldPage onNavigate={navigate} />;
      case '/farm':
        return <FarmPage onNavigate={navigate} onOpenLightbox={openLightbox} />;
      case '/infrastructure':
        return <InfrastructurePage onNavigate={navigate} onOpenLightbox={openLightbox} />;
      case '/training':
        return <TrainingPage onNavigate={navigate} />;
      case '/gallery':
        return <GalleryPage onNavigate={navigate} onOpenLightbox={openLightbox} />;
      case '/videos':
        return <VideosPage onNavigate={navigate} />;
      case '/downloads':
        return <DownloadsPage onNavigate={navigate} />;
      case '/contact':
        return <ContactPage onNavigate={navigate} />;
      case '/farmer-registration':
        return <FarmerRegistrationPage onNavigate={navigate} />;
      case '/admin':
        return <AdminDashboardPage onNavigate={navigate} />;
      default:
        return <HomePage onNavigate={navigate} onOpenLightbox={openLightbox} />;
    }
  };

  return (
    <ErrorBoundary>
      <div className="min-h-screen flex flex-col bg-[#FBF9F5] text-[#1C1917]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#143B27] focus:text-white"
        >
          Skip to main content
        </a>

        <Header
          currentPath={currentPath}
          onNavigate={navigate}
          onOpenSearch={() => setSearchOpen(true)}
        />

        <main id="main-content" className="flex-1">
          {renderPage()}
        </main>

        <Footer onNavigate={navigate} />

        <SearchModal
          open={searchOpen}
          onClose={() => setSearchOpen(false)}
          onNavigate={navigate}
        />

        <LightboxModal
          photos={lightboxPhotos}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onChangeIndex={setLightboxIndex}
        />
      </div>
    </ErrorBoundary>
  );
}
