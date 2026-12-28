import { CatalogueItem } from '../types';

export const CATALOGUES: CatalogueItem[] = [
  {
    id: 'cat-technico-full',
    title: 'TECHNICO Furniture & Equipment Catalogue — Full Range',
    subtitle: 'Official Product Catalogue (28 Pages)',
    manufacturer: 'TECHNICO',
    description:
      'Complete TECHNICO laboratory modular furniture and containment equipment range including Chemistry, Physics, Biology, Microbiology, Industrial & R&D layouts, Wall Tables, Storage Cabinets, AVTs, Sink Units, Tissue Culture Racks, Lab Stools, Eye Wash, Pegboards, Air Curtains, Fume Hoods, Laminar Air Flow, Biosafety Cabinets, FM-Approved Safety Cabinets, and Accessories.',
    pages: 28,
    fileSize: '14.1 MB PDF',
    fileUrl: '/assets/catalogues/TECHNICO-FURNITURE-CATALOGUE-FULL-RANGE.pdf',
    coverImage: '/assets/products/chemistry-lab/chemistry-lab-blue-white-01.jpg',
    status: 'available',
  },
  {
    id: 'cat-shimadzu-ref',
    title: 'Shimadzu Electronic Balances — General Catalog',
    subtitle: 'Separate Manufacturer Reference (24 Pages)',
    manufacturer: 'Shimadzu Corporation',
    description:
      'Third-party electronic balance reference catalogue covering analytical, semi-micro, top-loading, precision platform, and portable balances. Shimadzu products are NOT manufactured by TECHNICO — availability and authorized sales status should be confirmed directly with our team.',
    pages: 24,
    coverImage: '/assets/products/anti-vibration-tables/avt-granite-standard.jpg',
    status: 'enquiry-only',
    note: 'Separate manufacturer catalogue. Contact TECHNICO to confirm authorized distribution or supply availability before ordering.',
  },
];
