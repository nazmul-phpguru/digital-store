import { Product, LicenseOption, SupportPlan, Coupon, Order, LicenseRecord, DownloadEntitlement, SupportTicket, RoleDefinition, UserAccount } from './types';

export const DEFAULT_LICENSE_OPTIONS: LicenseOption[] = [
  {
    id: 'single',
    name: 'Single Website License',
    priceMultiplier: 1,
    basePrice: 0,
    allowedActivations: 1,
    supportMonths: 6,
    updateMonths: -1, // Lifetime updates
    commercialUse: true,
    resaleRights: false,
    description: 'Use on 1 domain or website for personal or commercial client project.'
  },
  {
    id: 'multiple',
    name: 'Multi-Site License (5 Domains)',
    priceMultiplier: 2.2,
    basePrice: 0,
    allowedActivations: 5,
    supportMonths: 6,
    updateMonths: -1,
    commercialUse: true,
    resaleRights: false,
    description: 'Use on up to 5 domains or websites for client or internal projects.'
  },
  {
    id: 'extended',
    name: 'Extended Commercial License',
    priceMultiplier: 4.5,
    basePrice: 0,
    allowedActivations: 10,
    supportMonths: 12,
    updateMonths: -1,
    commercialUse: true,
    resaleRights: true,
    description: 'Include in an end-product that is sold or charged to end users.'
  },
  {
    id: 'unlimited',
    name: 'Unlimited Developer License',
    priceMultiplier: 7.0,
    basePrice: 0,
    allowedActivations: -1, // Unlimited
    supportMonths: 12,
    updateMonths: -1,
    commercialUse: true,
    resaleRights: true,
    description: 'Unlimited domain activations, source code access & priority developer support.'
  }
];

export const SUPPORT_PLANS: SupportPlan[] = [
  {
    id: 'standard-6',
    name: 'Standard 6 Months Support',
    durationMonths: 6,
    price: 0,
    description: 'Included free: bug fixes, item updates & author ticket support.'
  },
  {
    id: 'extended-12',
    name: 'Extend Support to 12 Months',
    durationMonths: 12,
    price: 14.70,
    description: 'Save 30% on an additional 6 months of dedicated technical support.'
  }
];

export const SAMPLE_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    slug: 'stackpos-pro-point-of-sale-inventory',
    name: 'StackPOS Pro - Multi-Store Point of Sale & Inventory System',
    category: 'php-scripts',
    categoryName: 'PHP Applications & Scripts',
    tagline: 'Complete Cloud-based POS, Stock Management & Multi-Outlet Billing Solution',
    description: 'StackPOS Pro is a full-featured PHP/MySQL Point of Sale application designed for retail stores, restaurants, and wholesale businesses. Features real-time inventory tracking, barcode printing, thermal receipt printing, offline sync, and multi-currency reporting.',
    fullOverview: `StackPOS Pro is built on PHP 8.2 and modern Vanilla JS frontend. It empowers business owners to run single or multi-store retail outlets with real-time stock sync, offline transaction queuing, customer loyalty points, supplier purchasing orders, and comprehensive financial analytics.

Key Highlights:
- Fast POS Checkout UI built for touchscreen & barcode scanners
- Thermal Receipt printing (80mm & 58mm) via Web Bluetooth & Raw BT
- Offline support with automatic server sync upon connection
- Multi-warehouse inventory transfers & low-stock SMS alerts
- Integrated Stripe, PayPal, Razorpay & Cash payment adapters
- Detailed P&L Statements, Daily Sales Digest & Tax Reports`,
    features: [
      'Multi-Outlet & Multi-Warehouse Management',
      'Barcode & QR Code Printing with Thermal Printer Support',
      'Offline Checkout Mode with LocalStorage Auto-Sync',
      'Customer Loyalty Program & Store Credit System',
      'Supplier Purchase Orders & Receiving Workflows',
      'Role-based Access Control (Admin, Cashier, Manager, Inventory Staff)',
      'RESTful API Endpoints for Mobile App Integration',
      'Multi-Currency & VAT/GST Tax Rule Engine'
    ],
    includedFiles: [
      'PHP Source Files (.php)',
      'MySQL Database Schema (.sql)',
      'JavaScript Modules & Utilities (.js)',
      'CSS Stylesheets (.css)',
      'Documentation PDF & Online Manual',
      'Sample Seeder Data (.sql)'
    ],
    requirements: [
      'PHP 8.1 or PHP 8.2+',
      'MySQL 5.7+ or MariaDB 10.3+',
      'PDO PHP Extension',
      'OpenSSL & cURL Extensions',
      'GD or Imagick Library for Barcodes',
      'Apache .htaccess rewrite enabled'
    ],
    compatibility: {
      php: 'PHP 8.1 - 8.3',
      browsers: ['Chrome', 'Firefox', 'Safari', 'Edge'],
      databases: ['MySQL 5.7+', 'MariaDB 10.3+']
    },
    price: 49,
    originalPrice: 69,
    rating: 4.9,
    reviewCount: 128,
    salesCount: 1482,
    lastUpdated: '2026-07-28',
    currentVersion: '2.4.0',
    thumbnail: 'https://picsum.photos/seed/stackpos/800/500',
    gallery: [
      'https://picsum.photos/seed/pos-dash/1200/800',
      'https://picsum.photos/seed/pos-checkout/1200/800',
      'https://picsum.photos/seed/pos-reports/1200/800'
    ],
    demoUrl: 'https://demo.example.com/stackpos',
    tags: ['pos', 'inventory', 'point of sale', 'php script', 'retail', 'billing'],
    isFeatured: true,
    isBestSeller: true,
    licenseOptions: DEFAULT_LICENSE_OPTIONS,
    versions: [
      {
        version: '2.4.0',
        releaseDate: '2026-07-28',
        changelog: [
          'Added web-bluetooth thermal printer support for 80mm receipts',
          'Improved barcode scanner speed by 40%',
          'Added multi-currency auto conversion rate updater via API',
          'Fixed minor tax rounding issue on split payments'
        ],
        minPhpVersion: '8.1',
        fileSize: '24.5 MB',
        downloadFilename: 'stackpos-pro-v2.4.0.zip'
      },
      {
        version: '2.3.1',
        releaseDate: '2026-05-12',
        changelog: [
          'Added export to Excel/CSV for all stock ledger records',
          'Updated database schema for PHP 8.2 strict typing'
        ],
        minPhpVersion: '8.1',
        fileSize: '23.8 MB',
        downloadFilename: 'stackpos-pro-v2.3.1.zip'
      }
    ],
    reviews: [
      {
        id: 'rev-1',
        userName: 'Alex Riviera',
        rating: 5,
        date: '2026-07-29',
        verifiedPurchase: true,
        licenseUsed: 'Extended Commercial License',
        title: 'Outstanding POS system for retail stores!',
        comment: 'We deployed StackPOS Pro across 4 retail locations. The thermal printing works seamlessly and offline mode saved us during an internet outage last week!',
        helpfulCount: 24
      },
      {
        id: 'rev-2',
        userName: 'TechCraft Solutions',
        rating: 5,
        date: '2026-07-15',
        verifiedPurchase: true,
        licenseUsed: 'Single Website License',
        title: 'Super clean PHP codebase and great support',
        comment: 'The PHP code is exceptionally clean, well-commented, and easy to extend. The author replied to my ticket within 2 hours with exact instructions.',
        helpfulCount: 18
      }
    ]
  },
  {
    id: 'prod-2',
    slug: 'saasdesk-ai-customer-support-ticket-system',
    name: 'SaaSDesk - AI Support Ticket & Live Chat Platform',
    category: 'php-scripts',
    categoryName: 'PHP Applications & Scripts',
    tagline: 'Self-Hosted AI Helpdesk with Knowledge Base, Live Chat & Gemini AI Auto-Responder',
    description: 'SaaSDesk turns your support workflows into automated high-efficiency channels. Includes smart auto-summarization, Knowledge Base article generator, automated routing, SLA escalation timers, and embedded widget generator.',
    fullOverview: `SaaSDesk is a self-hosted support desk platform engineered for digital product sellers, software companies, and agencies. Built with pure PHP 8.2 and custom MVC architecture, it connects with Google Gemini AI to auto-draft intelligent ticket responses based on your product documentation.

Key Highlights:
- Embeddable JavaScript Chat & Help Widget for external websites
- Gemini AI Auto-Responder & Ticket Summarizer
- Multi-Product Purchase Code verification integration
- Custom SLA Rules & Automatic Staff Escalations
- Knowledge Base with instant live search & SEO friendly URLs
- Canned responses, macros, and file attachment handling`,
    features: [
      'Gemini AI Smart Ticket Assistant & Article Generator',
      'Embeddable Responsive Support Widget Generator',
      'Envato / ThemeForest Purchase Code Verification Integration',
      'Knowledge Base with Category Trees & Feedback Thumbs',
      'SLA Manager with Countdown Timers & Email Escalations',
      'Custom Ticket Fields (Dropdowns, Text, Checkboxes)',
      'Granular Agent Permissions & Department Routing',
      'Full REST API for custom CRM integrations'
    ],
    includedFiles: [
      'PHP Source Files (.php)',
      'JavaScript Chat Widget Bundle (.js)',
      'MySQL Schema Script (.sql)',
      'Installation Setup Wizard Script',
      'API Documentation Postman Collection'
    ],
    requirements: [
      'PHP 8.1 / 8.2 / 8.3',
      'MySQL 5.7+ or PostgreSQL 12+',
      'cURL Extension for Gemini AI API',
      'Cron job capability for SLA timers'
    ],
    compatibility: {
      php: 'PHP 8.1 - 8.3',
      browsers: ['Chrome', 'Firefox', 'Safari', 'Edge'],
      databases: ['MySQL', 'PostgreSQL']
    },
    price: 59,
    originalPrice: 89,
    rating: 5.0,
    reviewCount: 94,
    salesCount: 1120,
    lastUpdated: '2026-08-01',
    currentVersion: '3.1.0',
    thumbnail: 'https://picsum.photos/seed/saasdesk/800/500',
    gallery: [
      'https://picsum.photos/seed/desk-dash/1200/800',
      'https://picsum.photos/seed/desk-ticket/1200/800',
      'https://picsum.photos/seed/desk-widget/1200/800'
    ],
    demoUrl: 'https://demo.example.com/saasdesk',
    tags: ['helpdesk', 'support ticket', 'ai desk', 'live chat', 'gemini ai', 'php'],
    isFeatured: true,
    isNewRelease: true,
    licenseOptions: DEFAULT_LICENSE_OPTIONS,
    versions: [
      {
        version: '3.1.0',
        releaseDate: '2026-08-01',
        changelog: [
          'Upgraded Gemini AI model handler to flash-3.5 engine',
          'Added support for custom webhook triggers on ticket status change',
          'Optimized database index query speed on 500k+ ticket archives'
        ],
        minPhpVersion: '8.1',
        fileSize: '18.2 MB',
        downloadFilename: 'saasdesk-v3.1.0.zip'
      }
    ],
    reviews: [
      {
        id: 'rev-3',
        userName: 'David Miller',
        rating: 5,
        date: '2026-08-01',
        verifiedPurchase: true,
        licenseUsed: 'Single Website License',
        title: 'The AI auto-responder is a game changer!',
        comment: 'We hooked SaaSDesk up with our product docs and the AI answers 60% of pre-sales questions automatically. Super impressed.',
        helpfulCount: 31
      }
    ]
  },
  {
    id: 'prod-3',
    slug: 'aurapress-speed-performance-wordpress-theme',
    name: 'AuraPress - Ultra-Fast Performance WordPress Theme',
    category: 'wordpress-themes',
    categoryName: 'WordPress Themes & Plugins',
    tagline: 'Lightweight, Core Web Vitals 100/100 Gutenberg & Elementor Compatible Theme',
    description: 'AuraPress is built for speed-obsessed creators, agency owners, and e-commerce stores. Achieves 100/100 Google PageSpeed scores out of the box with zero heavy bloat, built-in critical CSS, and native WooCommerce integration.',
    fullOverview: `AuraPress redefines WordPress theme performance. Weighing under 40KB on fresh install, AuraPress loads in under 0.4 seconds. It features custom header/footer builders, mega-menu support, dark mode toggles, and 45+ pre-built starter site templates that import in 1 click.

Key Highlights:
- 100/100 Core Web Vitals Guaranteed (LCP < 0.6s, CLS 0.00)
- Native Gutenberg & Elementor Page Builder support
- WooCommerce High-Performance Order Storage (HPOS) ready
- Built-in Schema.org rich snippet generator
- Dynamic typography scaling with CSS clamp()`,
    features: [
      'Under 40KB Total Page Payload with Zero External Dependencies',
      '1-Click Demo Import with 45+ Starter Layouts',
      'Advanced Header & Footer Visual Drag-and-Drop Builder',
      'WooCommerce AJAX Quick View, Sticky Cart & Slide-Out Panel',
      'Built-in Critical CSS Generator & WebP Image Converter',
      'Dark Mode / Light Mode Auto Switcher',
      'Translation Ready with WPML & Polylang Compatibility'
    ],
    includedFiles: [
      'AuraPress Theme File (.zip)',
      'AuraPress Child Theme (.zip)',
      'Demo Content XML Files',
      'Custom Gutenberg Block Addon Plugin'
    ],
    requirements: [
      'WordPress 6.3 or higher',
      'PHP 8.0 or higher',
      'MySQL 5.7+'
    ],
    compatibility: {
      wordpress: 'WordPress 6.3 - 6.6+',
      php: 'PHP 8.0 - 8.3'
    },
    price: 59,
    originalPrice: 79,
    rating: 4.95,
    reviewCount: 310,
    salesCount: 3840,
    lastUpdated: '2026-07-20',
    currentVersion: '4.2.0',
    thumbnail: 'https://picsum.photos/seed/aurapress/800/500',
    gallery: [
      'https://picsum.photos/seed/aura-home/1200/800',
      'https://picsum.photos/seed/aura-shop/1200/800'
    ],
    demoUrl: 'https://demo.example.com/aurapress',
    tags: ['wordpress theme', 'speed theme', 'elementor', 'gutenberg', 'woocommerce', 'seo'],
    isFeatured: true,
    isBestSeller: true,
    licenseOptions: DEFAULT_LICENSE_OPTIONS,
    versions: [
      {
        version: '4.2.0',
        releaseDate: '2026-07-20',
        changelog: ['Updated for WordPress 6.6 compatibility', 'Added 3 new SaaS agency starter layouts'],
        minWpVersion: '6.3',
        fileSize: '8.4 MB',
        downloadFilename: 'aurapress-v4.2.0.zip'
      }
    ],
    reviews: []
  },
  {
    id: 'prod-4',
    slug: 'seo-boost-pro-wordpress-schema-optimization-plugin',
    name: 'SEO-Boost Pro - Automated Schema & Technical SEO Plugin',
    category: 'wordpress-plugins',
    categoryName: 'WordPress Themes & Plugins',
    tagline: 'All-in-One Technical SEO, Schema JSON-LD, Sitemap & Broken Link Auto-Fixer',
    description: 'SEO-Boost Pro automates complex technical SEO for WordPress sites. Generates rich snippets for Google (Product, Article, FAQ, Local Business), builds instant XML/HTML sitemaps, manages 301 redirects, and audits internal linking structure.',
    fullOverview: `Stop paying monthly SaaS subscriptions for basic SEO tools. SEO-Boost Pro handles everything right inside WordPress with lightweight background processes that will never slow down your server.

Key Highlights:
- Auto-generates Schema JSON-LD for Products, Reviews, FAQs, Recipes & Courses
- Instant XML Sitemap Index generator with automatic search engine pinging
- 301 Redirect Manager with 404 error logger & auto-suggestion
- Internal Link Assistant suggesting relevant context links during writing
- Meta title & description bulk editor with AI snippet generator`,
    features: [
      'Comprehensive Schema JSON-LD Generator (18+ Schema Types)',
      'High-Speed XML Sitemap Generator (Product, Category, Post)',
      'Automated 404 Monitor & 301 Redirect Manager',
      'Contextual Internal Link Builder & Anchor Text Analyzer',
      'Breadcrumb Trail Generator with Schema markup',
      'Social Share Meta (OpenGraph & Twitter Cards) Previewer'
    ],
    includedFiles: [
      'SEO-Boost Pro Plugin ZIP',
      'Documentation PDF & Video Guide'
    ],
    requirements: [
      'WordPress 6.0+',
      'PHP 8.0+'
    ],
    compatibility: {
      wordpress: 'WordPress 6.0 - 6.6+',
      php: 'PHP 8.0 - 8.3'
    },
    price: 29,
    originalPrice: 49,
    rating: 4.88,
    reviewCount: 82,
    salesCount: 890,
    lastUpdated: '2026-07-10',
    currentVersion: '2.1.0',
    thumbnail: 'https://picsum.photos/seed/seoboost/800/500',
    gallery: [
      'https://picsum.photos/seed/seo-dash/1200/800'
    ],
    demoUrl: 'https://demo.example.com/seoboost',
    tags: ['wordpress plugin', 'seo', 'schema markup', 'sitemap', 'redirects'],
    isDeal: true,
    licenseOptions: DEFAULT_LICENSE_OPTIONS,
    versions: [
      {
        version: '2.1.0',
        releaseDate: '2026-07-10',
        changelog: ['Added Google Merchant product attribute schema fields'],
        minWpVersion: '6.0',
        fileSize: '3.2 MB',
        downloadFilename: 'seo-boost-pro-v2.1.0.zip'
      }
    ],
    reviews: []
  },
  {
    id: 'prod-5',
    slug: 'prestasync-multi-warehouse-prestashop-automation',
    name: 'PrestaSync - Multi-Warehouse Inventory & Shipping Module',
    category: 'prestashop-modules',
    categoryName: 'PrestaShop Modules & Themes',
    tagline: 'Automate Stock Synchronization, Multi-Warehouse Allocation & Shipping Labels',
    description: 'PrestaSync connects PrestaShop 8+ with multi-location warehouses, ERP systems, and courier APIs (DHL, FedEx, UPS). Automatically routes orders based on stock availability and nearest customer distance.',
    fullOverview: `Engineered specifically for high-volume PrestaShop merchants. PrestaSync prevents stock-outs, calculates live shipping rates across multiple warehouses, and auto-generates tracking numbers and commercial invoices.`,
    features: [
      'Multi-Warehouse Stock Allocation & Dynamic Order Routing',
      'Direct Carrier API Integration (DHL, FedEx, UPS, Royal Mail)',
      'Bulk PDF Shipping Label & Packing Slip Generator',
      'Automatic Stock Import/Export via Cron & FTP/SFTP',
      'Low Stock Notifications & Supplier Reorder Triggers'
    ],
    includedFiles: ['PrestaShop Module Zip File (.zip)', 'PDF Documentation'],
    requirements: ['PrestaShop 8.0+', 'PHP 8.1+'],
    compatibility: { prestashop: 'PrestaShop 8.0 - 8.2', php: 'PHP 8.1+' },
    price: 69,
    originalPrice: 99,
    rating: 4.9,
    reviewCount: 45,
    salesCount: 520,
    lastUpdated: '2026-06-25',
    currentVersion: '1.8.0',
    thumbnail: 'https://picsum.photos/seed/prestasync/800/500',
    gallery: ['https://picsum.photos/seed/presta-dash/1200/800'],
    demoUrl: 'https://demo.example.com/prestasync',
    tags: ['prestashop', 'module', 'inventory', 'shipping', 'warehouse'],
    licenseOptions: DEFAULT_LICENSE_OPTIONS,
    versions: [
      {
        version: '1.8.0',
        releaseDate: '2026-06-25',
        changelog: ['Added PrestaShop 8.2 compatibility'],
        fileSize: '6.1 MB',
        downloadFilename: 'prestasync-v1.8.0.zip'
      }
    ],
    reviews: []
  },
  {
    id: 'prod-6',
    slug: 'apexdashboard-saas-admin-html-template',
    name: 'ApexDashboard - Modern Modular SaaS & Admin HTML Template',
    category: 'website-templates',
    categoryName: 'Website Templates',
    tagline: 'Responsive Dark & Light Mode HTML5/CSS3 Dashboard Template with 80+ UI Pages',
    description: 'ApexDashboard is a clean, developer-friendly HTML5 admin dashboard template built with CSS Grid, Flexbox, and Vanilla JS. Zero heavy dependencies. Includes charts, data tables, analytics views, project boards, and auth pages.',
    fullOverview: `ApexDashboard offers clean modular design system token architecture. Easy to integrate into PHP, Rails, Django, Node, or Laravel backends. Features custom chart components, responsive sidebar drawer, and light/dark theme toggle.`,
    features: [
      '80+ Pre-built HTML Pages (Analytics, CRM, E-commerce, SaaS, Auth)',
      '100% Vanilla JavaScript & Pure CSS layout without jQuery',
      'Light Mode, Dark Mode & High Contrast Accessibility Modes',
      'Interactive Data Tables with Search, Filter & Pagination',
      'Responsive Mobile-First Navigation & Touch Drawer',
      'W3C Valid HTML5 Markup with 100/100 Lighthouse Performance'
    ],
    includedFiles: ['HTML5 Files', 'CSS Stylesheets & CSS Variable System', 'JS Modules', 'SVG Graphic Icons Pack'],
    requirements: ['Any modern web browser or web server'],
    compatibility: { browsers: ['Chrome', 'Firefox', 'Safari', 'Edge', 'Opera'] },
    price: 24,
    originalPrice: 35,
    rating: 4.92,
    reviewCount: 156,
    salesCount: 2410,
    lastUpdated: '2026-07-15',
    currentVersion: '3.0.0',
    thumbnail: 'https://picsum.photos/seed/apexdash/800/500',
    gallery: ['https://picsum.photos/seed/apex-preview/1200/800'],
    demoUrl: 'https://demo.example.com/apexdashboard',
    tags: ['admin template', 'html5', 'dashboard', 'saas ui', 'vanilla js'],
    isBestSeller: true,
    licenseOptions: DEFAULT_LICENSE_OPTIONS,
    versions: [
      {
        version: '3.0.0',
        releaseDate: '2026-07-15',
        changelog: ['Replaced chart dependencies with lightweight custom SVG charts'],
        fileSize: '12.1 MB',
        downloadFilename: 'apexdashboard-v3.0.0.zip'
      }
    ],
    reviews: []
  },
  {
    id: 'prod-7',
    slug: 'sqloptimizer-studio-database-profiler',
    name: 'SQLOptimizer Studio - Query Profiler & Database Migration Tool',
    category: 'developer-tools',
    categoryName: 'Developer Tools',
    tagline: 'Standalone PHP Developer Utility for MySQL Query Tuning & Schema Migrations',
    description: 'SQLOptimizer Studio analyzes slow database queries, generates recommended index paths, compares live database schemas across environments, and auto-generates zero-downtime migration scripts.',
    fullOverview: `Designed for backend PHP developers and database administrators. SQLOptimizer Studio runs as a single-file lightweight dev utility on local or staging servers, revealing missing indexes, duplicate queries, and query execution bottlenecks.`,
    features: [
      'Visual EXPLAIN Query Execution Plan Analyzer',
      'Database Schema Comparison (Dev vs Staging vs Production)',
      'Automatic Index Recommendation Engine',
      'Zero-Downtime SQL Migration Generator',
      'Export Schema to ERD Diagram PDF/SVG'
    ],
    includedFiles: ['PHP Developer Executable Script', 'User Manual PDF'],
    requirements: ['PHP 8.1+'],
    compatibility: { php: 'PHP 8.1 - 8.3', databases: ['MySQL', 'MariaDB', 'PostgreSQL'] },
    price: 45,
    originalPrice: 65,
    rating: 4.97,
    reviewCount: 68,
    salesCount: 640,
    lastUpdated: '2026-07-02',
    currentVersion: '1.5.0',
    thumbnail: 'https://picsum.photos/seed/sqlopt/800/500',
    gallery: ['https://picsum.photos/seed/sql-preview/1200/800'],
    demoUrl: 'https://demo.example.com/sqloptimizer',
    tags: ['developer tool', 'mysql', 'database', 'php utility', 'performance'],
    isNewRelease: true,
    licenseOptions: DEFAULT_LICENSE_OPTIONS,
    versions: [
      {
        version: '1.5.0',
        releaseDate: '2026-07-02',
        changelog: ['Added PostgreSQL query execution plan parser'],
        fileSize: '4.8 MB',
        downloadFilename: 'sqloptimizer-v1.5.0.zip'
      }
    ],
    reviews: []
  },
  {
    id: 'prod-8',
    slug: 'codemarket-premium-care-maintenance-subscription',
    name: 'CodeMarket Care - Dedicated Support & Maintenance Plan',
    category: 'maintenance-plans',
    categoryName: 'Maintenance & Support Subscriptions',
    tagline: '24/7 Dedicated Priority Technical Support, Auto-Updates & Emergency Hotfixes',
    description: 'Get total peace of mind for your store or app deployment. CodeMarket Care subscribers receive 24/7 priority ticket support (<2 hour response SLA), hands-on installation assistance, and direct core developer bug hotline.',
    fullOverview: `Subscribe to CodeMarket Care to get VIP developer support for all products purchased in your store account. Includes free license extensions, quarterly site health checks, and direct priority support escalation.`,
    features: [
      'Guaranteed < 2 Hour Response Time SLA',
      'Free VIP Product Installation & Server Setup Assistance',
      'Emergency Security Hotfix & Patch Dispatch',
      'Quarterly Database & Performance Health Audit',
      'Direct Priority Ticket Access to Core Product Authors'
    ],
    includedFiles: ['VIP Support Membership Pass', 'Service SLA Document'],
    requirements: ['Active CodeMarket Account'],
    compatibility: {},
    price: 99,
    originalPrice: 149,
    rating: 5.0,
    reviewCount: 38,
    salesCount: 290,
    lastUpdated: '2026-08-01',
    currentVersion: '2026.1',
    thumbnail: 'https://picsum.photos/seed/careplan/800/500',
    gallery: ['https://picsum.photos/seed/care-preview/1200/800'],
    demoUrl: 'https://codemarket.io/care',
    tags: ['maintenance', 'vip support', 'subscription', 'hotfix', 'sla'],
    licenseOptions: DEFAULT_LICENSE_OPTIONS,
    versions: [],
    reviews: []
  }
];

export const SAMPLE_COUPONS: Coupon[] = [
  {
    code: 'WELCOME20',
    discountType: 'percentage',
    discountValue: 20,
    minOrderAmount: 0,
    validUntil: '2026-12-31',
    description: '20% discount on your first digital product purchase'
  },
  {
    code: 'DEV10',
    discountType: 'fixed',
    discountValue: 10,
    minOrderAmount: 30,
    validUntil: '2026-12-31',
    description: '$10 OFF on orders above $30'
  }
];

export const SAMPLE_USER_ORDERS: Order[] = [
  {
    id: 'ord-1001',
    orderNumber: 'CM-2026-8942-X1',
    customerEmail: 'alex.developer@example.com',
    customerName: 'Alex Rivera',
    billingAddress: {
      company: 'Riviera Tech LLC',
      street: '100 Innovation Way, Suite 400',
      city: 'San Francisco',
      country: 'United States',
      vatNumber: 'US-9821039'
    },
    items: [
      {
        productId: 'prod-1',
        productName: 'StackPOS Pro - Multi-Store Point of Sale',
        licenseType: 'single',
        licenseName: 'Single Website License',
        unitPrice: 49,
        supportPrice: 0,
        totalPrice: 49,
        purchaseCode: 'CM-2026-8942-X9A',
        licenseKey: 'LIC-STACKPOS-8849-3321'
      }
    ],
    subtotal: 49,
    discountAmount: 0,
    taxAmount: 0,
    totalAmount: 49,
    paymentMethod: 'Credit Card (Stripe)',
    paymentStatus: 'paid',
    createdAt: '2026-07-29T14:22:00Z',
    invoiceNumber: 'INV-2026-00412'
  }
];

export const SAMPLE_LICENSES: LicenseRecord[] = [
  {
    licenseKey: 'LIC-STACKPOS-8849-3321',
    purchaseCode: 'CM-2026-8942-X9A',
    productId: 'prod-1',
    productName: 'StackPOS Pro - Multi-Store Point of Sale',
    customerEmail: 'alex.developer@example.com',
    licenseType: 'single',
    maxActivations: 1,
    activatedDomains: [
      { domain: 'pos.rivieratech.com', activatedAt: '2026-07-29T15:00:00Z' }
    ],
    status: 'active',
    supportExpiresAt: '2027-01-29T00:00:00Z',
    updatesExpiresAt: '2099-12-31T00:00:00Z',
    createdAt: '2026-07-29T14:22:00Z'
  }
];

export const SAMPLE_DOWNLOADS: DownloadEntitlement[] = [
  {
    id: 'dl-1',
    orderId: 'ord-1001',
    productId: 'prod-1',
    productName: 'StackPOS Pro - Multi-Store Point of Sale',
    version: '2.4.0',
    purchaseCode: 'CM-2026-8942-X9A',
    downloadCount: 3,
    maxDownloadsPerDay: 10,
    fileSize: '24.5 MB',
    fileName: 'stackpos-pro-v2.4.0.zip',
    lastDownloadedAt: '2026-07-30T10:15:00Z'
  }
];

export const SAMPLE_TICKETS: SupportTicket[] = [
  {
    id: 'tkt-201',
    ticketNumber: 'TKT-2026-081',
    productId: 'prod-1',
    productName: 'StackPOS Pro - Multi-Store Point of Sale',
    purchaseCode: 'CM-2026-8942-X9A',
    subject: 'Thermal bluetooth receipt printer configuration guidance',
    category: 'installation',
    priority: 'medium',
    status: 'open',
    createdAt: '2026-07-30T11:00:00Z',
    updatedAt: '2026-07-30T12:30:00Z',
    messages: [
      {
        id: 'msg-1',
        senderName: 'Alex Rivera',
        isStaff: false,
        content: 'Hi support team, how do I configure the 80mm ESC/POS bluetooth thermal printer on Android chrome browsers?',
        createdAt: '2026-07-30T11:00:00Z'
      },
      {
        id: 'msg-2',
        senderName: 'CodeMarket Tech Author',
        isStaff: true,
        content: 'Hello Alex! Go to Settings -> Hardware -> Thermal Printer, select "Web Bluetooth" mode and pair your printer MAC address. Make sure Bluetooth permissions are enabled in Chrome settings.',
        createdAt: '2026-07-30T12:30:00Z'
      }
    ]
  }
];

export const SAMPLE_BLOG_POSTS = [
  {
    id: 'blog-1',
    slug: 'php-8-3-performance-optimization-guide-for-e-commerce',
    title: 'PHP 8.3 Performance Optimization Guide for High-Traffic Applications',
    excerpt: 'Learn how OPcache preloading, JIT compilation, and database connection pooling can reduce server load by 60% and improve response time.',
    category: 'PHP & Backend Architecture',
    author: 'Senior PHP Architect',
    date: '2026-07-25',
    readTime: '6 min read',
    content: `Building high-performance PHP applications requires understanding how memory allocation, opcode caching, and database queries interact. In PHP 8.3, OPcache preloading coupled with JIT execution offers incredible performance gains.

Key Strategies:
1. **Enable OPcache Preloading**: Load core framework classes directly into shared memory on server boot.
2. **Use Prepared Statements with Type Hinting**: Avoid overhead of runtime type conversions.
3. **Database Index Strategy**: Ensure every SQL WHERE clause and JOIN foreign key has a composite index.`,
    tags: ['PHP 8.3', 'Performance', 'OpCache', 'MySQL']
  },
  {
    id: 'blog-2',
    slug: 'wordpress-core-web-vitals-100-percent-guide',
    title: 'Achieving 100/100 Core Web Vitals on WordPress Without Heavy Plugins',
    excerpt: 'A comprehensive step-by-step breakdown of eliminating render-blocking CSS, optimizing LCP images, and keeping CLS at zero.',
    category: 'WordPress Development',
    author: 'Lead Frontend Engineer',
    date: '2026-07-18',
    readTime: '8 min read',
    content: `Google's Core Web Vitals directly influence mobile search rankings. Achieving a perfect 100/100 score on Google PageSpeed Insights requires controlling critical render paths, deferring non-essential scripts, and enforcing explicit image layout dimensions.`,
    tags: ['WordPress', 'Core Web Vitals', 'PageSpeed', 'SEO']
  }
];

export const SAMPLE_ROLES: RoleDefinition[] = [
  {
    id: 'admin',
    name: 'System Administrator',
    description: 'Full unrestricted access to all system functions, user RBAC management, products, catalog, orders, and configuration.',
    permissions: [
      'manage_products',
      'manage_orders',
      'manage_licenses',
      'manage_users',
      'manage_roles',
      'manage_tickets',
      'view_analytics',
      'manage_affiliates',
      'manage_payouts',
      'author_submissions',
      'manage_settings'
    ],
    isSystem: true,
    createdAt: '2026-01-01'
  },
  {
    id: 'author',
    name: 'Script & Theme Author',
    description: 'Can upload new digital scripts & plugins, manage own catalog items, view own sales analytics, and answer customer support tickets.',
    permissions: [
      'manage_products',
      'manage_tickets',
      'author_submissions',
      'view_analytics'
    ],
    isSystem: true,
    createdAt: '2026-01-01'
  },
  {
    id: 'affiliate',
    name: 'Affiliate Marketer',
    description: 'Can generate referral tracking links, view commission reports, track conversions, and request payout withdrawals.',
    permissions: [
      'manage_affiliates',
      'view_analytics'
    ],
    isSystem: true,
    createdAt: '2026-01-01'
  },
  {
    id: 'customer',
    name: 'Customer / Buyer',
    description: 'Standard buyer account with access to purchased downloads, license keys, domain activation manager, and support desk.',
    permissions: [],
    isSystem: true,
    createdAt: '2026-01-01'
  },
  {
    id: 'support_manager',
    name: 'Support Desk Manager',
    description: 'Dedicated support agent with access to handle customer tickets, assist with domain activation resets, and review product documentations.',
    permissions: [
      'manage_tickets',
      'manage_licenses'
    ],
    isSystem: false,
    createdAt: '2026-03-15'
  }
];

export const SAMPLE_USERS: UserAccount[] = [
  {
    id: 'usr-admin-1',
    name: 'Master Administrator',
    email: 'admin@codemarket.io',
    roleId: 'admin',
    roleName: 'System Administrator',
    status: 'active',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    company: 'CodeMarket Systems Inc',
    memberSince: '2025-11-10',
    isVerified: true,
    lastLogin: '2026-08-02 10:14 AM'
  },
  {
    id: 'usr-author-1',
    name: 'DevCraft Studios',
    email: 'author@devcraft.io',
    roleId: 'author',
    roleName: 'Script & Theme Author',
    status: 'active',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    company: 'DevCraft Software',
    memberSince: '2026-01-15',
    isVerified: true,
    lastLogin: '2026-08-01 04:22 PM'
  },
  {
    id: 'usr-affiliate-1',
    name: 'Mark Tech Reviews',
    email: 'mark@techreviews.com',
    roleId: 'affiliate',
    roleName: 'Affiliate Marketer',
    status: 'active',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    company: 'TechReviews Blog',
    memberSince: '2026-02-01',
    isVerified: true,
    lastLogin: '2026-08-02 08:30 AM',
    affiliateCode: 'MARK2026',
    commissionRate: 15,
    totalEarned: 1240.50
  },
  {
    id: 'usr-cust-1',
    name: 'Alex Rivera',
    email: 'alex.developer@example.com',
    roleId: 'customer',
    roleName: 'Customer / Buyer',
    status: 'active',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80',
    company: 'Riviera Tech LLC',
    memberSince: '2026-03-20',
    isVerified: true,
    lastLogin: '2026-08-02 09:45 AM'
  },
  {
    id: 'usr-cust-2',
    name: 'Sarah Jenkins',
    email: 'sarah.design@gmail.com',
    roleId: 'customer',
    roleName: 'Customer / Buyer',
    status: 'active',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    company: 'Jenkins Digital Studio',
    memberSince: '2026-04-12',
    isVerified: true,
    lastLogin: '2026-07-28 02:10 PM'
  },
  {
    id: 'usr-cust-3',
    name: 'Automated Bot Account',
    email: 'bot99@spamdomain.xyz',
    roleId: 'customer',
    roleName: 'Customer / Buyer',
    status: 'suspended',
    company: 'Unknown',
    memberSince: '2026-05-30',
    isVerified: false,
    lastLogin: '2026-06-01 11:00 AM'
  }
];
