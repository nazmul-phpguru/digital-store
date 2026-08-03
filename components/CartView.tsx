'use client';

import React, { useState } from 'react';
import { 
  ShoppingBag, 
  Trash2, 
  ArrowRight, 
  Tag, 
  ShieldCheck, 
  Check, 
  ArrowLeft, 
  Info,
  Lock,
  Plus
} from 'lucide-react';
import { CartItem, Product, LicenseType, Coupon } from '../lib/types';
import { SAMPLE_COUPONS, SUPPORT_PLANS } from '../lib/sample-data';

interface CartViewProps {
  cart: CartItem[];
  products: Product[];
  onUpdateCartItem: (itemId: string, newLicenseId: LicenseType, newSupportPlanId: string) => void;
  onRemoveCartItem: (itemId: string) => void;
  onProceedToCheckout: (appliedCoupon: Coupon | null) => void;
  onContinueShopping: () => void;
}

export const CartView: React.FC<CartViewProps> = ({
  cart,
  products,
  onUpdateCartItem,
  onRemoveCartItem,
  onProceedToCheckout,
  onContinueShopping
}) => {
  const [couponCodeInput, setCouponCodeInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [couponError, setCouponError] = useState('');

  // Find product details for cart items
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
      unitPrice,
      supportPrice,
      itemTotal
    };
  }).filter(Boolean);

  const rawSubtotal = cartDetailedItems.reduce((acc, curr) => acc + (curr?.itemTotal || 0), 0);

  // Apply discount calculation
  let discountAmount = 0;
  if (appliedCoupon) {
    if (appliedCoupon.discountType === 'percentage') {
      discountAmount = (rawSubtotal * appliedCoupon.discountValue) / 100;
    } else {
      discountAmount = Math.min(rawSubtotal, appliedCoupon.discountValue);
    }
  }

  const finalSubtotal = Math.max(0, rawSubtotal - discountAmount);
  const estimatedTax = finalSubtotal * 0.05; // 5% VAT
  const grandTotal = finalSubtotal + estimatedTax;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError('');
    const found = SAMPLE_COUPONS.find(c => c.code.toUpperCase() === couponCodeInput.trim().toUpperCase());
    if (found) {
      if (rawSubtotal >= found.minOrderAmount) {
        setAppliedCoupon(found);
        setCouponCodeInput('');
      } else {
        setCouponError(`Minimum order amount for this coupon is $${found.minOrderAmount}`);
      }
    } else {
      setCouponError('Invalid coupon code. Try "WELCOME20" or "DEV10"');
    }
  };

  if (cartDetailedItems.length === 0) {
    return (
      <div className="bg-slate-50 min-h-[70vh] flex flex-col items-center justify-center p-6 text-center">
        <div className="w-16 h-16 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mb-4">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-bold text-slate-900">Your Shopping Cart is Empty</h2>
        <p className="text-slate-500 text-xs mt-1 max-w-sm">
          Browse our digital store for high-performance PHP scripts, WordPress plugins, themes, and developer tools.
        </p>
        <button
          onClick={onContinueShopping}
          className="mt-6 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs px-6 py-3 rounded-xl shadow-md btn-scale"
        >
          Explore Product Store
        </button>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen py-8 text-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900">Shopping Cart ({cartDetailedItems.length} items)</h1>
            <p className="text-slate-500 text-xs mt-0.5">Review items, license types, and support extension options.</p>
          </div>
          <button
            onClick={onContinueShopping}
            className="text-xs text-blue-600 hover:text-blue-700 font-semibold flex items-center gap-1"
          >
            <ArrowLeft className="w-4 h-4" /> Continue Shopping
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Cart Items List (8 cols) */}
          <div className="lg:col-span-8 space-y-4">
            {cartDetailedItems.map((entry) => {
              if (!entry) return null;
              const { item, product, license, supportPlan, itemTotal } = entry;

              return (
                <div key={item.id} className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-sm flex flex-col sm:flex-row items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <img
                      src={product.thumbnail}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="w-20 h-16 object-cover rounded-xl bg-slate-900 shrink-0"
                    />
                    <div className="space-y-1">
                      <span className="text-[10px] font-bold text-blue-600 uppercase tracking-wider">{product.categoryName}</span>
                      <h3 className="text-sm font-bold text-slate-900">{product.name}</h3>
                      
                      {/* License Selector in Cart */}
                      <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
                        <select
                          value={item.licenseId}
                          onChange={(e) => onUpdateCartItem(item.id, e.target.value as LicenseType, item.supportPlanId)}
                          className="bg-slate-50 text-slate-800 text-[11px] font-semibold border border-slate-200 rounded-lg px-2 py-1 focus:outline-none"
                        >
                          {product.licenseOptions.map((lic) => (
                            <option key={lic.id} value={lic.id}>
                              {lic.name} (${(product.price * lic.priceMultiplier).toFixed(0)})
                            </option>
                          ))}
                        </select>

                        <select
                          value={item.supportPlanId}
                          onChange={(e) => onUpdateCartItem(item.id, item.licenseId, e.target.value)}
                          className="bg-slate-50 text-slate-800 text-[11px] font-semibold border border-slate-200 rounded-lg px-2 py-1 focus:outline-none"
                        >
                          {SUPPORT_PLANS.map((s) => (
                            <option key={s.id} value={s.id}>
                              {s.name} ({s.price === 0 ? 'Free' : `+$${s.price}`})
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Price & Remove */}
                  <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto border-t sm:border-t-0 pt-3 sm:pt-0 border-slate-100">
                    <span className="text-lg font-extrabold text-slate-900">${itemTotal.toFixed(2)}</span>
                    <button
                      onClick={() => onRemoveCartItem(item.id)}
                      className="text-slate-400 hover:text-rose-600 p-1 rounded transition-colors text-xs flex items-center gap-1 mt-1"
                      title="Remove Item"
                    >
                      <Trash2 className="w-4 h-4" />
                      <span className="sm:hidden">Remove</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Cart Order Summary Sidebar (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm space-y-6">
              <h2 className="text-base font-extrabold text-slate-900 border-b pb-3">Order Summary</h2>

              {/* Promo Coupon Form */}
              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1.5">Apply Promo Code</label>
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <input
                    type="text"
                    value={couponCodeInput}
                    onChange={(e) => setCouponCodeInput(e.target.value)}
                    placeholder="e.g. WELCOME20"
                    className="flex-1 bg-slate-50 text-slate-900 placeholder-slate-400 text-xs px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 uppercase"
                  />
                  <button
                    type="submit"
                    className="bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs px-3.5 py-2 rounded-xl transition-colors"
                  >
                    Apply
                  </button>
                </form>

                {appliedCoupon && (
                  <div className="mt-2 p-2 bg-emerald-50 border border-emerald-200 rounded-lg text-emerald-800 text-xs flex items-center justify-between">
                    <span>Coupon <b>{appliedCoupon.code}</b> applied!</span>
                    <button onClick={() => setAppliedCoupon(null)} className="text-rose-600 font-bold hover:underline">Remove</button>
                  </div>
                )}

                {couponError && (
                  <p className="text-rose-600 text-[11px] mt-1.5">{couponError}</p>
                )}
              </div>

              {/* Breakdown Rows */}
              <div className="space-y-2.5 text-xs text-slate-600 pt-2 border-t border-slate-100">
                <div className="flex justify-between">
                  <span>Items Subtotal</span>
                  <span className="font-semibold text-slate-900">${rawSubtotal.toFixed(2)}</span>
                </div>

                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-600 font-semibold">
                    <span>Discount ({appliedCoupon?.code})</span>
                    <span>-${discountAmount.toFixed(2)}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span>Estimated Tax / VAT (5%)</span>
                  <span className="font-semibold text-slate-900">${estimatedTax.toFixed(2)}</span>
                </div>

                <div className="flex justify-between text-base font-black text-slate-900 pt-3 border-t border-slate-200">
                  <span>Total Amount</span>
                  <span className="text-blue-600">${grandTotal.toFixed(2)}</span>
                </div>
              </div>

              {/* Checkout Button */}
              <button
                onClick={() => onProceedToCheckout(appliedCoupon)}
                className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm py-3.5 rounded-xl shadow-lg shadow-blue-600/25 flex items-center justify-center gap-2 btn-scale"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="text-[11px] text-slate-400 text-center flex items-center justify-center gap-1">
                <Lock className="w-3 h-3 text-emerald-600" />
                <span>Instant Digital Delivery Post Payment</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
