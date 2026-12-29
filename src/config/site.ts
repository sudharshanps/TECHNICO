export interface BusinessContact {
  id: string;
  name: string;
  phone: string;
  displayPhone: string;
  whatsappNumber: string;
  role: string;
}

export const SITE_CONFIG = {
  brandName: 'TECHNICO',
  legalName: 'TECHNICO LABORATORY PRODUCTS',
  tagline: 'Engineering Better Laboratories.',
  certificationText: 'ISO Certified Company',
  logoPath: '/assets/logo/technico-logo.png',
  logoWhitePath: '/assets/logo/technico-logo-white.png',
  domain: 'https://technico-labs.netlify.app',
  branch: {
    city: 'Coimbatore',
    address: 'No. 50, Bharathi Street / Patel Road, Ram Nagar, Coimbatore – 641009, Tamil Nadu, India',
    landline: '0422 223 0616',
    landlineHref: 'tel:+914222230616',
    hours: 'Monday – Saturday, 9:00 AM – 7:00 PM (Closed Sundays)',
    emailPlaceholder: '[Official email address — contact us to update]',
    mapQuery: 'https://www.google.com/maps/search/?api=1&query=50+Bharathi+Street+Ram+Nagar+Coimbatore+641009',
  },
  contacts: [
    {
      id: 'kumar',
      name: 'Kumar P',
      phone: '9843049156',
      displayPhone: '+91 98430 49156',
      whatsappNumber: '919843049156',
      role: 'Business & Sales Enquiry',
    },
    {
      id: 'senthil',
      name: 'Senthil Kumar P',
      phone: '9843159156',
      displayPhone: '+91 98431 59156',
      whatsappNumber: '919843159156',
      role: 'Business & Technical Enquiry',
    },
  ] as BusinessContact[],
};

export function getWhatsAppUrl(whatsappNumber: string, productName?: string): string {
  const message = productName
    ? `Hello TECHNICO Team, I am interested in ${productName}. Please share the specifications and quotation details.`
    : 'Hello TECHNICO Team, I visited your website and would like to know more about your laboratory furniture and products.';
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const DEFAULT_HOMEPAGE_CONTENT = {
  heroHeadline: 'Engineering Better Laboratories.',
  heroSubtext:
    'Comprehensive laboratory furniture and equipment solutions designed for modern research, education and industrial environments.',
  introHeadline: 'Designed Around Your Laboratory Needs.',
  introBody:
    'From modular electro-galvanized steel work benches and chemical-resistant granite tops to ducted fume hoods, laminar air flow cabinets, biological safety cabinets, and FM-approved safety storage systems — TECHNICO Laboratory Products delivers engineered infrastructure tailored to educational institutions, research centres, and industry.',
  ctaHeadline: "Let's Build Your Next Laboratory.",
  ctaSubtext:
    'Connect with our Coimbatore team to discuss layout planning, specifications, custom configurations, and quotations for your laboratory.',
};
