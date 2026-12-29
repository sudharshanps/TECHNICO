import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  FileText,
  Layers,
  MessageCircle,
  Ruler,
  Wrench,
} from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Seo } from '../components/Seo';
import { SpecificationTable } from '../components/SpecificationTable';
import { ProductCard } from '../components/ProductCard';
import { useStore } from '../context/StoreContext';
import { useWhatsApp } from '../context/WhatsAppContext';

export function ProductDetailPage() {
  const { productSlug } = useParams<{ productSlug: string }>();
  const { products } = useStore();
  const { openWhatsApp } = useWhatsApp();

  const product = products.find((p) => p.slug === productSlug);
  const [selectedImage, setSelectedImage] = useState<string>('');

  useEffect(() => {
    if (product) setSelectedImage(product.image);
  }, [product]);

  const related = useMemo(() => {
    if (!product) return [];
    const sameCat = products.filter((p) => p.id !== product.id && p.categorySlug === product.categorySlug);
    const others = products.filter((p) => p.id !== product.id && p.categorySlug !== product.categorySlug);
    return [...sameCat, ...others].slice(0, 3);
  }, [products, product]);

  if (!product) {
    return (
      <div className="container-editorial py-24 text-center">
        <Seo
          title="Product Not Found — TECHNICO LABORATORY PRODUCTS"
          description="The requested product could not be found in the TECHNICO catalogue."
          path={`/product/${productSlug || ''}`}
          noIndex
        />
        <h1 className="text-2xl font-bold text-[#0F1D2E]">Product Not Found</h1>
        <p className="mt-2 text-sm text-[#52657A]">
          The product you are looking for could not be found in the catalogue.
        </p>
        <Link to="/products" className="btn-primary mt-6">
          <ArrowLeft className="h-4 w-4" />
          Back to Catalogue
        </Link>
      </div>
    );
  }

  const gallery = product.gallery && product.gallery.length > 0 ? product.gallery : [product.image];

  return (
    <div className="bg-[#F4F7FB] pb-20">
      <Seo
        title={`${product.name}${product.modelNumber ? ` (${product.modelNumber})` : ''} — TECHNICO`}
        description={product.shortDescription}
        path={`/product/${product.slug}`}
        image={product.image}
      />
      <div className="border-b border-[#DCE5F0] bg-white py-5">
        <div className="container-editorial">
          <Breadcrumbs
            items={[
              { label: 'Products', to: '/products' },
              { label: product.categoryName, to: `/products/${product.categorySlug}` },
              { label: product.name },
            ]}
          />
        </div>
      </div>

      <section className="container-editorial py-10 lg:py-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Authentic Gallery */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-[#DCE5F0] bg-white p-4 shadow-subtle">
              <div className="aspect-[4/3] overflow-hidden rounded-lg bg-[#F4F7FB]">
                <img
                  src={selectedImage || product.image}
                  alt={product.name}
                  className="h-full w-full object-contain"
                />
              </div>
              <p className="mt-3 flex items-center justify-between text-[11px] font-medium text-[#52657A]">
                <span>Source: {product.sourcePdf}</span>
                <span>Catalogue Page {product.cataloguePage} (PDF p.{product.pdfPage})</span>
              </p>
            </div>

            {gallery.length > 1 && (
              <div className="mt-4 flex gap-3 overflow-x-auto pb-1">
                {gallery.map((img, i) => (
                  <button
                    key={`${img}-${i}`}
                    type="button"
                    onClick={() => setSelectedImage(img)}
                    className={`h-20 w-24 shrink-0 overflow-hidden rounded-lg border bg-white p-1 transition-all ${
                      selectedImage === img
                        ? 'border-[#1D63B8] ring-2 ring-[#1D63B8]/25'
                        : 'border-[#DCE5F0] opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt={`${product.name} view ${i + 1}`} className="h-full w-full object-contain" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Details */}
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2">
              <Link
                to={`/products/${product.categorySlug}`}
                className="rounded-full bg-[#EEF4FA] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#1D63B8] hover:bg-[#B0CAE7]"
              >
                {product.categoryName}
              </Link>
              {product.isImported && (
                <span className="rounded-full bg-[#0B2545] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#93C5FD]">
                  Imported Range
                </span>
              )}
            </div>

            <h1 className="mt-4 text-3xl font-extrabold leading-tight text-[#0F1D2E] sm:text-4xl">
              {product.name}
            </h1>

            {product.modelNumber && (
              <p className="mt-2 font-mono text-sm font-semibold text-[#1D63B8]">
                Model: {product.modelNumber}
              </p>
            )}

            <p className="mt-5 text-[15px] leading-relaxed text-[#52657A]">{product.description}</p>

            {/* Quick Facts */}
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-lg border border-[#DCE5F0] bg-white p-4">
                <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#1D63B8]">
                  <Ruler className="h-3.5 w-3.5" />
                  Dimensions
                </p>
                <p className="mt-1.5 text-sm font-semibold text-[#0F1D2E]">
                  {product.dimensions || 'Contact us for details'}
                </p>
              </div>
              <div className="rounded-lg border border-[#DCE5F0] bg-white p-4">
                <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#1D63B8]">
                  <Layers className="h-3.5 w-3.5" />
                  Materials
                </p>
                <p className="mt-1.5 text-sm font-semibold text-[#0F1D2E]">
                  {product.materials || 'Contact us for details'}
                </p>
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to={`/contact?category=${encodeURIComponent(product.categoryName)}&product=${encodeURIComponent(product.name)}#enquiry`}
                className="btn-primary flex-1 px-6 py-3.5 sm:flex-none"
              >
                <FileText className="h-4 w-4" />
                Request a Quote
              </Link>
              <button
                type="button"
                onClick={() => openWhatsApp(product.name)}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-[#128C7E] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#0e7266] sm:flex-none"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Enquiry
              </button>
            </div>

            {/* Features */}
            {product.features.length > 0 && (
              <div className="mt-8 rounded-xl border border-[#DCE5F0] bg-white p-6">
                <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.12em] text-[#0B2545]">
                  <Wrench className="h-4 w-4 text-[#1D63B8]" />
                  Key Features
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {product.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-[#0F1D2E]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1D63B8]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Configurations */}
            {product.configurations && product.configurations.length > 0 && (
              <div className="mt-6">
                <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#52657A]">
                  Available Configurations
                </h3>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {product.configurations.map((cfg) => (
                    <span
                      key={cfg}
                      className="rounded-md border border-[#B0CAE7] bg-white px-3 py-1.5 text-xs font-semibold text-[#0B2545]"
                    >
                      {cfg}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Full Specification & Dimension Tables */}
        <div className="mt-14">
          <SpecificationTable
            specifications={product.specifications}
            dimensionsTable={product.dimensionsTable}
          />
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-extrabold text-[#0F1D2E]">Related Laboratory Products</h2>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
