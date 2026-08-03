-- CodeMarket Production Database Schema (MySQL 8.0+ / MariaDB / SQLite Compatible)
-- Created for CodeMarket Digital Marketplace

SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS reviews;
DROP TABLE IF EXISTS license_keys;
DROP TABLE IF EXISTS order_items;
DROP TABLE IF EXISTS orders;
DROP TABLE IF EXISTS products;
DROP TABLE IF EXISTS categories;
DROP TABLE IF EXISTS users;
SET FOREIGN_KEY_CHECKS = 1;

-- Users Table
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    email VARCHAR(160) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('customer', 'author', 'admin') DEFAULT 'customer',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Categories Table
CREATE TABLE categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    slug VARCHAR(80) NOT NULL UNIQUE,
    name VARCHAR(120) NOT NULL,
    description TEXT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Products Table
CREATE TABLE products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    slug VARCHAR(120) NOT NULL UNIQUE,
    title VARCHAR(200) NOT NULL,
    short_description VARCHAR(300) NOT NULL,
    description TEXT NOT NULL,
    category_slug VARCHAR(80) NOT NULL,
    price_single DECIMAL(10,2) NOT NULL,
    price_multiple DECIMAL(10,2) NOT NULL,
    price_developer DECIMAL(10,2) NOT NULL,
    rating DECIMAL(3,2) DEFAULT 5.0,
    review_count INT DEFAULT 0,
    sales_count INT DEFAULT 0,
    php_version VARCHAR(20) DEFAULT '8.1+',
    version VARCHAR(20) DEFAULT '1.0.0',
    tags VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (category_slug) REFERENCES categories(slug) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Reviews Table
CREATE TABLE reviews (
    id INT AUTO_INCREMENT PRIMARY KEY,
    product_id INT NOT NULL,
    user_name VARCHAR(120) NOT NULL,
    rating TINYINT NOT NULL CHECK (rating BETWEEN 1 AND 5),
    title VARCHAR(200) NOT NULL,
    comment TEXT NOT NULL,
    verified_purchase TINYINT(1) DEFAULT 1,
    helpful_count INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Sample Seed Data
INSERT INTO categories (slug, name, description) VALUES
('php-scripts', 'PHP Applications & Scripts', 'Full unencrypted PHP source code, SaaS scripts, and REST APIs.'),
('wordpress-plugins', 'WordPress Plugins', 'High-performance WP 6.6+ compatible plugins & addons.'),
('wordpress-themes', 'WordPress Themes', 'Responsive, accessible, lightweight modern designs.'),
('prestashop-modules', 'PrestaShop Modules', 'Verified modules, shipping connectors, and payment gateways.');

INSERT INTO products (slug, title, short_description, description, category_slug, price_single, price_multiple, price_developer, rating, review_count, sales_count, php_version, version) VALUES
('saasify-pro-crm', 'SaaSify Pro - Multi-Tenant CRM & Billing System', 'Complete multi-tenant PHP CRM with Stripe automated billing and client portal.', 'SaaSify Pro is an enterprise-grade PHP 8.1+ multi-tenant CRM application. Features include automated subscription invoices, client portals, custom REST webhooks, and team access roles.', 'php-scripts', 49.00, 149.00, 299.00, 4.9, 128, 1420, '8.1 / 8.2 / 8.3', '3.2.0'),
('secureshield-wp', 'SecureShield WP - Security & Malware Scanner', 'All-in-one WordPress security plugin with real-time firewall and deep malware scanner.', 'Protect your WordPress site from zero-day exploits, brute force attacks, and malware infections. Includes real-time firewall rules, file integrity checksums, and two-factor auth.', 'wordpress-plugins', 29.00, 89.00, 179.00, 4.8, 86, 940, '8.0+', '2.4.1'),
('shopcraft-theme', 'ShopCraft - High-Conversion E-Commerce Theme', 'Speed-optimized, accessible WooCommerce theme with instant ajax cart and live filter.', 'ShopCraft is designed for maximum e-commerce conversion rates. Passes Core Web Vitals with 100/100 score on Google PageSpeed Insights.', 'wordpress-themes', 39.00, 119.00, 229.00, 5.0, 42, 610, '8.1+', '1.8.0');
