import { Link } from 'react-router-dom';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { Product } from '../types';
import { useWhatsApp } from '../context/WhatsAppContext';

const CONTAIN_CATEGORIES = new Set([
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
  'imported-lab-equipment',
]);

export function ProductCard({ product }: { product: Product }) {
  const { openWhatsApp } = useWhatsApp();
  const useContain = CONTAIN_CATEGORIES.has(product.categorySlug);

  return (
    <article className="card-industrial group flex h-full flex-col">
      <Link
        to={`/product/${product.slug}`}
        className={`relative block aspect-[4/3] overflow-hidden border-b border-[#DCE5F0] ${
          useContain ? 'bg-white p-4' : 'bg-[#EEF4FA]'
        }`}
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className={`h-full w-full transition-transform duration-500 ease-out group-hover:scale-105 ${
            useContain ? 'object-contain' : 'object-cover'
          }`}
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {product.isImported && (
            <span className="rounded bg-[#0B2545] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#93C5FD]">
              Imported
            </span>
          )}
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#1D63B8]">
          {product.categoryName}
        </p>
        <Link to={`/product/${product.slug}`} className="mt-1.5 block">
          <h3 className="line-clamp-2 text-[17px] font-bold leading-snug text-[#0F1D2E] transition-colors group-hover:text-[#1D63B8]">
            {product.name}
          </h3>
        </Link>
        {product.modelNumber && (
          <p className="mt-1 font-mono text-[11.5px] font-medium text-[#52657A]">
            Model: {product.modelNumber}
          </p>
        )}
        <p className="mt-2.5 line-clamp-2 flex-1 text-[13.5px] leading-relaxed text-[#52657A]">
          {product.shortDescription}
        </p>

        <div className="mt-5 flex items-center gap-2 border-t border-[#DCE5F0] pt-4">
          <Link
            to={`/product/${product.slug}`}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md bg-[#0B2545] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1D63B8]"
          >
            View Details
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            to={`/contact?category=${encodeURIComponent(product.categoryName)}&product=${encodeURIComponent(product.name)}#enquiry`}
            className="inline-flex items-center justify-center rounded-md border border-[#B0CAE7] px-3 py-2 text-xs font-semibold text-[#0B2545] transition-colors hover:border-[#1D63B8] hover:bg-[#EEF4FA]"
          >
            Quote
          </Link>
          <button
            type="button"
            onClick={() => openWhatsApp(product.name)}
            aria-label={`Enquire on WhatsApp about ${product.name}`}
            title="Enquire via WhatsApp"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#128C7E]/10 text-[#128C7E] transition-colors hover:bg-[#128C7E] hover:text-white"
          >
            <MessageCircle className="h-4 w-4" />
          </button>
        </div>
      </div>
    </article>
  );
}
