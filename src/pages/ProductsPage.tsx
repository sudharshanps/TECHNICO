import { useMemo, useState, useEffect } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Seo } from '../components/Seo';
import { ProductFilters, SortOption } from '../components/ProductFilters';
import { ProductGrid } from '../components/ProductGrid';
import { useStore } from '../context/StoreContext';

export function ProductsPage() {
  const { categorySlug } = useParams<{ categorySlug?: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { products, categories } = useStore();

  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [sortBy, setSortBy] = useState<SortOption>('default');

  useEffect(() => {
    const qParam = searchParams.get('q');
    if (qParam !== null) setSearchQuery(qParam);
  }, [searchParams]);

  const selectedCategory = categorySlug || 'all';
  const activeCategoryObj = categories.find((c) => c.slug === selectedCategory);

  const handleSelectCategory = (slug: string) => {
    if (slug === 'all') {
      navigate('/products');
    } else {
      navigate(`/products/${slug}`);
    }
  };

  const handleSearchChange = (q: string) => {
    setSearchQuery(q);
    if (q.trim()) {
      setSearchParams({ q }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let list = products.filter((p) => {
      if (selectedCategory !== 'all' && p.categorySlug !== selectedCategory) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        (p.modelNumber || '').toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        (p.tags || []).some((t) => t.toLowerCase().includes(q))
      );
    });

    if (sortBy === 'name-asc') list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    if (sortBy === 'name-desc') list = [...list].sort((a, b) => b.name.localeCompare(a.name));
    if (sortBy === 'page-asc') list = [...list].sort((a, b) => a.cataloguePage - b.cataloguePage);
    return list;
  }, [products, selectedCategory, searchQuery, sortBy]);

  const breadcrumbItems = activeCategoryObj
    ? [{ label: 'Products', to: '/products' }, { label: activeCategoryObj.shortName }]
    : [{ label: 'Products' }];

  return (
    <div className="min-h-screen bg-[#F4F7FB] pb-20">
      <Seo
        title={
          activeCategoryObj
            ? `${activeCategoryObj.name} — TECHNICO LABORATORY PRODUCTS`
            : 'Laboratory Products Catalogue — TECHNICO LABORATORY PRODUCTS'
        }
        description={
          activeCategoryObj
            ? activeCategoryObj.description
            : 'Browse authentic modular laboratory furniture, fume hoods, laminar air flow cabinets, biosafety cabinets, FM-approved safety cabinets, and accessories extracted directly from the TECHNICO catalogue.'
        }
        path={activeCategoryObj ? `/products/${activeCategoryObj.slug}` : '/products'}
        image={activeCategoryObj?.image}
      />
      <section className="border-b border-[#DCE5F0] bg-[#0B2545] py-12 text-white lg:py-16">
        <div className="container-editorial">
          <Breadcrumbs items={breadcrumbItems} light />
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#93C5FD]">
                {activeCategoryObj?.isImported ? 'Imported Range' : 'TECHNICO Product Catalogue'}
              </p>
              <h1 className="mt-2 text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
                {activeCategoryObj ? activeCategoryObj.name : 'Complete Laboratory Catalogue'}
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
                {activeCategoryObj
                  ? activeCategoryObj.description
                  : 'Browse authentic modular laboratory furniture, fume hoods, laminar air flow cabinets, biosafety cabinets, FM-approved safety cabinets, and accessories extracted directly from the TECHNICO catalogue.'}
              </p>
              {activeCategoryObj?.cataloguePage && (
                <span className="mt-4 inline-block rounded bg-white/10 px-3 py-1 text-xs font-semibold text-[#93C5FD]">
                  Source Catalogue Page {activeCategoryObj.cataloguePage}
                </span>
              )}
            </div>
            {activeCategoryObj && (
              <div className="hidden lg:col-span-4 lg:block">
                <div className="overflow-hidden rounded-xl border border-white/15 bg-white p-2 shadow-elevated">
                  <img
                    src={activeCategoryObj.image}
                    alt={activeCategoryObj.name}
                    className="aspect-[4/3] w-full rounded-lg object-contain"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <div className="container-editorial mt-10">
        <ProductFilters
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={handleSelectCategory}
          searchQuery={searchQuery}
          onSearchChange={handleSearchChange}
          sortBy={sortBy}
          onSortChange={setSortBy}
          totalCount={filteredProducts.length}
        />

        <div className="mt-8">
          <ProductGrid
            products={filteredProducts}
            onReset={() => {
              handleSearchChange('');
              navigate('/products');
            }}
          />
        </div>
      </div>
    </div>
  );
}
