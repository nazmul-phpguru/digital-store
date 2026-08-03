# CodeMarket - Standalone PHP 8.1+ Production Delivery Package (`public_html`)

This directory contains the directly uploadable, standalone PHP 8.1+ web application package for deployment to any Apache/Nginx web server, cPanel, Plesk, or Cloud VPS.

## Package Architecture & Directory Structure

```
public_html/
├── .htaccess                   # HTTPS, Gzip compression, and security rules
├── index.php                   # Main marketplace page (Semantic HTML5 + PHP 8.1+)
├── config/
│   └── database.php            # PDO MySQL/SQLite connection & CSRF protection
├── database/
│   └── schema.sql              # Relational MySQL 8.0+ schema & seed data
├── assets/
│   ├── css/
│   │   └── style.css           # Single external CSS file (WCAG AA, responsive)
│   └── js/
│       └── app.js              # Single deferred Vanilla JS file
├── robots.txt                  # Crawl directives for technical SEO
└── sitemap.xml                 # XML Sitemap
```

## Quick Installation Steps

1. Upload all contents of `public_html` to your server's `public_html` or web root directory.
2. Create a MySQL/MariaDB database and import `database/schema.sql`.
3. Configure your database credentials in `config/database.php`.
4. Point your domain to the server directory.
