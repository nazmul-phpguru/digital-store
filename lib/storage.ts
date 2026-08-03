import { CartItem, FilterState } from './types';

export interface StorageWrapper<T> {
  version: number;
  updated_at: string;
  data: T;
}

const STORAGE_KEYS = {
  CART: 'store_cart_v1',
  WISHLIST: 'store_wishlist_v1',
  COMPARE: 'store_compare_v1',
  RECENT: 'store_recent_products_v1',
  FILTERS: 'store_filter_preferences_v1',
  CHECKOUT_DRAFT: 'store_checkout_draft_v1',
  COOKIES: 'store_cookie_preferences_v1',
  CUSTOM_ORDERS: 'store_custom_orders_v1',
  CUSTOM_LICENSES: 'store_custom_licenses_v1',
  CUSTOM_TICKETS: 'store_custom_tickets_v1',
  CUSTOM_PRODUCTS: 'store_custom_products_v1',
  CUSTOM_ROLES: 'store_custom_roles_v1',
  CUSTOM_USERS: 'store_custom_users_v1',
  AUTH_USER: 'store_auth_user_v1'
} as const;

function isBrowser(): boolean {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
}

function getItem<T>(key: string, defaultValue: T): T {
  if (!isBrowser()) return defaultValue;
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return defaultValue;
    const parsed: StorageWrapper<T> = JSON.parse(raw);
    if (parsed && typeof parsed === 'object' && 'data' in parsed) {
      return parsed.data;
    }
    return defaultValue;
  } catch (err) {
    console.error(`Error reading ${key} from localStorage:`, err);
    return defaultValue;
  }
}

function setItem<T>(key: string, data: T): void {
  if (!isBrowser()) return;
  try {
    const wrapper: StorageWrapper<T> = {
      version: 1,
      updated_at: new Date().toISOString(),
      data
    };
    localStorage.setItem(key, JSON.stringify(wrapper));
  } catch (err) {
    console.error(`Error writing ${key} to localStorage:`, err);
  }
}

export const StorageService = {
  // Cart
  getCart(): CartItem[] {
    return getItem<CartItem[]>(STORAGE_KEYS.CART, []);
  },
  setCart(cart: CartItem[]): void {
    setItem(STORAGE_KEYS.CART, cart);
  },

  // Wishlist (product IDs)
  getWishlist(): string[] {
    return getItem<string[]>(STORAGE_KEYS.WISHLIST, []);
  },
  setWishlist(ids: string[]): void {
    setItem(STORAGE_KEYS.WISHLIST, ids);
  },
  toggleWishlist(productId: string): string[] {
    const current = this.getWishlist();
    const exists = current.includes(productId);
    const updated = exists ? current.filter(id => id !== productId) : [...current, productId];
    this.setWishlist(updated);
    return updated;
  },

  // Compare (product IDs)
  getCompare(): string[] {
    return getItem<string[]>(STORAGE_KEYS.COMPARE, []);
  },
  setCompare(ids: string[]): void {
    setItem(STORAGE_KEYS.COMPARE, ids);
  },

  // Recently Viewed (product IDs)
  getRecentlyViewed(): string[] {
    return getItem<string[]>(STORAGE_KEYS.RECENT, []);
  },
  addRecentlyViewed(productId: string): void {
    const current = this.getRecentlyViewed();
    const filtered = current.filter(id => id !== productId);
    const updated = [productId, ...filtered].slice(0, 10);
    setItem(STORAGE_KEYS.RECENT, updated);
  },

  // Filter preferences
  getFilterPreferences(): Partial<FilterState> {
    return getItem<Partial<FilterState>>(STORAGE_KEYS.FILTERS, {});
  },
  setFilterPreferences(filters: Partial<FilterState>): void {
    setItem(STORAGE_KEYS.FILTERS, filters);
  },

  // Cookie Consent
  getCookiePreferences(): { accepted: boolean; analytics: boolean } | null {
    return getItem<{ accepted: boolean; analytics: boolean } | null>(STORAGE_KEYS.COOKIES, null);
  },
  setCookiePreferences(prefs: { accepted: boolean; analytics: boolean }): void {
    setItem(STORAGE_KEYS.COOKIES, prefs);
  },

  // Custom Orders added during test checkout
  getCustomOrders(): any[] {
    return getItem<any[]>(STORAGE_KEYS.CUSTOM_ORDERS, []);
  },
  addCustomOrder(order: any): void {
    const current = this.getCustomOrders();
    setItem(STORAGE_KEYS.CUSTOM_ORDERS, [order, ...current]);
  },

  // Custom Licenses generated
  getCustomLicenses(): any[] {
    return getItem<any[]>(STORAGE_KEYS.CUSTOM_LICENSES, []);
  },
  addCustomLicense(license: any): void {
    const current = this.getCustomLicenses();
    setItem(STORAGE_KEYS.CUSTOM_LICENSES, [license, ...current]);
  },
  updateCustomLicense(updatedLicense: any): void {
    const current = this.getCustomLicenses();
    const updated = current.map(l => l.licenseKey === updatedLicense.licenseKey ? updatedLicense : l);
    setItem(STORAGE_KEYS.CUSTOM_LICENSES, updated);
  },

  // Custom Tickets
  getCustomTickets(): any[] {
    return getItem<any[]>(STORAGE_KEYS.CUSTOM_TICKETS, []);
  },
  addCustomTicket(ticket: any): void {
    const current = this.getCustomTickets();
    setItem(STORAGE_KEYS.CUSTOM_TICKETS, [ticket, ...current]);
  },
  updateCustomTicket(updatedTicket: any): void {
    const current = this.getCustomTickets();
    const updated = current.map(t => t.id === updatedTicket.id ? updatedTicket : t);
    setItem(STORAGE_KEYS.CUSTOM_TICKETS, updated);
  },

  // Custom Products added in Admin
  getCustomProducts(): any[] {
    return getItem<any[]>(STORAGE_KEYS.CUSTOM_PRODUCTS, []);
  },
  saveCustomProducts(products: any[]): void {
    setItem(STORAGE_KEYS.CUSTOM_PRODUCTS, products);
  },

  // Roles & Users RBAC Persistence
  getSavedRoles(): any[] | null {
    return getItem<any[] | null>(STORAGE_KEYS.CUSTOM_ROLES, null);
  },
  saveRoles(roles: any[]): void {
    setItem(STORAGE_KEYS.CUSTOM_ROLES, roles);
  },

  getSavedUsers(): any[] | null {
    return getItem<any[] | null>(STORAGE_KEYS.CUSTOM_USERS, null);
  },
  saveUsers(users: any[]): void {
    setItem(STORAGE_KEYS.CUSTOM_USERS, users);
  },

  // Auth user state simulator
  getAuthUser(): any | null {
    return getItem<any | null>(STORAGE_KEYS.AUTH_USER, null);
  },
  setAuthUser(user: any | null): void {
    setItem(STORAGE_KEYS.AUTH_USER, user);
  }
};
