import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, FileText, MessageCircle } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useWhatsApp } from '../context/WhatsAppContext';

const HERO_SLIDES = [
  {
    src: '/assets/products/chemistry-lab/chemistry-lab-blue-white-01.jpg',
    caption: 'Chemistry Central Island Table System (Blue/White)',
    meta: 'Catalogue Page 3 · Modular 20 swg Electro-Galvanized Steel',
  },
  {
    src: '/assets/products/laboratory-furniture/college-layout-blue-01.jpg',
    caption: 'Turnkey Institutional Laboratory 3D Layout',
    meta: 'Catalogue Page 8 · Multi-Bench Modular Planning',
  },
  {
    src: '/assets/products/industrial-lab/pharma-layout-01.jpg',
    caption: 'Pharmaceutical QC & Research Laboratory Suite',
    meta: 'Catalogue Page 11 · Dedicated Containment & Bench Zones',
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

  return (
    <section className="relative overflow-hidden bg-[#071A31] text-white">
      {/* Authentic blue/white laboratory photography with silky Ken Burns zoom */}
      <div className="absolute inset-0">
        <AnimatePresence mode="wait">
          <motion.img
            key={HERO_SLIDES[active].src}
            src={HERO_SLIDES[active].src}
            alt={HERO_SLIDES[active].caption}
            initial={{ opacity: 0.2, scale: 1.01 }}
            animate={{ opacity: 1, scale: 1.08 }}
            exit={{ opacity: 0.1 }}
            transition={{ opacity: { duration: 0.9 }, scale: { duration: 9, ease: 'easeOut' } }}
            className="h-full w-full object-cover object-center"
          />
        </AnimatePresence>
        {/* Crisp corporate navy-blue architectural scrim */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#051527]/96 via-[#0B2545]/82 to-[#0B2545]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#051527]/85 via-transparent to-[#051527]/25" />
      </div>

      {/* Subtle architectural blueprint grid accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #93C5FD 1px, transparent 1px), linear-gradient(to bottom, #93C5FD 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      <div className="container-editorial relative z-10 flex min-h-[600px] flex-col justify-between py-16 sm:min-h-[640px] lg:min-h-[680px] lg:py-20">
        <div className="max-w-2xl pt-4 lg:pt-8">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2.5 rounded-full border border-[#60A5FA]/40 bg-[#0B2545]/75 px-4 py-1.5 text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#93C5FD] backdrop-blur-sm"
          >
            <span className="h-2 w-2 rounded-full bg-[#60A5FA] shadow-[0_0_8px_#60A5FA]" />
            ISO Certified · Laboratory Infrastructure Specialists
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-[64px]"
          >
            {homepage.heroHeadline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg"
          >
            {homepage.heroSubtext}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <Link to="/products" className="btn-accent px-7 py-3.5">
              Explore Our Products
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/contact#enquiry" className="btn-outline-light px-7 py-3.5">
              <FileText className="h-4 w-4" />
              Request a Quote
            </Link>
            <button
              type="button"
              onClick={() => openWhatsApp()}
              className="inline-flex items-center gap-2 px-3 py-2 text-sm font-semibold text-[#93C5FD] transition-colors hover:text-white"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp Desk</span>
            </button>
          </motion.div>
        </div>

        {/* Animated Slide Switcher Bar */}
        <div className="mt-14 flex flex-col justify-between gap-6 border-t border-white/15 pt-6 sm:flex-row sm:items-end">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3 }}
            >
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#60A5FA]">
                Authentic Catalogue Photography
              </p>
              <p className="mt-1 text-sm font-semibold text-white">{HERO_SLIDES[active].caption}</p>
              <p className="text-xs text-white/65">{HERO_SLIDES[active].meta}</p>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center gap-2.5">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.src}
                type="button"
                onClick={() => setActive(idx)}
                aria-label={`View slide ${idx + 1}: ${s.caption}`}
                className={`group relative h-12 w-20 overflow-hidden rounded border transition-all duration-300 ${
                  idx === active
                    ? 'scale-105 border-[#60A5FA] ring-2 ring-[#60A5FA]/45'
                    : 'border-white/25 opacity-65 hover:opacity-100'
                }`}
              >
                <img src={s.src} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
