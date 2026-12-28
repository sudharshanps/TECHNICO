import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Search, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function SearchModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { products, categories } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 80);
    } else {
      setQuery('');
    }
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (open) document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const trimmed = query.trim().toLowerCase();

  const matchingProducts = useMemo(() => {
    if (!trimmed) return products.slice(0, 6);
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(trimmed) ||
          (p.modelNumber || '').toLowerCase().includes(trimmed) ||
          p.categoryName.toLowerCase().includes(trimmed) ||
          p.shortDescription.toLowerCase().includes(trimmed) ||
          (p.tags || []).some((t) => t.toLowerCase().includes(trimmed))
      )
      .slice(0, 8);
  }, [products, trimmed]);

  const matchingCategories = useMemo(() => {
    if (!trimmed) return [];
    return categories.filter((c) => c.name.toLowerCase().includes(trimmed)).slice(0, 4);
  }, [categories, trimmed]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (trimmed) {
      navigate(`/products?q=${encodeURIComponent(query.trim())}`);
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[70] flex items-start justify-center px-4 pt-20 sm:pt-28">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0B2545]/55 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            role="dialog"
            aria-modal="true"
            aria-label="Search TECHNICO Products"
            className="relative z-10 w-full max-w-2xl overflow-hidden rounded-xl border border-[#DCE5F0] bg-white shadow-elevated"
          >
            <form onSubmit={handleSubmit} className="flex items-center border-b border-[#DCE5F0] px-5 py-3.5">
              <Search className="h-5 w-5 shrink-0 text-[#1D63B8]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by product name, model number (e.g. TLP-VSC, AVT, B2268)..."
                className="w-full bg-transparent px-3.5 py-1.5 text-sm text-[#0F1D2E] placeholder:text-[#7A8FA6] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="rounded-md p-1.5 text-[#52657A] hover:bg-[#F4F7FB] hover:text-[#0B2545]"
              >
                <X className="h-4 w-4" />
              </button>
            </form>

            <div className="max-h-[60vh] overflow-y-auto p-4">
              {matchingCategories.length > 0 && (
                <div className="mb-4">
                  <p className="mb-2 px-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#52657A]">
                    Categories
                  </p>
                  <div className="flex flex-wrap gap-2 px-2">
                    {matchingCategories.map((c) => (
                      <Link
                        key={c.id}
                        to={`/products/${c.slug}`}
                        onClick={onClose}
                        className="rounded-full border border-[#B0CAE7] bg-[#F4F7FB] px-3 py-1.5 text-xs font-semibold text-[#0B2545] transition-colors hover:border-[#1D63B8] hover:bg-[#EEF4FA]"
                      >
                        {c.shortName}
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              <p className="mb-2 px-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#52657A]">
                {trimmed ? `Results (${matchingProducts.length})` : 'Popular Products'}
              </p>

              {matchingProducts.length === 0 ? (
                <div className="px-2 py-8 text-center">
                  <p className="text-sm font-medium text-[#0F1D2E]">No products matched &ldquo;{query}&rdquo;</p>
                  <p className="mt-1 text-xs text-[#52657A]">Try searching for Fume Hood, LAF, BSC, VSC, AVT, or Stool.</p>
                </div>
              ) : (
                <div className="divide-y divide-[#DCE5F0]">
                  {matchingProducts.map((p) => (
                    <Link
                      key={p.id}
                      to={`/product/${p.slug}`}
                      onClick={onClose}
                      className="flex items-center gap-3.5 rounded-md px-2 py-2.5 transition-colors hover:bg-[#F4F7FB]"
                    >
                      <img
                        src={p.image}
                        alt={p.name}
                        className="h-12 w-12 shrink-0 rounded-md border border-[#DCE5F0] bg-white object-contain p-1"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-[#0F1D2E]">{p.name}</p>
                        <p className="truncate text-xs text-[#52657A]">
                          {p.modelNumber ? `${p.modelNumber} · ` : ''}
                          {p.categoryName}
                        </p>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-[#1D63B8]" />
                    </Link>
                  ))}
                </div>
              )}

              {trimmed && (
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-md bg-[#EEF4FA] py-2.5 text-xs font-semibold text-[#0B2545] transition-colors hover:bg-[#B0CAE7]"
                >
                  View all results in catalogue for &ldquo;{query.trim()}&rdquo;
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
