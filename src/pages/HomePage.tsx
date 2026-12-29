import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  FileSpreadsheet,
  FlaskConical,
  Headphones,
  Layers,
  LayoutGrid,
  MessageCircle,
  Phone,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { Hero } from '../components/Hero';
import { CategorySection } from '../components/CategorySection';
import { ProductCard } from '../components/ProductCard';
import { CatalogueDownload } from '../components/CatalogueDownload';
import { TrustSection } from '../components/TrustSection';
import { Seo } from '../components/Seo';
import { Reveal } from '../components/Reveal';
import { useStore } from '../context/StoreContext';
import { useWhatsApp } from '../context/WhatsAppContext';
import { SITE_CONFIG } from '../config/site';

const SOLUTIONS = [
  {
    title: 'Chemistry Laboratories',
    desc: 'Island tables with reagent racks, built-in PP sinks, fume hoods, and chemical storage.',
    img: '/assets/products/chemistry-lab/chemistry-lab-blue-white-01.jpg',
    to: '/products/chemistry-lab-furniture',
  },
  {
    title: 'Physics & Electronics Labs',
    desc: 'Instrument work tables with full-length or dual 5/15A power modules and CPU shelves.',
    img: '/assets/products/physics-lab/physics-instrument-lab-main.jpg',
    to: '/products/physics-electronics-lab',
  },
  {
    title: 'Biology & Zoology Labs',
    desc: 'Spacious centre tables with specimen display cabinets, built-in sinks, and floor storage.',
    img: '/assets/products/biology-lab/biology-lab-green-sinks.jpg',
    to: '/products/biology-zoology-lab',
  },
  {
    title: 'Microbiology & Biotech Labs',
    desc: 'Modular clean benches paired with LAF cabinets, BSC units, AVTs, and air curtains.',
    img: '/assets/products/microbiology-lab/microbiology-lab-green-main.jpg',
    to: '/products/microbiology-biotech-lab',
  },
  {
    title: 'Industrial Testing Labs',
    desc: '3D-planned U-shape and full-floor QC layouts tailored to analytical instruments.',
    img: '/assets/products/industrial-lab/industrial-layout-u-shape.jpg',
    to: '/products/industrial-rd-lab',
  },
  {
    title: 'R&D Laboratories',
    desc: 'Multi-island modular suites integrating fume hood banks and overhead wall cupboards.',
    img: '/assets/products/industrial-lab/rd-layout-01.jpg',
    to: '/products/industrial-rd-lab',
  },
];

const WHY_ITEMS = [
  {
    icon: Layers,
    title: 'Modular Engineering',
    desc: '20 swg electro-galvanized steel modules with precision folding, epoxy powder coating, and easy re-arrangement.',
  },
  {
    icon: FlaskConical,
    title: 'Laboratory-Focused Range',
    desc: 'Dedicated furniture and containment equipment for Chemistry, Physics, Biology, Microbiology, Pharma, and Industry.',
  },
  {
    icon: LayoutGrid,
    title: '3D Layout Support',
    desc: 'Functional laboratory planning integrating island benches, wall tables, sinks, fume hoods, and storage.',
  },
  {
    icon: ShieldCheck,
    title: 'Standards-Aligned Safety',
    desc: 'Fume hoods built to OSHA, ASHRAE, SEFA & ACGIH guidelines; ISO 5 clean benches; FM-approved safety cabinets.',
  },
  {
    icon: FileSpreadsheet,
    title: 'Transparent Specifications',
    desc: 'Verified catalogue model codes, standard dimensions, and clear material specifications with zero guesswork.',
  },
  {
    icon: Headphones,
    title: 'Direct Enquiry Support',
    desc: 'Responsive quotation and configuration support directly via our Coimbatore branch and WhatsApp business desk.',
  },
];

const INDUSTRIES = [
  {
    name: 'Educational Institutions',
    img: '/assets/products/laboratory-furniture/college-layout-blue-01.jpg',
    desc: 'Durable modular furniture for school, technical, and science laboratories.',
  },
  {
    name: 'Colleges & Universities',
    img: '/assets/products/laboratory-furniture/college-layout-green-02.jpg',
    desc: 'Multi-bench department layouts integrating island tables and fume hood banks.',
  },
  {
    name: 'Research Centres',
    img: '/assets/products/industrial-lab/rd-layout-02.jpg',
    desc: 'Flexible R&D suites built for containment, precision balances, and workflow clarity.',
  },
  {
    name: 'Pharmaceutical Industries',
    img: '/assets/products/industrial-lab/pharma-layout-01.jpg',
    desc: 'Dedicated QA/QC layouts with fume hoods, biosafety cabinets, and clean benches.',
  },
  {
    name: 'Food Processing Industries',
    img: '/assets/products/industrial-lab/food-beverage-layout-01.jpg',
    desc: 'Hygienic testing benches for Food, Beverage, Mineral Water, and Spices QA labs.',
  },
  {
    name: 'Chemical & Testing Labs',
    img: '/assets/products/fume-hoods/fume-hood-row-beige.jpg',
    desc: 'Corrosive-resistant FRP fume hoods, PP sinks, and FM-approved safety storage.',
  },
];

export function HomePage() {
  const { products, categories, homepage } = useStore();
  const { openWhatsApp } = useWhatsApp();
  const featuredProducts = products.filter((p) => p.featured).slice(0, 6);

  return (
    <div>
      <Seo
        title="TECHNICO LABORATORY PRODUCTS — Engineering Better Laboratories"
        description="Comprehensive laboratory furniture and equipment solutions designed for modern research, education, pharmaceutical, and industrial environments."
        path="/"
      />
      {/* 1. Cinematic Hero */}
      <Hero />

      {/* 2. Key Specification Strip */}
      <section className="border-b border-[#DCE5F0] bg-white">
        <div className="container-editorial grid grid-cols-2 divide-x divide-[#DCE5F0] lg:grid-cols-4">
          {[
            { label: 'Core Construction', value: '20 swg Electro-Galvanized Steel' },
            { label: 'Standard Work Tops', value: '17 mm ± 2 mm Black Granite' },
            { label: 'Cleanliness Rating', value: 'Class 100 / ISO 5 (LAF & BSC)' },
            { label: 'Coimbatore Branch', value: SITE_CONFIG.branch.landline },
          ].map((item) => (
            <div key={item.label} className="px-4 py-6 sm:px-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#1D63B8]">
                {item.label}
              </p>
              <p className="mt-1 text-sm font-bold text-[#0F1D2E] sm:text-[15px]">{item.value}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Company Introduction */}
      <section className="bg-white py-20 lg:py-24">
        <div className="container-editorial grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <span className="section-eyebrow">About TECHNICO</span>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[#0F1D2E] sm:text-4xl">
              {homepage.introHeadline}
            </h2>
            <p className="mt-5 text-[15.5px] leading-relaxed text-[#52657A]">{homepage.introBody}</p>
            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {[
                'Epoxy Powder Coated Modules',
                'Continuous & Knee-Hole Options',
                'PP Sinks & Swan Neck Fittings',
                'Imported Safety & Containment Range',
              ].map((feat) => (
                <div key={feat} className="flex items-center gap-2.5 text-sm font-semibold text-[#0F1D2E]">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1D63B8]" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/about" className="btn-primary">
                More About TECHNICO
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/catalogues" className="btn-outline">
                Download Catalogue
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-12 overflow-hidden rounded-xl border border-[#DCE5F0] bg-[#F4F7FB] shadow-card">
                <img
                  src="/assets/products/laboratory-furniture/college-layout-blue-01.jpg"
                  alt="TECHNICO blue modular college laboratory 3D layout"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
              <div className="col-span-6 overflow-hidden rounded-xl border border-[#DCE5F0] bg-white p-2 shadow-subtle">
                <img
                  src="/assets/products/storage-cabinets/vsc-vertical-cabinet-open.jpg"
                  alt="TECHNICO Vertical Storage Cabinet TLP-VSC"
                  className="aspect-[4/3] w-full object-contain"
                />
              </div>
              <div className="col-span-6 overflow-hidden rounded-xl border border-[#DCE5F0] bg-white p-2 shadow-subtle">
                <img
                  src="/assets/products/anti-vibration-tables/avt-granite-standard.jpg"
                  alt="TECHNICO Anti-Vibration Table TLP-AVT"
                  className="aspect-[4/3] w-full object-contain"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. Featured Product Categories */}
      <div className="bg-[#F4F7FB]">
        <CategorySection categories={categories} />
      </div>

      {/* 5. Featured Products */}
      <section className="border-y border-[#DCE5F0] bg-white py-20 lg:py-24">
        <div className="container-editorial">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="section-eyebrow">Featured Catalogue Items</span>
              <h2 className="mt-3 text-3xl font-extrabold text-[#0F1D2E] sm:text-4xl">
                Signature Laboratory Systems
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#52657A]">
                Explore flagship modular furniture, fume hoods, clean benches, safety cabinets, and
                isolation tables with verified specifications.
              </p>
            </div>
            <Link to="/products" className="btn-outline shrink-0">
              View All Products
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product, idx) => (
              <Reveal key={product.id} delay={(idx % 3) * 0.06}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Laboratory Solutions Showcase */}
      <section className="bg-[#071A31] py-20 text-white lg:py-24">
        <div className="container-editorial">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#93C5FD]">
                <span className="inline-block h-[2px] w-6 bg-[#93C5FD]" />
                Complete Environments
              </span>
              <h2 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">
                Laboratory Solutions by Discipline
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-white/75">
                Purpose-configured environments integrating work benches, utilities, exhaust hoods,
                and compliant storage.
              </p>
            </div>
            <Link to="/solutions" className="btn-outline-light shrink-0">
              Explore All Solutions
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SOLUTIONS.map((sol, idx) => (
              <Reveal key={sol.title} delay={(idx % 3) * 0.06}>
                <Link
                  to={sol.to}
                  className="group relative block aspect-[4/3] overflow-hidden rounded-xl border border-white/15 bg-[#0B2545]"
                >
                  <img
                    src={sol.img}
                    alt={sol.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#051527]/95 via-[#051527]/45 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <h3 className="text-xl font-bold text-white">{sol.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-white/80">{sol.desc}</p>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#93C5FD]">
                      View Systems <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Why TECHNICO */}
      <section className="bg-white py-20 lg:py-24">
        <div className="container-editorial">
          <div className="mx-auto max-w-2xl text-center">
            <span className="section-eyebrow">Engineering Capabilities</span>
            <h2 className="mt-3 text-3xl font-extrabold text-[#0F1D2E] sm:text-4xl">
              Why Choose TECHNICO
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#52657A]">
              Practical engineering, verified catalogue specifications, and modular construction
              built for long-term laboratory performance.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_ITEMS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={(idx % 3) * 0.05}>
                  <div className="h-full rounded-xl border border-[#DCE5F0] bg-[#F4F7FB] p-7 transition-colors hover:border-[#1D63B8]/35 hover:bg-white hover:shadow-subtle">
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#0B2545] text-[#93C5FD]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 text-lg font-bold text-[#0F1D2E]">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#52657A]">{item.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. Industries We Serve */}
      <section className="border-t border-[#DCE5F0] bg-[#F4F7FB] py-20 lg:py-24">
        <div className="container-editorial">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="section-eyebrow">Sectors & Applications</span>
              <h2 className="mt-3 text-3xl font-extrabold text-[#0F1D2E] sm:text-4xl">
                Industries We Serve
              </h2>
            </div>
            <Link to="/industries" className="btn-outline shrink-0">
              <Building2 className="h-4 w-4" />
              All Industries
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES.map((ind, idx) => (
              <Reveal key={ind.name} delay={(idx % 3) * 0.05}>
                <div className="card-industrial flex h-full flex-col">
                  <div className="aspect-[16/10] overflow-hidden border-b border-[#DCE5F0] bg-white">
                    <img
                      src={ind.img}
                      alt={ind.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="text-base font-bold text-[#0F1D2E]">{ind.name}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#52657A]">{ind.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Trust & Credentials (hidden in production until real details supplied) */}
      <TrustSection />

      {/* 10. Catalogue Download */}
      <section className="border-t border-[#DCE5F0] bg-white py-20">
        <div className="container-editorial">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="section-eyebrow">Technical Documentation</span>
              <h2 className="mt-3 text-3xl font-extrabold text-[#0F1D2E]">
                Download the Official Catalogue
              </h2>
            </div>
            <Link to="/catalogues" className="text-sm font-bold text-[#1D63B8] hover:underline">
              View All Downloads →
            </Link>
          </div>
          <CatalogueDownload compact />
        </div>
      </section>

      {/* 10. Premium Contact CTA */}
      <section className="bg-[#0B2545] py-20 text-white">
        <div className="container-editorial">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#93C5FD]">
                <Wrench className="h-4 w-4" />
                Project Consultation
              </span>
              <h2 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">
                {homepage.ctaHeadline}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-white/80">
                {homepage.ctaSubtext}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/contact" className="btn-accent px-7 py-3.5">
                <Phone className="h-4 w-4" />
                Talk to Our Team
              </Link>
              <Link to="/contact#enquiry" className="btn-outline-light px-7 py-3.5">
                Request a Quote
              </Link>
                <button
                  type="button"
                  onClick={() => openWhatsApp()}
                  className="inline-flex items-center gap-2 rounded-md bg-[#1D63B8] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#134074]"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Us
                </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
