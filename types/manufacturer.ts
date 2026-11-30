export type VerificationStatus = 'verified' | 'unverified';

export interface ManufacturerCredential {
  name: string;
  issuingManufacturer: string;
  verificationStatus: VerificationStatus;
  evidenceSource: string;
  badgeImage?: string;
  expirationDate?: string;
  published: boolean;
}

export interface ManufacturerServiceLink {
  title: string;
  description: string;
  serviceId: string;
  anchorText: string;
}

export interface ManufacturerEquipmentCategory {
  name: string;
  summary: string;
}

export interface ManufacturerWhyChoosePoint {
  title: string;
  detail: string;
}

export interface ManufacturerFAQItem {
  question: string;
  answer: string;
}

export interface ManufacturerSEO {
  title: string;
  description: string;
  h1: string;
  keywords: string[];
}

export interface ManufacturerRecord {
  id: string;
  name: string;
  slug: string;
  canonicalPath: string;
  logo: string | null;
  logoAlt: string;
  heroImage: string;
  heroImageAlt: string;
  tagline: string;
  description: string;
  about: {
    overview: string;
    productFocus: string;
    equipmentSummary: string;
  };
  equipmentCategories: ManufacturerEquipmentCategory[];
  installationServices: ManufacturerServiceLink[];
  repairServices: ManufacturerServiceLink[];
  maintenanceServices: ManufacturerServiceLink[];
  whyChoosePoints: ManufacturerWhyChoosePoint[];
  credentials: ManufacturerCredential[];
  faq: ManufacturerFAQItem[];
  seo: ManufacturerSEO;
  published: boolean;
}

export interface ManufacturerServiceMapping {
  manufacturerId: string;
  serviceIds: string[];
}

export interface ManufacturerLocationMapping {
  manufacturerId: string;
  regionRouteIds: string[];
  featuredLocationRouteIds: string[];
}
