import { onAuthStateChanged, type User } from 'firebase/auth';
import { useCallback, useEffect, useRef, useState } from 'react';
import { EntryIntro } from './components/EntryIntro';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { MillFilmModal } from './components/MillFilmModal';
import { OwnerInboxModal } from './components/OwnerInboxModal';
import {
  IMAGES,
  getProductBySlug,
  type ContactSubject,
  type Product,
} from './data/siteData';
import { auth } from './lib/firebase';
import { applySeoMeta, getSeoForPath } from './lib/seo';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ProductsPage } from './pages/ProductsPage';

const KNOWN_PATHS = new Set(['/', '/products', '/about', '/contact']);

const PAGE_LABELS: Record<string, { eyebrow: string; title: string }> = {
  '/': { eyebrow: '/ 01', title: 'HOME' },
  '/products': { eyebrow: '/ 02', title: 'THE PRODUCTS' },
  '/about': { eyebrow: '/ 03', title: 'ABOUT US' },
  '/contact': { eyebrow: '/ 04', title: 'CONTACT' },
};

function getTransitionLabel(path: string): { eyebrow: string; title: string } {
  if (path.startsWith('/products/')) {
    const slug = path.slice('/products/'.length);
    const product = getProductBySlug(slug);
    if (product) {
      return { eyebrow: `/ PACK ${product.index}`, title: product.name };
    }
  }
  return PAGE_LABELS[path] ?? { eyebrow: '/', title: 'RICH LANKA' };
}

const BASE_PREFIX = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');

function toBrowserPath(appPath: string): string {
  if (!BASE_PREFIX) return appPath;
  return appPath === '/' ? `${BASE_PREFIX}/` : `${BASE_PREFIX}${appPath}`;
}

function normalizePath(pathname: string): string {
  let relative = pathname;
  if (BASE_PREFIX && relative.startsWith(BASE_PREFIX)) {
    relative = relative.slice(BASE_PREFIX.length) || '/';
  }
  const cleaned = relative.replace(/\/+$/, '') || '/';
  if (KNOWN_PATHS.has(cleaned)) return cleaned;
  if (cleaned.startsWith('/products/')) {
    const slug = cleaned.slice('/products/'.length);
    if (getProductBySlug(slug)) {
      return `/products/${slug}`;
    }
  }
  return '/';
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(window.location.pathname)
  );
  const [routeTick, setRouteTick] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const [transitionTarget, setTransitionTarget] = useState<string>('/');
  const swapTimerRef = useRef<number | null>(null);
  const endTimerRef = useRef<number | null>(null);
  const [filmOpen, setFilmOpen] = useState(false);
  const [inboxOpen, setInboxOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [prefillSubject, setPrefillSubject] = useState<ContactSubject | undefined>(
    undefined
  );
  const [prefillProductName, setPrefillProductName] = useState<string | undefined>(
    undefined
  );

  const activeProduct = currentPath.startsWith('/products/')
    ? getProductBySlug(currentPath.slice('/products/'.length))
    : undefined;

  // Keep SEO title, meta description, canonical URL, OpenGraph, Twitter Card, and JSON-LD in sync
  useEffect(() => {
    applySeoMeta(getSeoForPath(currentPath, activeProduct));
  }, [currentPath, activeProduct]);

  const clearTransitionTimers = useCallback(() => {
    if (swapTimerRef.current !== null) {
      window.clearTimeout(swapTimerRef.current);
      swapTimerRef.current = null;
    }
    if (endTimerRef.current !== null) {
      window.clearTimeout(endTimerRef.current);
      endTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => clearTransitionTimers();
  }, [clearTransitionTimers]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    const onPopState = () => {
      clearTransitionTimers();
      setIsTransitioning(false);
      setIsExiting(false);
      setCurrentPath(normalizePath(window.location.pathname));
      setRouteTick((n) => n + 1);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [clearTransitionTimers]);

  const navigate = useCallback(
    (path: string) => {
      const target = normalizePath(path);
      if (target === currentPath && !isTransitioning) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const browserTarget = toBrowserPath(target);
      if (window.location.pathname !== browserTarget) {
        window.history.pushState({}, '', browserTarget);
      }

      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      if (reduced) {
        setCurrentPath(target);
        window.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }

      clearTransitionTimers();
      setTransitionTarget(target);
      setIsExiting(true);
      setIsTransitioning(true);
      setRouteTick((n) => n + 1);

      // Swap route content right while the obsidian curtain covers the viewport
      swapTimerRef.current = window.setTimeout(() => {
        setCurrentPath(target);
        setIsExiting(false);
        window.scrollTo({ top: 0, behavior: 'auto' });
      }, 270);

      endTimerRef.current = window.setTimeout(() => {
        setIsTransitioning(false);
      }, 640);
    },
    [currentPath, isTransitioning, clearTransitionTimers]
  );

  const handleEnquire = useCallback(
    (product: Product) => {
      setPrefillSubject('Product question');
      setPrefillProductName(product.displayName);
      navigate('/contact');
    },
    [navigate]
  );

  const handleClearPrefill = useCallback(() => {
    setPrefillProductName(undefined);
  }, []);

  const bgFraming = currentPath.startsWith('/products')
    ? 'object-center scale-105 opacity-32'
    : currentPath === '/about'
      ? 'object-right-bottom opacity-30'
      : currentPath === '/contact'
        ? 'object-right opacity-38'
        : 'object-right-top opacity-30';

  const curtainLabel = getTransitionLabel(transitionTarget);

  return (
    <ErrorBoundary>
      <div className="relative min-h-screen flex flex-col bg-[#0A0A0A] text-white">
        <EntryIntro />

        {/* Top route transition progress hairline */}
        {routeTick > 0 && (
          <div
            key={routeTick}
            className="pointer-events-none fixed top-0 left-0 right-0 h-[2px] z-[60] bg-[#D3FF33] origin-left animate-route-progress"
            aria-hidden="true"
          />
        )}

        {/* Cinematic curtain-wipe transition between pages */}
        {isTransitioning && (
          <div
            key={`curtain-${routeTick}`}
            className="pointer-events-none fixed inset-0 z-[70] overflow-hidden"
            aria-hidden="true"
          >
            <div className="absolute inset-0 bg-[#0A0A0A] border-r-2 border-l-2 border-[#D3FF33]/80 animate-curtain-sweep flex flex-col items-center justify-center gap-3">
              <div className="animate-curtain-label flex flex-col items-center text-center px-6">
                <span className="font-mono text-[11px] tracking-[0.26em] text-[#D3FF33] uppercase">
                  {curtainLabel.eyebrow}
                </span>
                <span className="font-display font-extrabold text-3xl sm:text-5xl tracking-[-0.02em] uppercase text-white mt-2">
                  {curtainLabel.title}
                </span>
                <span className="w-10 h-[2px] bg-[#F58220] mt-4" />
              </div>
            </div>
          </div>
        )}

        {/* Global atmospheric spice background visible on every page */}
        <div
          className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
          aria-hidden="true"
        >
          <img
            src={IMAGES.darkSpices}
            alt=""
            referrerPolicy="no-referrer"
            className={`w-full h-full object-cover transition-all duration-700 ${bgFraming}`}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/92 via-[#0A0A0A]/78 to-[#0A0A0A]/62" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/72 via-transparent to-[#0A0A0A]/86" />
        </div>

        <Header currentPath={currentPath} onNavigate={navigate} />

        <main className="relative z-10 flex-1">
          <div
            key={currentPath}
            className={isExiting ? 'animate-page-exit' : 'animate-page-in'}
          >
            {currentPath === '/' && (
              <HomePage
                onNavigate={navigate}
                onEnquire={handleEnquire}
                onOpenFilm={() => setFilmOpen(true)}
              />
            )}
            {currentPath === '/products' && (
              <ProductsPage onNavigate={navigate} onEnquire={handleEnquire} />
            )}
            {activeProduct && (
              <ProductDetailPage
                product={activeProduct}
                onNavigate={navigate}
                onEnquire={handleEnquire}
              />
            )}
            {currentPath === '/about' && (
              <AboutPage
                onNavigate={navigate}
                onOpenFilm={() => setFilmOpen(true)}
              />
            )}
            {currentPath === '/contact' && (
              <ContactPage
                prefillSubject={prefillSubject}
                prefillProductName={prefillProductName}
                onClearPrefill={handleClearPrefill}
                onOpenOwnerInbox={() => setInboxOpen(true)}
              />
            )}
          </div>
        </main>

        <Footer onNavigate={navigate} />

        <MillFilmModal open={filmOpen} onClose={() => setFilmOpen(false)} />
        <OwnerInboxModal
          open={inboxOpen}
          onClose={() => setInboxOpen(false)}
          user={user}
        />
      </div>
    </ErrorBoundary>
  );
}
