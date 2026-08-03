'use client';

import React, { useState } from 'react';
import { 
  ShieldCheck, 
  FileText, 
  Lock, 
  Scale, 
  RotateCcw, 
  HelpCircle, 
  CheckCircle2, 
  AlertTriangle, 
  Printer, 
  Building2, 
  Copy, 
  Check, 
  Sparkles, 
  KeyRound 
} from 'lucide-react';

export type LegalPageType = 'terms' | 'privacy' | 'license-terms' | 'refund-policy' | 'support-policy' | 'dmca' | 'about' | 'contact' | 'faq';

interface LegalPagesProps {
  pageType: LegalPageType;
  setCurrentView?: (view: string) => void;
}

export const LegalPages: React.FC<LegalPagesProps> = ({ pageType, setCurrentView }) => {
  const [selectedTab, setSelectedTab] = useState<LegalPageType | null>(null);
  const [copied, setCopied] = useState(false);

  // Active tab falls back to pageType prop if no tab explicitly selected in local state
  const activeTab = selectedTab ?? pageType;

  const handleTabChange = (type: LegalPageType) => {
    setSelectedTab(type);
    if (setCurrentView) {
      setCurrentView(type);
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="bg-slate-50 min-h-screen py-10 text-slate-800 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header Hero Banner */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/90 shadow-sm relative overflow-hidden">
          <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-blue-50 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>Google &amp; Payment Gateway Merchant Approved</span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Legal Center &amp; Compliance Policies
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed">
                Comprehensive terms, customer privacy protection, domain licensing agreements, refund guarantees, and support level SLAs for CodeMarket digital software purchases.
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={handleCopyLink}
                className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs px-3.5 py-2 rounded-xl flex items-center gap-1.5 border border-slate-200 transition-colors"
                title="Copy link to page"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Link Copied' : 'Share Policy'}</span>
              </button>
              <button
                onClick={handlePrint}
                className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs px-3.5 py-2 rounded-xl flex items-center gap-1.5 border border-slate-200 transition-colors"
                title="Print document"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print PDF</span>
              </button>
            </div>
          </div>

          {/* Quick Metrics & Certifications Strip */}
          <div className="mt-8 pt-6 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs text-slate-600">
            <div className="flex items-center gap-2">
              <Lock className="w-4 h-4 text-blue-600" />
              <span><strong>256-Bit SSL</strong> Encrypted</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span><strong>GDPR &amp; CCPA</strong> Compliant</span>
            </div>
            <div className="flex items-center gap-2">
              <RotateCcw className="w-4 h-4 text-indigo-600" />
              <span><strong>14-Day Refund</strong> Guarantee</span>
            </div>
            <div className="flex items-center gap-2">
              <Building2 className="w-4 h-4 text-amber-600" />
              <span><strong>Verified Business</strong> Entity</span>
            </div>
          </div>
        </div>

        {/* Layout Grid: Sidebar Navigation + Main Policy Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Left Sidebar Navigation */}
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-4 border border-slate-200/90 shadow-xs space-y-1">
              <span className="text-[10px] font-extrabold uppercase text-slate-400 tracking-wider px-3 block mb-2">
                Policy Navigation
              </span>

              {[
                { id: 'about', label: 'About CodeMarket', icon: Building2, badge: 'Company' },
                { id: 'contact', label: 'Contact & Support', icon: HelpCircle, badge: 'Help Center' },
                { id: 'faq', label: 'Frequently Asked Questions', icon: Sparkles, badge: 'Knowledge Base' },
                { id: 'terms', label: 'Terms of Service', icon: FileText, badge: 'Required' },
                { id: 'privacy', label: 'Privacy & Cookies', icon: Lock, badge: 'GDPR' },
                { id: 'license-terms', label: 'License Conditions', icon: KeyRound, badge: 'Source Code' },
                { id: 'refund-policy', label: 'Refund & Returns', icon: RotateCcw, badge: 'Guarantee' },
                { id: 'support-policy', label: 'Support Scope & SLA', icon: HelpCircle, badge: '24-48h' },
                { id: 'dmca', label: 'DMCA & IP Policy', icon: Scale, badge: 'Copyright' },
              ].map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleTabChange(item.id as LegalPageType)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl font-semibold text-xs flex items-center justify-between transition-all ${
                      isActive 
                        ? 'bg-blue-600 text-white shadow-sm' 
                        : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-500'}`} />
                      <span>{item.label}</span>
                    </div>
                    <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold ${
                      isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
                    }`}>
                      {item.badge}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Merchant Business Verification Box */}
            <div className="bg-slate-900 text-slate-200 rounded-2xl p-5 border border-slate-800 space-y-3 text-xs">
              <div className="flex items-center gap-2 text-blue-400 font-bold">
                <Building2 className="w-4 h-4" />
                <span>CodeMarket Business Info</span>
              </div>
              <div className="space-y-1.5 text-[11px] text-slate-400">
                <p><strong>Legal Entity:</strong> CodeMarket Software Innovations LLC</p>
                <p><strong>Reg. Address:</strong> 100 Market Tower, Suite 800, San Francisco, CA 94105, USA</p>
                <p><strong>EIN / Tax ID:</strong> US-94-3829104</p>
                <p><strong>Support Email:</strong> support@codemarket.io</p>
                <p><strong>Legal Email:</strong> legal@codemarket.io</p>
                <p><strong>Phone Support:</strong> +1 (800) 555-CODE (Mon-Fri 9am-6pm PST)</p>
              </div>
              <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-[10px] text-emerald-400 font-semibold">
                <span>Payment Gateways Ready</span>
                <CheckCircle2 className="w-3.5 h-3.5" />
              </div>
            </div>
          </div>

          {/* Right Main Content Panel */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/90 shadow-xs space-y-8 text-xs text-slate-700 leading-relaxed">
              
              {/* ==================== 1. TERMS OF SERVICE ==================== */}
              {activeTab === 'terms' && (
                <div className="space-y-6">
                  <div className="border-b border-slate-100 pb-4">
                    <span className="text-blue-600 font-bold text-xs uppercase tracking-wider">OFFICIAL AGREEMENT</span>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">
                      Terms of Service &amp; Sales Agreement
                    </h2>
                    <p className="text-slate-500 text-xs mt-1">Last Updated: August 2026 • Effective Version 3.1</p>
                  </div>

                  <div className="p-4 bg-blue-50/80 border border-blue-200/80 rounded-2xl text-blue-900 space-y-1.5">
                    <p className="font-bold text-xs flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-blue-600" />
                      Important Notice for Digital Buyers &amp; Developers
                    </p>
                    <p className="text-[11px] leading-normal text-slate-700">
                      By purchasing, downloading, or activating any software item on CodeMarket (including PHP scripts, WordPress plugins, website templates, or mobile app source codes), you agree to be bound by these Terms of Service.
                    </p>
                  </div>

                  <section className="space-y-3">
                    <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-blue-600 text-white font-bold text-[10px] flex items-center justify-center">1</span>
                      Digital Marketplace Operations &amp; Scope
                    </h3>
                    <p>
                      CodeMarket operates as a verified digital marketplace specializing in premium web applications, standalone scripts, CMS plugins, and web themes. All items sold on the store are provided as unencrypted, customizable source code packages delivered with signed ZIP download links upon payment confirmation.
                    </p>
                  </section>

                  <section className="space-y-3">
                    <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-blue-600 text-white font-bold text-[10px] flex items-center justify-center">2</span>
                      Customer Accounts &amp; Security
                    </h3>
                    <p>
                      To complete purchases, access instant ZIP downloads, and manage domain license keys, you must create an account using valid contact information. You are solely responsible for maintaining account security and keeping your password confidential.
                    </p>
                    <ul className="list-disc pl-5 space-y-1 text-slate-600">
                      <li>You must be at least 18 years old or the legal age of majority in your jurisdiction.</li>
                      <li>Account credentials must not be shared or resold to third-party distribution groups.</li>
                      <li>Unauthorized automated scraping of purchase keys or download links is strictly prohibited.</li>
                    </ul>
                  </section>

                  <section className="space-y-3">
                    <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-blue-600 text-white font-bold text-[10px] flex items-center justify-center">3</span>
                      Prices, Taxes &amp; Payment Gateway Rules
                    </h3>
                    <p>
                      All prices listed on CodeMarket are displayed in United States Dollars ($ USD). Payments are processed securely via verified third-party payment providers including Stripe, PayPal, and credit card processors.
                    </p>
                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80 space-y-2">
                      <p className="font-semibold text-slate-900">Tax &amp; VAT Compliance:</p>
                      <p className="text-slate-600">
                        Applicable state sales taxes, European Union VAT, or digital service taxes will be calculated and displayed during checkout based on the buyer&apos;s billing country.
                      </p>
                    </div>
                  </section>

                  <section className="space-y-3">
                    <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-blue-600 text-white font-bold text-[10px] flex items-center justify-center">4</span>
                      Prohibited Activities &amp; Software Integrity
                    </h3>
                    <p>When using CodeMarket or operating items purchased from our catalog, you explicitly agree NOT to:</p>
                    <ul className="list-disc pl-5 space-y-1.5 text-slate-600">
                      <li>Redistribute, sub-license, upload to illegal nulled forums, or share item source code publicly.</li>
                      <li>Bypass or attempt to reverse-engineer our domain license key verification system.</li>
                      <li>Use purchased software to run illegal gambling, malware distribution, phishing, or hate speech platforms.</li>
                    </ul>
                  </section>

                  <section className="space-y-3">
                    <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-blue-600 text-white font-bold text-[10px] flex items-center justify-center">5</span>
                      Limitation of Liability &amp; Warranty Disclaimer
                    </h3>
                    <p>
                      CodeMarket software items are provided &quot;as is&quot; with guaranteed feature functionality as described on official item product pages. CodeMarket shall not be held liable for indirect server downtime, data loss, or server misconfiguration caused by third-party hosting environments.
                    </p>
                  </section>
                </div>
              )}

              {/* ==================== 2. PRIVACY POLICY ==================== */}
              {activeTab === 'privacy' && (
                <div className="space-y-6">
                  <div className="border-b border-slate-100 pb-4">
                    <span className="text-emerald-600 font-bold text-xs uppercase tracking-wider">DATA PROTECTION &amp; COOKIES</span>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">
                      Privacy Policy &amp; Customer Data Security
                    </h2>
                    <p className="text-slate-500 text-xs mt-1">GDPR, CCPA &amp; Payment Processor Compliant • August 2026</p>
                  </div>

                  <p>
                    At CodeMarket, accessible from https://codemarket.io, protecting customer privacy and ensuring absolute security for your transaction records is our top priority.
                  </p>

                  <section className="space-y-3">
                    <h3 className="text-sm font-bold text-slate-900">1. Information We Collect</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                        <p className="font-bold text-slate-900 mb-1">Personal Account Information</p>
                        <p className="text-[11px] text-slate-600">Name, email address, company name, billing address, and username collected during registration and checkout.</p>
                      </div>
                      <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                        <p className="font-bold text-slate-900 mb-1">Domain License Records</p>
                        <p className="text-[11px] text-slate-600">Active domain name, server IP address, and item purchase codes sent during license verification ping checks.</p>
                      </div>
                    </div>
                  </section>

                  <section className="space-y-3">
                    <h3 className="text-sm font-bold text-slate-900">2. How Payment Card Security Works</h3>
                    <p>
                      <strong>Zero Raw Card Storage:</strong> CodeMarket never stores full credit card numbers, CVVs, or bank credentials on our servers. All credit card processing is handled directly by PCI-DSS Level 1 certified gateways (Stripe &amp; PayPal) via secure tokenization.
                    </p>
                  </section>

                  <section className="space-y-3">
                    <h3 className="text-sm font-bold text-slate-900">3. Purpose of Data Processing</h3>
                    <p>We process your personal information strictly for legitimate commercial purposes:</p>
                    <ul className="list-disc pl-5 space-y-1 text-slate-600">
                      <li>Processing transactions and generating signed ZIP download links</li>
                      <li>Validating software domain licenses and preventing illegal software distribution</li>
                      <li>Providing author technical support and issuing bug fix updates</li>
                      <li>Sending important security advisories and critical item updates</li>
                    </ul>
                  </section>

                  <section className="space-y-3">
                    <h3 className="text-sm font-bold text-slate-900">4. Your Data Rights (GDPR &amp; CCPA)</h3>
                    <p>Under global privacy regulations, customers maintain full rights over their personal data:</p>
                    <ul className="list-disc pl-5 space-y-1 text-slate-600">
                      <li><strong>Right to Access:</strong> Request a complete copy of all stored purchase and license records.</li>
                      <li><strong>Right to Erasure (&quot;Right to be Forgotten&quot;):</strong> Request deletion of account data (subject to tax record retention compliance).</li>
                      <li><strong>Right to Rectification:</strong> Update incorrect email addresses or profile information anytime.</li>
                    </ul>
                    <p className="text-[11px] text-slate-500 italic mt-2">
                      To submit a privacy request, please contact our Data Protection Officer at <strong>privacy@codemarket.io</strong>.
                    </p>
                  </section>
                </div>
              )}

              {/* ==================== 3. LICENSE CONDITIONS ==================== */}
              {activeTab === 'license-terms' && (
                <div className="space-y-6">
                  <div className="border-b border-slate-100 pb-4">
                    <span className="text-indigo-600 font-bold text-xs uppercase tracking-wider">SOFTWARE DISTRIBUTION RULES</span>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">
                      Digital Item License Conditions &amp; Terms
                    </h2>
                    <p className="text-slate-500 text-xs mt-1">Regular vs. Extended License Terms • Unencrypted Source Code Policy</p>
                  </div>

                  <p>
                    Every digital item purchased on CodeMarket comes with a specific non-exclusive license granted by the author. Choose the license type appropriate for your project deployment.
                  </p>

                  {/* License Comparison Table */}
                  <div className="overflow-x-auto border border-slate-200 rounded-2xl">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-100 text-slate-900 font-bold border-b border-slate-200">
                        <tr>
                          <th className="p-3">Feature &amp; Permission</th>
                          <th className="p-3 bg-blue-50/80 text-blue-900">Regular License</th>
                          <th className="p-3 bg-indigo-50/80 text-indigo-900">Extended Commercial License</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 text-slate-700">
                        <tr>
                          <td className="p-3 font-semibold">Active Production Domains</td>
                          <td className="p-3 bg-blue-50/30 font-bold text-blue-700">1 Domain / Installation</td>
                          <td className="p-3 bg-indigo-50/30 font-bold text-indigo-700">1 Domain / SaaS Product</td>
                        </tr>
                        <tr>
                          <td className="p-3 font-semibold">Localhost / Staging Subdomain</td>
                          <td className="p-3 bg-blue-50/30 text-emerald-600 font-bold">✓ Included Free</td>
                          <td className="p-3 bg-indigo-50/30 text-emerald-600 font-bold">✓ Included Free</td>
                        </tr>
                        <tr>
                          <td className="p-3 font-semibold">Charge End Users (SaaS / Fee)</td>
                          <td className="p-3 bg-blue-50/30 text-rose-600 font-bold">✗ Prohibited</td>
                          <td className="p-3 bg-indigo-50/30 text-emerald-600 font-bold">✓ Permitted</td>
                        </tr>
                        <tr>
                          <td className="p-3 font-semibold">Full Source Code Access</td>
                          <td className="p-3 bg-blue-50/30 text-emerald-600 font-bold">✓ 100% Unencrypted</td>
                          <td className="p-3 bg-indigo-50/30 text-emerald-600 font-bold">✓ 100% Unencrypted</td>
                        </tr>
                        <tr>
                          <td className="p-3 font-semibold">Lifetime Version Updates</td>
                          <td className="p-3 bg-blue-50/30 text-emerald-600 font-bold">✓ Included</td>
                          <td className="p-3 bg-indigo-50/30 text-emerald-600 font-bold">✓ Included</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <section className="space-y-3">
                    <h3 className="text-sm font-bold text-slate-900">Domain Activation System</h3>
                    <p>
                      Each Regular License includes an automated purchase code validation key. When setting up your application on a live server, enter your Purchase Code in the admin panel to activate the domain.
                    </p>
                    <ul className="list-disc pl-5 space-y-1 text-slate-600">
                      <li>Development environments (e.g. <code>localhost</code>, <code>127.0.0.1</code>, <code>*.test</code>, <code>staging.domain.com</code>) do not count toward your active domain limit.</li>
                      <li>You can reset or transfer your active domain key anytime through your Customer Account Dashboard.</li>
                    </ul>
                  </section>
                </div>
              )}

              {/* ==================== 4. REFUND & RETURN POLICY ==================== */}
              {activeTab === 'refund-policy' && (
                <div className="space-y-6">
                  <div className="border-b border-slate-100 pb-4">
                    <span className="text-rose-600 font-bold text-xs uppercase tracking-wider">100% CUSTOMER SATISFACTION GUARANTEE</span>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">
                      Refund, Return &amp; Cancellation Policy
                    </h2>
                    <p className="text-slate-500 text-xs mt-1">Transparent Digital Software Guarantee • 14-Day Request Window</p>
                  </div>

                  <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl text-emerald-900 space-y-1">
                    <p className="font-bold text-xs flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      Fair &amp; Transparent Digital Refund Assurance
                    </p>
                    <p className="text-[11px] text-slate-700">
                      Because our items are non-tangible, unencrypted source code downloads, traditional physical returns do not apply. However, we honor full refunds under clear, verified conditions within 14 days of purchase.
                    </p>
                  </div>

                  <section className="space-y-3">
                    <h3 className="text-sm font-bold text-slate-900">Valid Conditions for a Full Refund</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                        <p className="font-bold text-emerald-700">1. Critical Unresolved Bug</p>
                        <p className="text-[11px] text-slate-600">The software contains a critical error preventing core functionality, and our support team is unable to provide a fix within 7 business days.</p>
                      </div>
                      <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                        <p className="font-bold text-emerald-700">2. Feature Misrepresentation</p>
                        <p className="text-[11px] text-slate-600">The delivered product significantly differs from the features explicitly advertised on the official item sales page.</p>
                      </div>
                      <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                        <p className="font-bold text-emerald-700">3. Corrupt or Unobtainable ZIP</p>
                        <p className="text-[11px] text-slate-600">Download link fails to deliver files and our support team cannot re-supply valid source code within 48 hours.</p>
                      </div>
                      <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                        <p className="font-bold text-emerald-700">4. Accidental Duplicate Order</p>
                        <p className="text-[11px] text-slate-600">You accidentally purchased the same digital item twice in a single checkout session.</p>
                      </div>
                    </div>
                  </section>

                  <section className="space-y-3">
                    <h3 className="text-sm font-bold text-slate-900">Non-Eligible Refund Scenarios</h3>
                    <ul className="list-disc pl-5 space-y-1.5 text-slate-600">
                      <li>Simple &quot;change of mind&quot; or decision that the item is no longer needed after downloading source files.</li>
                      <li>Inability to host the item due to non-standard server configurations that violate published PHP version / extension requirements.</li>
                      <li>Refusal to allow author support staff reasonable diagnostic access or error log information to troubleshoot claimed issues.</li>
                    </ul>
                  </section>

                  <section className="space-y-3">
                    <h3 className="text-sm font-bold text-slate-900">How to Submit a Refund Request</h3>
                    <p>
                      To request a refund, open a ticket via your Customer Dashboard or email <strong>billing@codemarket.io</strong> with your Order Number and Purchase Code. Approved refunds are processed to your original payment method within 3 to 5 business days, and the associated domain license key will be automatically revoked.
                    </p>
                  </section>
                </div>
              )}

              {/* ==================== 5. SUPPORT SCOPE POLICY ==================== */}
              {activeTab === 'support-policy' && (
                <div className="space-y-6">
                  <div className="border-b border-slate-100 pb-4">
                    <span className="text-amber-600 font-bold text-xs uppercase tracking-wider">TECHNICAL ASSISTANCE SLA</span>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">
                      Technical Support Scope &amp; Service Level Agreement (SLA)
                    </h2>
                    <p className="text-slate-500 text-xs mt-1">Guaranteed 24 to 48 Hour SLA Response Time • Author Support Rules</p>
                  </div>

                  <p>
                    All items purchased on CodeMarket include 6 months of direct technical support provided by verified core application developers.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 bg-emerald-50/70 border border-emerald-200 rounded-2xl space-y-2">
                      <p className="font-bold text-emerald-900 text-sm flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        Included in Item Support
                      </p>
                      <ul className="list-disc pl-5 space-y-1 text-slate-700 text-[11px]">
                        <li>Answering questions about item setup, config files, and installation guides</li>
                        <li>Fixing verified software bugs, security patches, and version updates</li>
                        <li>Assisting with purchase code and domain license key activation issues</li>
                      </ul>
                    </div>

                    <div className="p-4 bg-rose-50/70 border border-rose-200 rounded-2xl space-y-2">
                      <p className="font-bold text-rose-900 text-sm flex items-center gap-1.5">
                        <AlertTriangle className="w-4 h-4 text-rose-600" />
                        NOT Included in Standard Support
                      </p>
                      <ul className="list-disc pl-5 space-y-1 text-slate-700 text-[11px]">
                        <li>Custom feature programming or bespoke layout modifications</li>
                        <li>Troubleshooting conflict with third-party, non-standard CMS plugins</li>
                        <li>General web server administration (cPanel, Nginx, or SSL cert creation)</li>
                      </ul>
                    </div>
                  </div>

                  <section className="space-y-3">
                    <h3 className="text-sm font-bold text-slate-900">Support Ticket SLA Times</h3>
                    <p>
                      Support ticket requests submitted through your Customer Dashboard are answered in order of arrival. Guaranteed SLA initial response time is within <strong>24 to 48 business hours</strong> (Monday through Friday, 09:00 - 18:00 UTC).
                    </p>
                  </section>
                </div>
              )}

              {/* ==================== 6. DMCA POLICY ==================== */}
              {activeTab === 'dmca' && (
                <div className="space-y-6">
                  <div className="border-b border-slate-100 pb-4">
                    <span className="text-purple-600 font-bold text-xs uppercase tracking-wider">INTELLECTUAL PROPERTY PROTECTION</span>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">
                      DMCA &amp; Copyright Infringement Policy
                    </h2>
                    <p className="text-slate-500 text-xs mt-1">Digital Millennium Copyright Act Notice Procedure</p>
                  </div>

                  <p>
                    CodeMarket respects the intellectual property rights of software creators and expects all vendors and customers to do the same. In accordance with the Digital Millennium Copyright Act (17 U.S.C. § 512), we respond expeditiously to notices of alleged copyright infringement.
                  </p>

                  <section className="space-y-3">
                    <h3 className="text-sm font-bold text-slate-900">Filing a DMCA Takedown Notice</h3>
                    <p>If you believe that your copyrighted work has been copied or uploaded to CodeMarket in a way that constitutes infringement, send a written notification to our Designated Copyright Agent including:</p>
                    <ul className="list-disc pl-5 space-y-1 text-slate-600">
                      <li>Physical or electronic signature of the copyright owner or authorized representative</li>
                      <li>Identification of the copyrighted work claimed to have been infringed</li>
                      <li>Exact URL or Product ID on CodeMarket where the material is located</li>
                      <li>Your full name, company address, phone number, and email address</li>
                      <li>A statement that you have a good faith belief that the use is not authorized by the owner</li>
                      <li>A statement under penalty of perjury that the information in the notification is accurate</li>
                    </ul>
                  </section>

                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-1">
                    <p className="font-bold text-slate-900">Designated DMCA Agent Contact:</p>
                    <p className="text-slate-600">Attn: DMCA Copyright Agent, CodeMarket Software Innovations LLC</p>
                    <p className="text-slate-600">Email: <strong>dmca@codemarket.io</strong> | Address: 100 Market Tower, Suite 800, San Francisco, CA 94105</p>
                  </div>
                </div>
              )}

              {/* ==================== 7. ABOUT CODEMARKET ==================== */}
              {activeTab === 'about' && (
                <div className="space-y-6">
                  <div className="border-b border-slate-100 pb-4">
                    <span className="text-blue-600 font-bold text-xs uppercase tracking-wider">OUR MISSION &amp; STORY</span>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">
                      About CodeMarket Digital Marketplace
                    </h2>
                    <p className="text-slate-500 text-xs mt-1">Empowering global web developers with clean, high-performance source code.</p>
                  </div>

                  <p>
                    CodeMarket was founded in 2024 with a clear mandate: eliminate bloated, unverified, and overpriced software distribution platforms by providing a curated digital storefront for full unencrypted PHP applications, WordPress plugins, PrestaShop modules, and clean HTML5 templates.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-2">
                      <div className="w-8 h-8 rounded-xl bg-blue-600 text-white font-bold flex items-center justify-center">100%</div>
                      <h4 className="font-bold text-slate-900 text-xs">Open Source Code</h4>
                      <p className="text-[11px] text-slate-600">No obfuscation or encrypted loaders. Full source code access included with every license purchase.</p>
                    </div>

                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-2">
                      <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white font-bold flex items-center justify-center">0.0</div>
                      <h4 className="font-bold text-slate-900 text-xs">Zero Speed Overhead</h4>
                      <p className="text-[11px] text-slate-600">Optimized for Google PageSpeed 100/100 performance scores across mobile and desktop devices.</p>
                    </div>

                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-2">
                      <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white font-bold flex items-center justify-center">24/7</div>
                      <h4 className="font-bold text-slate-900 text-xs">Domain License API</h4>
                      <p className="text-[11px] text-slate-600">Automated licensing engine for effortless domain activation and upgrade key verification.</p>
                    </div>
                  </div>
                </div>
              )}

              {/* ==================== 8. CONTACT & SUPPORT ==================== */}
              {activeTab === 'contact' && (
                <div className="space-y-6">
                  <div className="border-b border-slate-100 pb-4">
                    <span className="text-emerald-600 font-bold text-xs uppercase tracking-wider">24/7 CUSTOMER SUPPORT</span>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">
                      Contact Our Developer Support Team
                    </h2>
                    <p className="text-slate-500 text-xs mt-1">Get immediate assistance with orders, licenses, installation, or custom code modifications.</p>
                  </div>

                  <form onSubmit={(e) => { e.preventDefault(); alert('Message submitted successfully! Our engineering team will get back to you within 24 business hours.'); }} className="space-y-4 max-w-xl">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">Your Full Name</label>
                        <input type="text" required placeholder="Alex Rivera" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-blue-600" />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">Your Email Address</label>
                        <input type="email" required placeholder="alex@developer.com" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-blue-600" />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Inquiry Subject</label>
                      <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-blue-600">
                        <option>Technical Product Support / Bug Report</option>
                        <option>License Key & Domain Activation</option>
                        <option>Custom Script Engineering / Setup Request</option>
                        <option>Billing & Payment Gateway Inquiry</option>
                        <option>Author / Affiliate Program Application</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Detailed Message</label>
                      <textarea rows={4} required placeholder="Describe your request or server specifications..." className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-blue-600"></textarea>
                    </div>

                    <button type="submit" className="bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs px-6 py-2.5 rounded-xl transition-colors">
                      Send Support Inquiry
                    </button>
                  </form>
                </div>
              )}

              {/* ==================== 9. FREQUENTLY ASKED QUESTIONS ==================== */}
              {activeTab === 'faq' && (
                <div className="space-y-6">
                  <div className="border-b border-slate-100 pb-4">
                    <span className="text-amber-600 font-bold text-xs uppercase tracking-wider">KNOWLEDGE BASE &amp; HELP</span>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">
                      Frequently Asked Questions (FAQ)
                    </h2>
                    <p className="text-slate-500 text-xs mt-1">Quick answers to common questions about downloads, licensing, and updates.</p>
                  </div>

                  <div className="space-y-4">
                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-1.5">
                      <h4 className="font-bold text-slate-900 text-xs">How do I access my purchased digital files?</h4>
                      <p className="text-slate-600 text-[11px]">Immediately after completing checkout, your order confirmation screen will display instant ZIP download buttons. You can also log into your Customer Dashboard anytime under &apos;My Downloads&apos;.</p>
                    </div>

                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-1.5">
                      <h4 className="font-bold text-slate-900 text-xs">What is the difference between Single and Extended Licenses?</h4>
                      <p className="text-slate-600 text-[11px]">A Regular/Single License allows installation on 1 production domain for a end product that is free to end users. An Extended License allows installation on up to 10 production domains and permits charging end users for access to your service.</p>
                    </div>

                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-1.5">
                      <h4 className="font-bold text-slate-900 text-xs">Are future software version updates included?</h4>
                      <p className="text-slate-600 text-[11px]">Yes! Every purchase includes lifetime free updates. When an author releases an update, the new ZIP file becomes available in your dashboard instantly.</p>
                    </div>

                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-1.5">
                      <h4 className="font-bold text-slate-900 text-xs">Can I request cPanel or Cloud VPS installation assistance?</h4>
                      <p className="text-slate-600 text-[11px]">Absolutely! You can select author installation service during checkout or open a support ticket from your Customer Dashboard for professional setup on your server.</p>
                    </div>
                  </div>
                </div>
              )}

            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
