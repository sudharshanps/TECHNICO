import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronDown, Menu, Phone, Search, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { useStore } from '../context/StoreContext';
import { SearchModal } from './SearchModal';

export function Navbar() {
  const { categories } = useStore();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
  }, [location.pathname]);

  const isProductsActive =
    location.pathname.startsWith('/products') || location.pathname.startsWith('/product/');

  const navItems = [
    { label: 'Home', to: '/', end: true },
    { label: 'About Us', to: '/about' },
    { label: 'Products', to: '/products', isMega: true },
    { label: 'Solutions', to: '/solutions' },
    { label: 'Industries', to: '/industries' },
    { label: 'Downloads', to: '/catalogues' },
    { label: 'Contact', to: '/contact' },
  ];

  const coreCategories = categories.filter((c) => !c.isImported);
  const importedCategories = categories.filter((c) => c.isImported);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'border-b border-[#DCE5F0] bg-white/95 shadow-subtle backdrop-blur-md'
            : 'border-b border-[#DCE5F0]/80 bg-white'
        }`}
        onMouseLeave={() => setMegaOpen(false)}
      >
        {/* Crisp Navy Top Utility Strip */}
        <div className="hidden bg-[#0B2545] text-white lg:block">
          <div className="container-editorial flex h-8 items-center justify-between text-[11.5px]">
            <div className="flex items-center gap-4 text-white/85">
              <span>{SITE_CONFIG.branch.address}</span>
              <span className="h-3 w-px bg-white/25" />
              <span className="font-semibold text-[#93C5FD]">ISO Certified Company</span>
            </div>
            <div className="flex items-center gap-4">
              <a
                href={SITE_CONFIG.branch.landlineHref}
                className="inline-flex items-center gap-1.5 text-white/90 transition-colors hover:text-[#93C5FD]"
              >
                <Phone className="h-3 w-3" />
                <span>{SITE_CONFIG.branch.landline}</span>
              </a>
              <span className="h-3 w-px bg-white/25" />
              <Link to="/admin" className="text-white/80 transition-colors hover:text-white">
                Admin Portal
              </Link>
            </div>
          </div>
        </div>

        {/* Main White Navigation Bar with Red TECHNICO Wordmark */}
        <div className="container-editorial flex h-[74px] items-center justify-between gap-4">
          <Link
            to="/"
            className="flex shrink-0 items-center transition-opacity hover:opacity-90"
            aria-label="TECHNICO LABORATORY PRODUCTS Home"
          >
            <img
              src={SITE_CONFIG.logoPath}
              alt="TECHNICO LABORATORY PRODUCTS"
              className="h-6 w-auto max-w-[215px] object-contain sm:h-7 sm:max-w-[270px] xl:h-8 xl:max-w-[300px]"
            />
          </Link>

          <nav className="hidden items-center gap-5 xl:gap-6 lg:flex" aria-label="Primary Navigation">
            {navItems.map((item) => {
              if (item.isMega) {
                return (
                  <div key={item.to} className="relative" onMouseEnter={() => setMegaOpen(true)}>
                    <Link
                      to={item.to}
                      className={`relative inline-flex items-center gap-1 py-6 text-[13.5px] font-semibold tracking-wide transition-colors ${
                        isProductsActive ? 'text-[#1D63B8]' : 'text-[#0F1D2E] hover:text-[#1D63B8]'
                      }`}
                      aria-expanded={megaOpen}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          megaOpen ? 'rotate-180' : ''
                        }`}
                      />
                      {isProductsActive && (
                        <motion.span
                          layoutId="nav-active-underline"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          className="absolute inset-x-0 bottom-[18px] h-[2px] rounded-full bg-[#1D63B8]"
                        />
                      )}
                    </Link>
                  </div>
                );
              }
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `relative py-6 text-[13.5px] font-semibold tracking-wide transition-colors ${
                      isActive ? 'text-[#1D63B8]' : 'text-[#0F1D2E] hover:text-[#1D63B8]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{item.label}</span>
                      {isActive && (
                        <motion.span
                          layoutId="nav-active-underline"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          className="absolute inset-x-0 bottom-[18px] h-[2px] rounded-full bg-[#1D63B8]"
                        />
                      )}
                    </>
                  )}
                </NavLink>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search products"
              className="flex h-10 w-10 items-center justify-center rounded-md border border-[#DCE5F0] bg-[#F4F7FB] text-[#0B2545] transition-all hover:border-[#1D63B8] hover:bg-[#EEF4FA] hover:text-[#1D63B8]"
            >
              <Search className="h-4 w-4" />
            </button>
            <Link
              to="/contact#enquiry"
              className="hidden items-center justify-center rounded-md bg-[#0B2545] px-4 py-2.5 text-[13px] font-semibold text-white shadow-subtle transition-all hover:-translate-y-0.5 hover:bg-[#1D63B8] sm:inline-flex"
            >
              Request a Quote
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="flex h-10 w-10 items-center justify-center rounded-md border border-[#DCE5F0] text-[#0B2545] lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Desktop Products Mega Menu */}
        <AnimatePresence>
          {megaOpen && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 top-full hidden border-t border-[#DCE5F0] bg-white shadow-elevated lg:block"
            >
              <div className="container-editorial py-7">
                <div className="grid grid-cols-12 gap-8">
                  <div className="col-span-9">
                    <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.16em] text-[#1D63B8]">
                      TECHNICO Product Range
                    </p>
                    <div className="grid grid-cols-3 gap-x-6 gap-y-1.5">
                      {coreCategories.map((cat) => (
                        <Link
                          key={cat.id}
                          to={`/products/${cat.slug}`}
                          className="group flex items-center justify-between rounded-md px-2.5 py-2 text-[13px] font-medium text-[#0F1D2E] transition-colors hover:bg-[#EEF4FA] hover:text-[#0B2545]"
                        >
                          <span className="truncate">{cat.name}</span>
                          <ArrowRight className="h-3.5 w-3.5 shrink-0 -translate-x-1 text-[#1D63B8] opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                        </Link>
                      ))}
                    </div>
                  </div>
                  <div className="col-span-3 flex flex-col justify-between border-l border-[#DCE5F0] pl-6">
                    <div>
                      <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.16em] text-[#1D63B8]">
                        Imported Equipment
                      </p>
                      <div className="space-y-1.5">
                        {importedCategories.map((cat) => (
                          <Link
                            key={cat.id}
                            to={`/products/${cat.slug}`}
                            className="block rounded-md px-2.5 py-2 text-[13px] font-semibold text-[#0B2545] transition-colors hover:bg-[#EEF4FA]"
                          >
                            {cat.name}
                          </Link>
                        ))}
                      </div>
                      <div className="mt-5 rounded-lg border border-[#DCE5F0] bg-[#F4F7FB] p-3.5">
                        <p className="text-xs font-bold text-[#0B2545]">Need the complete PDF?</p>
                        <p className="mt-1 text-[11.5px] text-[#52657A]">
                          Download the original 28-page TECHNICO catalogue with dimensions &amp; specs.
                        </p>
                        <Link
                          to="/catalogues"
                          className="mt-2.5 inline-flex items-center gap-1 text-xs font-bold text-[#1D63B8] hover:underline"
                        >
                          Go to Downloads <ArrowRight className="h-3 w-3" />
                        </Link>
                      </div>
                    </div>
                    <Link
                      to="/products"
                      className="mt-4 inline-flex items-center justify-center gap-2 rounded-md bg-[#0B2545] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1D63B8]"
                    >
                      View All Categories <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22 }}
              className="max-h-[calc(100vh-74px)] overflow-y-auto border-t border-[#DCE5F0] bg-white lg:hidden"
            >
              <div className="space-y-1 px-5 py-4">
                <Link to="/" className="block rounded-md px-3 py-2.5 text-sm font-semibold text-[#0F1D2E] hover:bg-[#EEF4FA]">
                  Home
                </Link>
                <Link to="/about" className="block rounded-md px-3 py-2.5 text-sm font-semibold text-[#0F1D2E] hover:bg-[#EEF4FA]">
                  About Us
                </Link>
                <div>
                  <button
                    type="button"
                    onClick={() => setMobileProductsOpen((v) => !v)}
                    className="flex w-full items-center justify-between rounded-md px-3 py-2.5 text-sm font-semibold text-[#0F1D2E] hover:bg-[#EEF4FA]"
                  >
                    <span>Products</span>
                    <ChevronDown className={`h-4 w-4 transition-transform ${mobileProductsOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {mobileProductsOpen && (
                    <div className="ml-3 mt-1 space-y-0.5 border-l-2 border-[#1D63B8] pl-3">
                      <Link to="/products" className="block rounded px-2 py-2 text-xs font-bold text-[#1D63B8]">
                        All Products Catalogue
                      </Link>
                      {categories.map((cat) => (
                        <Link
                          key={cat.id}
                          to={`/products/${cat.slug}`}
                          className="block rounded px-2 py-1.5 text-xs font-medium text-[#0F1D2E] hover:bg-[#EEF4FA]"
                        >
                          {cat.shortName}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
                <Link to="/solutions" className="block rounded-md px-3 py-2.5 text-sm font-semibold text-[#0F1D2E] hover:bg-[#EEF4FA]">
                  Laboratory Solutions
                </Link>
                <Link to="/industries" className="block rounded-md px-3 py-2.5 text-sm font-semibold text-[#0F1D2E] hover:bg-[#EEF4FA]">
                  Industries
                </Link>
                <Link to="/catalogues" className="block rounded-md px-3 py-2.5 text-sm font-semibold text-[#0F1D2E] hover:bg-[#EEF4FA]">
                  Downloads
                </Link>
                <Link to="/contact" className="block rounded-md px-3 py-2.5 text-sm font-semibold text-[#0F1D2E] hover:bg-[#EEF4FA]">
                  Contact
                </Link>
                <Link to="/admin" className="block rounded-md px-3 py-2.5 text-sm font-medium text-[#52657A] hover:bg-[#EEF4FA]">
                  Admin Portal
                </Link>
                <div className="pt-3">
                  <Link to="/contact#enquiry" className="btn-primary w-full">
                    Request a Quote
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <div className="h-[74px] lg:h-[106px]" />
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
