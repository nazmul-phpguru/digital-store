'use client';

import React, { useState, useEffect } from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Hero } from '../components/Hero';
import { ProductCard } from '../components/ProductCard';
import { ProductDetailPage } from '../components/ProductDetailPage';
import { LivePreviewModal } from '../components/LivePreviewModal';
import { CartView } from '../components/CartView';
import { CheckoutView } from '../components/CheckoutView';
import { OrderSuccessView } from '../components/OrderSuccessView';
import { CustomerDashboard } from '../components/CustomerDashboard';
import { AdminDashboard } from '../components/AdminDashboard';
import { LicenseValidator } from '../components/LicenseValidator';
import { BlogView } from '../components/BlogView';
import { DocumentationView } from '../components/DocumentationView';
import { LegalPages } from '../components/LegalPages';
import { AuthModal } from '../components/AuthModal';
import { ProductionPackageView } from '../components/ProductionPackageView';
import { MiniCartPopup } from '../components/MiniCartPopup';
import { FlyingImageOverlay, FlyingItem } from '../components/FlyingImageOverlay';

import { 
  Product, 
  ProductCategory, 
  CartItem, 
  LicenseType, 
  Coupon, 
  Order, 
  LicenseRecord, 
  DownloadEntitlement, 
  SupportTicket, 
  FilterState,
  RoleDefinition,
  UserAccount
} from '../lib/types';
import { 
  SAMPLE_PRODUCTS, 
  SAMPLE_USER_ORDERS, 
  SAMPLE_LICENSES, 
  SAMPLE_DOWNLOADS, 
  SAMPLE_TICKETS,
  SAMPLE_ROLES,
  SAMPLE_USERS
} from '../lib/sample-data';
import { StorageService } from '../lib/storage';

import { 
  Sparkles, 
  SlidersHorizontal, 
  Search, 
  Star, 
  X, 
  Check, 
  RotateCcw, 
  Boxes, 
  ArrowRight,
  ShieldCheck,
  Code2,
  Lock
} from 'lucide-react';

export default function Home() {
  const [currentView, setCurrentView] = useState<string>('home');
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Cart & Wishlist LocalStorage synced
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlistProductIds, setWishlistProductIds] = useState<string[]>([]);

  // Mini Cart Popup & Flying Image Animation state
  const [isMiniCartOpen, setIsMiniCartOpen] = useState<boolean>(false);
  const [flyingItem, setFlyingItem] = useState<FlyingItem | null>(null);

  // Selected product for Detail page
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Selected product for Live Preview Overlay Modal
  const [livePreviewProduct, setLivePreviewProduct] = useState<Product | null>(null);

  // Active Checkout Coupon
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);

  // Completed Order State
  const [latestCompletedOrder, setLatestCompletedOrder] = useState<Order | null>(null);

  // User Profile
  const [currentUser, setCurrentUser] = useState<any>({
    name: 'Alex Rivera',
    email: 'alex.developer@example.com'
  });

  // Auth Modal State
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalInitialMode, setAuthModalInitialMode] = useState<'signin' | 'signup' | 'forgot'>('signin');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleOpenAuth = (mode: 'signin' | 'signup' | 'forgot' = 'signin') => {
    setAuthModalInitialMode(mode);
    setIsAuthModalOpen(true);
  };

  // Dynamic products list (Sample + Custom Admin Products)
  const [productsList, setProductsList] = useState<Product[]>(SAMPLE_PRODUCTS);

  // Dynamic orders, licenses, tickets, downloads, roles, users
  const [ordersList, setOrdersList] = useState<Order[]>(SAMPLE_USER_ORDERS);
  const [licensesList, setLicensesList] = useState<LicenseRecord[]>(SAMPLE_LICENSES);
  const [downloadsList, setDownloadsList] = useState<DownloadEntitlement[]>(SAMPLE_DOWNLOADS);
  const [ticketsList, setTicketsList] = useState<SupportTicket[]>(SAMPLE_TICKETS);
  const [rolesList, setRolesList] = useState<RoleDefinition[]>(SAMPLE_ROLES);
  const [usersList, setUsersList] = useState<UserAccount[]>(SAMPLE_USERS);

  // Filter Panel state
  const [filters, setFilters] = useState<FilterState>({
    category: 'all',
    searchQuery: '',
    minPrice: 0,
    maxPrice: 200,
    minRating: 0,
    phpVersion: 'all',
    wpVersion: 'all',
    sortBy: 'best-selling',
    hasSupportOnly: false
  });

  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Load LocalStorage data safely after mount to prevent SSR hydration mismatch
  useEffect(() => {
    const timer = setTimeout(() => {
      const savedAuthUser = StorageService.getAuthUser();
      if (savedAuthUser) {
        setCurrentUser(savedAuthUser);
      }

      const savedCart = StorageService.getCart();
      if (savedCart.length > 0) setCart(savedCart);

      const savedWishlist = StorageService.getWishlist();
      if (savedWishlist.length > 0) setWishlistProductIds(savedWishlist);

      const savedCustomProducts = StorageService.getCustomProducts();
      if (savedCustomProducts.length > 0) {
        setProductsList([...savedCustomProducts, ...SAMPLE_PRODUCTS]);
      }

      const savedCustomOrders = StorageService.getCustomOrders();
      if (savedCustomOrders.length > 0) {
        setOrdersList([...savedCustomOrders, ...SAMPLE_USER_ORDERS]);
      }

      const savedCustomLicenses = StorageService.getCustomLicenses();
      if (savedCustomLicenses.length > 0) {
        setLicensesList([...savedCustomLicenses, ...SAMPLE_LICENSES]);
      }

      const savedCustomTickets = StorageService.getCustomTickets();
      if (savedCustomTickets.length > 0) {
        setTicketsList([...savedCustomTickets, ...SAMPLE_TICKETS]);
      }

      const savedRoles = StorageService.getSavedRoles();
      if (savedRoles && savedRoles.length > 0) {
        setRolesList(savedRoles);
      }

      const savedUsers = StorageService.getSavedUsers();
      if (savedUsers && savedUsers.length > 0) {
        setUsersList(savedUsers);
      }
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  // Sync Hash changes with View
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash) {
        if (hash.startsWith('product/')) {
          const slug = hash.replace('product/', '');
          const found = productsList.find(p => p.slug === slug);
          if (found) {
            setSelectedProduct(found);
            setCurrentView('product-detail');
            return;
          }
        }
        setCurrentView(hash);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    if (window.location.hash) {
      handleHashChange();
    }
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [productsList]);

  // Navigate & update URL hash
  const navigateTo = (view: string) => {
    setCurrentView(view);
    window.location.hash = view;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
    navigateTo(`product/${product.slug}`);
    StorageService.addRecentlyViewed(product.id);
  };

  const handleUpdateProduct = (updatedProduct: Product) => {
    setProductsList(prev => prev.map(p => p.id === updatedProduct.id ? updatedProduct : p));
    if (selectedProduct && selectedProduct.id === updatedProduct.id) {
      setSelectedProduct(updatedProduct);
    }
    const customProds = StorageService.getCustomProducts();
    if (customProds.some((p: Product) => p.id === updatedProduct.id)) {
      const updatedCustoms = customProds.map((p: Product) => p.id === updatedProduct.id ? updatedProduct : p);
      StorageService.saveCustomProducts(updatedCustoms);
    }
  };

  // Cart operations with smooth fly animations & mini cart popup
  const handleAddToCart = (
    product: Product, 
    licenseId: LicenseType = 'single', 
    supportPlanId: string = 'standard-6',
    event?: React.MouseEvent
  ) => {
    // 1. Calculate Start Rectangle
    let startRect = { left: window.innerWidth / 2 - 60, top: window.innerHeight / 2 - 40, width: 120, height: 80 };
    
    const thumbEl = document.querySelector(`[data-product-thumbnail="${product.id}"]`) ||
                    document.querySelector(`[data-product-card="${product.id}"]`) ||
                    (event ? (event.target as HTMLElement).closest('button') : null);

    if (thumbEl) {
      const rect = thumbEl.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        startRect = { left: rect.left, top: rect.top, width: rect.width, height: rect.height };
      }
    }

    // 2. Calculate End Rectangle (Navbar Cart Button)
    let endRect = { left: window.innerWidth - 100, top: 16, width: 40, height: 36 };
    const cartBtnEl = document.querySelector('#navbar-cart-btn');
    if (cartBtnEl) {
      const rect = cartBtnEl.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        endRect = { left: rect.left, top: rect.top, width: rect.width, height: rect.height };
      }
    }

    const executeCartAdd = () => {
      const currentCart = StorageService.getCart();
      const existingIndex = currentCart.findIndex(i => i.productId === product.id && i.licenseId === licenseId);

      let updatedCart: CartItem[];
      if (existingIndex > -1) {
        updatedCart = [...currentCart];
        updatedCart[existingIndex].quantity += 1;
      } else {
        const newItem: CartItem = {
          id: 'cart-' + Math.random().toString(36).substring(2, 9),
          productId: product.id,
          licenseId,
          supportPlanId,
          quantity: 1,
          addedAt: new Date().toISOString()
        };
        updatedCart = [newItem, ...currentCart];
      }

      StorageService.setCart(updatedCart);
      setCart(updatedCart);
      setIsMiniCartOpen(true);
    };

    // Trigger Flying Image Animation
    setFlyingItem({
      id: Math.random().toString(),
      productId: product.id,
      thumbnail: product.thumbnail,
      startRect,
      endRect,
      type: 'add',
      onComplete: executeCartAdd
    });
  };

  const handleUpdateCartItem = (itemId: string, newLicenseId: LicenseType, newSupportPlanId: string) => {
    const currentCart = StorageService.getCart();
    const updated = currentCart.map(item => {
      if (item.id === itemId) {
        return { ...item, licenseId: newLicenseId, supportPlanId: newSupportPlanId };
      }
      return item;
    });
    StorageService.setCart(updated);
    setCart(updated);
  };

  const handleRemoveCartItem = (itemId: string, productId?: string, event?: React.MouseEvent) => {
    const currentCart = StorageService.getCart();
    const itemToRemove = currentCart.find(i => i.id === itemId);
    const targetProductId = productId || itemToRemove?.productId;
    const product = productsList.find(p => p.id === targetProductId);

    const executeRemove = () => {
      const updated = currentCart.filter(item => item.id !== itemId);
      StorageService.setCart(updated);
      setCart(updated);
    };

    if (product) {
      // Start position from mini cart item thumbnail or cart button
      let startRect = { left: window.innerWidth - 150, top: 80, width: 60, height: 50 };
      const cartItemImg = document.querySelector(`[data-cart-item-img="${product.id}"]`) ||
                          document.querySelector('#navbar-cart-btn') ||
                          (event ? (event.target as HTMLElement).closest('button') : null);

      if (cartItemImg) {
        const rect = cartItemImg.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          startRect = { left: rect.left, top: rect.top, width: rect.width, height: rect.height };
        }
      }

      // End position back on product card thumbnail on page
      let endRect = { left: window.innerWidth / 2 - 100, top: window.innerHeight - 200, width: 200, height: 120 };
      const cardEl = document.querySelector(`[data-product-thumbnail="${product.id}"]`) ||
                     document.querySelector(`[data-product-card="${product.id}"]`);

      if (cardEl) {
        const rect = cardEl.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          endRect = { left: rect.left, top: rect.top, width: rect.width, height: rect.height };
        }
      }

      setFlyingItem({
        id: Math.random().toString(),
        productId: product.id,
        thumbnail: product.thumbnail,
        startRect,
        endRect,
        type: 'remove',
        onComplete: executeRemove
      });
    } else {
      executeRemove();
    }
  };

  const handleToggleWishlist = (productId: string) => {
    const updated = StorageService.toggleWishlist(productId);
    setWishlistProductIds(updated);
  };

  const handleCompleteOrder = (order: Order) => {
    setLatestCompletedOrder(order);
    
    // Save order
    StorageService.addCustomOrder(order);
    setOrdersList([order, ...ordersList]);

    // Create licenses and downloads
    order.items.forEach(it => {
      const p = productsList.find(x => x.id === it.productId);
      
      const newLic: LicenseRecord = {
        licenseKey: it.licenseKey,
        purchaseCode: it.purchaseCode,
        productId: it.productId,
        productName: it.productName,
        customerEmail: order.customerEmail,
        licenseType: it.licenseType,
        maxActivations: it.licenseType === 'single' ? 1 : it.licenseType === 'multiple' ? 5 : -1,
        activatedDomains: [],
        status: 'active',
        supportExpiresAt: new Date(Date.now() + 180 * 24 * 60 * 60 * 1000).toISOString(),
        updatesExpiresAt: '2099-12-31T00:00:00Z',
        createdAt: new Date().toISOString()
      };

      StorageService.addCustomLicense(newLic);
      setLicensesList(prev => [newLic, ...prev]);

      const newDl: DownloadEntitlement = {
        id: 'dl-' + Math.floor(1000 + Math.random() * 9000),
        orderId: order.id,
        productId: it.productId,
        productName: it.productName,
        version: p?.currentVersion || '1.0.0',
        purchaseCode: it.purchaseCode,
        downloadCount: 0,
        maxDownloadsPerDay: 10,
        fileSize: p?.versions[0]?.fileSize || '20.0 MB',
        fileName: p?.versions[0]?.downloadFilename || 'package.zip'
      };

      setDownloadsList(prev => [newDl, ...prev]);
    });

    // Clear cart
    StorageService.setCart([]);
    setCart([]);

    navigateTo('order-success');
  };

  // Filtered Products computation
  const filteredProducts = productsList.filter(product => {
    // Category Filter
    if (selectedCategory !== 'all' && product.category !== selectedCategory) return false;

    // Search Query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = product.name.toLowerCase().includes(q);
      const matchTagline = product.tagline.toLowerCase().includes(q);
      const matchCategory = product.categoryName.toLowerCase().includes(q);
      const matchTag = product.tags.some(t => t.toLowerCase().includes(q));
      if (!matchName && !matchTagline && !matchCategory && !matchTag) return false;
    }

    // Price Filter
    if (product.price > filters.maxPrice) return false;

    // Rating Filter
    if (filters.minRating > 0 && product.rating < filters.minRating) return false;

    return true;
  }).sort((a, b) => {
    if (filters.sortBy === 'newest') return new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime();
    if (filters.sortBy === 'price-low') return a.price - b.price;
    if (filters.sortBy === 'price-high') return b.price - a.price;
    if (filters.sortBy === 'rating') return b.rating - a.rating;
    return b.salesCount - a.salesCount; // Best selling default
  });

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans selection:bg-blue-600 selection:text-white">
      
      {/* Shared Header Navigation */}
      <Navbar
        currentView={currentView}
        setCurrentView={navigateTo}
        cartCount={cart.reduce((a, b) => a + b.quantity, 0)}
        wishlistCount={wishlistProductIds.length}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        products={productsList}
        onSelectProduct={handleSelectProduct}
        currentUser={currentUser}
        setCurrentUser={setCurrentUser}
        onOpenAuth={handleOpenAuth}
        onOpenMiniCart={() => setIsMiniCartOpen(true)}
      />

      {/* Toast Notification Banner */}
      {toastMessage && (
        <div className="fixed top-20 right-4 z-50 bg-slate-900 text-white px-4 py-3 rounded-2xl shadow-2xl border border-slate-700 text-xs flex items-center gap-3 animate-fadeIn">
          <Check className="w-4 h-4 text-emerald-400 shrink-0" />
          <span className="font-semibold">{toastMessage}</span>
          <button onClick={() => setToastMessage(null)} className="text-slate-400 hover:text-white ml-2">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Main View Router */}
      <main className="flex-1">
        
        {/* HOMEPAGE VIEW */}
        {currentView === 'home' && (
          <div>
            <Hero
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              onSearchSubmit={() => navigateTo('products')}
            />

            {/* Featured Best Sellers Section */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200/80 pb-4">
                <div>
                  <span className="text-blue-600 font-bold text-xs uppercase tracking-wider">TOP RATED DIGITAL ITEMS</span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                    Best Selling Applications & Plugins
                  </h2>
                </div>
                <button
                  onClick={() => {
                    setSelectedCategory('all');
                    navigateTo('products');
                  }}
                  className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1.5 shrink-0"
                >
                  <span>Browse Full Catalog ({productsList.length})</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {productsList.slice(0, 8).map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onSelect={handleSelectProduct}
                    onLivePreview={setLivePreviewProduct}
                    isWishlisted={wishlistProductIds.includes(product.id)}
                    onToggleWishlist={handleToggleWishlist}
                    onAddToCart={(prod, e) => handleAddToCart(prod, 'single', 'standard-6', e)}
                    isInCart={cart.some(item => item.productId === product.id)}
                    onOpenMiniCart={() => setIsMiniCartOpen(true)}
                  />
                ))}
              </div>
            </section>
          </div>
        )}

        {/* PRODUCTS CATALOG VIEW */}
        {currentView === 'products' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-200">
              <div>
                <h1 className="text-2xl font-extrabold text-slate-900">
                  {selectedCategory === 'all' ? 'All Digital Store Products' : selectedCategory.replace('-', ' ').toUpperCase()}
                </h1>
                <p className="text-xs text-slate-500 mt-0.5">Showing {filteredProducts.length} verified digital items with clean source code.</p>
              </div>

              {/* Sorting & Filter Controls */}
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <select
                  value={filters.sortBy}
                  onChange={(e) => setFilters({ ...filters, sortBy: e.target.value as any })}
                  className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-800 focus:outline-none"
                >
                  <option value="best-selling">Sort by: Best Selling</option>
                  <option value="newest">Sort by: Newest Releases</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>
            </div>

            {/* Products Grid */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onSelect={handleSelectProduct}
                    onLivePreview={setLivePreviewProduct}
                    isWishlisted={wishlistProductIds.includes(product.id)}
                    onToggleWishlist={handleToggleWishlist}
                    onAddToCart={(prod, e) => handleAddToCart(prod, 'single', 'standard-6', e)}
                    isInCart={cart.some(item => item.productId === product.id)}
                    onOpenMiniCart={() => setIsMiniCartOpen(true)}
                  />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 space-y-3">
                <Boxes className="w-12 h-12 text-slate-400 mx-auto" />
                <h3 className="text-lg font-bold text-slate-900">No matching products found</h3>
                <p className="text-slate-500 text-xs">Try searching for a different keyword or reset active category filters.</p>
                <button
                  onClick={() => {
                    setSelectedCategory('all');
                    setSearchQuery('');
                  }}
                  className="bg-blue-600 text-white font-bold text-xs px-4 py-2 rounded-xl mt-2"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>
        )}

        {/* PRODUCT DETAIL VIEW */}
        {currentView === 'product-detail' && selectedProduct && (
          <ProductDetailPage
            product={selectedProduct}
            onBack={() => navigateTo('products')}
            onLivePreview={setLivePreviewProduct}
            onAddToCart={handleAddToCart}
            onBuyNow={(prod, lic, sup) => {
              handleAddToCart(prod, lic, sup);
              navigateTo('checkout');
            }}
            isWishlisted={wishlistProductIds.includes(selectedProduct.id)}
            onToggleWishlist={handleToggleWishlist}
            setCurrentView={navigateTo}
            onUpdateProduct={handleUpdateProduct}
            currentUser={currentUser}
            isInCart={cart.some(item => item.productId === selectedProduct.id)}
            onOpenMiniCart={() => setIsMiniCartOpen(true)}
          />
        )}

        {/* CART VIEW */}
        {currentView === 'cart' && (
          <CartView
            cart={cart}
            products={productsList}
            onUpdateCartItem={handleUpdateCartItem}
            onRemoveCartItem={handleRemoveCartItem}
            onProceedToCheckout={(coupon) => {
              setAppliedCoupon(coupon);
              navigateTo('checkout');
            }}
            onContinueShopping={() => navigateTo('products')}
          />
        )}

        {/* CHECKOUT VIEW */}
        {currentView === 'checkout' && (
          <CheckoutView
            cart={cart}
            products={productsList}
            appliedCoupon={appliedCoupon}
            currentUser={currentUser}
            setCurrentUser={setCurrentUser}
            onCompleteOrder={handleCompleteOrder}
            onBackToCart={() => navigateTo('cart')}
            onOpenAuth={handleOpenAuth}
          />
        )}

        {/* ORDER SUCCESS VIEW */}
        {currentView === 'order-success' && latestCompletedOrder && (
          <OrderSuccessView
            order={latestCompletedOrder}
            onGoToDashboard={() => navigateTo('dashboard')}
            onGoToDownloads={() => navigateTo('dashboard/downloads')}
          />
        )}

        {/* CUSTOMER DASHBOARD VIEW */}
        {(currentView === 'dashboard' || currentView.startsWith('dashboard/')) && (
          <CustomerDashboard
            currentTab={currentView}
            setCurrentTab={navigateTo}
            products={productsList}
            orders={ordersList}
            licenses={licensesList}
            downloads={downloadsList}
            tickets={ticketsList}
            wishlistProductIds={wishlistProductIds}
            currentUser={currentUser}
            onSelectProduct={handleSelectProduct}
            onAddTicket={(ticket) => setTicketsList([ticket, ...ticketsList])}
            onUpdateTicket={(updated) => setTicketsList(ticketsList.map(t => t.id === updated.id ? updated : t))}
            onUpdateLicense={(updated) => setLicensesList(licensesList.map(l => l.licenseKey === updated.licenseKey ? updated : l))}
            onOpenAuth={handleOpenAuth}
          />
        )}

        {/* ADMIN DASHBOARD VIEW */}
        {currentView === 'admin' && (
          <AdminDashboard
            products={productsList}
            orders={ordersList}
            licenses={licensesList}
            tickets={ticketsList}
            roles={rolesList}
            users={usersList}
            onAddProduct={(p) => {
              const updated = [p, ...productsList];
              setProductsList(updated);
              StorageService.saveCustomProducts([p, ...StorageService.getCustomProducts()]);
            }}
            onUpdateProduct={(p) => setProductsList(productsList.map(x => x.id === p.id ? p : x))}
            onUpdateLicense={(l) => setLicensesList(licensesList.map(x => x.licenseKey === l.licenseKey ? l : x))}
            onUpdateOrder={(o) => setOrdersList(ordersList.map(x => x.id === o.id ? o : x))}
            onUpdateTicket={(t) => setTicketsList(ticketsList.map(x => x.id === t.id ? t : x))}
            onAddRole={(r) => {
              const updated = [...rolesList, r];
              setRolesList(updated);
              StorageService.saveRoles(updated);
            }}
            onUpdateRole={(r) => {
              const updated = rolesList.map(x => x.id === r.id ? r : x);
              setRolesList(updated);
              StorageService.saveRoles(updated);
            }}
            onDeleteRole={(roleId) => {
              const updated = rolesList.filter(x => x.id !== roleId);
              setRolesList(updated);
              StorageService.saveRoles(updated);
            }}
            onAddUser={(u) => {
              const updated = [u, ...usersList];
              setUsersList(updated);
              StorageService.saveUsers(updated);
            }}
            onUpdateUser={(u) => {
              const updated = usersList.map(x => x.id === u.id ? u : x);
              setUsersList(updated);
              StorageService.saveUsers(updated);
            }}
            onDeleteUser={(userId) => {
              const updated = usersList.filter(x => x.id !== userId);
              setUsersList(updated);
              StorageService.saveUsers(updated);
            }}
            currentUser={currentUser}
            setCurrentUser={setCurrentUser}
          />
        )}

        {/* LICENSE VALIDATOR VIEW */}
        {currentView === 'license-validator' && (
          <LicenseValidator licenses={licensesList} />
        )}

        {/* BLOG VIEW */}
        {currentView === 'blog' && <BlogView />}

        {/* DOCUMENTATION VIEW */}
        {currentView === 'documentation' && <DocumentationView />}

        {/* PRODUCTION PHP PACKAGE VIEW */}
        {currentView === 'production-package' && <ProductionPackageView />}

        {/* LEGAL & INFORMATION PAGES VIEWS */}
        {['terms', 'privacy', 'license-terms', 'refund-policy', 'support-policy', 'dmca', 'about', 'contact', 'faq'].includes(currentView) && (
          <LegalPages pageType={currentView as any} setCurrentView={navigateTo} />
        )}

        {/* WISHLIST DIRECT VIEW */}
        {currentView === 'wishlist' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <h1 className="text-2xl font-bold text-slate-900 mb-6">Your Saved Wishlist Products</h1>
            {wishlistProductIds.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {productsList.filter(p => wishlistProductIds.includes(p.id)).map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onSelect={handleSelectProduct}
                    onLivePreview={setLivePreviewProduct}
                    isWishlisted={true}
                    onToggleWishlist={handleToggleWishlist}
                    onAddToCart={(prod, e) => handleAddToCart(prod, 'single', 'standard-6', e)}
                    isInCart={cart.some(item => item.productId === product.id)}
                    onOpenMiniCart={() => setIsMiniCartOpen(true)}
                  />
                ))}
              </div>
            ) : (
              <p className="text-slate-500 text-xs">No items saved in your wishlist.</p>
            )}
          </div>
        )}
      </main>

      {/* Mini Cart Popup / Drawer */}
      <MiniCartPopup
        isOpen={isMiniCartOpen}
        onClose={() => setIsMiniCartOpen(false)}
        cart={cart}
        products={productsList}
        onRemoveItem={handleRemoveCartItem}
        onNavigateToCart={() => {
          setIsMiniCartOpen(false);
          navigateTo('cart');
        }}
        onNavigateToCheckout={() => {
          setIsMiniCartOpen(false);
          navigateTo('checkout');
        }}
        onAddMoreProducts={() => {
          setIsMiniCartOpen(false);
        }}
      />

      {/* Flying Image Animation Overlay */}
      <FlyingImageOverlay
        flyingItem={flyingItem}
        onAnimationEnd={() => setFlyingItem(null)}
      />

      {/* Live Preview Modal Overlay */}
      {livePreviewProduct && (
        <LivePreviewModal
          product={livePreviewProduct}
          onClose={() => setLivePreviewProduct(null)}
          onAddToCart={handleAddToCart}
        />
      )}

      {/* Customer Auth Modal (Login / Sign Up / Forgot Password) */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        initialMode={authModalInitialMode}
        currentUser={currentUser}
        setCurrentUser={setCurrentUser}
        onSuccessMessage={triggerToast}
      />

      {/* Shared Footer */}
      <Footer
        setCurrentView={navigateTo}
        setSelectedCategory={setSelectedCategory}
      />
    </div>
  );
}
