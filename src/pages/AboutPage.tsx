import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Download, Info, ShieldCheck } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Seo } from '../components/Seo';
import { Reveal } from '../components/Reveal';
import { SITE_CONFIG } from '../config/site';

const SALIENT_FEATURES = [
  'Modular Type for easy installation, dismantling, and re-arrangement',
  'Continuous or Alternative Module with Knee Hole & Foot Rest as required',
  'Electro Galvanized Steel Modules (20 swg) with Epoxy Powder Coating',
  'High Quality Black Granite Work Tops (17 mm ± 2 mm) with semi-rounded edges',
  'Imported Epoxy Resin Work Tops (available for bulk large quantity orders)',
  'Telescopic Channels for drawers ensuring smooth operation',
  'High Quality SS Hinges (120° opening) with rubber studs for noise dampening',
  'Black Moulded Polypropylene (PP) Sinks for chemical wash resistance',
  'High Swan Neck Taps for clear washing workspace',
  'S.S. Curved Handles & individual branded locks for drawers and shutters',
  'Base Skirting, Plastic Anti-Rust Caps & Level Jacks for uneven floors',
];

export function AboutPage() {
  return (
    <div className="bg-[#F4F7FB]">
      <Seo
        title="About Us — TECHNICO LABORATORY PRODUCTS"
        description="Modular electro-galvanized steel laboratory furniture construction, salient features, and Coimbatore branch details from the official TECHNICO catalogue."
        path="/about"
      />
      {/* Page Hero */}
      <section className="bg-[#0B2545] py-14 text-white lg:py-20">
        <div className="container-editorial">
          <Breadcrumbs items={[{ label: 'About Us' }]} light />
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#93C5FD]">
                <ShieldCheck className="h-4 w-4" />
                ISO Certified Company
              </span>
              <h1 className="mt-3 text-3xl font-extrabold text-white sm:text-5xl">
                About TECHNICO
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80">
                TECHNICO delivers modular laboratory furniture systems, containment equipment,
                safety storage cabinets, and laboratory infrastructure solutions for educational
                institutions, research centres, pharmaceuticals, food processing, and industrial
                testing laboratories.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-xl border border-white/15 bg-white/5 p-2">
                <img
                  src="/assets/products/chemistry-lab/chemistry-lab-blue-white-01.jpg"
                  alt="TECHNICO modular laboratory furniture installation"
                  className="aspect-[16/10] w-full rounded-lg object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Construction & Quality Specifications */}
      <section className="bg-white py-16 lg:py-20">
        <div className="container-editorial">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <span className="section-eyebrow">Engineering Standards</span>
              <h2 className="mt-3 text-3xl font-extrabold text-[#0F1D2E]">
                Modular Furniture Construction
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#52657A]">
                All TECHNICO work tables and island tables are constructed from high-grade electro
                galvanized sheet steel (20 swg) finished with epoxy powder coating. Sheets are
                precision-cut, formed using multiple folding techniques, and welded together to
                deliver robust load-bearing strength across every module.
              </p>
              <p className="mt-3 text-[15px] leading-relaxed text-[#52657A]">
                Modules include base skirting for a clean finish, plastic caps on legs to prevent
                rusting from floor splashes, and levelling jacks to align work tops accurately on
                uneven laboratory floors.
              </p>
              <div className="mt-6 overflow-hidden rounded-xl border border-[#DCE5F0]">
                <img
                  src="/assets/products/wall-side-tables/wall-side-table-blue-long.jpg"
                  alt="TECHNICO electro-galvanized steel wall side tables"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6">
              <div className="rounded-xl border border-[#DCE5F0] bg-[#F4F7FB] p-7">
                <h3 className="text-xl font-bold text-[#0B2545]">Salient Features (Catalogue p.1)</h3>
                <ul className="mt-5 space-y-3">
                  {SALIENT_FEATURES.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm text-[#0F1D2E]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1D63B8]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Capabilities & Placeholders for Unverified Corporate Facts */}
      <section className="py-16 lg:py-20">
        <div className="container-editorial">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                title: 'Company History',
                body: '[Company founding year, milestones, and corporate history to be updated by TECHNICO management — we do not publish unverified claims.]',
                placeholder: true,
              },
              {
                title: 'Mission & Vision',
                body: '[Official corporate mission and vision statements to be supplied by TECHNICO management.]',
                placeholder: true,
              },
              {
                title: 'Coimbatore Branch',
                body: `${SITE_CONFIG.branch.address}. Telephone: ${SITE_CONFIG.branch.landline}. Hours: ${SITE_CONFIG.branch.hours}.`,
                placeholder: false,
              },
            ].map((card) => (
              <div
                key={card.title}
                className="rounded-xl border border-[#DCE5F0] bg-white p-7 shadow-subtle"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-bold text-[#0B2545]">{card.title}</h3>
                  {card.placeholder && (
                    <span className="inline-flex items-center gap-1 rounded bg-amber-50 px-2 py-0.5 text-[10px] font-bold uppercase text-amber-800">
                      <Info className="h-3 w-3" /> Placeholder
                    </span>
                  )}
                </div>
                <p className={`mt-3 text-sm leading-relaxed ${card.placeholder ? 'italic text-[#52657A]' : 'text-[#0F1D2E]'}`}>
                  {card.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-xl bg-[#0B2545] p-8 text-white sm:flex-row sm:items-center">
            <div>
              <h3 className="text-xl font-bold">Download Our Complete Product Catalogue</h3>
              <p className="mt-1 text-sm text-white/75">
                Access the full 28-page TECHNICO Furniture & Equipment PDF with standard dimensions and drawings.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="/assets/catalogues/TECHNICO-FURNITURE-CATALOGUE-FULL-RANGE.pdf"
                download
                className="btn-accent"
              >
                <Download className="h-4 w-4" />
                Download PDF
              </a>
              <Link to="/contact#enquiry" className="btn-outline-light">
                Request Consultation <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
