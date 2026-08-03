'use client';

import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Sparkles, 
  Code2, 
  ShieldCheck, 
  Zap, 
  CheckCircle2, 
  ArrowRight,
  Download,
  Layers,
  FileCode2,
  Wrench,
  Globe
} from 'lucide-react';
import { ProductCategory } from '../lib/types';

interface HeroProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: ProductCategory | 'all';
  setSelectedCategory: (cat: ProductCategory | 'all') => void;
  onSearchSubmit: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  onSearchSubmit
}) => {
  const [isScrolled, setIsScrolled] = useState(false);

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchSubmit();
  };

  return (
    <section className="relative bg-gradient-to-b from-blue-50/80 via-slate-50 to-white text-slate-900 overflow-hidden py-16 sm:py-20 border-b border-slate-200/80">
      {/* Background Subtle Grid Pattern */}
      <div className="absolute inset-0 opacity-25 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center transition-opacity duration-700 ease-in-out">
        {/* Release Pill */}
        <div className="inline-flex items-center gap-2 bg-blue-50/80 border border-blue-200/90 rounded-full px-4 py-1.5 text-xs text-blue-900 mb-6 shadow-2xs backdrop-blur-sm">
          <Sparkles className="w-3.5 h-3.5 text-blue-600" />
          <span className="font-bold text-slate-900">PHP 8.3 & WP 6.6 Ready</span>
          <span className="text-blue-300">|</span>
          <span className="text-slate-600 font-medium">Clean Code & Instant ZIP Downloads</span>
        </div>

        {/* Main Headline */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 max-w-4xl mx-auto leading-tight">
          Premium PHP Applications, WP Plugins & Website Templates
        </h1>

        <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
          Discover high-performance web applications, e-commerce scripts, and developer tools with full source code, lifetime updates, and simple domain license activation.
        </p>

        {/* Big Search Bar Form */}
        <form onSubmit={handleSubmit} className="mt-8 max-w-3xl mx-auto relative">
          <div className="bg-white/95 p-2 rounded-2xl border border-slate-200/90 shadow-xl shadow-slate-200/60 flex flex-col sm:flex-row items-center gap-2 backdrop-blur-md">
            <div className="relative flex-1 w-full flex items-center">
              <Search className="w-5 h-5 text-slate-400 absolute left-4" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="e.g. POS system, SaaS helpdesk, WordPress speed theme, PrestaShop shipping..."
                className="w-full bg-slate-50/80 text-slate-900 placeholder-slate-400 text-sm rounded-xl pl-12 pr-4 py-3.5 border border-slate-200/90 focus:outline-none focus:border-blue-600 focus:bg-white focus:ring-2 focus:ring-blue-600/15 transition-all duration-700"
              />
            </div>

            {/* Category Select Dropdown */}
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value as any)}
              className="w-full sm:w-auto bg-slate-50/90 text-slate-800 text-xs font-semibold rounded-xl px-3 py-3.5 border border-slate-200 focus:outline-none cursor-pointer"
            >
              <option value="all">All Categories</option>
              <option value="php-scripts">PHP Scripts</option>
              <option value="wordpress-plugins">WP Plugins</option>
              <option value="wordpress-themes">WP Themes</option>
              <option value="prestashop-modules">PrestaShop</option>
              <option value="website-templates">HTML Templates</option>
              <option value="developer-tools">Developer Tools</option>
            </select>

            <button
              type="submit"
              className="w-full sm:w-auto bg-slate-900/90 hover:bg-slate-800 text-white text-sm font-semibold px-6 py-3.5 rounded-xl shadow-xs border border-slate-700/30 backdrop-blur-sm transition-all duration-700 transform scale-[0.94] hover:scale-100 flex items-center justify-center gap-2 shrink-0"
            >
              <span>Explore Store</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>

        {/* Quick Search Tag Pills */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs text-slate-500">
          <span className="font-semibold text-slate-600">Popular Searches:</span>
          {[
            { label: 'POS System', cat: 'php-scripts' },
            { label: 'AI Support Desk', cat: 'php-scripts' },
            { label: 'Elementor Theme', cat: 'wordpress-themes' },
            { label: 'Schema SEO', cat: 'wordpress-plugins' },
            { label: 'Admin Dashboard', cat: 'website-templates' }
          ].map((tag) => (
            <button
              key={tag.label}
              onClick={() => {
                setSearchQuery(tag.label);
                setSelectedCategory(tag.cat as any);
                onSearchSubmit();
              }}
              className="bg-white hover:bg-slate-100 text-slate-700 font-medium px-3 py-1 rounded-lg border border-slate-200 shadow-2xs transition-colors"
            >
              {tag.label}
            </button>
          ))}
        </div>

        {/* Key Store Guarantees */}
        <div className="mt-12 pt-8 border-t border-slate-200/80 grid grid-cols-2 md:grid-cols-4 gap-4 text-left max-w-4xl mx-auto">
          <div className="flex items-center gap-3 bg-white p-3.5 rounded-xl border border-slate-200/80 shadow-xs">
            <Download className="w-5 h-5 text-blue-600 shrink-0" />
            <div>
              <p className="text-xs font-bold text-slate-900">Instant ZIP Download</p>
              <p className="text-[11px] text-slate-500">Immediate access post checkout</p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-white p-3.5 rounded-xl border border-slate-200/80 shadow-xs">
            <Code2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <div>
              <p className="text-xs font-bold text-slate-900">Unencrypted Source</p>
              <p className="text-[11px] text-slate-500">100% full source code access</p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-white p-3.5 rounded-xl border border-slate-200/80 shadow-xs">
            <Zap className="w-5 h-5 text-amber-600 shrink-0" />
            <div>
              <p className="text-xs font-bold text-slate-900">Lifetime Updates</p>
              <p className="text-[11px] text-slate-500">Free version releases forever</p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-white p-3.5 rounded-xl border border-slate-200/80 shadow-xs">
            <ShieldCheck className="w-5 h-5 text-indigo-600 shrink-0" />
            <div>
              <p className="text-xs font-bold text-slate-900">License Activator</p>
              <p className="text-[11px] text-slate-500">Seamless domain management</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
