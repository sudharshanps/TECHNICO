import { Product } from '../types';
import { ProductCard } from './ProductCard';
import { PackageSearch } from 'lucide-react';

export function ProductGrid({
  products,
  emptyTitle = 'No products found',
  emptyDescription = 'Try clearing your search or choosing another laboratory category.',
  onReset,
}: {
  products: Product[];
  emptyTitle?: string;
  emptyDescription?: string;
  onReset?: () => void;
}) {
  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#B8C8DC] bg-white px-6 py-16 text-center">
        <PackageSearch className="h-10 w-10 text-[#1D63B8]/60" />
        <h3 className="mt-4 text-lg font-bold text-[#0F1D2E]">{emptyTitle}</h3>
        <p className="mt-1.5 max-w-md text-sm text-[#52657A]">{emptyDescription}</p>
        {onReset && (
          <button type="button" onClick={onReset} className="btn-outline mt-5 px-5 py-2 text-xs">
            Reset Filters
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
