export interface Specification {
  label: string;
  value: string;
}

export interface ProductDimensionRow {
  model: string;
  dimensions: string;
  notes?: string;
}

export interface ProductCategory {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  description: string;
  image: string;
  cataloguePage?: string;
  isImported?: boolean;
  featured?: boolean;
  order: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  modelNumber?: string;
  categorySlug: string;
  categoryName: string;
  shortDescription: string;
  description: string;
  image: string;
  gallery?: string[];
  specifications: Specification[];
  dimensionsTable?: ProductDimensionRow[];
  dimensions?: string;
  materials?: string;
  features: string[];
  configurations?: string[];
  sourcePdf: string;
  pdfPage: number;
  cataloguePage: number;
  featured?: boolean;
  isImported?: boolean;
  tags?: string[];
}

export type EnquiryStatus = 'new' | 'contacted' | 'quoted' | 'closed';

export interface Enquiry {
  id: string;
  fullName: string;
  company: string;
  email: string;
  phone: string;
  city: string;
  productCategory: string;
  productName: string;
  quantity: string;
  message: string;
  status: EnquiryStatus;
  createdAt: string;
}

export type ActivityEntityType = 'enquiry' | 'product' | 'category' | 'homepage' | 'auth' | 'system';

export interface ActivityLog {
  id: string;
  action: string;
  entityType: ActivityEntityType;
  entityId?: string;
  summary: string;
  actor: string;
  details?: string;
  timestamp: string;
}

export interface CatalogueItem {
  id: string;
  title: string;
  subtitle: string;
  manufacturer: string;
  description: string;
  pages: number;
  fileSize?: string;
  fileUrl?: string;
  coverImage: string;
  status: 'available' | 'enquiry-only';
  note?: string;
}

export interface HomepageContent {
  heroHeadline: string;
  heroSubtext: string;
  introHeadline: string;
  introBody: string;
  ctaHeadline: string;
  ctaSubtext: string;
}
