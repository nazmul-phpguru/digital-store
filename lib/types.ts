export type ProductCategory = 
  | 'php-scripts' 
  | 'wordpress-plugins' 
  | 'wordpress-themes' 
  | 'prestashop-modules' 
  | 'prestashop-themes' 
  | 'website-templates' 
  | 'developer-tools' 
  | 'maintenance-plans';

export type LicenseType = 'single' | 'multiple' | 'developer' | 'extended' | 'unlimited';

export interface LicenseOption {
  id: LicenseType;
  name: string;
  priceMultiplier: number; // e.g. 1 for single, 3 for multiple, 5 for extended
  basePrice: number;
  allowedActivations: number; // -1 for unlimited
  supportMonths: number;
  updateMonths: number; // -1 for lifetime
  commercialUse: boolean;
  resaleRights: boolean;
  description: string;
}

export interface SupportPlan {
  id: string;
  name: string;
  durationMonths: number;
  price: number;
  description: string;
}

export interface ProductVersion {
  version: string;
  releaseDate: string;
  changelog: string[];
  minPhpVersion?: string;
  minWpVersion?: string;
  fileSize: string;
  downloadFilename: string;
}

export interface ProductReview {
  id: string;
  userName: string;
  rating: number; // 1-5
  date: string;
  verifiedPurchase: boolean;
  licenseUsed: string;
  title: string;
  comment: string;
  helpfulCount: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  categoryName: string;
  tagline: string;
  description: string;
  fullOverview: string;
  features: string[];
  includedFiles: string[];
  requirements: string[];
  compatibility: {
    php?: string;
    wordpress?: string;
    prestashop?: string;
    browsers?: string[];
    databases?: string[];
  };
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  salesCount: number;
  lastUpdated: string;
  currentVersion: string;
  thumbnail: string;
  gallery: string[];
  demoUrl: string;
  tags: string[];
  isFeatured?: boolean;
  isBestSeller?: boolean;
  isNewRelease?: boolean;
  isDeal?: boolean;
  status?: 'published' | 'draft';
  metaTitle?: string;
  metaDescription?: string;
  focusKeywords?: string[];
  licenseOptions: LicenseOption[];
  versions: ProductVersion[];
  reviews: ProductReview[];
  documentationUrl?: string;
}

export interface CartItem {
  id: string; // unique cart item id
  productId: string;
  licenseId: LicenseType;
  supportPlanId: string; // 'standard-6' or 'extended-12'
  quantity: number;
  addedAt: string;
}

export interface Coupon {
  code: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number; // e.g. 20 for 20% or 10 for $10
  minOrderAmount: number;
  validUntil: string;
  description: string;
}

export interface OrderItem {
  productId: string;
  productName: string;
  licenseType: LicenseType;
  licenseName: string;
  unitPrice: number;
  supportPrice: number;
  totalPrice: number;
  purchaseCode: string;
  licenseKey: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerEmail: string;
  customerName: string;
  billingAddress: {
    company?: string;
    street: string;
    city: string;
    country: string;
    vatNumber?: string;
  };
  items: OrderItem[];
  subtotal: number;
  discountAmount: number;
  couponCode?: string;
  taxAmount: number;
  totalAmount: number;
  paymentMethod: string;
  paymentStatus: 'paid' | 'pending' | 'failed' | 'refunded';
  createdAt: string;
  invoiceNumber: string;
}

export interface LicenseRecord {
  licenseKey: string;
  purchaseCode: string;
  productId: string;
  productName: string;
  customerEmail: string;
  licenseType: LicenseType;
  maxActivations: number;
  activatedDomains: { domain: string; activatedAt: string }[];
  status: 'active' | 'suspended' | 'expired';
  supportExpiresAt: string;
  updatesExpiresAt: string;
  createdAt: string;
}

export interface DownloadEntitlement {
  id: string;
  orderId: string;
  productId: string;
  productName: string;
  version: string;
  purchaseCode: string;
  downloadCount: number;
  maxDownloadsPerDay: number;
  expiresAt?: string;
  fileSize: string;
  fileName: string;
  lastDownloadedAt?: string;
}

export interface SupportTicket {
  id: string;
  ticketNumber: string;
  productId: string;
  productName: string;
  purchaseCode: string;
  subject: string;
  category: 'installation' | 'bug' | 'customization' | 'presales' | 'license';
  priority: 'low' | 'medium' | 'high';
  status: 'open' | 'in_progress' | 'waiting_customer' | 'closed';
  createdAt: string;
  updatedAt: string;
  messages: {
    id: string;
    senderName: string;
    isStaff: boolean;
    content: string;
    createdAt: string;
  }[];
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  company?: string;
  avatarUrl?: string;
  joinedAt: string;
  twoFactorEnabled: boolean;
}

export type PermissionKey = 
  | 'manage_products'
  | 'manage_orders'
  | 'manage_licenses'
  | 'manage_users'
  | 'manage_roles'
  | 'manage_tickets'
  | 'view_analytics'
  | 'manage_affiliates'
  | 'manage_payouts'
  | 'author_submissions'
  | 'manage_settings';

export interface RoleDefinition {
  id: string;
  name: string;
  description: string;
  permissions: PermissionKey[];
  isSystem?: boolean;
  createdAt: string;
}

export interface UserAccount {
  id: string;
  name: string;
  email: string;
  roleId: string; // 'admin' | 'customer' | 'affiliate' | 'author' | custom role id
  roleName?: string;
  status: 'active' | 'inactive' | 'suspended';
  avatar?: string;
  company?: string;
  memberSince: string;
  isVerified: boolean;
  lastLogin?: string;
  affiliateCode?: string;
  commissionRate?: number; // e.g. 15 for 15%
  totalEarned?: number;
}

export interface FilterState {
  category: ProductCategory | 'all';
  searchQuery: string;
  minPrice: number;
  maxPrice: number;
  minRating: number;
  phpVersion: string;
  wpVersion: string;
  sortBy: 'best-selling' | 'newest' | 'price-low' | 'price-high' | 'rating';
  hasSupportOnly: boolean;
}
