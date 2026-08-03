'use client';

import React from 'react';
import { 
  ShoppingBag, 
  X, 
  Trash2, 
  ArrowRight, 
  Plus, 
  Check, 
  ShieldCheck, 
  CreditCard 
} from 'lucide-react';
import { CartItem, Product, LicenseType } from '../lib/types';
import { SUPPORT_PLANS } from '../lib/sample-data';

interface MiniCartPopupProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  products: Product[];
  onRemoveItem: (itemId: string, productId: string, event?: React.MouseEvent) => void;
  onNavigateToCart: () => void;
  onNavigateToCheckout: () => void;
  onAddMoreProducts: () => void;
}

export const MiniCartPopup: React.FC<MiniCartPopupProps> = ({
  isOpen,
  onClose,
  cart,
  products,
  onRemoveItem,
  onNavigateToCart,
  onNavigateToCheckout,
  onAddMoreProducts
}) => {
  if (!isOpen) return null;

  // Calculate detailed cart items
  const cartDetailedItems = cart.map(item => {
    const product = products.find(p => p.id === item.productId);
    if (!product) return null;

    const license = product.licenseOptions.find(l => l.id === item.licenseId) || product.licenseOptions[0];
    const supportPlan = SUPPORT_PLANS.find(s => s.id === item.supportPlanId) || SUPPORT_PLANS[0];

    const unitPrice = product.price * license.priceMultiplier;
    const supportPrice = supportPlan.price;
    const itemTotal = unitPrice + supportPrice;

    return {
      item,
      product,
      license,
      supportPlan,
      itemTotal
    };
  }).filter(Boolean);

  const subtotal = cartDetailedItems.reduce((acc, curr) => acc + (curr?.itemTotal || 0), 0);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
      {/* Backdrop */}
      <div 
        onClick={onClose}
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity duration-300 animate-fadeIn"
      />

      {/* Mini Cart Panel / Drawer */}
      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col z-10 animate-slideLeft border-l border-slate-200">
        
        {/* Header */}
        <div className="px-5 py-4 bg-slate-900 text-white flex items-center justify-between shadow-xs">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-extrabold text-sm leading-tight text-white">Shopping Cart</h3>
              <p className="text-[11px] text-slate-300">
                {cartDetailedItems.length} {cartDetailedItems.length === 1 ? 'item' : 'items'} ready for checkout
              </p>
            </div>
          </div>

          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            title="Close Mini Cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Added Notification Banner */}
        <div className="bg-emerald-50 border-b border-emerald-100 px-5 py-2.5 flex items-center gap-2 text-xs text-emerald-800 font-semibold">
          <Check className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>Item updated in your digital cart!</span>
        </div>

        {/* Cart Item List */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {cartDetailedItems.length === 0 ? (
            <div className="text-center py-12 space-y-3">
              <div className="w-14 h-14 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                <ShoppingBag className="w-7 h-7" />
              </div>
              <h4 className="font-bold text-slate-800 text-sm">Your cart is currently empty</h4>
              <p className="text-slate-500 text-xs max-w-xs mx-auto">
                Discover clean PHP scripts, WordPress plugins, and developer tools in our store.
              </p>
              <button
                onClick={onAddMoreProducts}
                className="mt-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow-md transition-all"
              >
                Explore Products
              </button>
            </div>
          ) : (
            cartDetailedItems.map((entry) => {
              if (!entry) return null;
              const { item, product, license, supportPlan, itemTotal } = entry;

              return (
                <div 
                  key={item.id} 
                  className="bg-slate-50 rounded-2xl p-3.5 border border-slate-200/80 shadow-2xs flex items-start justify-between gap-3 relative group hover:border-slate-300 transition-all"
                >
                  <div className="flex items-start gap-3 flex-1 min-w-0">
                    <img 
                      src={product.thumbnail} 
                      alt={product.name} 
                      data-cart-item-img={product.id}
                      referrerPolicy="no-referrer"
                      className="w-16 h-14 object-cover rounded-xl bg-slate-900 shrink-0 border border-slate-200"
                    />
                    <div className="min-w-0 space-y-0.5">
                      <span className="text-[10px] font-bold text-blue-600 block uppercase tracking-wider truncate">
                        {product.categoryName}
                      </span>
                      <h4 className="text-xs font-bold text-slate-900 truncate leading-snug" title={product.name}>
                        {product.name}
                      </h4>
                      <div className="flex items-center gap-1.5 text-[11px] text-slate-500 pt-0.5">
                        <span className="bg-slate-200/80 text-slate-700 px-1.5 py-0.5 rounded font-mono text-[10px]">
                          {license.name}
                        </span>
                        <span>•</span>
                        <span className="font-bold text-slate-900">${itemTotal.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={(e) => onRemoveItem(item.id, product.id, e)}
                    className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors shrink-0"
                    title="Remove from cart"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              );
            })
          )}
        </div>

        {/* Footer Summary & Action Buttons */}
        {cartDetailedItems.length > 0 && (
          <div className="p-5 bg-white border-t border-slate-200 space-y-4 shadow-lg">
            {/* Subtotal */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>Subtotal ({cartDetailedItems.length} items)</span>
                <span className="font-semibold text-slate-700">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between text-sm font-extrabold text-slate-900">
                <span>Total Amount</span>
                <span className="text-blue-600 text-lg">${subtotal.toFixed(2)}</span>
              </div>
            </div>

            {/* Action Buttons: Cart / Checkout or Add More Products */}
            <div className="grid grid-cols-2 gap-3 pt-1">
              <button
                onClick={onAddMoreProducts}
                className="w-full bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs py-3 rounded-xl border border-slate-200/90 transition-all flex items-center justify-center gap-1.5"
              >
                <Plus className="w-3.5 h-3.5 text-slate-600" />
                <span>Add More</span>
              </button>

              <button
                onClick={onNavigateToCart}
                className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs py-3 rounded-xl shadow-md transition-all flex items-center justify-center gap-1.5"
              >
                <span>Cart / Checkout</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Guarantee Note */}
            <div className="flex items-center justify-center gap-2 text-[10px] text-slate-400 pt-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Instant Download • Lifetime Updates Included</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
