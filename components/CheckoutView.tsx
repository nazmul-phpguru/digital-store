'use client';

import React, { useState, useEffect } from 'react';
import { 
  CreditCard, 
  ShieldCheck, 
  Lock, 
  CheckCircle2, 
  ArrowLeft, 
  Building, 
  Globe, 
  User, 
  Mail,
  FileText,
  KeyRound,
  Edit3,
  Check,
  AlertCircle,
  LogIn,
  Eye,
  EyeOff,
  Sparkles,
  MapPin,
  Phone,
  MessageSquare
} from 'lucide-react';
import { CartItem, Product, Coupon, Order, LicenseType } from '../lib/types';
import { SUPPORT_PLANS } from '../lib/sample-data';
import { StorageService } from '../lib/storage';
import { COUNTRIES, Country } from '../lib/countries';

interface CheckoutViewProps {
  cart: CartItem[];
  products: Product[];
  appliedCoupon: Coupon | null;
  currentUser: any;
  setCurrentUser?: (user: any) => void;
  onCompleteOrder: (order: Order) => void;
  onBackToCart: () => void;
  onOpenAuth?: (mode?: 'signin' | 'signup') => void;
}

export const CheckoutView: React.FC<CheckoutViewProps> = ({
  cart,
  products,
  appliedCoupon,
  currentUser,
  setCurrentUser,
  onCompleteOrder,
  onBackToCart,
  onOpenAuth
}) => {
  // Form State
  const [formData, setFormData] = useState({
    name: currentUser?.name || '',
    email: currentUser?.email || '',
    phone: currentUser?.phone || '+1 555-0192',
    selectedCountryCode: 'US',
    dialCode: '+1',
    password: '',
    company: currentUser?.company || 'Riviera Tech LLC',
    street: currentUser?.street || '100 Innovation Way, Suite 400',
    city: currentUser?.city || 'San Francisco',
    country: currentUser?.country || 'United States',
    vatNumber: currentUser?.vatNumber || 'US-9821039',
    paymentMethod: 'credit_card',
    cardNumber: '4242 •••• •••• 4242',
    cardExp: '12/28',
    cardCvc: '888'
  });

  const [showPassword, setShowPassword] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  
  // Track if user details are saved/confirmed
  const [isUserInfoSaved, setIsUserInfoSaved] = useState<boolean>(!!currentUser);
  const [isEditingAddress, setIsEditingAddress] = useState<boolean>(!currentUser);
  const [accountCreatedToast, setAccountCreatedToast] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  // Auto-fill when currentUser changes (e.g. user logged in via modal)
  useEffect(() => {
    if (currentUser) {
      const frame = requestAnimationFrame(() => {
        setFormData(prev => ({
          ...prev,
          name: currentUser.name || prev.name || 'Alex Rivera',
          email: currentUser.email || prev.email || 'alex.developer@example.com',
          phone: currentUser.phone || prev.phone || '+1 555-0192',
          company: currentUser.company || prev.company,
          street: currentUser.street || prev.street,
          city: currentUser.city || prev.city,
          country: currentUser.country || prev.country
        }));
        setIsUserInfoSaved(true);
        setIsEditingAddress(false);
      });
      return () => cancelAnimationFrame(frame);
    }
  }, [currentUser]);

  // Compute items breakdown
  const cartDetailedItems = cart.map(item => {
    const product = products.find(p => p.id === item.productId);
    if (!product) return null;
    const license = product.licenseOptions.find(l => l.id === item.licenseId) || product.licenseOptions[0];
    const supportPlan = SUPPORT_PLANS.find(s => s.id === item.supportPlanId) || SUPPORT_PLANS[0];

    const unitPrice = product.price * license.priceMultiplier;
    const supportPrice = supportPlan.price;
    const itemTotal = unitPrice + supportPrice;

    return { item, product, license, supportPlan, unitPrice, supportPrice, itemTotal };
  }).filter(Boolean);

  const rawSubtotal = cartDetailedItems.reduce((acc, curr) => acc + (curr?.itemTotal || 0), 0);

  let discountAmount = 0;
  if (appliedCoupon) {
    if (appliedCoupon.discountType === 'percentage') {
      discountAmount = (rawSubtotal * appliedCoupon.discountValue) / 100;
    } else {
      discountAmount = Math.min(rawSubtotal, appliedCoupon.discountValue);
    }
  }

  const finalSubtotal = Math.max(0, rawSubtotal - discountAmount);
  const taxAmount = finalSubtotal * 0.05;
  const totalAmount = finalSubtotal + taxAmount;

  // Selected Country Object for Flags & Dial Codes
  const currentCountryObj = COUNTRIES.find(c => c.code === formData.selectedCountryCode) || COUNTRIES[0];

  // Validate User Details
  const handleSaveUserDetails = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!agreedToTerms) {
      setFormError('Please accept the Terms & Conditions to proceed.');
      return;
    }

    if (!formData.name.trim() || !formData.email.trim() || !formData.street.trim() || !formData.city.trim() || !formData.phone.trim()) {
      setFormError('Please complete all required fields (Name, Email, Phone/WhatsApp, Street Address, City).');
      return;
    }

    // If guest user and hasn't logged in, auto-create account if password provided or default
    if (!currentUser) {
      const newUser = {
        id: 'usr-' + Math.floor(1000 + Math.random() * 9000),
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        company: formData.company,
        street: formData.street,
        city: formData.city,
        country: formData.country,
        role: 'buyer',
        avatar: `https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80`,
        joinedAt: new Date().toISOString()
      };

      StorageService.setAuthUser(newUser);
      if (setCurrentUser) {
        setCurrentUser(newUser);
      }
      setAccountCreatedToast(`Account created & logged in as ${newUser.name}!`);
      setTimeout(() => setAccountCreatedToast(null), 4000);
    }

    setIsUserInfoSaved(true);
    setIsEditingAddress(false);
  };

  // Check if Payment Gateway can be unlocked
  const isPaymentUnlocked = isUserInfoSaved && agreedToTerms && formData.name.trim() !== '' && formData.email.trim() !== '';

  const handleFinalPaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isPaymentUnlocked) {
      setFormError('Please save customer information and accept Terms & Conditions before paying.');
      return;
    }

    setIsProcessing(true);

    setTimeout(() => {
      // Generate Order Record
      const orderId = 'ord-' + Math.floor(1000 + Math.random() * 9000);
      const randomSuffix = Math.floor(1000 + Math.random() * 9000);
      const invoiceNumber = `INV-2026-${randomSuffix}`;

      const orderItems = cartDetailedItems.map((entry) => {
        if (!entry) return null;
        const pCode = `CM-2026-${Math.floor(1000 + Math.random() * 9000)}-X${Math.floor(1 + Math.random() * 9)}`;
        const lKey = `LIC-${entry.product.slug.substring(0, 8).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}-${Math.floor(1000 + Math.random() * 9000)}`;

        return {
          productId: entry.product.id,
          productName: entry.product.name,
          licenseType: entry.license.id,
          licenseName: entry.license.name,
          unitPrice: entry.unitPrice,
          supportPrice: entry.supportPrice,
          totalPrice: entry.itemTotal,
          purchaseCode: pCode,
          licenseKey: lKey
        };
      }).filter(Boolean);

      const createdOrder: Order = {
        id: orderId,
        orderNumber: `CM-2026-${randomSuffix}`,
        customerEmail: formData.email,
        customerName: formData.name,
        billingAddress: {
          company: formData.company,
          street: formData.street,
          city: formData.city,
          country: formData.country,
          vatNumber: formData.vatNumber
        },
        items: orderItems as any,
        subtotal: rawSubtotal,
        discountAmount: discountAmount,
        couponCode: appliedCoupon?.code,
        taxAmount: taxAmount,
        totalAmount: totalAmount,
        paymentMethod: formData.paymentMethod === 'credit_card' ? 'Credit Card (Stripe Adapter)' : 'PayPal Express',
        paymentStatus: 'paid',
        createdAt: new Date().toISOString(),
        invoiceNumber: invoiceNumber
      };

      setIsProcessing(false);
      onCompleteOrder(createdOrder);
    }, 1200);
  };

  return (
    <div className="bg-slate-50 min-h-screen py-8 text-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900">Secure Digital Checkout</h1>
            <p className="text-slate-500 text-xs mt-0.5">Complete customer details, accept terms, and release digital downloads.</p>
          </div>
          <button
            onClick={onBackToCart}
            className="text-xs text-slate-600 hover:text-slate-900 font-semibold flex items-center gap-1"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Cart
          </button>
        </div>

        {/* Account Created Toast Banner */}
        {accountCreatedToast && (
          <div className="mb-6 bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-3 rounded-2xl flex items-center gap-2.5 text-xs font-semibold animate-fadeIn shadow-xs">
            <Sparkles className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{accountCreatedToast}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Main Checkout Area (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Guest Banner if not logged in */}
            {!currentUser && (
              <div className="bg-gradient-to-r from-blue-900 via-slate-900 to-indigo-950 text-white rounded-2xl p-4 shadow-md flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-blue-600/30 border border-blue-400/30 flex items-center justify-center text-blue-300 shrink-0">
                    <LogIn className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xs text-white">Already have a CodeMarket Account?</h3>
                    <p className="text-[11px] text-blue-200/80">Log in to auto-fill your saved profile details & licenses.</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenAuth && onOpenAuth('signin')}
                  className="bg-white hover:bg-slate-100 text-slate-900 font-extrabold text-xs px-3.5 py-2 rounded-xl transition-all shrink-0 shadow-xs flex items-center gap-1.5"
                >
                  <span>Sign In</span>
                </button>
              </div>
            )}

            {/* STEP 1: Customer & Address Information */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b pb-3">
                <div className="flex items-center gap-2">
                  <div className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center ${isUserInfoSaved ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-blue-700'}`}>
                    {isUserInfoSaved ? <Check className="w-3.5 h-3.5" /> : '1'}
                  </div>
                  <h2 className="text-base font-extrabold text-slate-900">
                    Customer & Billing Details
                  </h2>
                </div>

                {/* Tiny "Modify Address / Edit" Button if details are saved */}
                {isUserInfoSaved && !isEditingAddress && (
                  <button
                    type="button"
                    onClick={() => setIsEditingAddress(true)}
                    className="text-xs font-bold text-blue-600 hover:text-blue-700 hover:bg-blue-50 px-2.5 py-1 rounded-lg border border-blue-200 transition-all flex items-center gap-1"
                  >
                    <Edit3 className="w-3 h-3" />
                    <span>Modify Address</span>
                  </button>
                )}
              </div>

              {/* Form Display: Either Saved Details Summary Card OR Editable Inputs */}
              {isUserInfoSaved && !isEditingAddress ? (
                /* SAVED USER INFORMATION SUMMARY CARD */
                <div className="bg-slate-50 rounded-xl p-4 border border-slate-200/90 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-blue-600 text-white font-bold text-xs flex items-center justify-center uppercase">
                        {formData.name.charAt(0)}
                      </div>
                      <div>
                        <h4 className="font-extrabold text-slate-900 text-xs">{formData.name}</h4>
                        <p className="text-[11px] text-slate-500">{formData.email}</p>
                      </div>
                    </div>
                    <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Confirmed & Saved
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs pt-2 border-t border-slate-200/60 text-slate-600">
                    <div>
                      <span className="text-[10px] font-semibold text-slate-400 block uppercase">Phone / WhatsApp</span>
                      <span className="font-semibold text-slate-800 flex items-center gap-1">
                        <span>{currentCountryObj.flag}</span>
                        <span>{formData.dialCode} {formData.phone}</span>
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] font-semibold text-slate-400 block uppercase">Street & Address</span>
                      <span className="font-semibold text-slate-800">{formData.street}</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-semibold text-slate-400 block uppercase">City & Country</span>
                      <span className="font-semibold text-slate-800">{formData.city}, {currentCountryObj.flag} {currentCountryObj.name}</span>
                    </div>
                    {formData.company && (
                      <div>
                        <span className="text-[10px] font-semibold text-slate-400 block uppercase">Company</span>
                        <span className="font-semibold text-slate-800">{formData.company}</span>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                /* EDITABLE FORM INPUTS */
                <form onSubmit={handleSaveUserDetails} className="space-y-4">
                  {formError && (
                    <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-rose-700 text-xs flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{formError}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div>
                      <label className="font-semibold text-slate-700 block mb-1">Full Name *</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="John Doe"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-blue-500"
                      />
                    </div>

                    <div>
                      <label className="font-semibold text-slate-700 block mb-1">Email Address *</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="john@example.com"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-blue-500"
                      />
                    </div>

                    {/* PHONE & WHATSAPP NUMBER FIELD WITH COUNTRY FLAGS */}
                    <div className="sm:col-span-2">
                      <label className="font-semibold text-slate-700 mb-1 flex items-center justify-between">
                        <span className="flex items-center gap-1.5">
                          <Phone className="w-3.5 h-3.5 text-blue-600" />
                          <span>Phone / WhatsApp Number *</span>
                        </span>
                        <span className="text-[10px] text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded-full flex items-center gap-1 border border-emerald-200/60">
                          <MessageSquare className="w-3 h-3 text-emerald-500" /> WhatsApp Notifications
                        </span>
                      </label>

                      <div className="flex gap-2">
                        {/* Dial Code Selector with Flags */}
                        <div className="relative shrink-0 w-36">
                          <select
                            value={formData.selectedCountryCode}
                            onChange={(e) => {
                              const selected = COUNTRIES.find(c => c.code === e.target.value);
                              if (selected) {
                                setFormData(prev => ({
                                  ...prev,
                                  selectedCountryCode: selected.code,
                                  dialCode: selected.dial_code,
                                  country: selected.name
                                }));
                              }
                            }}
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-2 pr-6 py-2.5 text-xs font-semibold focus:outline-none focus:border-blue-500 cursor-pointer"
                          >
                            {COUNTRIES.map(c => (
                              <option key={c.code} value={c.code}>
                                {c.flag} {c.code} ({c.dial_code})
                              </option>
                            ))}
                          </select>
                        </div>

                        {/* Phone input */}
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="555 019 283"
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:border-blue-500 font-mono"
                        />
                      </div>
                    </div>

                    {/* New Password field for guest auto account creation */}
                    {!currentUser && (
                      <div className="sm:col-span-2 bg-blue-50/60 p-3.5 rounded-xl border border-blue-200/80 space-y-2">
                        <div className="flex items-center justify-between">
                          <label className="font-bold text-slate-800 text-xs flex items-center gap-1.5">
                            <KeyRound className="w-3.5 h-3.5 text-blue-600" />
                            <span>Create Account Password (Optional)</span>
                          </label>
                          <span className="text-[10px] text-blue-600 font-semibold bg-blue-100 px-2 py-0.5 rounded-full">
                            Auto Account Creation
                          </span>
                        </div>
                        <div className="relative">
                          <input
                            type={showPassword ? 'text' : 'password'}
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            placeholder="Enter password to auto-create account"
                            className="w-full bg-white border border-slate-200 rounded-xl pl-3 pr-10 py-2 text-xs focus:outline-none focus:border-blue-500"
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600"
                          >
                            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </button>
                        </div>
                        <p className="text-[11px] text-slate-500">
                          Entering a password automatically creates your buyer account so you can manage licenses & downloads later.
                        </p>
                      </div>
                    )}

                    <div>
                      <label className="font-semibold text-slate-700 block mb-1">Company Name</label>
                      <input
                        type="text"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        placeholder="Company Ltd."
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-blue-500"
                      />
                    </div>

                    <div>
                      <label className="font-semibold text-slate-700 block mb-1">VAT / Tax ID</label>
                      <input
                        type="text"
                        value={formData.vatNumber}
                        onChange={(e) => setFormData({ ...formData, vatNumber: e.target.value })}
                        placeholder="EU12345678"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-blue-500"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="font-semibold text-slate-700 block mb-1">Street Address *</label>
                      <input
                        type="text"
                        required
                        value={formData.street}
                        onChange={(e) => setFormData({ ...formData, street: e.target.value })}
                        placeholder="123 Developer St, Suite 100"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-blue-500"
                      />
                    </div>

                    <div>
                      <label className="font-semibold text-slate-700 block mb-1">City *</label>
                      <input
                        type="text"
                        required
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        placeholder="San Francisco"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-blue-500"
                      />
                    </div>

                    {/* COUNTRY SELECTOR WITH FLAGS */}
                    <div>
                      <label className="font-semibold text-slate-700 block mb-1">Country *</label>
                      <select
                        value={formData.selectedCountryCode}
                        onChange={(e) => {
                          const selected = COUNTRIES.find(c => c.code === e.target.value);
                          if (selected) {
                            setFormData(prev => ({
                              ...prev,
                              selectedCountryCode: selected.code,
                              dialCode: selected.dial_code,
                              country: selected.name
                            }));
                          }
                        }}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:border-blue-500 font-medium cursor-pointer"
                      >
                        {COUNTRIES.map(c => (
                          <option key={c.code} value={c.code}>
                            {c.flag} {c.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* SAVE CUSTOMER DETAILS BUTTON */}
                  <button
                    type="submit"
                    className="w-full bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs py-3.5 rounded-xl transition-all shadow-md flex items-center justify-center gap-2 btn-scale"
                  >
                    <Check className="w-4 h-4 text-emerald-400 stroke-[3]" />
                    <span>Confirm & Save Customer Details</span>
                  </button>
                </form>
              )}

              {/* TERMS & CONDITIONS CHECKBOX - ALWAYS ACCESSIBLE AT THE BOTTOM OF STEP 1 */}
              <div className="pt-3 border-t border-slate-200/80">
                <label className="flex items-start gap-3 cursor-pointer select-none bg-blue-50/40 hover:bg-blue-50/70 p-3.5 rounded-xl border border-blue-200/70 transition-all">
                  <input
                    type="checkbox"
                    checked={agreedToTerms}
                    onChange={(e) => setAgreedToTerms(e.target.checked)}
                    className="mt-0.5 w-4.5 h-4.5 rounded text-blue-600 focus:ring-blue-500 border-slate-300 shrink-0 cursor-pointer"
                  />
                  <span className="text-xs text-slate-700 leading-relaxed">
                    I accept the <a href="#" className="text-blue-600 hover:underline font-semibold">Terms & Conditions</a>, Digital License Agreement, and <a href="#" className="text-blue-600 hover:underline font-semibold">Instant Download Refund Policy</a>.
                  </span>
                </label>
              </div>
            </div>

            {/* STEP 2: Payment Section (Hidden until user info is saved & terms checked) */}
            {isPaymentUnlocked ? (
              <form onSubmit={handleFinalPaymentSubmit} className="bg-white rounded-2xl p-6 border border-emerald-500/40 ring-2 ring-emerald-500/20 shadow-md space-y-5 animate-fadeIn">
                <div className="flex items-center justify-between border-b pb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-emerald-600 text-white text-xs font-bold flex items-center justify-center">
                      2
                    </div>
                    <h2 className="text-base font-extrabold text-slate-900">
                      Payment Gateway Adapter
                    </h2>
                  </div>
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full flex items-center gap-1">
                    <Lock className="w-3 h-3 text-emerald-600" /> SSL Encrypted
                  </span>
                </div>

                {/* Gateway Options */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, paymentMethod: 'credit_card' })}
                    className={`p-3.5 rounded-xl border text-left flex items-center gap-3 transition-all ${
                      formData.paymentMethod === 'credit_card'
                        ? 'border-blue-600 bg-blue-50/60 ring-2 ring-blue-500/20 font-bold text-slate-900'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <CreditCard className="w-5 h-5 text-blue-600 shrink-0" />
                    <div>
                      <p className="font-bold">Credit Card (Stripe Adapter)</p>
                      <p className="text-[10px] text-slate-500">Instant Verification</p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, paymentMethod: 'paypal' })}
                    className={`p-3.5 rounded-xl border text-left flex items-center gap-3 transition-all ${
                      formData.paymentMethod === 'paypal'
                        ? 'border-blue-600 bg-blue-50/60 ring-2 ring-blue-500/20 font-bold text-slate-900'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <div className="w-5 h-5 bg-indigo-900 text-white font-black text-[10px] rounded flex items-center justify-center shrink-0">P</div>
                    <div>
                      <p className="font-bold">PayPal Express</p>
                      <p className="text-[10px] text-slate-500">PayPal Account or Card</p>
                    </div>
                  </button>
                </div>

                {/* Simulated Card Input Fields */}
                {formData.paymentMethod === 'credit_card' && (
                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3 text-xs">
                    <div>
                      <label className="font-semibold text-slate-700 block mb-1">Card Number</label>
                      <input
                        type="text"
                        value={formData.cardNumber}
                        onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                        className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 font-mono"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="font-semibold text-slate-700 block mb-1">Expiry Date</label>
                        <input
                          type="text"
                          value={formData.cardExp}
                          onChange={(e) => setFormData({ ...formData, cardExp: e.target.value })}
                          className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 font-mono text-center"
                        />
                      </div>
                      <div>
                        <label className="font-semibold text-slate-700 block mb-1">CVC Code</label>
                        <input
                          type="text"
                          value={formData.cardCvc}
                          onChange={(e) => setFormData({ ...formData, cardCvc: e.target.value })}
                          className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 font-mono text-center"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Unified Pay Button directly inside revealed Payment section */}
                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-sm py-4 rounded-xl shadow-lg shadow-emerald-600/30 flex items-center justify-center gap-2 btn-scale disabled:opacity-50 transition-all cursor-pointer"
                >
                  {isProcessing ? (
                    <span>Processing Secure Payment...</span>
                  ) : (
                    <>
                      <Lock className="w-4 h-4" />
                      <span>Pay ${totalAmount.toFixed(2)} & Download Now</span>
                    </>
                  )}
                </button>
              </form>
            ) : (
              /* Payment Locked Notice Banner */
              <div className="bg-slate-100 rounded-2xl p-6 border border-slate-200 text-center space-y-2 opacity-80">
                <div className="w-10 h-10 rounded-full bg-slate-200 text-slate-500 flex items-center justify-center mx-auto">
                  <Lock className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-slate-800 text-xs">Payment Options Locked</h3>
                <p className="text-[11px] text-slate-500 max-w-sm mx-auto">
                  Please fill your details, accept the terms, and click &quot;Confirm &amp; Save Customer Details&quot; above to unlock the payment gateway.
                </p>
              </div>
            )}
          </div>

          {/* Right Summary Sidebar (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm space-y-6 sticky top-20">
              <h2 className="text-base font-extrabold text-slate-900 border-b pb-3">
                Order Summary ({cartDetailedItems.length} items)
              </h2>

              <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                {cartDetailedItems.map((entry) => {
                  if (!entry) return null;
                  return (
                    <div key={entry.item.id} className="flex justify-between items-start text-xs border-b pb-2.5">
                      <div className="flex gap-2.5">
                        <img 
                          src={entry.product.thumbnail} 
                          alt={entry.product.name} 
                          referrerPolicy="no-referrer"
                          className="w-10 h-10 object-cover rounded-lg bg-slate-900 border border-slate-200 shrink-0" 
                        />
                        <div>
                          <p className="font-bold text-slate-900 truncate max-w-[170px]">{entry.product.name}</p>
                          <p className="text-[11px] text-slate-500">{entry.license.name}</p>
                        </div>
                      </div>
                      <span className="font-bold text-slate-900">${entry.itemTotal.toFixed(2)}</span>
                    </div>
                  );
                })}
              </div>

              {/* Price Totals */}
              <div className="space-y-2 text-xs text-slate-600 border-t pt-3 border-slate-100">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-slate-900">${rawSubtotal.toFixed(2)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-600 font-semibold">
                    <span>Discount</span>
                    <span>-${discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Taxes / VAT (5%)</span>
                  <span className="font-semibold text-slate-900">${taxAmount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-base font-black text-slate-900 pt-2 border-t border-slate-200">
                  <span>Total Amount</span>
                  <span className="text-blue-600">${totalAmount.toFixed(2)}</span>
                </div>
              </div>

              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-[11px] text-slate-500 text-center flex items-center justify-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Instant License Key Generation Post Payment</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
