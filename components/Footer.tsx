'use client';

import React from 'react';
import { 
  Code2, 
  ShieldCheck, 
  Lock, 
  CreditCard, 
  CheckCircle, 
  Mail, 
  HelpCircle, 
  FileText, 
  Globe, 
  ArrowRight,
  Download,
  KeyRound,
  MessageSquare
} from 'lucide-react';

interface FooterProps {
  setCurrentView: (view: string) => void;
  setSelectedCategory: (cat: any) => void;
}

export const Footer: React.FC<FooterProps> = ({ setCurrentView, setSelectedCategory }) => {
  return (
    <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 text-xs mt-20">
      {/* Top Features Highlight Grid */}
      <div className="border-b border-slate-800 bg-slate-900/90 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-900/50 text-blue-400 flex items-center justify-center shrink-0 border border-blue-800/50">
              <Download className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-slate-200 text-sm">Instant Downloads</h4>
              <p className="text-slate-400 text-xs mt-0.5">Access source files and updates immediately after secure checkout.</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-900/50 text-indigo-400 flex items-center justify-center shrink-0 border border-indigo-800/50">
              <KeyRound className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-slate-200 text-sm">License Management</h4>
              <p className="text-slate-400 text-xs mt-0.5">Manage domain activations and upgrade license keys seamlessly.</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-900/50 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-800/50">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-slate-200 text-sm">Dedicated Ticket Support</h4>
              <p className="text-slate-400 text-xs mt-0.5">Get expert help directly from verified core software developers.</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-900/50 text-amber-400 flex items-center justify-center shrink-0 border border-amber-800/50">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-slate-200 text-sm">100% Guaranteed Code</h4>
              <p className="text-slate-400 text-xs mt-0.5">All items pass strict code quality, security and performance audits.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Columns */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
        {/* Brand Overview */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold">
              <Code2 className="w-5 h-5" />
            </div>
            <span className="text-lg font-black tracking-tight text-white">
              Code<span className="text-blue-400">Market</span>
            </span>
          </div>
          <p className="text-slate-400 leading-relaxed max-w-sm">
            The premier digital product store for PHP scripts, WordPress plugins, PrestaShop modules, and website templates. Designed for speed, security, and effortless license activation.
          </p>

          {/* Newsletter Box */}
          <div className="pt-2">
            <p className="font-semibold text-slate-300 mb-2">Subscribe to product update releases</p>
            <form onSubmit={(e) => { e.preventDefault(); alert('Subscribed successfully!'); }} className="flex gap-2 max-w-sm">
              <input 
                type="email" 
                placeholder="developer@company.com" 
                required
                className="bg-slate-900 text-slate-200 placeholder-slate-500 rounded-lg px-3 py-2 border border-slate-800 focus:outline-none focus:border-blue-500 flex-1 text-xs"
              />
              <button 
                type="submit" 
                className="bg-blue-600 hover:bg-blue-500 text-white font-semibold px-3 py-2 rounded-lg transition-colors flex items-center gap-1 shrink-0"
              >
                <span>Join</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>

        {/* Categories Links */}
        <div>
          <h5 className="text-slate-200 font-bold uppercase tracking-wider text-xs mb-3">Product Store</h5>
          <ul className="space-y-2">
            <li>
              <button onClick={() => { setSelectedCategory('php-scripts'); setCurrentView('products'); }} className="hover:text-white transition-colors">
                PHP Applications & Scripts
              </button>
            </li>
            <li>
              <button onClick={() => { setSelectedCategory('wordpress-plugins'); setCurrentView('products'); }} className="hover:text-white transition-colors">
                WordPress Plugins
              </button>
            </li>
            <li>
              <button onClick={() => { setSelectedCategory('wordpress-themes'); setCurrentView('products'); }} className="hover:text-white transition-colors">
                WordPress Themes
              </button>
            </li>
            <li>
              <button onClick={() => { setSelectedCategory('prestashop-modules'); setCurrentView('products'); }} className="hover:text-white transition-colors">
                PrestaShop Modules
              </button>
            </li>
            <li>
              <button onClick={() => { setSelectedCategory('website-templates'); setCurrentView('products'); }} className="hover:text-white transition-colors">
                HTML5 Website Templates
              </button>
            </li>
            <li>
              <button onClick={() => { setSelectedCategory('developer-tools'); setCurrentView('products'); }} className="hover:text-white transition-colors">
                Developer Utilities
              </button>
            </li>
          </ul>
        </div>

        {/* Customer Help Links */}
        <div>
          <h5 className="text-slate-200 font-bold uppercase tracking-wider text-xs mb-3">Account & Help</h5>
          <ul className="space-y-2">
            <li><button onClick={() => setCurrentView('dashboard/downloads')} className="hover:text-white transition-colors">My Downloads</button></li>
            <li><button onClick={() => setCurrentView('dashboard/licenses')} className="hover:text-white transition-colors">License Keys & Domains</button></li>
            <li><button onClick={() => setCurrentView('dashboard/support')} className="hover:text-white transition-colors">Create Support Ticket</button></li>
            <li><button onClick={() => setCurrentView('license-validator')} className="hover:text-white transition-colors">Purchase Code Validator</button></li>
            <li><button onClick={() => setCurrentView('documentation')} className="hover:text-white transition-colors">Installation Guides</button></li>
            <li><button onClick={() => setCurrentView('blog')} className="hover:text-white transition-colors">Engineering Blog</button></li>
          </ul>
        </div>

        {/* Legal & Compliance Links */}
        <div>
          <h5 className="text-slate-200 font-bold uppercase tracking-wider text-xs mb-3">Legal & Policies</h5>
          <ul className="space-y-2">
            <li><button onClick={() => setCurrentView('terms')} className="hover:text-white transition-colors">Terms of Service</button></li>
            <li><button onClick={() => setCurrentView('privacy')} className="hover:text-white transition-colors">Privacy Policy</button></li>
            <li><button onClick={() => setCurrentView('license-terms')} className="hover:text-white transition-colors">License Conditions</button></li>
            <li><button onClick={() => setCurrentView('refund-policy')} className="hover:text-white transition-colors">Refund & Exchange Policy</button></li>
            <li><button onClick={() => setCurrentView('support-policy')} className="hover:text-white transition-colors">Support Scope Policy</button></li>
            <li><button onClick={() => setCurrentView('dmca')} className="hover:text-white transition-colors">DMCA & Copyright</button></li>
            <li><button onClick={() => setCurrentView('admin')} className="text-indigo-400 hover:text-indigo-300 font-semibold transition-colors">Admin Portal</button></li>
          </ul>
        </div>
      </div>

      {/* Bottom Legal Copyright */}
      <div className="border-t border-slate-900 bg-slate-950 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-xs text-center md:text-left">
            © 2026 CodeMarket Digital Store. Built with Vanilla JS & PHP Architecture. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-slate-400">
            <span className="flex items-center gap-1 text-[11px]"><Lock className="w-3 h-3 text-emerald-400" /> 256-Bit SSL Encrypted Checkout</span>
            <span className="flex items-center gap-1 text-[11px]"><ShieldCheck className="w-3 h-3 text-blue-400" /> Stripe / PayPal Verified</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
