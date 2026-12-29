import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Seo } from '../components/Seo';
import { Reveal } from '../components/Reveal';

const LAB_SOLUTIONS = [
  {
    title: 'Chemistry Laboratories',
    subtitle: 'Colleges, Universities, R&D & Industrial Labs',
    desc: 'Central island tables with overhead reagent racks and built-in black polypropylene sinks, surrounded by wall side tables, L/U-shape layouts, and corner tables.',
    arrangements: [
      'Wall cupboards at overhead points around the lab',
      'Vertical chemical storage cabinets (TLP-VSC) with locks',
      'Fume hoods for heating and corrosive reactions',
      'Anti-vibration tables for analytical balances & microscopes',
      'Revolving lab stools and canopy hoods for AAS / ICP',
    ],
    img: '/assets/products/chemistry-lab/chemistry-lab-green-island-main.jpg',
    secondary: '/assets/products/chemistry-lab/chemistry-lab-blue-black-02.jpg',
    to: '/products/chemistry-lab-furniture',
  },
  {
    title: 'Physics / Instrumentation / Electronics Labs',
    subtitle: 'Dedicated Power Distribution & Computer Integration',
    desc: 'Specialized instrument work tables built for testing and experimental procedures with configurable power modules, CPU support shelves, and granite work tops.',
    arrangements: [
      'Option A: Full-length power module along rear of table',
      'Option B: Individual module with 2 nos. 5 / 15A points & switches',
      'Option C: Power points fitted under the work top in lieu of drawers',
      'Computer tables with CPU support shelf & keyboard provision',
    ],
    img: '/assets/products/physics-lab/physics-instrument-lab-main.jpg',
    secondary: '/assets/products/physics-lab/physics-lab-blue-classroom.jpg',
    to: '/products/physics-electronics-lab',
  },
  {
    title: 'Biology / Botany / Zoology Labs',
    subtitle: 'Specimen Storage & Microscopy Work Surfaces',
    desc: 'Expansive centre work tables with specimen storage, display cabinets, optional built-in utility sinks, and sliding-glass wall or table-top display units.',
    arrangements: [
      'Specimen display cabinets with sliding glass doors',
      'Overhead wall cupboards for glassware and models',
      'Lockable floor cupboards for safe sample storage',
      'Ergonomic revolving laboratory stools',
    ],
    img: '/assets/products/biology-lab/biology-lab-main.jpg',
    secondary: '/assets/products/biology-lab/biology-lab-green-sinks.jpg',
    to: '/products/biology-zoology-lab',
  },
  {
    title: 'Microbiology / Biotechnology / Biochemistry Labs',
    subtitle: 'Containment & Clean-Area Integration',
    desc: 'In high demand across colleges, technical & medical institutes, diagnostic labs, water treatment plants, food industries, and spices boards.',
    arrangements: [
      'Wall cupboards and lockable vertical chemical storage',
      'Laminar Air Flow & Biological Safety Cabinets (ISO 5)',
      'Anti-vibration tables for balances & microscopy',
      'Canopy hoods & door-mounted clean-area air curtains',
    ],
    img: '/assets/products/microbiology-lab/microbiology-lab-green-main.jpg',
    secondary: '/assets/products/microbiology-lab/microbiology-lab-blue-reagent.jpg',
    to: '/products/microbiology-biotech-lab',
  },
  {
    title: 'Industrial Testing & QC Laboratories',
    subtitle: 'Custom 3D Layouts for Manufacturing Plants',
    desc: 'Tailored testing laboratory layouts engineered for Food & Beverage, Cement, Paper, Fertilizer, Petrochemicals, Sugar, Automobile, Steel, Foundry, RO & Effluent Treatment Plants.',
    arrangements: [
      'U-shape, L-shape & multi-island 3D floor planning',
      'Equipment-matched benches and utility routing',
      'Dedicated fume hood extraction zones',
      'Safety storage cabinets for flammables & corrosives',
    ],
    img: '/assets/products/industrial-lab/industrial-layout-full-floor.jpg',
    secondary: '/assets/products/industrial-lab/industrial-layout-u-shape.jpg',
    to: '/products/industrial-rd-lab',
  },
  {
    title: 'Research & Development (R&D) Suites',
    subtitle: 'Scalable Multi-Island Modular Infrastructure',
    desc: 'Integrated modular laboratories combining fume hoods, dry instrument benches, wet chemistry islands, and overhead wall storage built for evolving research needs.',
    arrangements: [
      'Flexible modular construction allowing re-arrangement',
      'Multi-island wet & dry zone separation',
      'Anti-vibration balance tables & fume hood banks',
    ],
    img: '/assets/products/industrial-lab/rd-layout-01.jpg',
    secondary: '/assets/products/industrial-lab/rd-layout-02.jpg',
    to: '/products/industrial-rd-lab',
  },
];

export function SolutionsPage() {
  return (
    <div className="bg-[#F4F7FB] pb-20">
      <Seo
        title="Laboratory Solutions — TECHNICO LABORATORY PRODUCTS"
        description="Complete laboratory environments for Chemistry, Physics, Electronics, Biology, Microbiology, Biotechnology, Industrial Testing, QC, and R&D laboratories."
        path="/solutions"
      />
      <section className="bg-[#0B2545] py-14 text-white lg:py-20">
        <div className="container-editorial">
          <Breadcrumbs items={[{ label: 'Laboratory Solutions' }]} light />
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#93C5FD]">
            Turnkey Environments
          </span>
          <h1 className="mt-2 text-3xl font-extrabold text-white sm:text-5xl">
            Complete Laboratory Solutions
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80">
            Explore how TECHNICO modular benches, containment hoods, storage systems, and utility
            accessories come together across six core laboratory disciplines.
          </p>
        </div>
      </section>

      <div className="container-editorial mt-14 space-y-12">
        {LAB_SOLUTIONS.map((sol, idx) => (
          <Reveal key={sol.title}>
            <div className="overflow-hidden rounded-xl border border-[#DCE5F0] bg-white shadow-subtle">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className={`grid grid-cols-12 gap-3 bg-[#EEF4FA] p-4 lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className="col-span-12 overflow-hidden rounded-lg border border-[#B0CAE7] bg-white">
                    <img src={sol.img} alt={sol.title} className="aspect-[16/10] w-full object-cover" />
                  </div>
                  <div className="col-span-12 overflow-hidden rounded-lg border border-[#B0CAE7] bg-white">
                    <img src={sol.secondary} alt={`${sol.title} layout`} className="aspect-[21/9] w-full object-cover" />
                  </div>
                </div>
                <div className={`flex flex-col justify-center p-7 lg:col-span-6 lg:p-10 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#1D63B8]">
                    {sol.subtitle}
                  </p>
                  <h2 className="mt-2 text-2xl font-extrabold text-[#0F1D2E] sm:text-3xl">
                    {sol.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#52657A]">{sol.desc}</p>
                  <ul className="mt-5 space-y-2">
                    {sol.arrangements.map((arr) => (
                      <li key={arr} className="flex items-start gap-2.5 text-sm text-[#0F1D2E]">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1D63B8]" />
                        <span>{arr}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <Link to={sol.to} className="btn-primary px-5 py-2.5 text-xs">
                      Explore Products <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link to={`/contact?category=${encodeURIComponent(sol.title)}#enquiry`} className="btn-outline px-5 py-2.5 text-xs">
                      Request Layout Quote
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
