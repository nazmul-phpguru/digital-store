'use client';

import React from 'react';
import { BookOpen, FileCode2, Terminal, ShieldCheck, CheckCircle2 } from 'lucide-react';

export const DocumentationView: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen py-10 text-slate-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-extrabold text-slate-900">Developer Documentation & API Guides</h1>
          <p className="text-slate-500 text-xs">Standardized installation, domain activation API, and deployment guides.</p>
        </div>

        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-6 text-xs leading-relaxed text-slate-700">
          <div>
            <h2 className="text-base font-bold text-slate-900 mb-2">1. System Requirements</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>PHP 8.1, PHP 8.2, or PHP 8.3+</li>
              <li>MySQL 5.7+ or MariaDB 10.3+</li>
              <li>PDO PHP Extension & cURL Extension</li>
              <li>Apache rewrite module (.htaccess enabled)</li>
            </ul>
          </div>

          <div>
            <h2 className="text-base font-bold text-slate-900 mb-2">2. Installation Workflow</h2>
            <div className="bg-slate-900 text-slate-100 p-4 rounded-2xl font-mono text-[11px] space-y-2">
              <p className="text-slate-400"># Step 1: Upload ZIP to public_html or root web directory</p>
              <p className="text-blue-400">unzip product-v2.4.0.zip -d /var/www/html/</p>
              <p className="text-slate-400 mt-2"># Step 2: Configure config/database.php credentials</p>
              <p className="text-emerald-400">DB_HOST=127.0.0.1 DB_NAME=store_db DB_USER=root DB_PASS=secret</p>
            </div>
          </div>

          <div>
            <h2 className="text-base font-bold text-slate-900 mb-2">3. REST API Domain Verification Endpoint</h2>
            <p className="mb-2">Validate license keys programmatically in your own code:</p>
            <div className="bg-slate-900 text-slate-100 p-4 rounded-2xl font-mono text-[11px]">
              <p className="text-amber-400">GET https://codemarket.io/api/verify-license?code=CM-2026-8942-X9A&domain=mysite.com</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
