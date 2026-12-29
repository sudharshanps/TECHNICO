import { BrowserRouter, Link, Outlet, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { StoreProvider } from './context/StoreContext';
import { WhatsAppProvider } from './context/WhatsAppContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { WhatsAppWidget } from './components/WhatsAppWidget';
import { ScrollToTop } from './components/ScrollToTop';
import { ScrollProgress } from './components/ScrollProgress';
import { BackToTop } from './components/BackToTop';
import { PageTransition } from './components/PageTransition';
import { Seo } from './components/Seo';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ProductsPage } from './pages/ProductsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { SolutionsPage } from './pages/SolutionsPage';
import { IndustriesPage } from './pages/IndustriesPage';
import { CataloguesPage } from './pages/CataloguesPage';
import { ContactPage } from './pages/ContactPage';
import { AdminPage } from './pages/AdminPage';

function PublicLayout() {
  const location = useLocation();
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollProgress />
      <Navbar />
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <PageTransition key={location.pathname}>
            <Outlet />
          </PageTransition>
        </AnimatePresence>
      </main>
      <Footer />
      <BackToTop />
      <WhatsAppWidget />
    </div>
  );
}

function NotFoundPage() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-6 py-24 text-center">
      <Seo title="Page Not Found — TECHNICO LABORATORY PRODUCTS" description="The requested page could not be found." path="/404" noIndex />
      <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#1D63B8]">404</p>
      <h1 className="mt-2 text-3xl font-extrabold text-[#0F1D2E]">Page Not Found</h1>
      <p className="mt-2 text-sm text-[#52657A]">
        The requested page could not be found. Use the navigation above or return home.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link to="/" className="btn-primary">
          Return to Homepage
        </Link>
        <Link to="/products" className="btn-outline">
          Browse Catalogue
        </Link>
      </div>
    </div>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <StoreProvider>
        <WhatsAppProvider>
          <BrowserRouter>
            <ScrollToTop />
            <Routes>
              <Route element={<PublicLayout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/products" element={<ProductsPage />} />
                <Route path="/products/:categorySlug" element={<ProductsPage />} />
                <Route path="/product/:productSlug" element={<ProductDetailPage />} />
                <Route path="/solutions" element={<SolutionsPage />} />
                <Route path="/industries" element={<IndustriesPage />} />
                <Route path="/catalogues" element={<CataloguesPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Route>
              <Route path="/admin" element={<AdminPage />} />
            </Routes>
          </BrowserRouter>
        </WhatsAppProvider>
      </StoreProvider>
    </MotionConfig>
  );
}

export default App;
