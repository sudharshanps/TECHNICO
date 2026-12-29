import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, FileText, MessageCircle } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useWhatsApp } from '../context/WhatsAppContext';

// All sources are the sharpest authentic blue/white originals extracted from the TECHNICO PDF.
// WebP variants are strictly downscaled from native dimensions (no upscaling).
const HERO_SLIDES = [
  {
    jpg: '/assets/products/physics-lab/physics-instrument-lab-main.jpg',
    webpSrcSet:
      '/assets/hero/physics-lab-hero-640w.webp 640w, /assets/hero/physics-lab-hero-960w.webp 960w, /assets/hero/physics-lab-hero-1376w.webp 1376w',
    width: 1376,
    height: 774,
    caption: 'Physics & Instrumentation Lab Work Tables (Blue/White)',
    meta: 'Catalogue Page 4 · 1376×774 Native · 20 swg Electro-Galvanized Steel',
    to: '/products/physics-electronics-lab',
    linkLabel: 'View Physics & Electronics Lab',
  },
  {
    jpg: '/assets/products/laboratory-furniture/college-layout-blue-01.jpg',
    webpSrcSet:
      '/assets/hero/college-layout-hero-640w.webp 640w, /assets/hero/college-layout-hero-960w.webp 960w, /assets/hero/college-layout-hero-1297w.webp 1297w',
    width: 1297,
    height: 800,
    caption: 'Turnkey Institutional Laboratory 3D Layout',
    meta: 'Catalogue Page 8 · 1297×800 Native · Multi-Bench Modular Planning',
    to: '/products/laboratory-furniture',
    linkLabel: 'View Modular Lab Systems',
  },
  {
    jpg: '/assets/products/industrial-lab/pharma-layout-01.jpg',
    webpSrcSet:
      '/assets/hero/pharma-layout-hero-640w.webp 640w, /assets/hero/pharma-layout-hero-960w.webp 960w, /assets/hero/pharma-layout-hero-1297w.webp 1297w',
    width: 1297,
    height: 797,
    caption: 'Pharmaceutical QC & Research Laboratory Suite',
    meta: 'Catalogue Page 11 · 1297×797 Native · Dedicated Containment & Bench Zones',
    to: '/products/industrial-rd-lab',
    linkLabel: 'View Industrial & R&D Labs',
  },
];

export function Hero() {
  const { homepage } = useStore();
  const { openWhatsApp } = useWhatsApp();
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(id);
  }, []);

  const current = HERO_SLIDES[active];

  return (
    <section className="relative overflow-hidden bg-[#071A31] text-white">
      {/* Authentic sharpest blue/white laboratory photography with responsive WebP + object-cover */}
      <div className="absolute inset-0">
        <AnimatePresence mode="wait">
          <motion.picture
            key={current.jpg}
            initial={{ opacity: 0.25 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0.15 }}
            transition={{ duration: 0.75, ease: 'easeOut' }}
            className="block h-full w-full"
          >
            <source type="image/webp" srcSet={current.webpSrcSet} sizes="100vw" />
            <img
              src={current.jpg}
              alt={current.caption}
              width={current.width}
              height={current.height}
              decoding="async"
              fetchPriority={active === 0 ? 'high' : 'auto'}
              className="h-full w-full object-cover object-center"
            />
          </motion.picture>
        </AnimatePresence>
        {/* Crisp corporate navy-blue architectural scrim */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#051527]/95 via-[#0B2545]/78 to-[#0B2545]/28" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#051527]/88 via-transparent to-[#051527]/25" />
      </div>

      {/* Subtle architectural blueprint grid accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #93C5FD 1px, transparent 1px), linear-gradient(to bottom, #93C5FD 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      {/* Generous bottom clearance keeps controls clear of thumbnails & bottom-right Netlify badge */}
      <div className="container-editorial relative z-10 flex min-h-[580px] flex-col justify-between pb-28 pt-14 sm:min-h-[620px] sm:pb-24 sm:pt-16 lg:min-h-[660px] lg:pb-24 lg:pt-20">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2.5 rounded-full border border-[#60A5FA]/40 bg-[#0B2545]/80 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.15em] text-[#DBEAFE] backdrop-blur-sm sm:text-[11.5px]"
          >
            {/* Sparingly used crimson accent tying in the TECHNICO red wordmark */}
            <span className="h-2 w-2 rounded-full bg-[#C8102E] ring-2 ring-white/25" />
            ISO Certified · Laboratory Infrastructure Specialists
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 text-4xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[62px]"
          >
            {homepage.heroHeadline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg"
          >
            {homepage.heroSubtext}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Link to="/products" className="btn-accent px-6 py-3.5 sm:px-7">
              Explore Our Products
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/contact#enquiry" className="btn-outline-light px-6 py-3.5 sm:px-7">
              <FileText className="h-4 w-4" />
              Request a Quote
            </Link>
            {/* High-contrast accessible button (white on #1D63B8 = 5.88:1 contrast, passes WCAG AA) */}
            <button
              type="button"
              onClick={() => openWhatsApp()}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-[#93C5FD]/50 bg-[#1D63B8] px-6 py-3.5 text-sm font-semibold tracking-wide text-white shadow-subtle transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#134074] hover:border-white active:translate-y-0 sm:px-7"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp Desk</span>
            </button>
          </motion.div>
        </div>

        {/* Bottom slide switcher kept on the left / offset away from bottom-right Netlify badge & left floating controls */}
        <div className="mt-12 flex flex-col items-start gap-4 border-t border-white/15 pt-5 md:flex-row md:items-end md:justify-start md:gap-8 lg:mt-14 lg:pr-52">
          <div className="flex shrink-0 items-center gap-2.5">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.jpg}
                type="button"
                onClick={() => setActive(idx)}
                aria-label={`View slide ${idx + 1}: ${s.caption}`}
                aria-pressed={idx === active}
                className={`group relative h-12 w-[72px] overflow-hidden rounded border transition-all duration-200 sm:w-20 ${
                  idx === active
                    ? 'scale-[1.04] border-white ring-2 ring-[#93C5FD]/70'
                    : 'border-white/30 opacity-75 hover:opacity-100'
                }`}
              >
                <img src={s.jpg} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.25 }}
              className="min-w-0"
            >
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#93C5FD]">
                Authentic Catalogue Photography
              </p>
              <p className="mt-0.5 text-sm font-semibold text-white">{current.caption}</p>
              <p className="text-xs text-white/70">{current.meta}</p>
              <Link
                to={current.to}
                className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-[#93C5FD] transition-colors hover:text-white hover:underline"
              >
                <span>{current.linkLabel}</span>
                <ArrowRight className="h-3 w-3" />
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
