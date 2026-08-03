<?php
/**
 * CodeMarket Production Landing Page & Marketplace (PHP 8.1+)
 * Standalone Uploadable public_html Package
 */

declare(strict_types=1);

require_once __DIR__ . '/config/database.php';

$csrf_token = generate_csrf_token();

// Load Sample Products Array in case MySQL is not populated yet
$sample_products = [
    [
        'id' => 1,
        'title' => 'SaaSify Pro - Multi-Tenant CRM & Billing System',
        'category' => 'PHP Applications & Scripts',
        'category_slug' => 'php-scripts',
        'price' => '$49.00',
        'rating' => 4.9,
        'reviews_count' => 128,
        'description' => 'Complete multi-tenant PHP CRM with Stripe automated billing and client portal.'
    ],
    [
        'id' => 2,
        'title' => 'SecureShield WP - Security & Malware Scanner',
        'category' => 'WordPress Plugins',
        'category_slug' => 'wordpress-plugins',
        'price' => '$29.00',
        'rating' => 4.8,
        'reviews_count' => 86,
        'description' => 'All-in-one WordPress security plugin with real-time firewall and deep malware scanner.'
    ],
    [
        'id' => 3,
        'title' => 'ShopCraft - High-Conversion E-Commerce Theme',
        'category' => 'WordPress Themes',
        'category_slug' => 'wordpress-themes',
        'price' => '$39.00',
        'rating' => 5.0,
        'reviews_count' => 42,
        'description' => 'Speed-optimized, accessible WooCommerce theme with instant ajax cart and live filter.'
    ]
];
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CodeMarket - Premium PHP Scripts, WordPress Plugins & Themes Marketplace</title>
    <meta name="description" content="Discover verified PHP 8.1+ scripts, SaaS web applications, WordPress plugins, and e-commerce modules with 100% open source code access.">
    <link rel="canonical" href="https://codemarket.example.com/">
    <meta property="og:title" content="CodeMarket - Premium Digital Code Marketplace">
    <meta property="og:description" content="Verified PHP scripts, WordPress plugins, and themes with guaranteed open source code.">
    <meta property="og:type" content="website">
    <link rel="stylesheet" href="/assets/css/style.css">
    <script src="/assets/js/app.js" defer></script>
</head>
<body>

    <!-- Header Banner Notice -->
    <div class="header-banner">
        <span>🚀 PHP 8.3 &amp; WP 6.6 Compatible Digital Items with 100% Guaranteed Source Code Access.</span>
    </div>

    <!-- Main Navigation Header -->
    <header class="main-header">
        <div class="header-container">
            <a href="/" class="brand-logo">
                <span class="brand-badge">PHP</span>
                <span>CodeMarket</span>
            </a>

            <!-- Search Form -->
            <form class="search-form" onsubmit="return false;">
                <input type="text" id="searchInput" class="search-input" placeholder="Search 1,200+ PHP scripts, WP plugins..." aria-label="Search digital products">
            </form>

            <!-- Depth 3 Multilevel Menu (Desktop) -->
            <nav aria-label="Main Navigation">
                <ul class="nav-menu">
                    <li class="nav-item">
                        <a href="#scripts" class="nav-link">Digital Catalog &amp; Scripts ▾</a>
                        <ul class="submenu-level2">
                            <li class="submenu-item">
                                <a href="#php-scripts" class="submenu-link">PHP Applications ▸</a>
                                <ul class="submenu-level3">
                                    <li><a href="#saas" class="submenu-link">Multi-Vendor SaaS</a></li>
                                    <li><a href="#ai" class="submenu-link">AI Content Generators</a></li>
                                    <li><a href="#crm" class="submenu-link">CRM &amp; ERP Systems</a></li>
                                </ul>
                            </li>
                            <li class="submenu-item">
                                <a href="#wp-plugins" class="submenu-link">WordPress Plugins ▸</a>
                                <ul class="submenu-level3">
                                    <li><a href="#security" class="submenu-link">Security &amp; Scanner</a></li>
                                    <li><a href="#seo" class="submenu-link">SEO Core Web Vitals</a></li>
                                </ul>
                            </li>
                        </ul>
                    </li>
                    <li class="nav-item">
                        <a href="#services" class="nav-link">Services &amp; SLA ▾</a>
                        <ul class="submenu-level2">
                            <li class="submenu-item"><a href="#install" class="submenu-link">cPanel Installation</a></li>
                            <li class="submenu-item"><a href="#custom" class="submenu-link">Custom API Development</a></li>
                        </ul>
                    </li>
                    <li class="nav-item">
                        <a href="#docs" class="nav-link">Docs &amp; Validator</a>
                    </li>
                </ul>
            </nav>
        </div>
    </header>

    <!-- Main Content Marketplace Grid -->
    <main class="main-content">
        <section id="catalog">
            <div style="margin-bottom: 24px;">
                <h1 style="font-size: 1.75rem; font-weight: 800; color: #0f172a;">Verified Digital Code &amp; Web Scripts</h1>
                <p style="color: #64748b; font-size: 0.95rem;">All products include 100% unencrypted source code, 6 months support, and domain activation license.</p>
            </div>

            <div class="products-grid">
                <?php foreach ($sample_products as $item): ?>
                    <article class="product-card" data-title="<?php echo e($item['title']); ?>" data-category="<?php echo e($item['category']); ?>">
                        <div class="card-header">
                            <span style="font-size: 0.75rem; font-weight: 700; color: #2563eb; text-transform: uppercase;"><?php echo e($item['category']); ?></span>
                            <h2 style="font-size: 1.1rem; font-weight: 700; color: #0f172a; margin-top: 6px;"><?php echo e($item['title']); ?></h2>
                        </div>
                        <div class="card-body">
                            <p style="font-size: 0.875rem; color: #475569; margin-bottom: 16px;"><?php echo e($item['description']); ?></p>
                            <div style="display: flex; align-items: center; justify-content: space-between; margin-top: auto;">
                                <div>
                                    <span class="price-tag"><?php echo e($item['price']); ?></span>
                                    <div style="font-size: 0.8rem; color: #f59e0b; font-weight: 700;">
                                        ★ <?php echo e((string)$item['rating']); ?> (<?php echo e((string)$item['reviews_count']); ?> reviews)
                                    </div>
                                </div>
                                <a href="#buy" class="btn-primary">View Item</a>
                            </div>
                        </div>
                    </article>
                <?php endforeach; ?>
            </div>
        </section>
    </main>

    <!-- Footer -->
    <footer class="footer">
        <div class="footer-container">
            <div>
                <h4>CodeMarket Standalone PHP</h4>
                <p>Upload-ready PHP 8.1+ package generated according to strict production standards.</p>
            </div>
            <div>
                <h4>Digital Products</h4>
                <ul>
                    <li><a href="#php">PHP SaaS Applications</a></li>
                    <li><a href="#wp">WordPress Plugins</a></li>
                    <li><a href="#themes">E-Commerce Themes</a></li>
                </ul>
            </div>
            <div>
                <h4>Support &amp; Legal</h4>
                <ul>
                    <li><a href="#terms">License Agreement</a></li>
                    <li><a href="#privacy">Privacy Policy</a></li>
                    <li><a href="#validator">License Key Validator</a></li>
                </ul>
            </div>
        </div>
        <div style="text-align: center; margin-top: 32px; font-size: 0.8rem; color: #64748b;">
            &copy; <?php echo date('Y'); ?> CodeMarket Inc. All rights reserved. Built with PHP 8.1+ &amp; Vanilla JS.
        </div>
    </footer>

</body>
</html>
