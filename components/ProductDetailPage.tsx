'use client';

import React, { useState } from 'react';
import { 
  Star, 
  ShoppingBag, 
  Eye, 
  Heart, 
  Download, 
  CheckCircle2, 
  ShieldCheck, 
  FileCode2, 
  Clock, 
  Calendar, 
  Layers, 
  FileText, 
  HelpCircle, 
  Check, 
  ArrowLeft,
  Share2,
  Lock,
  Sparkles,
  MessageSquare,
  KeyRound,
  ExternalLink,
  Info,
  ThumbsUp,
  Send,
  User,
  PenSquare
} from 'lucide-react';
import { Product, LicenseType, LicenseOption, SupportPlan, ProductReview } from '../lib/types';
import { SUPPORT_PLANS } from '../lib/sample-data';

interface ProductDetailPageProps {
  product: Product;
  onBack: () => void;
  onLivePreview: (product: Product) => void;
  onAddToCart: (product: Product, licenseId: LicenseType, supportPlanId: string, event?: React.MouseEvent) => void;
  onBuyNow: (product: Product, licenseId: LicenseType, supportPlanId: string) => void;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  setCurrentView: (view: string) => void;
  onUpdateProduct?: (updatedProduct: Product) => void;
  currentUser?: { name: string; email: string } | null;
  isInCart?: boolean;
  onOpenMiniCart?: () => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  product,
  onBack,
  onLivePreview,
  onAddToCart,
  onBuyNow,
  isWishlisted,
  onToggleWishlist,
  setCurrentView,
  onUpdateProduct,
  currentUser,
  isInCart = false,
  onOpenMiniCart
}) => {
  const [selectedLicenseId, setSelectedLicenseId] = useState<LicenseType>('single');
  const [selectedSupportPlanId, setSelectedSupportPlanId] = useState<string>('standard-6');
  const [activeTab, setActiveTab] = useState<'overview' | 'reviews' | 'changelog' | 'documentation' | 'support'>('overview');
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);

  // Review Form & Helpful State
  const [isWritingReview, setIsWritingReview] = useState(false);
  const [newRating, setNewRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [newUserName, setNewUserName] = useState<string>(currentUser?.name || '');
  const [newLicenseUsed, setNewLicenseUsed] = useState<string>('Single License');
  const [newReviewTitle, setNewReviewTitle] = useState<string>('');
  const [newReviewComment, setNewReviewComment] = useState<string>('');
  const [reviewError, setReviewError] = useState<string | null>(null);
  const [reviewSuccessMessage, setReviewSuccessMessage] = useState<string | null>(null);
  const [votedHelpfulIds, setVotedHelpfulIds] = useState<string[]>([]);

  const selectedLicense = product.licenseOptions.find(l => l.id === selectedLicenseId) || product.licenseOptions[0];
  const selectedSupportPlan = SUPPORT_PLANS.find(s => s.id === selectedSupportPlanId) || SUPPORT_PLANS[0];

  const calculatedPrice = (product.price * selectedLicense.priceMultiplier) + selectedSupportPlan.price;

  const ratingLabels: Record<number, string> = {
    5: '5 Stars - Excellent, highly recommended',
    4: '4 Stars - Very good, satisfied',
    3: '3 Stars - Average, meets basic expectations',
    2: '2 Stars - Below expectations',
    1: '1 Star - Poor quality or issue'
  };

  const ratingDistribution = [5, 4, 3, 2, 1].map(stars => {
    const count = (product.reviews || []).filter(r => r.rating === stars).length;
    const percentage = (product.reviews || []).length > 0 
      ? Math.round((count / product.reviews.length) * 100) 
      : 0;
    return { stars, count, percentage };
  });

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewTitle.trim()) {
      setReviewError('Please provide a title for your review.');
      return;
    }
    if (!newReviewComment.trim() || newReviewComment.trim().length < 5) {
      setReviewError('Please write a detailed review comment (at least 5 characters).');
      return;
    }

    setReviewError(null);

    const createdReview: ProductReview = {
      id: 'rev-' + Date.now() + '-' + Math.random().toString(36).substring(2, 6),
      userName: newUserName.trim() || currentUser?.name || 'Verified Buyer',
      rating: newRating,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      verifiedPurchase: true,
      licenseUsed: newLicenseUsed,
      title: newReviewTitle.trim(),
      comment: newReviewComment.trim(),
      helpfulCount: 0
    };

    const updatedReviews = [createdReview, ...(product.reviews || [])];
    const updatedCount = updatedReviews.length;
    const totalStars = updatedReviews.reduce((sum, r) => sum + r.rating, 0);
    const updatedRating = Number((totalStars / updatedCount).toFixed(1));

    const updatedProduct: Product = {
      ...product,
      reviews: updatedReviews,
      reviewCount: updatedCount,
      rating: updatedRating
    };

    if (onUpdateProduct) {
      onUpdateProduct(updatedProduct);
    }

    setReviewSuccessMessage('Thank you! Your review has been submitted and published.');
    setNewReviewTitle('');
    setNewReviewComment('');
    setIsWritingReview(false);

    setTimeout(() => {
      setReviewSuccessMessage(null);
    }, 5000);
  };

  const handleVoteHelpful = (reviewId: string) => {
    if (votedHelpfulIds.includes(reviewId)) return;

    const updatedReviews = (product.reviews || []).map(r => {
      if (r.id === reviewId) {
        return { ...r, helpfulCount: (r.helpfulCount || 0) + 1 };
      }
      return r;
    });

    const updatedProduct: Product = {
      ...product,
      reviews: updatedReviews
    };

    setVotedHelpfulIds([...votedHelpfulIds, reviewId]);

    if (onUpdateProduct) {
      onUpdateProduct(updatedProduct);
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen py-8 text-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back Button & Breadcrumbs */}
        <div className="flex items-center justify-between gap-4 mb-6 text-xs text-slate-500">
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 font-semibold text-slate-700 hover:text-blue-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Products</span>
          </button>
          
          <div className="hidden sm:flex items-center gap-2">
            <span>Home</span>
            <span>/</span>
            <span>{product.categoryName}</span>
            <span>/</span>
            <span className="text-slate-900 font-semibold truncate max-w-[200px]">{product.name}</span>
          </div>
        </div>

        {/* Product Title Header Card */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="bg-blue-100 text-blue-800 font-bold text-xs px-2.5 py-1 rounded-md">
                  {product.categoryName}
                </span>
                <span className="bg-slate-100 text-slate-700 font-mono text-xs px-2.5 py-1 rounded-md">
                  Version {product.currentVersion}
                </span>
                {product.isBestSeller && (
                  <span className="bg-amber-100 text-amber-800 font-bold text-xs px-2.5 py-1 rounded-md flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-amber-600" /> Best Seller
                  </span>
                )}
              </div>

              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                {product.name}
              </h1>

              <p className="text-slate-500 text-sm mt-1">{product.tagline}</p>
            </div>

            {/* Quick Metrics & Actions */}
            <div className="flex items-center gap-4 shrink-0 border-t lg:border-t-0 lg:border-l border-slate-200 pt-4 lg:pt-0 lg:pl-6 text-xs">
              <div>
                <div className="flex items-center gap-1 text-amber-500 font-bold text-base">
                  <Star className="w-4 h-4 fill-current" />
                  <span>{product.rating.toFixed(1)}</span>
                </div>
                <span className="text-slate-500">{product.reviewCount} Reviews</span>
              </div>

              <div className="border-l border-slate-200 pl-4">
                <div className="text-base font-bold text-slate-900">{product.salesCount.toLocaleString()}</div>
                <span className="text-slate-500">Total Sales</span>
              </div>

              <button
                onClick={() => onToggleWishlist(product.id)}
                className={`p-2.5 rounded-xl border transition-colors ${
                  isWishlisted 
                    ? 'bg-rose-50 border-rose-200 text-rose-600' 
                    : 'bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-900'
                }`}
                title="Save to Wishlist"
              >
                <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>
          </div>
        </div>

        {/* Main Grid: Left Screenshots & Details, Right License Selector & Buy Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column (8 cols) */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Screenshots Gallery Box */}
            <div className="bg-white rounded-2xl p-4 sm:p-6 border border-slate-200/90 shadow-sm space-y-4">
              <div className="relative aspect-[16/10] bg-slate-900 rounded-xl overflow-hidden group">
                <img
                  src={product.gallery[activeImageIndex] || product.thumbnail}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                
                {/* Live Preview Button Floating Overlay */}
                <button
                  onClick={() => onLivePreview(product)}
                  className="absolute bottom-4 right-4 bg-slate-900/90 hover:bg-slate-900 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-xl border border-slate-700/80 flex items-center gap-2 backdrop-blur-sm btn-scale"
                >
                  <Eye className="w-4 h-4 text-blue-400" />
                  <span>Open Full Live Preview</span>
                </button>
              </div>

              {/* Gallery Thumbnails */}
              {product.gallery.length > 1 && (
                <div className="flex items-center gap-3 overflow-x-auto no-scrollbar pt-2">
                  {product.gallery.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImageIndex(idx)}
                      className={`w-20 h-14 rounded-lg overflow-hidden border-2 shrink-0 transition-all ${
                        activeImageIndex === idx ? 'border-blue-600 ring-2 ring-blue-500/20' : 'border-slate-200 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt={`Screenshot ${idx}`} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Tabbed Detail Section */}
            <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden">
              {/* Tab Navigation Header */}
              <div className="border-b border-slate-200 bg-slate-50/80 px-4 sm:px-6 flex items-center gap-2 overflow-x-auto no-scrollbar text-xs">
                {[
                  { id: 'overview', label: 'Overview & Features', icon: FileText },
                  { id: 'reviews', label: `Reviews (${product.reviewCount})`, icon: Star },
                  { id: 'changelog', label: 'Changelog', icon: Clock },
                  { id: 'documentation', label: 'Documentation', icon: HelpCircle },
                  { id: 'support', label: 'Support Scope', icon: ShieldCheck }
                ].map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id as any)}
                      className={`py-4 px-3.5 font-bold border-b-2 flex items-center gap-2 whitespace-nowrap transition-colors ${
                        activeTab === tab.id
                          ? 'border-blue-600 text-blue-600 bg-white'
                          : 'border-transparent text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Tab Content Body */}
              <div className="p-6 sm:p-8">
                {activeTab === 'overview' && (
                  <div className="space-y-8 text-sm text-slate-700 leading-relaxed">
                    {/* Overview Paragraph */}
                    <div>
                      <h3 className="text-lg font-extrabold text-slate-900 mb-3">Product Overview</h3>
                      <p className="whitespace-pre-line">{product.fullOverview}</p>
                    </div>

                    {/* Features Grid */}
                    <div>
                      <h3 className="text-lg font-extrabold text-slate-900 mb-4">Key Features</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {product.features.map((feat, idx) => (
                          <div key={idx} className="bg-slate-50 p-3.5 rounded-xl border border-slate-200/70 flex items-start gap-2.5">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                            <span className="text-xs font-semibold text-slate-800">{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Technical Requirements Table */}
                    <div>
                      <h3 className="text-lg font-extrabold text-slate-900 mb-3">Technical Requirements</h3>
                      <div className="bg-slate-50 rounded-xl border border-slate-200 overflow-hidden divide-y divide-slate-200 text-xs">
                        {product.compatibility.php && (
                          <div className="p-3 flex justify-between">
                            <span className="font-semibold text-slate-600">PHP Version</span>
                            <span className="font-mono text-slate-900">{product.compatibility.php}</span>
                          </div>
                        )}
                        {product.compatibility.wordpress && (
                          <div className="p-3 flex justify-between">
                            <span className="font-semibold text-slate-600">WordPress Version</span>
                            <span className="font-mono text-slate-900">{product.compatibility.wordpress}</span>
                          </div>
                        )}
                        {product.compatibility.prestashop && (
                          <div className="p-3 flex justify-between">
                            <span className="font-semibold text-slate-600">PrestaShop Version</span>
                            <span className="font-mono text-slate-900">{product.compatibility.prestashop}</span>
                          </div>
                        )}
                        {product.compatibility.databases && (
                          <div className="p-3 flex justify-between">
                            <span className="font-semibold text-slate-600">Supported Databases</span>
                            <span className="text-slate-900">{product.compatibility.databases.join(', ')}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Included Files */}
                    <div>
                      <h3 className="text-lg font-extrabold text-slate-900 mb-3">Included Files</h3>
                      <ul className="list-disc list-inside space-y-1 text-xs text-slate-600">
                        {product.includedFiles.map((f, i) => (
                          <li key={i}>{f}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {activeTab === 'reviews' && (
                  <div className="space-y-6">
                    {/* Success Alert */}
                    {reviewSuccessMessage && (
                      <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs p-4 rounded-xl flex items-center justify-between animate-fadeIn">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                          <span className="font-semibold">{reviewSuccessMessage}</span>
                        </div>
                        <button 
                          onClick={() => setReviewSuccessMessage(null)}
                          className="text-emerald-600 hover:text-emerald-900 font-bold"
                        >
                          Dismiss
                        </button>
                      </div>
                    )}

                    {/* Summary Header & Rating Distribution */}
                    <div className="bg-slate-50 border border-slate-200/90 rounded-2xl p-5 space-y-4">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
                        <div>
                          <h3 className="text-lg font-bold text-slate-900">Verified Customer Reviews</h3>
                          <p className="text-xs text-slate-500">Based on {product.reviewCount} verified buyer ratings</p>
                        </div>
                        
                        <div className="flex items-center gap-4">
                          <div className="text-right">
                            <div className="text-3xl font-black text-slate-900">{product.rating.toFixed(1)}</div>
                            <div className="flex items-center gap-0.5 text-amber-500">
                              {[...Array(5)].map((_, i) => (
                                <Star 
                                  key={i} 
                                  className={`w-4 h-4 ${i < Math.round(product.rating) ? 'fill-current' : 'text-slate-300'}`} 
                                />
                              ))}
                            </div>
                          </div>

                          <button
                            onClick={() => {
                              setIsWritingReview(!isWritingReview);
                              setReviewError(null);
                            }}
                            className="bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md flex items-center gap-2 transition-all transform hover:scale-[0.98]"
                          >
                            <PenSquare className="w-4 h-4" />
                            <span>{isWritingReview ? 'Cancel Review' : 'Write a Review'}</span>
                          </button>
                        </div>
                      </div>

                      {/* Rating Star Distribution Bars */}
                      <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 pt-1 text-xs">
                        {ratingDistribution.map(({ stars, count, percentage }) => (
                          <div key={stars} className="flex sm:flex-col items-center sm:items-start justify-between sm:justify-start gap-1.5 bg-white p-2 rounded-xl border border-slate-200/70">
                            <div className="flex items-center gap-1">
                              <span className="font-bold text-slate-800">{stars}</span>
                              <Star className="w-3 h-3 text-amber-500 fill-current" />
                            </div>
                            <div className="w-24 sm:w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                              <div 
                                className="bg-amber-400 h-full rounded-full transition-all duration-500"
                                style={{ width: `${percentage}%` }}
                              />
                            </div>
                            <span className="text-[10px] text-slate-400 font-semibold">{count} ({percentage}%)</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Interactive Review Submission Form */}
                    {isWritingReview && (
                      <form onSubmit={handleSubmitReview} className="bg-white border-2 border-blue-500/30 rounded-2xl p-6 shadow-xl space-y-4 animate-fadeIn">
                        <div className="flex items-center justify-between border-b pb-3 border-slate-100">
                          <div className="flex items-center gap-2">
                            <PenSquare className="w-5 h-5 text-blue-600" />
                            <h4 className="font-bold text-slate-900 text-sm">Submit Your Verified Product Review</h4>
                          </div>
                          <span className="text-[11px] bg-blue-50 text-blue-700 px-2.5 py-1 rounded-full font-semibold">
                            Verified Buyer Review
                          </span>
                        </div>

                        {reviewError && (
                          <div className="bg-rose-50 border border-rose-200 text-rose-700 text-xs p-3 rounded-xl font-medium">
                            {reviewError}
                          </div>
                        )}

                        {/* Interactive Star Selection */}
                        <div>
                          <label className="block text-xs font-bold text-slate-800 mb-1.5">
                            Overall Product Rating <span className="text-rose-500">*</span>
                          </label>
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-1">
                              {[1, 2, 3, 4, 5].map((starIndex) => {
                                const isFilled = starIndex <= (hoverRating || newRating);
                                return (
                                  <button
                                    key={starIndex}
                                    type="button"
                                    onMouseEnter={() => setHoverRating(starIndex)}
                                    onMouseLeave={() => setHoverRating(0)}
                                    onClick={() => setNewRating(starIndex)}
                                    className="p-1 transition-transform transform hover:scale-125 focus:outline-none"
                                  >
                                    <Star 
                                      className={`w-6 h-6 ${
                                        isFilled ? 'text-amber-500 fill-current' : 'text-slate-300'
                                      }`} 
                                    />
                                  </button>
                                );
                              })}
                            </div>
                            <span className="text-xs font-semibold text-slate-600">
                              {ratingLabels[hoverRating || newRating]}
                            </span>
                          </div>
                        </div>

                        {/* Two Column Name & License */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs font-bold text-slate-800 mb-1">
                              Your Name / Display Name <span className="text-rose-500">*</span>
                            </label>
                            <input
                              type="text"
                              required
                              value={newUserName}
                              onChange={(e) => setNewUserName(e.target.value)}
                              placeholder="e.g. Alex Rivera"
                              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:bg-white focus:border-blue-600 focus:outline-none"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-bold text-slate-800 mb-1">
                              License Option Used
                            </label>
                            <select
                              value={newLicenseUsed}
                              onChange={(e) => setNewLicenseUsed(e.target.value)}
                              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:bg-white focus:border-blue-600 focus:outline-none"
                            >
                              <option value="Single License">Single License</option>
                              <option value="Multiple License">Multiple License</option>
                              <option value="Developer License">Developer License</option>
                              <option value="Extended License">Extended License</option>
                            </select>
                          </div>
                        </div>

                        {/* Title */}
                        <div>
                          <label className="block text-xs font-bold text-slate-800 mb-1">
                            Review Headline / Title <span className="text-rose-500">*</span>
                          </label>
                          <input
                            type="text"
                            required
                            value={newReviewTitle}
                            onChange={(e) => setNewReviewTitle(e.target.value)}
                            placeholder="e.g. Excellent PHP script, easy setup and great code quality!"
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:bg-white focus:border-blue-600 focus:outline-none"
                          />
                        </div>

                        {/* Detailed Comment */}
                        <div>
                          <label className="block text-xs font-bold text-slate-800 mb-1">
                            Detailed Review Comment <span className="text-rose-500">*</span>
                          </label>
                          <textarea
                            rows={4}
                            required
                            value={newReviewComment}
                            onChange={(e) => setNewReviewComment(e.target.value)}
                            placeholder="Share your experience regarding code structure, documentation, installation ease, performance, or author support..."
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:bg-white focus:border-blue-600 focus:outline-none resize-none"
                          />
                        </div>

                        {/* Form Action Buttons */}
                        <div className="flex items-center justify-end gap-3 pt-2">
                          <button
                            type="button"
                            onClick={() => {
                              setIsWritingReview(false);
                              setReviewError(null);
                            }}
                            className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-100 transition-colors"
                          >
                            Cancel
                          </button>

                          <button
                            type="submit"
                            className="bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow-md flex items-center gap-2 transition-all transform hover:scale-[0.98]"
                          >
                            <Send className="w-4 h-4" />
                            <span>Publish Verified Review</span>
                          </button>
                        </div>
                      </form>
                    )}

                    {/* Reviews List */}
                    {product.reviews && product.reviews.length > 0 ? (
                      <div className="space-y-4 divide-y divide-slate-100">
                        {product.reviews.map((rev) => {
                          const isVoted = votedHelpfulIds.includes(rev.id);

                          return (
                            <div key={rev.id} className="pt-5 space-y-2.5">
                              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                                <div className="flex items-center gap-2">
                                  <div className="w-7 h-7 rounded-full bg-blue-100 text-blue-800 font-bold flex items-center justify-center text-xs">
                                    {rev.userName.charAt(0)}
                                  </div>
                                  <div>
                                    <span className="font-bold text-slate-900 block leading-tight">{rev.userName}</span>
                                    <span className="text-[10px] text-slate-400">{rev.licenseUsed || 'Single License'}</span>
                                  </div>
                                  {rev.verifiedPurchase && (
                                    <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                                      <Check className="w-3 h-3" /> Verified Buyer
                                    </span>
                                  )}
                                </div>
                                <span className="text-slate-400 text-[11px]">{rev.date}</span>
                              </div>

                              <div className="flex items-center gap-1 text-amber-500">
                                {[...Array(5)].map((_, i) => (
                                  <Star 
                                    key={i} 
                                    className={`w-3.5 h-3.5 ${i < rev.rating ? 'fill-current' : 'text-slate-200'}`} 
                                  />
                                ))}
                                <span className="text-xs font-bold text-slate-700 ml-1.5">{rev.rating}.0 / 5.0</span>
                              </div>

                              <h4 className="text-xs font-extrabold text-slate-800">{rev.title}</h4>
                              <p className="text-xs text-slate-600 leading-relaxed bg-slate-50/50 p-3 rounded-xl border border-slate-100">
                                {rev.comment}
                              </p>

                              <div className="flex items-center justify-between pt-1 text-[11px]">
                                <span className="text-slate-400 italic">Verified product feedback</span>
                                <button
                                  onClick={() => handleVoteHelpful(rev.id)}
                                  disabled={isVoted}
                                  className={`flex items-center gap-1.5 px-3 py-1 rounded-lg font-semibold transition-all ${
                                    isVoted
                                      ? 'bg-emerald-50 text-emerald-700 cursor-default'
                                      : 'bg-slate-100 hover:bg-slate-200/80 text-slate-700 hover:text-slate-900'
                                  }`}
                                >
                                  <ThumbsUp className={`w-3 h-3 ${isVoted ? 'text-emerald-600' : 'text-slate-500'}`} />
                                  <span>{isVoted ? 'Helpful!' : 'Helpful'} ({rev.helpfulCount || 0})</span>
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="text-center py-12 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-3">
                        <MessageSquare className="w-10 h-10 text-slate-400 mx-auto" />
                        <h4 className="text-sm font-bold text-slate-800">No customer reviews yet</h4>
                        <p className="text-slate-500 text-xs">Be the first verified customer to share your experience!</p>
                        <button
                          onClick={() => setIsWritingReview(true)}
                          className="bg-blue-600 text-white font-bold text-xs px-4 py-2 rounded-xl"
                        >
                          Write the First Review
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'changelog' && (
                  <div className="space-y-6">
                    <h3 className="text-lg font-bold text-slate-900">Release Version History</h3>
                    <div className="space-y-6 divide-y divide-slate-200">
                      {product.versions.map((ver, idx) => (
                        <div key={idx} className="pt-4 first:pt-0 space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="bg-blue-600 text-white font-mono font-bold text-xs px-2.5 py-1 rounded-md">
                              v{ver.version}
                            </span>
                            <span className="text-xs text-slate-500 flex items-center gap-1">
                              <Calendar className="w-3.5 h-3.5" /> Released on {ver.releaseDate}
                            </span>
                          </div>
                          <ul className="space-y-1.5 pl-4 list-disc text-xs text-slate-700">
                            {ver.changelog.map((log, i) => (
                              <li key={i}>{log}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'documentation' && (
                  <div className="space-y-4 text-xs text-slate-700 leading-relaxed">
                    <h3 className="text-lg font-bold text-slate-900">Quick Setup & Installation Guide</h3>
                    <div className="bg-slate-900 text-slate-100 p-4 rounded-xl font-mono text-[11px] overflow-x-auto space-y-2">
                      <p className="text-slate-400"># 1. Extract the downloaded ZIP archive</p>
                      <p className="text-blue-400">unzip {product.slug}-v{product.currentVersion}.zip</p>
                      <p className="text-slate-400 mt-2"># 2. Import database schema to MySQL</p>
                      <p className="text-emerald-400">mysql -u db_user -p db_name &lt; schema.sql</p>
                      <p className="text-slate-400 mt-2"># 3. Enter your License Key in config file or Activation Page</p>
                    </div>
                    <p>All items include step-by-step PDF manuals and online developer documentation.</p>
                  </div>
                )}

                {activeTab === 'support' && (
                  <div className="space-y-4 text-xs text-slate-700">
                    <h3 className="text-lg font-bold text-slate-900 font-sans">Item Support Scope Policy</h3>
                    <p>Item support includes:</p>
                    <ul className="list-disc pl-5 space-y-1">
                      <li>Author response to technical questions regarding product features</li>
                      <li>Assistance with reported bugs and core fixes</li>
                      <li>Inclusion of upcoming minor and major version updates</li>
                    </ul>
                    <p className="text-slate-500">Support does NOT include custom code modifications or server hosting maintenance.</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column (4 cols) - Interactive License Selector & Checkout Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* License Box */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm space-y-6 sticky top-20">
              <div>
                <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                  <span>Selected License Option</span>
                  <span className="font-semibold text-slate-700">Price USD</span>
                </div>
                <div className="text-3xl font-black text-slate-900 flex items-baseline gap-2">
                  ${calculatedPrice.toFixed(2)}
                  <span className="text-xs font-normal text-slate-500">inc. taxes</span>
                </div>
              </div>

              {/* License Option Selector Pills */}
              <div className="space-y-2.5">
                <label className="text-xs font-bold text-slate-900 block">Choose License Type:</label>
                {product.licenseOptions.map((lic) => (
                  <button
                    key={lic.id}
                    onClick={() => setSelectedLicenseId(lic.id)}
                    className={`w-full text-left p-3 rounded-xl border text-xs transition-all ${
                      selectedLicenseId === lic.id
                        ? 'border-blue-600 bg-blue-50/60 ring-2 ring-blue-500/20'
                        : 'border-slate-200 hover:border-slate-300 bg-slate-50/50'
                    }`}
                  >
                    <div className="flex items-center justify-between font-bold text-slate-900 mb-0.5">
                      <span>{lic.name}</span>
                      <span className="text-blue-600">${(product.price * lic.priceMultiplier).toFixed(0)}</span>
                    </div>
                    <p className="text-[11px] text-slate-500 leading-snug">{lic.description}</p>
                  </button>
                ))}
              </div>

              {/* Support Extension Plan */}
              <div className="space-y-2 border-t pt-4 border-slate-100">
                <label className="text-xs font-bold text-slate-900 block">Support Duration:</label>
                {SUPPORT_PLANS.map((plan) => (
                  <button
                    key={plan.id}
                    onClick={() => setSelectedSupportPlanId(plan.id)}
                    className={`w-full text-left p-2.5 rounded-xl border text-xs flex items-center justify-between transition-colors ${
                      selectedSupportPlanId === plan.id
                        ? 'border-blue-600 bg-blue-50/40 font-semibold text-blue-900'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span>{plan.name}</span>
                    <span className="font-bold text-slate-900">
                      {plan.price === 0 ? 'Included' : `+$${plan.price.toFixed(2)}`}
                    </span>
                  </button>
                ))}
              </div>

              {/* License Conditions Checklist */}
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/80 space-y-1.5 text-[11px] text-slate-600">
                <div className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>Allowed Domain Activations: <b>{selectedLicense.allowedActivations === -1 ? 'Unlimited' : selectedLicense.allowedActivations}</b></span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>Version Updates: <b>Lifetime Free Access</b></span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>Technical Support: <b>{selectedSupportPlan.durationMonths} Months</b></span>
                </div>
              </div>

              {/* Buy Actions */}
              <div className="space-y-2.5 pt-2">
                {isInCart ? (
                  <button
                    onClick={() => {
                      if (onOpenMiniCart) onOpenMiniCart();
                    }}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm py-3.5 rounded-xl shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-2 transition-all"
                  >
                    <Check className="w-4 h-4 stroke-[2.5]" />
                    <span>Already Added to Cart</span>
                  </button>
                ) : (
                  <button
                    onClick={(e) => onAddToCart(product, selectedLicenseId, selectedSupportPlanId, e)}
                    className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm py-3.5 rounded-xl shadow-lg shadow-blue-600/25 flex items-center justify-center gap-2 transition-all btn-scale"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Shopping Cart</span>
                  </button>
                )}

                <button
                  onClick={() => onBuyNow(product, selectedLicenseId, selectedSupportPlanId)}
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all btn-scale"
                >
                  <span>Buy Now (Express Checkout)</span>
                </button>
              </div>

              {/* Security Badges */}
              <div className="pt-2 border-t border-slate-100 flex items-center justify-center gap-3 text-[11px] text-slate-500">
                <span className="flex items-center gap-1"><Lock className="w-3 h-3 text-emerald-600" /> 256-Bit SSL</span>
                <span>•</span>
                <span className="flex items-center gap-1"><ShieldCheck className="w-3 h-3 text-blue-600" /> Verified Item</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
