export interface Category {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  image: string;
  dressCount: number;
  typicalMoq: string;
  featured?: boolean;
}

export interface ProductSpecification {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  itemCode: string;
  name: string;
  slug: string;
  categoryId: string;
  categoryName: string;
  fabric: string;
  composition: string;
  gsm?: string;
  sizes: string[];
  colors: string[];
  moq: number; // e.g. 100 or 150 pcs
  leadTime: string; // e.g. "20-25 days after sample approval"
  priceDisplay: string; // "Price on request"
  description: string;
  specifications: ProductSpecification[];
  images: string[];
  featured?: boolean;
  newArrival?: boolean;
}

export interface InquiryFormData {
  fullName: string;
  companyName: string;
  country: string;
  email: string;
  phoneWhatsapp?: string;
  productInterest: string;
  estimatedQuantity?: string;
  targetPriceFOB?: string;
  message: string;
}

export interface KeyFact {
  label: string;
  value: string;
  subtext: string;
}

export interface WhyWorkItem {
  id: string;
  title: string;
  description: string;
  bulletPoints: string[];
}

export interface OrderStep {
  step: number;
  title: string;
  leadTime: string;
  description: string;
  buyerAction: string;
}

export interface FabricOption {
  category: string;
  materials: string[];
  features: string;
}

export interface CustomizationService {
  title: string;
  description: string;
  capabilities: string[];
}

export interface ExportMarket {
  region: string;
  ports: string;
  terms: string[];
  transitTimeEstimate: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}
