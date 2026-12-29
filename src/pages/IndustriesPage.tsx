import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Seo } from '../components/Seo';
import { Reveal } from '../components/Reveal';

const SECTORS = [
  {
    title: 'Educational Institutions',
    desc: 'Modular chemistry, physics, and biology work tables configured for student practical sessions, easy maintenance, and durable daily use.',
    img: '/assets/products/physics-lab/physics-lab-blue-row.jpg',
    link: '/products/physics-electronics-lab',
  },
  {
    title: 'Colleges and Universities',
    desc: 'Complete multi-bench department layouts integrating island tables, reagent racks, overhead wall cupboards, and ducted fume hood banks.',
    img: '/assets/products/laboratory-furniture/college-layout-green-02.jpg',
    link: '/products/laboratory-furniture',
  },
  {
    title: 'Research & Development Laboratories',
    desc: 'Flexible wet and dry zones incorporating anti-vibration balance tables, laminar air flow units, biosafety cabinets, and re-arrangeable benches.',
    img: '/assets/products/industrial-lab/rd-layout-01.jpg',
    link: '/products/industrial-rd-lab',
  },
  {
    title: 'Pharmaceutical Industries',
    desc: 'Dedicated QA/QC suites separating analytical instrumentation, sample preparation, fume hoods, and FM-approved safety storage.',
    img: '/assets/products/industrial-lab/pharma-layout-01.jpg',
    link: '/products/biosafety-cabinets',
  },
  {
    title: 'Food & Beverage Industries',
    desc: 'Clean modular benches supporting testing in food processing, beverages, mineral water plants, RO plants, and spices boards.',
    img: '/assets/products/industrial-lab/food-beverage-layout-02.jpg',
    link: '/products/microbiology-biotech-lab',
  },
  {
    title: 'Chemical Industries',
    desc: 'FRP-lined fume hoods, chemical-resistant polypropylene sinks, vertical bottle cabinets (VSC), and flammable/corrosive FM-approved storage.',
    img: '/assets/products/fume-hoods/fume-hood-row-green.jpg',
    link: '/products/fume-hoods',
  },
  {
    title: 'Testing Laboratories',
    desc: 'Tailored bench layouts for diagnostic centres, effluent treatment plants, cement, paper, fertilizer, and third-party testing facilities.',
    img: '/assets/products/industrial-lab/industrial-layout-full-floor.jpg',
    link: '/products/industrial-rd-lab',
  },
  {
    title: 'Industrial Quality Control Laboratories',
    desc: 'Purpose-built QC rooms supporting automobile, steel, foundry, sugar, petrochemical, distillery, and refinery testing operations.',
    img: '/assets/products/industrial-lab/industrial-layout-u-shape.jpg',
    link: '/products/industrial-rd-lab',
  },
];

export function IndustriesPage() {
  return (
    <div className="bg-[#F4F7FB] pb-20">
      <Seo
        title="Industries We Serve — TECHNICO LABORATORY PRODUCTS"
        description="Laboratory furniture and equipment applications across education, colleges, universities, R&D, pharmaceuticals, food and beverage, chemical, testing, and QC laboratories."
        path="/industries"
      />
      <section className="bg-[#0B2545] py-14 text-white lg:py-20">
        <div className="container-editorial">
          <Breadcrumbs items={[{ label: 'Industries Served' }]} light />
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#93C5FD]">
            Sectors & Applications
          </p>
          <h1 className="mt-2 text-3xl font-extrabold text-white sm:text-5xl">
            Industries We Serve
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80">
            Source-supported laboratory furniture and equipment applications across education,
            research, pharmaceuticals, food processing, chemicals, and industrial quality control.
          </p>
        </div>
      </section>

      <div className="container-editorial mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {SECTORS.map((sec, idx) => (
          <Reveal key={sec.title} delay={(idx % 4) * 0.05}>
            <div className="card-industrial flex h-full flex-col">
              <div className="aspect-[4/3] overflow-hidden border-b border-[#DCE5F0] bg-white">
                <img src={sec.img} alt={sec.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 hover:scale-105" />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h2 className="text-[17px] font-bold text-[#0F1D2E]">{sec.title}</h2>
                <p className="mt-2 flex-1 text-xs leading-relaxed text-[#52657A]">{sec.desc}</p>
                <Link
                  to={sec.link}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#1D63B8] hover:underline"
                >
                  Relevant Systems <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
