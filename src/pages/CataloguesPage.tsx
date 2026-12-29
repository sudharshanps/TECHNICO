import { Breadcrumbs } from '../components/Breadcrumbs';
import { Seo } from '../components/Seo';
import { CatalogueDownload } from '../components/CatalogueDownload';
import { Info } from 'lucide-react';

export function CataloguesPage() {
  return (
    <div className="bg-[#F4F7FB] pb-20">
      <Seo
        title="Catalogue Downloads — TECHNICO LABORATORY PRODUCTS"
        description="Download the official 28-page TECHNICO Furniture and Equipment full-range PDF catalogue with model codes, dimensions, and specifications."
        path="/catalogues"
      />
      <section className="bg-[#0B2545] py-14 text-white lg:py-20">
        <div className="container-editorial">
          <Breadcrumbs items={[{ label: 'Catalogue Downloads' }]} light />
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#93C5FD]">
            Official PDF Documentation
          </p>
          <h1 className="mt-2 text-3xl font-extrabold text-white sm:text-5xl">
            Catalogue Downloads
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80">
            Access the original 28-page TECHNICO Furniture &amp; Equipment full-range catalogue PDF.
            Third-party manufacturer reference catalogues are listed separately.
          </p>
        </div>
      </section>

      <div className="container-editorial mt-12">
        <CatalogueDownload />

        <div className="mt-10 flex items-start gap-3 rounded-xl border border-[#B0CAE7] bg-white p-6">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#1D63B8]" />
          <div className="text-sm leading-relaxed text-[#52657A]">
            <p className="font-bold text-[#0F1D2E]">Product Brand Attribution Notice</p>
            <p className="mt-1">
              The <strong>TECHNICO Furniture Catalogue</strong> showcases TECHNICO’s modular
              laboratory furniture and containment systems. The{' '}
              <strong>Shimadzu Electronic Balances General Catalog</strong> belongs to a separate
              manufacturer (Shimadzu Corporation) and is not represented as TECHNICO-manufactured
              equipment. Please contact our team directly to confirm availability or authorized
              sales status before placing an enquiry.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
