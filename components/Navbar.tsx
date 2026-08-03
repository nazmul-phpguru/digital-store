'use client';

import React, { useState, useEffect, useRef } from 'react';
import { 
  ShoppingBag, 
  Heart, 
  Search, 
  User, 
  ShieldCheck, 
  Menu, 
  X, 
  ChevronDown, 
  ChevronRight,
  Code2, 
  Layout, 
  Globe, 
  Wrench, 
  FileCode2, 
  Sparkles,
  SlidersHorizontal,
  KeyRound,
  FileText,
  HelpCircle,
  BookOpen,
  LogOut,
  CheckCircle2,
  Lock,
  Boxes,
  Zap,
  Cpu,
  Layers,
  ShieldAlert,
  Database,
  Terminal,
  Settings,
  Headphones,
  Check,
  Award,
  DollarSign,
  Briefcase
} from 'lucide-react';
import { ProductCategory, Product } from '../lib/types';
import { StorageService } from '../lib/storage';

interface NavbarProps {
  currentView: string;
  setCurrentView: (view: string) => void;
  cartCount: number;
  wishlistCount: number;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: ProductCategory | 'all';
  setSelectedCategory: (cat: ProductCategory | 'all') => void;
  products: Product[];
  onSelectProduct: (product: Product) => void;
  currentUser: any;
  setCurrentUser: (user: any) => void;
  onOpenAuth?: (mode?: 'signin' | 'signup') => void;
  onOpenMiniCart?: () => void;
}

// 3-Level Menu Data Structure Definitions
export interface NavItemLevel3 {
  id: string;
  label: string;
  badge?: string;
  categoryFilter?: ProductCategory;
  view?: string;
}

export interface NavItemLevel2 {
  id: string;
  label: string;
  description?: string;
  icon?: any;
  badge?: string;
  children?: NavItemLevel3[];
  categoryFilter?: ProductCategory;
  view?: string;
}

export interface NavItemLevel1 {
  id: string;
  label: string;
  icon?: any;
  badge?: string;
  children?: NavItemLevel2[];
  categoryFilter?: ProductCategory;
  view?: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  setCurrentView,
  cartCount,
  wishlistCount,
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  products,
  onSelectProduct,
  currentUser,
  setCurrentUser,
  onOpenAuth,
  onOpenMiniCart
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  
  // Desktop Hover / Active Menu State
  const [activeDesktopLevel1, setActiveDesktopLevel1] = useState<string | null>(null);
  const [activeDesktopLevel2, setActiveDesktopLevel2] = useState<string | null>(null);

  // Mobile Accordion State (Depth 3)
  const [expandedMobileLevel1, setExpandedMobileLevel1] = useState<string | null>(null);
  const [expandedMobileLevel2, setExpandedMobileLevel2] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  const searchRef = useRef<HTMLDivElement>(null);
  const desktopMenuRef = useRef<HTMLDivElement>(null);

  // Track scroll position for header scale & scroll effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 2) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchFocused(false);
      }
      if (desktopMenuRef.current && !desktopMenuRef.current.contains(event.target as Node)) {
        setActiveDesktopLevel1(null);
        setActiveDesktopLevel2(null);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const searchSuggestions = searchQuery.trim().length >= 2 
    ? products.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))
      ).slice(0, 5)
    : [];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSearchFocused(false);
    setCurrentView('products');
  };

  // Depth-3 Navigation Tree Setup
  const MULTILEVEL_NAV_TREE: NavItemLevel1[] = [
    {
      id: 'catalog-scripts',
      label: 'Digital Catalog & Scripts',
      icon: Boxes,
      badge: 'HOT',
      children: [
        {
          id: 'php-app-cat',
          label: 'PHP Applications & Scripts',
          description: 'Full unencrypted PHP source code, SaaS scripts, and REST APIs.',
          icon: FileCode2,
          badge: '100% Open Code',
          categoryFilter: 'php-scripts',
          children: [
            { id: 'saas-multi', label: 'Multi-Vendor SaaS Platforms', categoryFilter: 'php-scripts' },
            { id: 'ai-gen-scripts', label: 'AI Content & Image Generators', badge: 'NEW', categoryFilter: 'php-scripts' },
            { id: 'crm-erp-scripts', label: 'CRM, ERP & Invoicing Systems', categoryFilter: 'php-scripts' },
            { id: 'api-gateway-scripts', label: 'REST API & Webhook Gateways', categoryFilter: 'php-scripts' }
          ]
        },
        {
          id: 'wp-plugin-cat',
          label: 'WordPress Plugins',
          description: 'High-performance WP 6.6+ compatible plugins & addons.',
          icon: Code2,
          categoryFilter: 'wordpress-plugins',
          children: [
            { id: 'wp-security', label: 'Security & Malware Scanner', categoryFilter: 'wordpress-plugins' },
            { id: 'wp-seo-speed', label: 'SEO & Core Web Vitals Speed', categoryFilter: 'wordpress-plugins' },
            { id: 'wp-wooc', label: 'WooCommerce Payment Addons', categoryFilter: 'wordpress-plugins' },
            { id: 'wp-backup', label: 'Automated Cloud Backup & Sync', categoryFilter: 'wordpress-plugins' }
          ]
        },
        {
          id: 'wp-theme-cat',
          label: 'WordPress & HTML Themes',
          description: 'Responsive, accessible, lightweight modern designs.',
          icon: Layout,
          categoryFilter: 'wordpress-themes',
          children: [
            { id: 'theme-ecom', label: 'E-Commerce & Storefront Layouts', categoryFilter: 'wordpress-themes' },
            { id: 'theme-agency', label: 'Agency & SaaS Landing Pages', categoryFilter: 'website-templates' },
            { id: 'theme-dir', label: 'Directory & Portal Portfolios', categoryFilter: 'website-templates' }
          ]
        },
        {
          id: 'prestashop-cat',
          label: 'PrestaShop & E-Commerce',
          description: 'Verified modules, shipping connectors, and payment gateways.',
          icon: Wrench,
          categoryFilter: 'prestashop-modules',
          children: [
            { id: 'presta-pay', label: 'Stripe & PayPal Express Modules', categoryFilter: 'prestashop-modules' },
            { id: 'presta-ship', label: 'DHL & FedEx Courier Connectors', categoryFilter: 'prestashop-modules' },
            { id: 'presta-inv', label: 'Real-Time Inventory Sync', categoryFilter: 'prestashop-modules' }
          ]
        }
      ]
    },
    {
      id: 'dev-services',
      label: 'Services & Subscriptions',
      icon: SlidersHorizontal,
      badge: 'PRO',
      children: [
        {
          id: 'installation-service',
          label: 'Installation & Setup Services',
          description: 'Professional author setup on your cPanel, Plesk, or Cloud VPS.',
          icon: Zap,
          children: [
            { id: 'cpanel-install', label: 'cPanel / VPS Script Installation', view: 'documentation' },
            { id: 'db-migration', label: 'Database Import & Initial Config', view: 'documentation' },
            { id: 'ssl-hardening', label: 'SSL & Server Security Hardening', view: 'documentation' }
          ]
        },
        {
          id: 'customization-service',
          label: 'Custom Feature Engineering',
          description: 'Bespoke script modifications, custom API endpoints & reskinning.',
          icon: Terminal,
          children: [
            { id: 'custom-api-dev', label: 'Custom REST API & Webhooks', view: 'documentation' },
            { id: 'pay-gate-add', label: 'Additional Payment Gateway Addon', view: 'documentation' },
            { id: 'ui-reskin', label: 'UI/UX Theme Branding & Reskin', view: 'documentation' }
          ]
        },
        {
          id: 'maint-subs',
          label: 'Maintenance Subscriptions',
          description: 'Ongoing SLAs, automatic version updates, and emergency fixes.',
          icon: ShieldCheck,
          categoryFilter: 'maintenance-plans',
          children: [
            { id: 'monthly-sec', label: 'Monthly Security Audits', categoryFilter: 'maintenance-plans' },
            { id: 'sla-support', label: '24/7 Priority Ticket SLA', categoryFilter: 'maintenance-plans' },
            { id: 'speed-tune', label: 'Server & Database Speed Tuning', categoryFilter: 'maintenance-plans' }
          ]
        }
      ]
    },
    {
      id: 'resources-legal',
      label: 'Knowledge & Licensing',
      icon: BookOpen,
      children: [
        {
          id: 'doc-guides',
          label: 'Documentation & Guides',
          description: 'Step-by-step guides, video tutorials, and technical manuals.',
          icon: FileText,
          view: 'documentation',
          children: [
            { id: 'install-guides', label: 'Step-by-step Installation Guides', view: 'documentation' },
            { id: 'api-spec', label: 'API Endpoints & Swagger Docs', view: 'documentation' },
            { id: 'video-walkthroughs', label: 'Video Setup Walkthroughs', view: 'documentation' }
          ]
        },
        {
          id: 'license-center',
          label: 'License Center & Validation',
          description: 'Verify client domain activations, single vs extended terms.',
          icon: KeyRound,
          view: 'license-validator',
          children: [
            { id: 'val-tool', label: 'Instant Key & Domain Validator', view: 'license-validator' },
            { id: 'lic-terms', label: 'Single vs Extended License Terms', view: 'license-validator' },
            { id: 'reset-rules', label: 'Domain Activation & Reset Rules', view: 'license-validator' }
          ]
        },
        {
          id: 'author-hub',
          label: 'Author Hub & Affiliate Network',
          description: 'Sell your digital products or earn 15% referral commissions.',
          icon: Award,
          children: [
            { id: 'sell-scripts', label: 'Become a CodeMarket Author', view: 'admin' },
            { id: 'aff-rates', label: '15% Affiliate Commission Network', view: 'admin' },
            { id: 'payout-terms', label: 'Instant Monthly Author Payouts', view: 'admin' }
          ]
        }
      ]
    }
  ];

  const handleLevel3Click = (item: NavItemLevel3) => {
    if (item.categoryFilter) {
      setSelectedCategory(item.categoryFilter);
      setCurrentView('products');
    } else if (item.view) {
      setCurrentView(item.view);
    } else {
      setCurrentView('products');
    }
    setActiveDesktopLevel1(null);
    setActiveDesktopLevel2(null);
    setIsMobileMenuOpen(false);
  };

  const handleLevel2Click = (item: NavItemLevel2) => {
    if (item.categoryFilter) {
      setSelectedCategory(item.categoryFilter);
      setCurrentView('products');
    } else if (item.view) {
      setCurrentView(item.view);
    } else {
      setCurrentView('products');
    }
    setActiveDesktopLevel1(null);
    setActiveDesktopLevel2(null);
    setIsMobileMenuOpen(false);
  };

  return (
    <header className={`sticky top-0 z-40 bg-white/90 backdrop-blur-md text-slate-900 shadow-sm border-b border-slate-200/80 transition-all duration-700 ease-in-out ${
      isScrolled ? 'shadow-md bg-white/98' : ''
    }`}>
      {/* Top Banner Notice - Smoothly hides on 1st scroll */}
      <div className={`grid transition-[grid-template-rows,opacity,padding] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 text-white text-xs px-4 ${
        isScrolled ? 'grid-rows-[0fr] opacity-0 py-0 pointer-events-none' : 'grid-rows-[1fr] opacity-100 py-1.5'
      }`}>
        <div className="overflow-hidden">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <div className="flex items-center gap-2 overflow-hidden whitespace-nowrap">
              <span className="bg-white/20 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                NEW RELEASE
              </span>
              <span className="hidden sm:inline font-medium">
                PHP 8.3 & WP 6.6 Compatible Digital Items with 100% Guaranteed Source Code Access.
              </span>
              <span className="sm:hidden text-xs truncate">100% Guaranteed Source Code & License Manager</span>
            </div>
            <div className="flex items-center gap-4 text-blue-100 text-[11px] shrink-0">
              <button 
                onClick={() => setCurrentView('production-package')}
                className="bg-emerald-500/20 hover:bg-emerald-500/35 text-emerald-200 border border-emerald-400/30 px-2.5 py-0.5 rounded-md font-bold transition-colors duration-500 ease-in-out"
              >
                <span>PHP public_html Package</span>
              </button>
              <span className="text-blue-300">|</span>
              <button 
                onClick={() => setCurrentView('license-validator')}
                className="hover:text-white transition-colors duration-500 ease-in-out"
              >
                <span>License Validator</span>
              </button>
              <span className="text-blue-300">|</span>
              <button 
                onClick={() => setCurrentView('documentation')}
                className="hover:text-white transition-colors duration-500 ease-in-out hidden md:inline-block"
              >
                <span>Docs</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          
          {/* Brand Logo */}
          <div className="flex items-center gap-3 shrink-0">
            <button 
              onClick={() => {
                setSelectedCategory('all');
                setCurrentView('home');
              }}
              className="flex items-center gap-2.5 group text-left"
            >
              <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center shadow-xs border border-slate-800/30 backdrop-blur-sm group-hover:bg-slate-800 transition-colors duration-500 ease-in-out">
                <Code2 className="w-6 h-6 stroke-[2.2]" />
              </div>
              <div>
                <span className="text-xl font-extrabold tracking-tight text-slate-900 flex items-center gap-1">
                  Code<span className="text-blue-600">Market</span>
                </span>
                <span className="block text-[10px] font-semibold text-slate-500 -mt-1 tracking-wider uppercase">
                  Premium Digital Store
                </span>
              </div>
            </button>
          </div>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex flex-1 max-w-xl mx-4 relative" ref={searchRef}>
            <form onSubmit={handleSearchSubmit} className="w-full relative flex items-center">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setIsSearchFocused(true);
                }}
                onFocus={() => setIsSearchFocused(true)}
                placeholder="Search PHP scripts, WP plugins, HTML templates, tools..."
                className="w-full bg-slate-100/90 text-slate-900 placeholder-slate-400 text-sm rounded-xl pl-10 pr-24 py-2.5 border border-slate-200 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 focus:bg-white transition-colors duration-500 ease-in-out"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <button 
                type="submit"
                className="absolute right-1.5 top-1.5 bottom-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold px-4 rounded-xl shadow-xs border border-slate-700/30 backdrop-blur-sm transition-colors duration-500 ease-in-out"
              >
                Search
              </button>
            </form>

            {/* Instant Search Suggestions Dropdown */}
            {isSearchFocused && searchSuggestions.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white/95 backdrop-blur-xl border border-slate-200 rounded-2xl shadow-2xl overflow-hidden z-50 animate-fadeIn transition-all duration-700">
                <div className="p-2 text-[11px] font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-100 px-3 bg-slate-50/80">
                  Matching Products ({searchSuggestions.length})
                </div>
                <div className="divide-y divide-slate-100">
                  {searchSuggestions.map((product) => (
                    <button
                      key={product.id}
                      onClick={() => {
                        onSelectProduct(product);
                        setIsSearchFocused(false);
                      }}
                      className="w-full text-left p-3 hover:bg-slate-50 flex items-center justify-between transition-all duration-700 group transform scale-[0.98] hover:scale-100"
                    >
                      <div className="flex items-center gap-3">
                        <img 
                          src={product.thumbnail} 
                          alt={product.name} 
                          referrerPolicy="no-referrer"
                          className="w-10 h-8 object-cover rounded bg-slate-100"
                        />
                        <div>
                          <p className="text-xs font-semibold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-1">
                            {product.name}
                          </p>
                          <span className="text-[10px] text-slate-500">{product.categoryName}</span>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded border border-blue-100">
                        ${product.price}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* User & Cart Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Wishlist Button */}
            <button
              onClick={() => setCurrentView('wishlist')}
              className="relative p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100/90 backdrop-blur-sm rounded-xl transition-colors duration-500 ease-in-out"
              title="Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-pulse">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Cart Button */}
            <button
              id="navbar-cart-btn"
              onClick={() => {
                if (onOpenMiniCart) {
                  onOpenMiniCart();
                } else {
                  setCurrentView('cart');
                }
              }}
              className="relative flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold px-3.5 py-2 rounded-xl shadow-xs border border-slate-700/30 backdrop-blur-sm transition-colors duration-500 ease-in-out"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">Cart</span>
              <span className="bg-white/20 text-white text-[11px] font-black px-1.5 py-0.5 rounded-full">
                {cartCount}
              </span>
            </button>

            {/* User Account Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                className="flex items-center gap-2 bg-slate-100/90 hover:bg-slate-200/90 backdrop-blur-sm text-slate-800 text-xs font-semibold px-3 py-2 rounded-xl border border-slate-200/80 transition-colors duration-500 ease-in-out"
              >
                <div className="w-6 h-6 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xs">
                  {currentUser ? currentUser.name.charAt(0) : <User className="w-3.5 h-3.5" />}
                </div>
                <span className="hidden lg:inline max-w-[100px] truncate">
                  {currentUser ? currentUser.name : 'Sign In'}
                </span>
                <ChevronDown className={`w-3.5 h-3.5 text-slate-500 transition-transform duration-300 ${isUserMenuOpen ? 'rotate-180' : ''}`} />
              </button>

              {isUserMenuOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white border border-slate-200 rounded-2xl shadow-xl py-2 z-50 text-xs animate-fadeIn">
                  <div className="px-4 py-2 border-b border-slate-100 bg-slate-50/50">
                    <p className="font-bold text-slate-900 truncate">{currentUser ? currentUser.name : 'Guest User'}</p>
                    <p className="text-[11px] text-slate-500 truncate">{currentUser ? currentUser.email : 'Not signed in'}</p>
                  </div>

                  {!currentUser ? (
                    <div className="p-2 space-y-1.5">
                      <button
                        onClick={() => {
                          setIsUserMenuOpen(false);
                          if (onOpenAuth) onOpenAuth('signin');
                        }}
                        className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 rounded-xl text-center transition-all duration-200 transform hover:scale-[0.98]"
                      >
                        Sign In
                      </button>
                      <button
                        onClick={() => {
                          setIsUserMenuOpen(false);
                          if (onOpenAuth) onOpenAuth('signup');
                        }}
                        className="w-full bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold py-2 rounded-xl text-center transition-all duration-200"
                      >
                        Create Free Account
                      </button>
                    </div>
                  ) : (
                    <div className="py-1 divide-y divide-slate-100">
                      <div className="py-1">
                        <button
                          onClick={() => {
                            setCurrentView('dashboard');
                            setIsUserMenuOpen(false);
                          }}
                          className="w-full text-left px-4 py-2 hover:bg-slate-50 text-slate-700 flex items-center gap-2.5"
                        >
                          <User className="w-4 h-4 text-blue-600" />
                          <span>Customer Dashboard</span>
                        </button>
                        
                        <button
                          onClick={() => {
                            setCurrentView('dashboard/downloads');
                            setIsUserMenuOpen(false);
                          }}
                          className="w-full text-left px-4 py-2 hover:bg-slate-50 text-slate-700 flex items-center gap-2.5"
                        >
                          <ShoppingBag className="w-4 h-4 text-emerald-600" />
                          <span>My Downloads & Keys</span>
                        </button>

                        <button
                          onClick={() => {
                            setCurrentView('dashboard/support');
                            setIsUserMenuOpen(false);
                          }}
                          className="w-full text-left px-4 py-2 hover:bg-slate-50 text-slate-700 flex items-center gap-2.5"
                        >
                          <HelpCircle className="w-4 h-4 text-amber-600" />
                          <span>Support Tickets</span>
                        </button>
                      </div>

                      <div className="py-1">
                        <button
                          onClick={() => {
                            setCurrentView('admin');
                            setIsUserMenuOpen(false);
                          }}
                          className="w-full text-left px-4 py-2 hover:bg-indigo-50 text-indigo-700 font-bold flex items-center gap-2.5"
                        >
                          <ShieldCheck className="w-4 h-4 text-indigo-600" />
                          <span>Admin Control Panel</span>
                        </button>

                        <button
                          onClick={() => {
                            setCurrentUser(null);
                            StorageService.setAuthUser(null);
                            setIsUserMenuOpen(false);
                          }}
                          className="w-full text-left px-4 py-2 hover:bg-rose-50 text-rose-600 font-bold flex items-center gap-2.5"
                        >
                          <LogOut className="w-4 h-4 text-rose-500" />
                          <span>Sign Out</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden min-w-[44px] min-h-[44px] p-2.5 text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-all duration-300 transform active:scale-[0.94] flex items-center justify-center"
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6 text-slate-900" /> : <Menu className="w-6 h-6 text-slate-700" />}
            </button>
          </div>
        </div>
      </div>

      {/* MULTI-LEVEL DESKTOP NAVIGATION BAR (DEPTH 3) */}
      <div className="bg-slate-50/90 border-t border-slate-200/80 hidden md:block" ref={desktopMenuRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-2 py-2 text-[13px] relative overflow-visible whitespace-nowrap">
            
            {/* Quick All Categories Button */}
            <button
              onClick={() => {
                setSelectedCategory('all');
                setCurrentView('products');
                setActiveDesktopLevel1(null);
                setActiveDesktopLevel2(null);
              }}
              className={`px-3.5 py-2 rounded-xl font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors duration-500 ease-in-out ${
                selectedCategory === 'all' && currentView === 'products' && !activeDesktopLevel1
                  ? 'bg-slate-900 text-white shadow-xs hover:bg-slate-800'
                  : 'text-slate-700 hover:bg-slate-200/70 hover:text-slate-900'
              }`}
            >
              <span className="whitespace-nowrap">All Items</span>
            </button>

            {/* Depth 3 Top-Level Menu Items */}
            {MULTILEVEL_NAV_TREE.map((lvl1) => {
              const Icon = lvl1.icon;
              const isLevel1Active = activeDesktopLevel1 === lvl1.id;
              const isRightAligned = lvl1.id === 'resources-legal';

              return (
                <div 
                  key={lvl1.id} 
                  className="relative group shrink-0"
                  onMouseEnter={() => {
                    setActiveDesktopLevel1(lvl1.id);
                    if (lvl1.children && lvl1.children.length > 0) {
                      setActiveDesktopLevel2(lvl1.children[0].id);
                    }
                  }}
                  onMouseLeave={() => {
                    setActiveDesktopLevel1(null);
                    setActiveDesktopLevel2(null);
                  }}
                >
                  <button
                    onClick={() => {
                      if (isLevel1Active) {
                        setActiveDesktopLevel1(null);
                        setActiveDesktopLevel2(null);
                      } else {
                        setActiveDesktopLevel1(lvl1.id);
                        if (lvl1.children && lvl1.children.length > 0) {
                          setActiveDesktopLevel2(lvl1.children[0].id);
                        }
                      }
                    }}
                    className={`px-3.5 py-2 rounded-xl font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors duration-500 ease-in-out ${
                      isLevel1Active
                        ? 'bg-slate-900 text-white shadow-xs hover:bg-slate-800'
                        : 'text-slate-700 hover:bg-slate-200/70 hover:text-slate-900'
                    }`}
                  >
                    <span className="whitespace-nowrap">{lvl1.label}</span>
                    {lvl1.badge && (
                      <span className={`text-[9px] font-black px-1.5 py-0.5 rounded whitespace-nowrap shrink-0 ${
                        isLevel1Active ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-800'
                      }`}>
                        {lvl1.badge}
                      </span>
                    )}
                    <ChevronDown className={`w-3.5 h-3.5 shrink-0 transition-transform duration-300 ${isLevel1Active ? 'rotate-180' : ''}`} />
                  </button>

                  {/* LEVEL 2 & LEVEL 3 DESKTOP MEGA FLYOUT */}
                  {isLevel1Active && lvl1.children && (
                    <div 
                      className={`absolute ${isRightAligned ? 'right-0' : 'left-0'} top-full pt-1.5 z-50`}
                    >
                      <div className="w-[680px] bg-white/95 backdrop-blur-xl border border-slate-200/90 rounded-2xl shadow-2xl overflow-hidden flex animate-fadeIn transition-all duration-300">
                      {/* LEVEL 2 COLUMN */}
                      <div className="w-2/5 bg-slate-50/80 backdrop-blur-md border-r border-slate-200/80 p-2.5 space-y-1">
                        <div className="px-3 py-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                          Categories & Modules (Level 2)
                        </div>
                        {lvl1.children.map((lvl2) => {
                          const L2Icon = lvl2.icon || Code2;
                          const isL2Active = activeDesktopLevel2 === lvl2.id;

                          return (
                            <button
                              key={lvl2.id}
                              onMouseEnter={() => setActiveDesktopLevel2(lvl2.id)}
                              onClick={() => handleLevel2Click(lvl2)}
                              className={`w-full text-left p-2.5 rounded-xl transition-colors duration-500 ease-in-out flex items-center justify-between group ${
                                isL2Active
                                  ? 'bg-white text-slate-900 font-bold shadow-xs border border-slate-200/90'
                                  : 'text-slate-700 hover:bg-slate-200/50 hover:text-slate-900'
                              }`}
                            >
                              <div className="flex items-center gap-2.5">
                                <L2Icon className={`w-4 h-4 transition-colors duration-300 ${isL2Active ? 'text-slate-900' : 'text-slate-500'}`} />
                                <div>
                                  <span className="text-xs block leading-tight">{lvl2.label}</span>
                                  {lvl2.badge && (
                                    <span className="text-[9px] text-indigo-600 font-semibold">{lvl2.badge}</span>
                                  )}
                                </div>
                              </div>
                              <ChevronRight className={`w-3.5 h-3.5 text-slate-400 group-hover:text-slate-900 transition-all duration-300 ${isL2Active ? 'translate-x-0.5 text-slate-900' : ''}`} />
                            </button>
                          );
                        })}
                      </div>

                      {/* LEVEL 3 SUB-ITEMS COLUMN */}
                      <div className="w-3/5 p-4 bg-white/95 backdrop-blur-md flex flex-col justify-between">
                        {(() => {
                          const selectedL2 = lvl1.children.find(c => c.id === activeDesktopLevel2) || lvl1.children[0];
                          if (!selectedL2) return null;

                          return (
                            <div className="space-y-3">
                              <div>
                                <div className="flex items-center justify-between gap-2">
                                  <div className="flex items-center gap-2">
                                    <h4 className="font-extrabold text-slate-900 text-sm">{selectedL2.label}</h4>
                                    {selectedL2.badge && (
                                      <span className="bg-slate-100 text-slate-800 text-[9px] font-bold px-2 py-0.5 rounded border border-slate-200/80">
                                        {selectedL2.badge}
                                      </span>
                                    )}
                                  </div>
                                  <button
                                    onClick={() => handleLevel2Click(selectedL2)}
                                    className="text-[11px] font-bold text-slate-800 hover:text-blue-600 hover:underline flex items-center gap-1 shrink-0 transition-colors duration-300"
                                  >
                                    View Category →
                                  </button>
                                </div>
                                {selectedL2.description && (
                                  <p className="text-slate-500 text-[11px] mt-0.5 line-clamp-2">{selectedL2.description}</p>
                                )}
                              </div>

                              <div className="border-t border-slate-100 pt-2 space-y-1">
                                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                                  Sub-Modules & Solutions (Depth 3)
                                </span>
                                {selectedL2.children && selectedL2.children.length > 0 ? (
                                  selectedL2.children.map((lvl3) => (
                                    <button
                                      key={lvl3.id}
                                      onClick={() => handleLevel3Click(lvl3)}
                                      className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-slate-800 hover:bg-slate-100/90 hover:text-blue-600 transition-colors duration-300 ease-in-out flex items-center justify-between group border border-transparent hover:border-slate-200/60"
                                    >
                                      <div className="flex items-center gap-2">
                                        <div className="w-1.5 h-1.5 rounded-full bg-slate-300 group-hover:bg-blue-600 transition-colors duration-300" />
                                        <span>{lvl3.label}</span>
                                      </div>
                                      {lvl3.badge ? (
                                        <span className="bg-emerald-100 text-emerald-800 text-[9px] font-bold px-1.5 py-0.2 rounded">
                                          {lvl3.badge}
                                        </span>
                                      ) : (
                                        <ChevronRight className="w-3 h-3 text-slate-300 group-hover:text-blue-600 transition-colors duration-300" />
                                      )}
                                    </button>
                                  ))
                                ) : (
                                  <button
                                    onClick={() => handleLevel2Click(selectedL2)}
                                    className="w-full text-left px-3 py-2 bg-slate-100/90 text-slate-800 hover:bg-slate-200/80 rounded-xl font-bold text-xs flex items-center justify-between transition-colors duration-300 ease-in-out border border-slate-200/80"
                                  >
                                    <span>Explore All {selectedL2.label}</span>
                                    <ChevronRight className="w-4 h-4" />
                                  </button>
                                )}
                              </div>
                            </div>
                          );
                        })()}

                        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px]">
                          <span className="text-slate-400 italic">100% Unencrypted Source Code</span>
                          <button
                            onClick={() => {
                              setSelectedCategory('all');
                              setCurrentView('products');
                              setActiveDesktopLevel1(null);
                            }}
                            className="text-slate-900 font-bold hover:text-blue-600 hover:underline transition-colors duration-300"
                          >
                            Browse Entire Store →
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                </div>
              );
            })}

            {/* Direct Quick Links */}
            <button
              onClick={() => {
                setCurrentView('license-validator');
                setActiveDesktopLevel1(null);
              }}
              className="px-3 py-2 rounded-xl font-semibold text-slate-700 hover:bg-slate-200/80 hover:text-slate-900 transition-all duration-300 transform scale-[0.94] hover:scale-100 flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <span className="whitespace-nowrap">License Validator</span>
            </button>

            <button
              onClick={() => {
                setCurrentView('documentation');
                setActiveDesktopLevel1(null);
              }}
              className="px-3 py-2 rounded-xl font-semibold text-slate-700 hover:bg-slate-200/80 hover:text-slate-900 transition-all duration-300 transform scale-[0.94] hover:scale-100 flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <span className="whitespace-nowrap">Docs</span>
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE DRAWER ACCORDION MENU (DEPTH 3 WITH 44PX TOUCH TARGETS) */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-200 px-4 pt-4 pb-6 space-y-4 max-h-[85vh] overflow-y-auto animate-fadeIn">
          {/* Mobile Search Input */}
          <form onSubmit={handleSearchSubmit} className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search scripts, themes..."
              className="w-full bg-slate-100 text-slate-900 placeholder-slate-400 text-sm rounded-xl pl-10 pr-4 py-3 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
          </form>

          {/* Depth 3 Mobile Accordion Tree */}
          <div className="space-y-2 pt-1">
            <div className="text-[11px] font-black text-slate-400 uppercase tracking-wider mb-2">
              Multi-Level Store Directory (Depth 3)
            </div>

            {/* All Products Option */}
            <button
              onClick={() => {
                setSelectedCategory('all');
                setCurrentView('products');
                setIsMobileMenuOpen(false);
              }}
              className={`w-full text-left px-3.5 min-h-[44px] rounded-xl text-xs font-bold flex items-center justify-between transition-all duration-300 transform active:scale-[0.94] ${
                selectedCategory === 'all' && currentView === 'products' ? 'bg-blue-600 text-white shadow-sm' : 'bg-slate-100 text-slate-800 hover:bg-slate-200'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Boxes className="w-4 h-4" />
                <span>All Digital Products</span>
              </div>
              <ChevronRight className="w-4 h-4 opacity-70" />
            </button>

            {/* Level 1 Mobile Loop */}
            {MULTILEVEL_NAV_TREE.map((lvl1) => {
              const L1Icon = lvl1.icon || Boxes;
              const isL1Expanded = expandedMobileLevel1 === lvl1.id;

              return (
                <div key={lvl1.id} className="border border-slate-200/90 rounded-2xl overflow-hidden bg-slate-50/50">
                  <button
                    onClick={() => {
                      if (isL1Expanded) {
                        setExpandedMobileLevel1(null);
                        setExpandedMobileLevel2(null);
                      } else {
                        setExpandedMobileLevel1(lvl1.id);
                      }
                    }}
                    className="w-full text-left px-3.5 min-h-[44px] text-xs font-bold text-slate-900 flex items-center justify-between bg-slate-100/90 hover:bg-slate-200/80 transition-all duration-300 transform active:scale-[0.98]"
                  >
                    <div className="flex items-center gap-2.5">
                      <L1Icon className="w-4 h-4 text-blue-600" />
                      <span>{lvl1.label}</span>
                      {lvl1.badge && (
                        <span className="bg-blue-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded">
                          {lvl1.badge}
                        </span>
                      )}
                    </div>
                    <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform duration-300 ${isL1Expanded ? 'rotate-180 text-blue-600' : ''}`} />
                  </button>

                  {/* Level 2 Mobile Expansion */}
                  {isL1Expanded && lvl1.children && (
                    <div className="p-2 space-y-1.5 bg-white border-t border-slate-200">
                      {lvl1.children.map((lvl2) => {
                        const L2Icon = lvl2.icon || Code2;
                        const isL2Expanded = expandedMobileLevel2 === lvl2.id;

                        return (
                          <div key={lvl2.id} className="border border-slate-200/70 rounded-xl overflow-hidden bg-slate-50/40">
                            <button
                              onClick={() => {
                                if (isL2Expanded) {
                                  setExpandedMobileLevel2(null);
                                } else {
                                  setExpandedMobileLevel2(lvl2.id);
                                }
                              }}
                              className="w-full text-left px-3 min-h-[44px] text-xs font-semibold text-slate-800 flex items-center justify-between hover:bg-slate-100/70 transition-all duration-200"
                            >
                              <div className="flex items-center gap-2.5">
                                <L2Icon className="w-4 h-4 text-indigo-600" />
                                <div>
                                  <span className="block font-bold">{lvl2.label}</span>
                                  {lvl2.badge && (
                                    <span className="text-[9px] text-blue-600 font-semibold">{lvl2.badge}</span>
                                  )}
                                </div>
                              </div>
                              <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${isL2Expanded ? 'rotate-180 text-indigo-600' : ''}`} />
                            </button>

                            {/* Level 3 Mobile Expansion */}
                            {isL2Expanded && (
                              <div className="p-2 bg-slate-100/70 border-t border-slate-200/70 space-y-1">
                                <button
                                  onClick={() => handleLevel2Click(lvl2)}
                                  className="w-full text-left px-3 min-h-[44px] bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-lg text-xs font-bold flex items-center justify-between transition-colors border border-blue-100 mb-1"
                                >
                                  <span>View All {lvl2.label}</span>
                                  <ChevronRight className="w-4 h-4 text-blue-600" />
                                </button>

                                {lvl2.children && lvl2.children.length > 0 && lvl2.children.map((lvl3) => (
                                  <button
                                    key={lvl3.id}
                                    onClick={() => handleLevel3Click(lvl3)}
                                    className="w-full text-left px-3 min-h-[44px] rounded-lg text-xs text-slate-800 hover:bg-white hover:text-blue-600 transition-all duration-200 flex items-center justify-between font-medium active:scale-[0.98]"
                                  >
                                    <div className="flex items-center gap-2 pl-2">
                                      <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                                      <span>{lvl3.label}</span>
                                    </div>
                                    {lvl3.badge ? (
                                      <span className="bg-emerald-100 text-emerald-800 text-[9px] font-bold px-1.5 py-0.5 rounded">
                                        {lvl3.badge}
                                      </span>
                                    ) : (
                                      <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                                    )}
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Quick Nav Account Links */}
          <div className="border-t border-slate-200 pt-3 space-y-2 text-xs">
            <button
              onClick={() => {
                setCurrentView('dashboard');
                setIsMobileMenuOpen(false);
              }}
              className="w-full text-left px-3.5 min-h-[44px] bg-slate-100 text-slate-800 rounded-xl flex items-center gap-2.5 font-semibold hover:bg-slate-200 transition-all duration-300 transform active:scale-[0.94]"
            >
              <User className="w-4 h-4 text-blue-600" />
              <span>Customer Account Dashboard</span>
            </button>

            <button
              onClick={() => {
                setCurrentView('admin');
                setIsMobileMenuOpen(false);
              }}
              className="w-full text-left px-3.5 min-h-[44px] bg-indigo-50 text-indigo-700 border border-indigo-200 rounded-xl flex items-center gap-2.5 font-bold hover:bg-indigo-100 transition-all duration-300 transform active:scale-[0.94]"
            >
              <ShieldCheck className="w-4 h-4 text-indigo-600" />
              <span>Admin Panel & RBAC</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

