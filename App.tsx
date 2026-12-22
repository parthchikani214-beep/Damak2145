import React, { Suspense, lazy, useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Lenis from 'lenis';
import { LoadingCurtain } from './components/LoadingCurtain';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';
import { EnquiryModal } from './components/EnquiryModal';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { CataloguePage } from './pages/CataloguePage';
import { GalleryPage } from './pages/GalleryPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { RequireAdmin } from './components/admin/RequireAdmin';

// Lazy-loaded private admin routes (not linked anywhere in public UI)
const AdminLoginPage = lazy(() =>
  import('./pages/admin/AdminLoginPage').then((m) => ({ default: m.AdminLoginPage }))
);
const AdminDashboardPage = lazy(() =>
  import('./pages/admin/AdminDashboardPage').then((m) => ({ default: m.AdminDashboardPage }))
);

const ROUTE_TITLES: Record<string, string> = {
  '/': 'DAMAK UV PRINT & WOOD SOLUTIONS | Transforming Wood Into Art',
  '/services': 'Services | DAMAK UV PRINT & WOOD SOLUTIONS',
  '/catalogue': 'Digital Printing Catalogue | DAMAK UV PRINT & WOOD SOLUTIONS',
  '/gallery': 'Product Gallery | DAMAK UV PRINT & WOOD SOLUTIONS',
  '/about': 'About Us | DAMAK UV PRINT & WOOD SOLUTIONS',
  '/contact': 'Contact | DAMAK UV PRINT & WOOD SOLUTIONS',
};

const ScrollManager: React.FC = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!pathname.startsWith('/admin')) {
      document.title = ROUTE_TITLES[pathname] || ROUTE_TITLES['/'];
    }

    if (hash) {
      const target = document.getElementById(hash.replace('#', ''));
      if (target) {
        setTimeout(() => target.scrollIntoView({ behavior: 'smooth' }), 100);
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname, hash]);

  return null;
};

const PublicLayout: React.FC<{ onOpenEnquiry: (subject: string) => void }> = ({
  onOpenEnquiry,
}) => {
  const location = useLocation();

  return (
    <>
      <LoadingCurtain />
      <div className="flex min-h-screen flex-col bg-[#080706] text-[#F5EFE6]">
        <Navbar />
        <div className="flex-1">
          <AnimatePresence mode="wait">
            <motion.main
              key={location.pathname}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <Routes location={location}>
                <Route path="/" element={<HomePage onOpenEnquiry={onOpenEnquiry} />} />
                <Route path="/services" element={<ServicesPage onOpenEnquiry={onOpenEnquiry} />} />
                <Route path="/catalogue" element={<CataloguePage onOpenEnquiry={onOpenEnquiry} />} />
                <Route path="/gallery" element={<GalleryPage onOpenEnquiry={onOpenEnquiry} />} />
                <Route path="/about" element={<AboutPage onOpenEnquiry={onOpenEnquiry} />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="*" element={<HomePage onOpenEnquiry={onOpenEnquiry} />} />
              </Routes>
            </motion.main>
          </AnimatePresence>
        </div>
        <Footer />
      </div>
      <FloatingActions />
    </>
  );
};

const AppShell: React.FC = () => {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  const [enquiryModal, setEnquiryModal] = useState<{ open: boolean; subject: string }>({
    open: false,
    subject: '',
  });

  useEffect(() => {
    if (isAdminRoute) return;
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [isAdminRoute]);

  if (isAdminRoute) {
    return (
      <Suspense
        fallback={
          <div className="flex min-h-screen items-center justify-center bg-[#080706] text-xs tracking-widest text-[#D4AF37] uppercase">
            Loading...
          </div>
        }
      >
        <Routes>
          <Route path="/admin/login" element={<AdminLoginPage />} />
          <Route
            path="/admin"
            element={
              <RequireAdmin>{(actor) => <AdminDashboardPage actor={actor} />}</RequireAdmin>
            }
          />
          <Route
            path="/admin/*"
            element={
              <RequireAdmin>{(actor) => <AdminDashboardPage actor={actor} />}</RequireAdmin>
            }
          />
        </Routes>
      </Suspense>
    );
  }

  return (
    <>
      <PublicLayout onOpenEnquiry={(subject) => setEnquiryModal({ open: true, subject })} />
      <EnquiryModal
        isOpen={enquiryModal.open}
        subject={enquiryModal.subject}
        onClose={() => setEnquiryModal({ open: false, subject: '' })}
      />
    </>
  );
};

export function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <AppShell />
    </BrowserRouter>
  );
}

export default App;
