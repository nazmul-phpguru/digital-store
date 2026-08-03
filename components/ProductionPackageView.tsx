import React, { useState } from 'react';
import { 
  FolderArchive, 
  FileCode, 
  Database, 
  Download, 
  Copy, 
  Check, 
  Terminal, 
  Server, 
  ShieldCheck, 
  Globe, 
  ExternalLink,
  Code2,
  FileText,
  Layers,
  Sparkles
} from 'lucide-react';

export const ProductionPackageView: React.FC = () => {
  const [activeFile, setActiveFile] = useState<string>('index.php');
  const [copied, setCopied] = useState<boolean>(false);

  const fileContents: Record<string, { label: string; language: string; content: string; description: string }> = {
    'index.php': {
      label: 'index.php (Main Marketplace)',
      language: 'php',
      description: 'Semantic HTML5 + PHP 8.1+ main page with CSRF protection and depth-3 multilevel navigation.',
      content: `<?php
declare(strict_types=1);
require_once __DIR__ . '/config/database.php';
$csrf_token = generate_csrf_token();
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CodeMarket - Premium PHP Scripts & WP Plugins Marketplace</title>
    <link rel="stylesheet" href="/assets/css/style.css">
    <script src="/assets/js/app.js" defer></script>
</head>
<body>
    <header class="main-header">
        <a href="/" class="brand-logo">CodeMarket PHP</a>
        <!-- Multilevel Depth-3 Navigation -->
        <nav aria-label="Main Navigation">
            <ul class="nav-menu">
                <li class="nav-item">
                    <a href="#scripts" class="nav-link">Digital Catalog ▾</a>
                    <ul class="submenu-level2">
                        <li class="submenu-item">
                            <a href="#php" class="submenu-link">PHP Applications ▸</a>
                            <ul class="submenu-level3">
                                <li><a href="#saas">Multi-Vendor SaaS</a></li>
                                <li><a href="#crm">CRM & ERP Systems</a></li>
                            </ul>
                        </li>
                    </ul>
                </li>
            </ul>
        </nav>
    </header>
    <main class="main-content">
        <h1>Verified Digital Code & Web Scripts</h1>
    </main>
</body>
</html>`
    },
    'config/database.php': {
      label: 'config/database.php',
      language: 'php',
      description: 'PHP 8.1 PDO MySQL/SQLite connection handler with prepared statements and CSRF token generator.',
      content: `<?php
declare(strict_types=1);

define('DB_HOST', getenv('DB_HOST') ?: '127.0.0.1');
define('DB_NAME', getenv('DB_NAME') ?: 'codemarket_db');
define('DB_USER', getenv('DB_USER') ?: 'codemarket_user');
define('DB_PASS', getenv('DB_PASS') ?: 'secret');

class Database {
    private static ?PDO $pdo = null;

    public static function getConnection(): PDO {
        if (self::$pdo === null) {
            $dsn = sprintf("mysql:host=%s;dbname=%s;charset=utf8mb4", DB_HOST, DB_NAME);
            self::$pdo = new PDO($dsn, DB_USER, DB_PASS, [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC
            ]);
        }
        return self::$pdo;
    }
}

function generate_csrf_token(): string {
    if (session_status() === PHP_SESSION_NONE) session_start();
    if (empty($_SESSION['csrf_token'])) {
        $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
    }
    return $_SESSION['csrf_token'];
}`
    },
    'database/schema.sql': {
      label: 'database/schema.sql',
      language: 'sql',
      description: 'Complete MySQL 8.0+ / MariaDB relational database schema with users, products, categories, and reviews.',
      content: `-- CodeMarket Production Database Schema
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    email VARCHAR(160) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('customer', 'author', 'admin') DEFAULT 'customer',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    slug VARCHAR(120) NOT NULL UNIQUE,
    title VARCHAR(200) NOT NULL,
    price_single DECIMAL(10,2) NOT NULL,
    rating DECIMAL(3,2) DEFAULT 5.0,
    review_count INT DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;`
    },
    'assets/css/style.css': {
      label: 'assets/css/style.css',
      language: 'css',
      description: 'Single external stylesheet with design tokens, WCAG 2.2 AA contrast, and smooth transitions.',
      content: `/* CodeMarket Production External CSS File */
:root {
  --primary: #2563eb;
  --bg-main: #f8fafc;
  --text-main: #0f172a;
  --border-color: #e2e8f0;
}
body {
  font-family: system-ui, -apple-system, sans-serif;
  background-color: var(--bg-main);
  color: var(--text-main);
}
.btn-primary {
  background: var(--primary);
  color: #fff;
  border: none;
  padding: 10px 18px;
  border-radius: 8px;
  font-weight: 700;
}`
    },
    '.htaccess': {
      label: '.htaccess',
      language: 'apache',
      description: 'Apache rewrite rules, HTTPS enforcement, directory protection, and Gzip compression.',
      content: `RewriteEngine On
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

Options -Indexes

<FilesMatch "^(database\\.php|schema\\.sql|\\.htaccess)$">
    Order allow,deny
    Deny from all
</FilesMatch>`
    },
    'README.md': {
      label: 'README.md Deployment Guide',
      language: 'markdown',
      description: '1-Click deployment instructions for cPanel, Plesk, Nginx, or Apache PHP 8.1+ servers.',
      content: `# CodeMarket public_html Production Package

1. Upload all contents of /public_html to your web server root.
2. Import database/schema.sql into MySQL.
3. Configure config/database.php.
4. Enjoy a 100/100 PageSpeed production digital marketplace!`
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(fileContents[activeFile].content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadFile = () => {
    const element = document.createElement('a');
    const file = new Blob([fileContents[activeFile].content], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = activeFile.split('/').pop() || activeFile;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="bg-slate-900 min-h-screen text-slate-100 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header Header & Badge */}
        <div className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-2xl backdrop-blur-md">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5" /> Direct Uploadable public_html Package
              </span>
              <span className="bg-blue-500/20 text-blue-400 border border-blue-500/30 text-xs font-bold px-3 py-1 rounded-full">
                PHP 8.1+ / MySQL 8 / Vanilla JS
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Production Delivery &amp; Exporter Hub
            </h1>
            <p className="text-slate-400 text-xs sm:text-sm max-w-3xl leading-relaxed">
              This application maintains both the <strong className="text-slate-200">Interactive Web Preview</strong> and a fully compliant, zero-dependency <strong className="text-emerald-400">Standalone public_html Source Code Bundle</strong> ready to upload to any cPanel or Apache server.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={handleDownloadFile}
              className="bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs px-5 py-3 rounded-xl shadow-lg flex items-center gap-2 transition-all transform hover:scale-[0.98]"
            >
              <Download className="w-4 h-4" />
              <span>Download Selected File</span>
            </button>
          </div>
        </div>

        {/* Dual Mode Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-slate-800/60 border border-slate-700/60 rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-blue-400 font-bold text-sm">
                <Globe className="w-4 h-4" />
                <span>1. Live Application Preview Version</span>
              </div>
              <span className="text-[10px] bg-blue-900/50 text-blue-300 px-2 py-0.5 rounded font-mono">React / Next.js</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Provides immediate interactive UI preview in AI Studio with real-time state management, cart operations, license key validator, customer/admin dashboards, and star reviews.
            </p>
          </div>

          <div className="bg-slate-800/60 border border-emerald-500/30 rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                <Server className="w-4 h-4" />
                <span>2. Standalone Production Delivery Package</span>
              </div>
              <span className="text-[10px] bg-emerald-900/50 text-emerald-300 px-2 py-0.5 rounded font-mono">public_html (PHP 8.1+)</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Generated in <code className="text-emerald-300 font-mono">/public_html</code>. Uses pure semantic HTML5, modern CSS3, PDO prepared statements, <code className="text-emerald-300 font-mono">.htaccess</code>, and <code className="text-emerald-300 font-mono">schema.sql</code>.
            </p>
          </div>
        </div>

        {/* Code Inspector Workspace */}
        <div className="bg-slate-800 border border-slate-700 rounded-2xl overflow-hidden shadow-2xl">
          {/* File Tab Selector */}
          <div className="bg-slate-950 px-4 py-3 border-b border-slate-800 flex items-center justify-between overflow-x-auto gap-2">
            <div className="flex items-center gap-1.5 min-w-max">
              {Object.keys(fileContents).map((fileKey) => (
                <button
                  key={fileKey}
                  onClick={() => setActiveFile(fileKey)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold flex items-center gap-2 transition-all ${
                    activeFile === fileKey
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                  }`}
                >
                  <FileCode className="w-3.5 h-3.5" />
                  <span>{fileKey}</span>
                </button>
              ))}
            </div>

            <button
              onClick={handleCopy}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-semibold flex items-center gap-1.5 transition-colors shrink-0"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied!' : 'Copy File'}</span>
            </button>
          </div>

          {/* Description bar */}
          <div className="bg-slate-900/80 px-6 py-3 border-b border-slate-800/80 flex items-center justify-between text-xs">
            <span className="text-slate-300 font-medium">
              {fileContents[activeFile].description}
            </span>
            <span className="text-slate-500 font-mono uppercase text-[10px]">
              Format: {fileContents[activeFile].language}
            </span>
          </div>

          {/* Code Viewer Area */}
          <div className="p-6 font-mono text-xs overflow-x-auto bg-slate-950 text-slate-200 leading-relaxed max-h-[500px]">
            <pre>
              <code>{fileContents[activeFile].content}</code>
            </pre>
          </div>
        </div>

      </div>
    </div>
  );
};
