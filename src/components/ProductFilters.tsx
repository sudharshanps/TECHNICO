import { Search, SlidersHorizontal, X } from 'lucide-react';
import { ProductCategory } from '../types';

export type SortOption = 'default' | 'name-asc' | 'name-desc' | 'page-asc';

export function ProductFilters({
  categories,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  totalCount,
}: {
  categories: ProductCategory[];
  selectedCategory: string;
  onSelectCategory: (slug: string) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  sortBy: SortOption;
  onSortChange: (s: SortOption) => void;
  totalCount: number;
}) {
  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 rounded-lg border border-[#DCE5F0] bg-white p-4 shadow-subtle md:flex-row md:items-center md:justify-between">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#52657A]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by product name or model number (e.g. TLP-FH, AVT, VSC)..."
            className="w-full rounded-md border border-[#DCE5F0] bg-[#F4F7FB] py-2.5 pl-10 pr-9 text-sm text-[#0F1D2E] placeholder:text-[#7A8FA6] focus:border-[#1D63B8] focus:bg-white focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-[#52657A] hover:bg-[#DCE5F0]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#52657A]">
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#1D63B8]" />
            <span>{totalCount} {totalCount === 1 ? 'item' : 'items'}</span>
          </div>
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
            aria-label="Sort products"
            className="rounded-md border border-[#DCE5F0] bg-[#F4F7FB] px-3 py-2.5 text-xs font-semibold text-[#0F1D2E] focus:border-[#1D63B8] focus:outline-none"
          >
            <option value="default">Sort: Catalogue Order</option>
            <option value="name-asc">Name: A – Z</option>
            <option value="name-desc">Name: Z – A</option>
            <option value="page-asc">Catalogue Page</option>
          </select>
        </div>
      </div>

      {/* Category pill bar */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        <button
          type="button"
          onClick={() => onSelectCategory('all')}
          className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
            selectedCategory === 'all'
              ? 'bg-[#0B2545] text-white'
              : 'border border-[#DCE5F0] bg-white text-[#0F1D2E] hover:border-[#1D63B8]/40 hover:bg-[#EEF4FA]'
          }`}
        >
          All Categories
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => onSelectCategory(cat.slug)}
            className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
              selectedCategory === cat.slug
                ? 'bg-[#0B2545] text-white'
                : 'border border-[#DCE5F0] bg-white text-[#0F1D2E] hover:border-[#1D63B8]/40 hover:bg-[#EEF4FA]'
            }`}
          >
            {cat.shortName}
          </button>
        ))}
      </div>
    </div>
  );
}
