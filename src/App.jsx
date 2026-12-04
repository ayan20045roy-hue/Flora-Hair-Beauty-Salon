import { lazy, Suspense, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import SeoHead from './components/SeoHead';
import Home from './pages/Home';
import NotFound from './pages/NotFound';

const AboutPage = lazy(() => import('./pages/AboutPage'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const GalleryPage = lazy(() => import('./pages/GalleryPage'));
const PricingPage = lazy(() => import('./pages/PricingPage'));

function normalizePath(rawPath) {
  if (!rawPath || rawPath === '/index.html') return '/';
  const cleaned = rawPath.replace(/\/+$/, '');
  return cleaned === '' ? '/' : cleaned;
}

const KNOWN_ROUTES = new Set(['/', '/about', '/services', '/gallery', '/pricing']);

function PageLoader() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-[#05060D] px-4">
      <div className="w-8 h-8 rounded-full border-2 border-[#292A33] border-t-[#F28B19] animate-spin" />
    </div>
  );
}

export default function App() {
  const [pathname, setPathname] = useState(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/'
  );

  useEffect(() => {
    const handlePopState = () => {
      setPathname(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (href) => {
    if (typeof window === 'undefined' || !href) return;

    const [rawRoute, hash] = href.split('#');
    const targetPath = normalizePath(rawRoute || '/');

    if (normalizePath(window.location.pathname) !== targetPath) {
      window.history.pushState({}, '', hash ? `${targetPath}#${hash}` : targetPath);
      setPathname(targetPath);
    }

    if (hash) {
      setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 80);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const isNotFound = !KNOWN_ROUTES.has(pathname);

  const renderPage = () => {
    if (pathname === '/') return <Home onNavigate={navigate} />;
    if (pathname === '/about') return <AboutPage onNavigate={navigate} />;
    if (pathname === '/services') return <ServicesPage onNavigate={navigate} />;
    if (pathname === '/gallery') return <GalleryPage onNavigate={navigate} />;
    if (pathname === '/pricing') return <PricingPage onNavigate={navigate} />;
    return <NotFound onReturnHome={() => navigate('/')} />;
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#05060D] text-white">
        <SeoHead currentPath={pathname} isNotFound={isNotFound} />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#F28B19] focus:text-[#05060D] focus:font-semibold"
        >
          Skip to main content
        </a>
        <Navbar currentPath={pathname} onNavigate={navigate} />
        <div className="flex-1">
          <Suspense fallback={<PageLoader />}>{renderPage()}</Suspense>
        </div>
        <Footer onNavigate={navigate} />
      </div>
    </MotionConfig>
  );
}
