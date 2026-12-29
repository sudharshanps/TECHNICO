import { useSearchParams } from 'react-router-dom';
import {
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  UserCheck,
} from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Seo } from '../components/Seo';
import { EnquiryForm } from '../components/EnquiryForm';
import { SITE_CONFIG, getWhatsAppUrl } from '../config/site';

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || '';
  const initialProduct = searchParams.get('product') || '';

  return (
    <div className="bg-[#F4F7FB] pb-20">
      <Seo
        title="Contact & Request a Quote — TECHNICO LABORATORY PRODUCTS"
        description="Contact TECHNICO Laboratory Products in Ram Nagar, Coimbatore (0422 223 0616) via WhatsApp, phone, or enquiry form for laboratory furniture specifications and quotations."
        path="/contact"
      />
      <section className="bg-[#0B2545] py-14 text-white lg:py-20">
        <div className="container-editorial">
          <Breadcrumbs items={[{ label: 'Contact' }]} light />
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#93C5FD]">
            Direct Business Desk · Coimbatore
          </p>
          <h1 className="mt-2 text-3xl font-extrabold text-white sm:text-5xl">
            Contact &amp; Request a Quote
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80">
            Reach out directly to our business team via WhatsApp or telephone, or submit your
            laboratory requirements through the enquiry form below.
          </p>
        </div>
      </section>

      <div className="container-editorial mt-12">
        {/* Two Separate Official Business Contact Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {SITE_CONFIG.contacts.map((contact) => (
            <div
              key={contact.id}
              className="flex flex-col justify-between rounded-xl border border-[#B0CAE7] bg-white p-6 shadow-subtle sm:p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF4FA] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#1D63B8]">
                    <UserCheck className="h-3.5 w-3.5" />
                    {contact.role}
                  </span>
                  <h2 className="mt-3 text-2xl font-extrabold text-[#0F1D2E]">{contact.name}</h2>
                  <p className="mt-1 font-mono text-base font-bold text-[#0B2545]">
                    {contact.displayPhone}
                  </p>
                </div>
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#128C7E]/10 text-[#128C7E]">
                  <MessageCircle className="h-6 w-6" />
                </span>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={getWhatsAppUrl(contact.whatsappNumber, initialProduct || undefined)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-[#128C7E] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0e7266]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat on WhatsApp
                </a>
                <a
                  href={`tel:+${contact.whatsappNumber}`}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-md border border-[#0B2545]/25 bg-white px-5 py-3 text-sm font-semibold text-[#0B2545] transition-colors hover:bg-[#EEF4FA]"
                >
                  <Phone className="h-4 w-4" />
                  Call {contact.phone}
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Main Grid: Enquiry Form + Coimbatore Branch Details */}
        <div id="enquiry" className="mt-10 grid grid-cols-1 gap-8 scroll-mt-28 lg:grid-cols-12">
          <div className="rounded-xl border border-[#DCE5F0] bg-white p-6 shadow-subtle sm:p-8 lg:col-span-7">
            <span className="section-eyebrow">Quotation Form</span>
            <h2 className="mt-2 text-2xl font-extrabold text-[#0F1D2E]">Send Product Enquiry</h2>
            <p className="mt-1.5 mb-6 text-sm text-[#52657A]">
              Share your laboratory scope, model numbers, or layout requirements. Fields marked * are required.
            </p>
            <EnquiryForm initialCategory={initialCategory} initialProduct={initialProduct} />
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-xl border border-[#DCE5F0] bg-white p-6 shadow-subtle sm:p-7">
              <h3 className="text-lg font-bold text-[#0B2545]">Coimbatore Branch Details</h3>
              <ul className="mt-5 space-y-4 text-sm text-[#0F1D2E]">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#1D63B8]" />
                  <div>
                    <p className="font-semibold">Official Branch Address</p>
                    <p className="mt-0.5 text-[#52657A]">{SITE_CONFIG.branch.address}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#1D63B8]" />
                  <div>
                    <p className="font-semibold">Office Landline</p>
                    <a
                      href={SITE_CONFIG.branch.landlineHref}
                      className="mt-0.5 inline-block font-mono font-semibold text-[#0B2545] hover:underline"
                    >
                      {SITE_CONFIG.branch.landline}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#1D63B8]" />
                  <div>
                    <p className="font-semibold">Business Hours</p>
                    <p className="mt-0.5 text-[#52657A]">{SITE_CONFIG.branch.hours}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#1D63B8]" />
                  <div>
                    <p className="font-semibold">Official Email</p>
                    <p className="mt-0.5 text-xs italic text-[#52657A]">
                      {SITE_CONFIG.branch.emailPlaceholder}
                    </p>
                  </div>
                </li>
              </ul>

              <a
                href={SITE_CONFIG.branch.mapQuery}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline mt-6 w-full"
              >
                Open in Google Maps
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>

            <div className="overflow-hidden rounded-xl border border-[#B0CAE7] bg-[#EEF4FA] p-6">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#1D63B8]">
                Map Embed Placeholder
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#52657A]">
                An interactive Google Maps embed can be activated here once the exact verified pin
                coordinates / Google Maps Embed API key are provided. Use the button above to open
                Ram Nagar, Coimbatore directly in Google Maps.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
