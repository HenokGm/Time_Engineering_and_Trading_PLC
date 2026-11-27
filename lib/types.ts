export type ButtonStyle = 'filled' | 'outline' | 'soft';
export type HeaderStyle = 'sticky' | 'transparent' | 'solid';
export type FooterStyle = 'classic' | 'minimal' | 'mega';

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}

export interface ContactInfo {
  phone: string;
  email: string;
  whatsapp: string;
  address: string;
  mapEmbedUrl: string;
  latitude?: number;
  longitude?: number;
}

export interface CompanyLocation {
  id: string;
  name: string;
  isHeadquarters: boolean;
  address: string;
  city: string;
  country: string;
  latitude: number;
  longitude: number;
  phone: string;
  email: string;
  workingHours: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  quote?: string;
  isTopLeader?: boolean;
  order: number;
  email?: string;
  phone?: string;
  website?: string;
  linkedin?: string;
}

export interface BrandingSettings {
  companyName: string;
  tagline: string;
  logoPrimary: string;
  logoSecondary: string;
  favicon: string;
  primaryColor: string;
  primaryHover: string;
  secondaryColor: string;
  accentColor: string;
  backgroundColor: string;
  surfaceColor: string;
  textPrimary: string;
  textSecondary: string;
  fontHeading: string;
  fontBody: string;
  borderRadius: number;
  buttonStyle: ButtonStyle;
  headerStyle: HeaderStyle;
  footerStyle: FooterStyle;
  socialLinks: SocialLink[];
  contactInfo: ContactInfo;
  businessHours: string;
  currency: string;
  currencySymbol: string;
  taxRate: number;
  taxInclusive: boolean;
  defaultLanguage: string;
  maintenanceMode: boolean;
  maintenanceMessage: string;
}

export interface ProductVariant {
  id: string;
  name: string;
  sku: string;
  price: number;
  stock: number;
  attributes: Record<string, string>;
}

export interface TierPrice {
  minQty: number;
  price: number;
}

export interface ProductPricing {
  basePrice: number;
  pricePerUnit: string;
  tierPricing: TierPrice[];
  moq?: number;
}

export interface ProductDocument {
  title: string;
  fileUrl: string;
  size: string;
  type: string;
}

export interface SEOData {
  metaTitle: string;
  metaDescription: string;
  keywords?: string[];
}

export interface Product {
  id: string;
  name: string;
  sku: string;
  slug: string;
  shortDescription: string;
  longDescription: string;
  images: string[];
  videos?: string[];
  categoryId: string;
  categoryName: string;
  secondaryCategoryIds?: string[];
  tags: string[];
  brand: string;
  attributes: Record<string, string>;
  variants: ProductVariant[];
  pricing: ProductPricing;
  stock: number;
  leadTime?: string;
  isRfqOnly?: boolean;
  relatedProductIds?: string[];
  documents?: ProductDocument[];
  seo?: SEOData;
  status?: 'published' | 'draft' | 'archived';
  badge?: 'New' | 'Best Seller' | 'Custom' | 'Hot' | 'Specialized' | '';
  showPrice?: boolean;
  cardStyle?: 'classic' | 'detailed' | 'compact' | 'table';
  featured?: boolean;
  isNewArrival?: boolean;
  minOrderQty?: number;
  weightKg?: number;
  dimensionsCm?: { length: number; width: number; height: number };
  published?: boolean;
  specSheetUrl?: string;
  metaTitle?: string;
  metaDescription?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  icon?: string;
  parentId?: string | null;
  order: number;
  featured: boolean;
  displayMode?: 'grid' | 'table' | 'detailed' | 'compact';
  seo: SEOData;
}

export type SectionType = 
  | 'hero' 
  | 'trust_bar' 
  | 'featured_categories' 
  | 'featured_products' 
  | 'new_arrivals'
  | 'why_choose_us' 
  | 'category_showcase' 
  | 'promo_strip' 
  | 'testimonials' 
  | 'news_announcements'
  | 'latest_blog' 
  | 'cta_strip' 
  | 'newsletter' 
  | 'custom_html';

export interface HomePageSection {
  id: string;
  type: SectionType;
  title: string;
  subtitle?: string;
  enabled: boolean;
  order: number;
  layoutVariant: string;
  config: Record<string, any>;
}

export interface InquiryItem {
  productId: string;
  productName: string;
  sku: string;
  quantity: number;
  selectedVariant?: string;
  notes?: string;
}

export interface Inquiry {
  id: string;
  type: 'contact' | 'product_inquiry' | 'rfq';
  customerName: string;
  email: string;
  phone: string;
  company?: string;
  message: string;
  status: 'new' | 'reviewed' | 'quoted' | 'converted' | 'closed';
  items?: InquiryItem[];
  createdAt: string;
  updatedAt: string;
  assignedTo?: string;
  adminNotes?: string;
}

export interface CMSBlock {
  id: string;
  type: 'hero' | 'text' | 'image' | 'features' | 'faq' | 'form' | 'stats' | 'html';
  data: Record<string, any>;
}

export interface CMSPage {
  id: string;
  title: string;
  slug: string;
  content: string;
  blocks?: CMSBlock[];
  metaTitle: string;
  metaDescription: string;
  status: 'published' | 'draft';
  publishedAt: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  author: string;
  category: string;
  tags: string[];
  publishedAt: string;
  readTime: string;
  isAnnouncement?: boolean;
  isPinned?: boolean;
}

export interface MenuItem {
  id: string;
  menuLocation: 'header' | 'footer' | 'mobile';
  label: string;
  url: string;
  parentId?: string | null;
  order: number;
  badge?: string;
  children?: MenuItem[];
}

export type UserRole = 'super_admin' | 'content_admin' | 'product_admin' | 'sales_viewer';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  passwordHash?: string;
  salt?: string;
  status?: 'active' | 'suspended';
  lastLogin?: string;
  createdAt?: string;
}

export interface ActivityLog {
  id: string;
  action: string;
  entity: string;
  entityId?: string;
  details: string;
  user: string;
  timestamp: string;
}
