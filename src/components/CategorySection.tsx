import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ProductCategory } from '../types';
import { Reveal } from './Reveal';

const FEATURED_SLUGS = new Set([
  'laboratory-furniture',
  'chemistry-lab-furniture',
  'physics-electronics-lab',
  'biology-zoology-lab',
  'microbiology-biotech-lab',
  'industrial-rd-lab',
  'wall-side-tables',
  'storage-cabinets',
  'anti-vibration-tables',
  'sink-units',
  'tissue-culture-racks',
  'lab-stools',
  'fume-hoods',
  'laminar-airflow',
  'biosafety-cabinets',
  'safety-storage-cabinets',
  'lab-accessories',
]);

const CONTAIN_SET = new Set([
  'storage-cabinets',
  'anti-vibration-tables',
  'sink-units',
  'lab-stools',
  'eye-wash-systems',
  'pegboards',
  'air-curtains',
  'laminar-airflow',
  'biosafety-cabinets',
  'lab-accessories',
]);

export function CategorySection({ categories }: { categories: ProductCategory[] }) {
  const featured = categories.filter((c) => FEATURED_SLUGS.has(c.slug));

  return (
    <section className="py-20 lg:py-24">
      <div className="container-editorial">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="section-eyebrow">Complete Product Range</span>
            <h2 className="mt-3 text-3xl font-extrabold text-[#0F1D2E] sm:text-4xl">
              Featured Product Categories
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#52657A]">
              Every image below is extracted directly from the original TECHNICO full-range product
              catalogue — organized for rapid specification and enquiry.
            </p>
          </div>
          <Link to="/products" className="btn-outline shrink-0">
            Browse Full Catalogue
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {featured.map((cat, idx) => {
            const useContain = CONTAIN_SET.has(cat.slug);
            return (
              <Reveal key={cat.id} delay={(idx % 4) * 0.05}>
                <Link
                  to={`/products/${cat.slug}`}
                  className="card-industrial group flex h-full flex-col"
                >
                  <div
                    className={`relative aspect-[4/3] overflow-hidden border-b border-[#DCE5F0] ${
                      useContain ? 'bg-white p-4' : 'bg-[#EEF4FA]'
                    }`}
                  >
                    <img
                      src={cat.image}
                      alt={cat.name}
                      decoding="async"
                      className={`h-full w-full transition-transform duration-500 group-hover:scale-105 ${
                        useContain ? 'object-contain' : 'object-cover'
                      }`}
                    />
                    {cat.cataloguePage && (
                      <span className="absolute bottom-2.5 right-2.5 rounded bg-[#0B2545]/85 px-2 py-0.5 text-[10px] font-semibold text-white">
                        Cat. p.{cat.cataloguePage}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-[16px] font-bold text-[#0F1D2E] transition-colors group-hover:text-[#1D63B8]">
                      {cat.shortName}
                    </h3>
                    <p className="mt-2 line-clamp-2 flex-1 text-xs leading-relaxed text-[#52657A]">
                      {cat.description}
                    </p>
                    <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#1D63B8]">
                      <span>Explore Products</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
