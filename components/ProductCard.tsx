'use client';

import React from 'react';
import { 
  Star, 
  ShoppingBag, 
  Eye, 
  Heart, 
  Download, 
  Sparkles, 
  Calendar, 
  Tag, 
  Check, 
  ShieldCheck,
  Code2
} from 'lucide-react';
import { Product } from '../lib/types';

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
  onLivePreview: (product: Product) => void;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: Product, event?: React.MouseEvent) => void;
  isInCart?: boolean;
  onOpenMiniCart?: () => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onSelect,
  onLivePreview,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
  isInCart = false,
  onOpenMiniCart
}) => {
  return (
    <div 
      data-product-card={product.id}
      className={`bg-white rounded-2xl border shadow-sm overflow-hidden flex flex-col justify-between card-hover group relative transition-all duration-300 ${
        isInCart 
          ? 'product-in-cart border-emerald-500/60 ring-2 ring-emerald-500/20 bg-emerald-50/10' 
          : 'border-slate-200/90'
      }`}
    >
      <div>
        {/* Thumbnail Box */}
        <div 
          data-product-thumbnail={product.id}
          className="relative aspect-[16/10] overflow-hidden bg-slate-900 group"
        >
          <img
            src={product.thumbnail}
            alt={product.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />

          {/* Badges Overlay */}
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
            {product.isFeatured && (
              <span className="bg-amber-500 text-slate-950 font-black text-[10px] px-2 py-0.5 rounded-full shadow flex items-center gap-1 uppercase tracking-wider">
                <Sparkles className="w-2.5 h-2.5 fill-slate-950" /> Featured
              </span>
            )}
            {product.isBestSeller && (
              <span className="bg-blue-600 text-white font-bold text-[10px] px-2 py-0.5 rounded-full shadow uppercase tracking-wider">
                Best Seller
              </span>
            )}
            {product.isDeal && (
              <span className="bg-emerald-600 text-white font-bold text-[10px] px-2 py-0.5 rounded-full shadow uppercase tracking-wider">
                Special Deal
              </span>
            )}
          </div>

          {/* Wishlist Heart Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleWishlist(product.id);
            }}
            className={`absolute top-3 right-3 p-2 rounded-full shadow-lg z-10 transition-all duration-700 transform scale-[0.94] hover:scale-100 ${
              isWishlisted
                ? 'bg-rose-500 text-white'
                : 'bg-slate-900/80 text-slate-200 hover:bg-slate-900 hover:text-white backdrop-blur-sm border border-slate-700/30'
            }`}
            title={isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
          >
            <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
          </button>

          {/* Hover Actions Bar */}
          <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center gap-3 backdrop-blur-[2px]">
            <button
              onClick={() => onLivePreview(product)}
              className="bg-white/90 hover:bg-white text-slate-900 font-bold text-xs px-3.5 py-2 rounded-xl shadow-xs border border-slate-200/80 flex items-center gap-1.5 transition-all duration-700 transform scale-[0.94] hover:scale-100 backdrop-blur-sm"
            >
              <Eye className="w-4 h-4 text-slate-800" />
              <span>Live Preview</span>
            </button>
            <button
              onClick={() => onSelect(product)}
              className="bg-slate-900/90 hover:bg-slate-800 text-white font-bold text-xs px-3.5 py-2 rounded-xl shadow-xs border border-slate-700/30 flex items-center gap-1.5 transition-all duration-700 transform scale-[0.94] hover:scale-100 backdrop-blur-sm"
            >
              <span>View Details</span>
            </button>
          </div>
        </div>

        {/* Content Box */}
        <div className="p-4 sm:p-5">
          {/* Category & Version */}
          <div className="flex items-center justify-between text-[11px] text-slate-500 font-medium mb-1.5">
            <span className="text-blue-600 font-semibold truncate max-w-[180px]">
              {product.categoryName}
            </span>
            <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md font-mono text-[10px]">
              v{product.currentVersion}
            </span>
          </div>

          {/* Product Title */}
          <h3 
            onClick={() => onSelect(product)}
            className="text-sm font-bold text-slate-900 hover:text-blue-600 transition-colors line-clamp-2 cursor-pointer leading-snug"
          >
            {product.name}
          </h3>

          {/* Tagline */}
          <p className="text-slate-500 text-xs mt-1.5 line-clamp-2 leading-relaxed">
            {product.tagline}
          </p>

          {/* Sales & Rating Row */}
          <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
            <div className="flex items-center gap-1 font-semibold text-amber-500">
              <Star className="w-3.5 h-3.5 fill-current" />
              <span className="text-slate-900">{product.rating.toFixed(1)}</span>
              <span className="text-slate-400 font-normal">({product.reviewCount})</span>
            </div>
            <div className="flex items-center gap-1 text-slate-500 font-medium">
              <Download className="w-3.5 h-3.5 text-slate-400" />
              <span>{product.salesCount.toLocaleString()} sales</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Price & Cart Row */}
      <div className="px-4 py-3 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between gap-2">
        <div className="flex items-baseline gap-1.5">
          <span className="text-lg font-black text-slate-900">
            ${product.price}
          </span>
          {product.originalPrice && (
            <span className="text-xs text-slate-400 line-through">
              ${product.originalPrice}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={() => onLivePreview(product)}
            className="p-2 text-slate-600 hover:text-blue-600 hover:bg-slate-200/60 rounded-lg transition-colors md:hidden"
            title="Live Preview"
          >
            <Eye className="w-4 h-4" />
          </button>
          {isInCart ? (
            <button
              onClick={(e) => {
                e.stopPropagation();
                if (onOpenMiniCart) onOpenMiniCart();
              }}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-3.5 py-2 rounded-xl shadow-xs border border-emerald-500/30 flex items-center gap-1.5 transition-all duration-300"
              title="View item in Mini Cart"
            >
              <Check className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>Already Added</span>
            </button>
          ) : (
            <button
              onClick={(e) => onAddToCart(product, e)}
              className="bg-slate-900/90 hover:bg-slate-800 text-white font-bold text-xs px-3.5 py-2 rounded-xl shadow-xs border border-slate-700/30 flex items-center gap-1.5 transition-all duration-300 backdrop-blur-sm"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Add to Cart</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
