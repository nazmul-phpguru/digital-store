'use client';

import React, { useState } from 'react';
import { 
  X, 
  Monitor, 
  Tablet, 
  Smartphone, 
  ExternalLink, 
  ShoppingBag, 
  Code2, 
  CheckCircle2, 
  ShieldCheck 
} from 'lucide-react';
import { Product } from '../lib/types';

interface LivePreviewModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
}

export const LivePreviewModal: React.FC<LivePreviewModalProps> = ({
  product,
  onClose,
  onAddToCart
}) => {
  const [device, setDevice] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');

  if (!product) return null;

  const deviceWidths = {
    desktop: 'w-full h-full',
    tablet: 'w-[768px] h-[90%] my-auto rounded-2xl shadow-2xl border-4 border-slate-700',
    mobile: 'w-[375px] h-[85%] my-auto rounded-3xl shadow-2xl border-8 border-slate-800'
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/95 flex flex-col overflow-hidden backdrop-blur-md">
      {/* Top Controls Bar */}
      <div className="bg-slate-900 border-b border-slate-800 px-4 py-2.5 flex items-center justify-between gap-4 text-white shrink-0">
        {/* Brand & Item Info */}
        <div className="flex items-center gap-3">
          <button onClick={onClose} className="p-1.5 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
          <div className="hidden sm:block border-l border-slate-800 pl-3">
            <h4 className="text-xs font-bold text-white line-clamp-1">{product.name}</h4>
            <p className="text-[10px] text-slate-400">Live Item Preview Mode</p>
          </div>
        </div>

        {/* Device Switcher */}
        <div className="flex items-center gap-1 bg-slate-800/80 p-1 rounded-xl border border-slate-700/80">
          <button
            onClick={() => setDevice('desktop')}
            className={`p-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors ${
              device === 'desktop' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
            title="Desktop View (100%)"
          >
            <Monitor className="w-4 h-4" />
            <span className="hidden md:inline">Desktop</span>
          </button>
          <button
            onClick={() => setDevice('tablet')}
            className={`p-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors ${
              device === 'tablet' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
            title="Tablet View (768px)"
          >
            <Tablet className="w-4 h-4" />
            <span className="hidden md:inline">Tablet</span>
          </button>
          <button
            onClick={() => setDevice('mobile')}
            className={`p-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors ${
              device === 'mobile' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
            title="Mobile View (375px)"
          >
            <Smartphone className="w-4 h-4" />
            <span className="hidden md:inline">Mobile</span>
          </button>
        </div>

        {/* Buy & Close Actions */}
        <div className="flex items-center gap-2">
          <a
            href={product.demoUrl}
            target="_blank"
            rel="noreferrer"
            className="hidden lg:flex items-center gap-1 text-xs text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 px-3 py-1.5 rounded-lg border border-slate-700"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Open New Tab</span>
          </a>

          <button
            onClick={() => {
              onAddToCart(product);
              onClose();
            }}
            className="bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs px-4 py-2 rounded-xl shadow-lg shadow-blue-600/30 flex items-center gap-1.5 btn-scale"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Buy Item (${product.price})</span>
          </button>
        </div>
      </div>

      {/* Frame Container */}
      <div className="flex-1 bg-slate-950 flex justify-center items-center relative overflow-hidden p-2 sm:p-4">
        <div className={`transition-all duration-300 relative bg-white overflow-hidden ${deviceWidths[device]}`}>
          {/* Simulated Preview Header when in iframe simulator */}
          <div className="bg-slate-900 text-slate-200 text-xs px-4 py-3 flex items-center justify-between border-b border-slate-800">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              <span className="ml-2 font-mono text-[11px] text-slate-400">https://demo.codemarket.io/preview/{product.slug}</span>
            </div>
            <span className="text-[10px] bg-emerald-950 text-emerald-400 font-bold px-2 py-0.5 rounded border border-emerald-800/40">
              LIVE PREVIEW SIMULATOR
            </span>
          </div>

          {/* Interactive Demo Content Preview Frame */}
          <div className="p-6 sm:p-10 bg-slate-900 text-white h-full overflow-y-auto space-y-8">
            <div className="max-w-3xl mx-auto text-center space-y-4 pt-6">
              <span className="bg-blue-600/20 text-blue-400 text-xs font-bold px-3 py-1 rounded-full border border-blue-500/30">
                {product.categoryName} • Version {product.currentVersion}
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white">{product.name}</h2>
              <p className="text-slate-300 text-sm">{product.tagline}</p>
            </div>

            {/* Interactive Feature Cards Preview */}
            <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
              {product.features.map((feat, idx) => (
                <div key={idx} className="bg-slate-800/80 p-4 rounded-xl border border-slate-700/80 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span className="text-xs text-slate-200 font-medium">{feat}</span>
                </div>
              ))}
            </div>

            {/* Simulated Screenshot Frame */}
            <div className="max-w-4xl mx-auto rounded-2xl overflow-hidden border border-slate-700 shadow-2xl">
              <img src={product.gallery[0] || product.thumbnail} alt={product.name} referrerPolicy="no-referrer" className="w-full h-auto object-cover" />
            </div>

            <div className="text-center pt-6 pb-12">
              <button
                onClick={() => {
                  onAddToCart(product);
                  onClose();
                }}
                className="bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm px-8 py-3.5 rounded-xl shadow-xl inline-flex items-center gap-2"
              >
                <ShoppingBag className="w-5 h-5" />
                <span>Get Full Source Code Package (${product.price})</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
