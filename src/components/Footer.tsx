import { Link } from 'react-router-dom';
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SITE_CONFIG, getWhatsAppUrl } from '../config/site';
import { useStore } from '../context/StoreContext';

export function Footer() {
  const { categories } = useStore();
  const topCats = categories.slice(0, 8);

  return (
    <footer className="border-t border-[#1D63B8]/25 bg-[#071A31] text-white">
      <div className="container-editorial py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand column with crisp red wordmark on white badge */}
          <div className="lg:col-span-4">
            <div className="inline-flex rounded-lg bg-white px-4 py-2.5 shadow-sm">
              <img
                src={SITE_CONFIG.logoPath}
                alt="TECHNICO LABORATORY PRODUCTS"
                className="h-5 w-auto max-w-[230px] object-contain"
              />
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/75">
              Comprehensive modular laboratory furniture, fume hoods, laminar air flow cabinets,
              biological safety cabinets, and safety storage solutions engineered for modern
              education, research, pharmaceutical, and industrial environments.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {SITE_CONFIG.contacts.map((c) => (
                <a
                  key={c.id}
                  href={getWhatsAppUrl(c.whatsappNumber)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-white/20 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white transition-all hover:border-[#60A5FA] hover:bg-[#1D63B8]/30 hover:text-[#DBEAFE]"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[#60A5FA]" />
                  <span>{c.name}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-[#60A5FA]">
              Navigation
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              <li><Link to="/" className="transition-colors hover:text-white">Home</Link></li>
              <li><Link to="/about" className="transition-colors hover:text-white">About Us</Link></li>
              <li><Link to="/products" className="transition-colors hover:text-white">All Products</Link></li>
              <li><Link to="/solutions" className="transition-colors hover:text-white">Laboratory Solutions</Link></li>
              <li><Link to="/industries" className="transition-colors hover:text-white">Industries Served</Link></li>
              <li><Link to="/catalogues" className="transition-colors hover:text-white">Catalogue Downloads</Link></li>
              <li><Link to="/contact" className="transition-colors hover:text-white">Contact &amp; Quote</Link></li>
              <li><Link to="/admin" className="transition-colors hover:text-white">Admin Portal</Link></li>
            </ul>
          </div>

          {/* Product Categories */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-[#60A5FA]">
              Product Categories
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              {topCats.map((cat) => (
                <li key={cat.id}>
                  <Link to={`/products/${cat.slug}`} className="transition-colors hover:text-white">
                    {cat.shortName}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/products/fume-hoods" className="transition-colors hover:text-white">
                  Fume Hoods
                </Link>
              </li>
              <li>
                <Link to="/products/safety-storage-cabinets" className="transition-colors hover:text-white">
                  Safety Storage Cabinets
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-[#60A5FA]">
              Coimbatore Branch
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-white/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#60A5FA]" />
                <span>{SITE_CONFIG.branch.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#60A5FA]" />
                <a href={SITE_CONFIG.branch.landlineHref} className="hover:text-white">
                  {SITE_CONFIG.branch.landline}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#60A5FA]" />
                <span>{SITE_CONFIG.branch.hours}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#60A5FA]" />
                <span className="text-xs italic text-white/55">{SITE_CONFIG.branch.emailPlaceholder}</span>
              </li>
            </ul>
            <div className="mt-4 space-y-1.5 border-t border-white/10 pt-3 text-xs">
              {SITE_CONFIG.contacts.map((c) => (
                <div key={c.id} className="flex items-center justify-between text-white/80">
                  <span className="font-semibold">{c.name}</span>
                  <a href={`tel:+${c.whatsappNumber}`} className="hover:text-[#93C5FD]">
                    {c.phone}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 bg-[#051527]">
        <div className="container-editorial flex flex-col items-center justify-between gap-3 py-5 pb-20 text-xs text-white/60 sm:flex-row sm:pb-5">
          <p>© {new Date().getFullYear()} {SITE_CONFIG.legalName}. All rights reserved.</p>
          <p>Authentic product imagery sourced directly from the official TECHNICO catalogue.</p>
        </div>
      </div>
    </footer>
  );
}
