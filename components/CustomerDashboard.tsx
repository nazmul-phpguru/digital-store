'use client';

import React, { useState } from 'react';
import { 
  User, 
  ShoppingBag, 
  Download, 
  KeyRound, 
  FileText, 
  HelpCircle, 
  Heart, 
  ShieldCheck, 
  Copy, 
  Check, 
  Plus, 
  Trash2, 
  Globe, 
  Lock, 
  Clock, 
  MessageSquare,
  Sparkles,
  ArrowRight,
  LogOut,
  Send,
  AlertCircle
} from 'lucide-react';
import { Product, Order, LicenseRecord, DownloadEntitlement, SupportTicket } from '../lib/types';
import { StorageService } from '../lib/storage';

interface CustomerDashboardProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  products: Product[];
  orders: Order[];
  licenses: LicenseRecord[];
  downloads: DownloadEntitlement[];
  tickets: SupportTicket[];
  wishlistProductIds: string[];
  currentUser: any;
  onSelectProduct: (product: Product) => void;
  onAddTicket: (ticket: SupportTicket) => void;
  onUpdateTicket: (ticket: SupportTicket) => void;
  onUpdateLicense: (license: LicenseRecord) => void;
  onOpenAuth?: (mode?: 'signin' | 'signup') => void;
}

export const CustomerDashboard: React.FC<CustomerDashboardProps> = ({
  currentTab,
  setCurrentTab,
  products,
  orders,
  licenses,
  downloads,
  tickets,
  wishlistProductIds,
  currentUser,
  onSelectProduct,
  onAddTicket,
  onUpdateTicket,
  onUpdateLicense,
  onOpenAuth
}) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [newDomainInput, setNewDomainInput] = useState<string>('');
  const [activeLicenseForDomain, setActiveLicenseForDomain] = useState<LicenseRecord | null>(null);

  // New Support Ticket State
  const [isCreatingTicket, setIsCreatingTicket] = useState(false);
  const [ticketSubject, setTicketSubject] = useState('');
  const [ticketCategory, setTicketCategory] = useState<'installation' | 'bug' | 'customization' | 'presales' | 'license'>('installation');
  const [ticketPurchaseCode, setTicketPurchaseCode] = useState('');
  const [ticketMessageContent, setTicketMessageContent] = useState('');

  // Selected Ticket for Thread
  const [selectedTicket, setSelectedTicket] = useState<SupportTicket | null>(null);
  const [replyContent, setReplyContent] = useState('');

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(text);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleAddDomain = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeLicenseForDomain || !newDomainInput.trim()) return;

    const domainClean = newDomainInput.trim().replace(/^https?:\/\//, '').replace(/\/.*$/, '');
    
    if (activeLicenseForDomain.maxActivations !== -1 && activeLicenseForDomain.activatedDomains.length >= activeLicenseForDomain.maxActivations) {
      alert(`Activation limit reached (${activeLicenseForDomain.maxActivations} domains allowed). Upgrade license for more domains.`);
      return;
    }

    const updatedLicense: LicenseRecord = {
      ...activeLicenseForDomain,
      activatedDomains: [
        ...activeLicenseForDomain.activatedDomains,
        { domain: domainClean, activatedAt: new Date().toISOString() }
      ]
    };

    onUpdateLicense(updatedLicense);
    StorageService.updateCustomLicense(updatedLicense);
    setActiveLicenseForDomain(updatedLicense);
    setNewDomainInput('');
  };

  const handleDeactivateDomain = (license: LicenseRecord, domainToRemove: string) => {
    const updatedLicense: LicenseRecord = {
      ...license,
      activatedDomains: license.activatedDomains.filter(d => d.domain !== domainToRemove)
    };

    onUpdateLicense(updatedLicense);
    StorageService.updateCustomLicense(updatedLicense);
    if (activeLicenseForDomain?.licenseKey === license.licenseKey) {
      setActiveLicenseForDomain(updatedLicense);
    }
  };

  const handleCreateTicketSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketSubject.trim() || !ticketMessageContent.trim()) return;

    const matchedProduct = products.find(p => p.id === 'prod-1') || products[0];

    const createdTicket: SupportTicket = {
      id: 'tkt-' + Math.floor(1000 + Math.random() * 9000),
      ticketNumber: `TKT-2026-${Math.floor(100 + Math.random() * 900)}`,
      productId: matchedProduct.id,
      productName: matchedProduct.name,
      purchaseCode: ticketPurchaseCode || 'CM-2026-8942-X9A',
      subject: ticketSubject,
      category: ticketCategory,
      priority: 'medium',
      status: 'open',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      messages: [
        {
          id: 'msg-1',
          senderName: currentUser ? currentUser.name : 'Alex Rivera',
          isStaff: false,
          content: ticketMessageContent,
          createdAt: new Date().toISOString()
        }
      ]
    };

    onAddTicket(createdTicket);
    StorageService.addCustomTicket(createdTicket);
    setIsCreatingTicket(false);
    setTicketSubject('');
    setTicketMessageContent('');
    setSelectedTicket(createdTicket);
  };

  const handleSendReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTicket || !replyContent.trim()) return;

    const updatedTicket: SupportTicket = {
      ...selectedTicket,
      updatedAt: new Date().toISOString(),
      messages: [
        ...selectedTicket.messages,
        {
          id: 'msg-' + Math.floor(1000 + Math.random() * 9000),
          senderName: currentUser ? currentUser.name : 'Alex Rivera',
          isStaff: false,
          content: replyContent,
          createdAt: new Date().toISOString()
        }
      ]
    };

    onUpdateTicket(updatedTicket);
    StorageService.updateCustomTicket(updatedTicket);
    setSelectedTicket(updatedTicket);
    setReplyContent('');
  };

  const wishlistProducts = products.filter(p => wishlistProductIds.includes(p.id));

  return (
    <div className="bg-slate-50 min-h-screen py-8 text-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* User Header Profile Banner */}
        <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-lg border border-slate-800 mb-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-blue-600 text-white font-black text-2xl flex items-center justify-center shadow-lg shadow-blue-500/20">
              {currentUser ? currentUser.name.charAt(0) : 'G'}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-extrabold">{currentUser ? currentUser.name : 'Guest Customer'}</h1>
                <span className="bg-emerald-500/20 text-emerald-400 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-emerald-500/30">
                  {currentUser ? 'Verified Account' : 'Guest Mode'}
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">{currentUser ? currentUser.email : 'Sign in to sync your purchase licenses across devices'}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <div className="bg-slate-800/80 px-4 py-2.5 rounded-xl border border-slate-700/80 text-center">
              <span className="text-base font-bold text-white block">{downloads.length}</span>
              <span className="text-[10px] text-slate-400 uppercase tracking-wider">Downloads</span>
            </div>
            <div className="bg-slate-800/80 px-4 py-2.5 rounded-xl border border-slate-700/80 text-center">
              <span className="text-base font-bold text-white block">{licenses.length}</span>
              <span className="text-[10px] text-slate-400 uppercase tracking-wider">Active Keys</span>
            </div>
            <button
              onClick={() => onOpenAuth && onOpenAuth('signin')}
              className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-4 py-2.5 rounded-xl transition-colors shadow-sm text-xs flex items-center gap-1.5"
            >
              <User className="w-4 h-4" />
              <span>{currentUser ? 'Switch Account' : 'Sign In'}</span>
            </button>
          </div>
        </div>

        {/* Dashboard Layout: Sidebar Tabs + Content Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Sidebar Tabs (3 cols) */}
          <div className="lg:col-span-3 space-y-2">
            <div className="bg-white rounded-2xl p-3 border border-slate-200/90 shadow-sm space-y-1 text-xs">
              {[
                { id: 'overview', label: 'Overview', icon: User },
                { id: 'downloads', label: `My Downloads (${downloads.length})`, icon: Download },
                { id: 'licenses', label: `License Keys (${licenses.length})`, icon: KeyRound },
                { id: 'orders', label: `Orders & Invoices (${orders.length})`, icon: FileText },
                { id: 'support', label: `Support Tickets (${tickets.length})`, icon: HelpCircle },
                { id: 'wishlist', label: `Saved Wishlist (${wishlistProducts.length})`, icon: Heart },
                { id: 'security', label: 'Account Security', icon: Lock }
              ].map((tab) => {
                const Icon = tab.icon;
                const isActive = currentTab === tab.id || (currentTab.startsWith('dashboard/') && currentTab.split('/')[1] === tab.id);
                return (
                  <button
                    key={tab.id}
                    onClick={() => setCurrentTab(tab.id === 'overview' ? 'dashboard' : `dashboard/${tab.id}`)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl font-bold flex items-center gap-2.5 transition-colors ${
                      isActive
                        ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Main Dashboard Panel (9 cols) */}
          <div className="lg:col-span-9">
            
            {/* OVERVIEW TAB */}
            {(currentTab === 'dashboard' || currentTab === 'dashboard/overview') && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm">
                    <span className="text-xs font-semibold text-slate-500 uppercase">Available Downloads</span>
                    <p className="text-2xl font-black text-slate-900 mt-1">{downloads.length} Products</p>
                    <button onClick={() => setCurrentTab('dashboard/downloads')} className="text-xs font-bold text-blue-600 hover:underline mt-2 inline-block">View Downloads →</button>
                  </div>

                  <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm">
                    <span className="text-xs font-semibold text-slate-500 uppercase">Active Licenses</span>
                    <p className="text-2xl font-black text-slate-900 mt-1">{licenses.length} Keys</p>
                    <button onClick={() => setCurrentTab('dashboard/licenses')} className="text-xs font-bold text-blue-600 hover:underline mt-2 inline-block">Manage Domains →</button>
                  </div>

                  <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm">
                    <span className="text-xs font-semibold text-slate-500 uppercase">Open Support Tickets</span>
                    <p className="text-2xl font-black text-slate-900 mt-1">{tickets.filter(t => t.status !== 'closed').length} Tickets</p>
                    <button onClick={() => setCurrentTab('dashboard/support')} className="text-xs font-bold text-blue-600 hover:underline mt-2 inline-block">View Tickets →</button>
                  </div>
                </div>

                {/* Recent Downloads Box */}
                <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm space-y-4">
                  <h3 className="text-sm font-bold text-slate-900 border-b pb-3">Recent Item Downloads</h3>
                  {downloads.length > 0 ? (
                    <div className="space-y-3">
                      {downloads.map((dl) => (
                        <div key={dl.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-200/80 text-xs">
                          <div>
                            <p className="font-bold text-slate-900">{dl.productName}</p>
                            <p className="text-slate-500 text-[11px]">Version {dl.version} • File: {dl.fileName} ({dl.fileSize})</p>
                          </div>
                          <button
                            onClick={() => alert(`Downloading ${dl.fileName}...`)}
                            className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-3 py-1.5 rounded-lg flex items-center gap-1.5"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>Download</span>
                          </button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-slate-500 text-xs">No active downloads yet.</p>
                  )}
                </div>
              </div>
            )}

            {/* DOWNLOADS TAB */}
            {currentTab === 'dashboard/downloads' && (
              <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm space-y-6">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">Digital Item Downloads</h2>
                  <p className="text-xs text-slate-500">Download purchased ZIP source files, manuals, and version updates.</p>
                </div>

                <div className="space-y-4">
                  {downloads.map((dl) => (
                    <div key={dl.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-200/90 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                      <div className="space-y-1">
                        <span className="bg-blue-100 text-blue-800 text-[10px] font-bold px-2 py-0.5 rounded">
                          v{dl.version}
                        </span>
                        <h3 className="text-sm font-bold text-slate-900">{dl.productName}</h3>
                        <p className="text-xs text-slate-500">
                          Purchase Code: <span className="font-mono text-slate-800 font-semibold">{dl.purchaseCode}</span>
                        </p>
                      </div>

                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => alert(`Downloading ZIP archive for ${dl.productName}...`)}
                          className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-sm flex items-center gap-1.5 btn-scale"
                        >
                          <Download className="w-4 h-4" />
                          <span>Download ZIP ({dl.fileSize})</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* LICENSES TAB */}
            {currentTab === 'dashboard/licenses' && (
              <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm space-y-6">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">License Keys & Domain Manager</h2>
                  <p className="text-xs text-slate-500">Activate or deactivate authorized domains for your purchased software.</p>
                </div>

                <div className="space-y-6">
                  {licenses.map((lic) => (
                    <div key={lic.licenseKey} className="p-5 bg-slate-900 text-white rounded-2xl space-y-4">
                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
                        <div>
                          <h3 className="text-sm font-bold text-white">{lic.productName}</h3>
                          <p className="text-xs text-slate-400 capitalize">{lic.licenseType} Website License</p>
                        </div>
                        <span className="bg-emerald-950 text-emerald-400 border border-emerald-800/50 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase">
                          {lic.status}
                        </span>
                      </div>

                      {/* Key & Code Display */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
                        <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700/80">
                          <span className="text-[10px] text-slate-400 font-sans block mb-1">License Key:</span>
                          <div className="flex items-center justify-between">
                            <span className="text-blue-400 font-bold">{lic.licenseKey}</span>
                            <button onClick={() => handleCopy(lic.licenseKey)} className="text-slate-400 hover:text-white p-1">
                              {copiedKey === lic.licenseKey ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                            </button>
                          </div>
                        </div>

                        <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700/80">
                          <span className="text-[10px] text-slate-400 font-sans block mb-1">Purchase Code:</span>
                          <div className="flex items-center justify-between">
                            <span className="text-amber-400 font-bold">{lic.purchaseCode}</span>
                            <button onClick={() => handleCopy(lic.purchaseCode)} className="text-slate-400 hover:text-white p-1">
                              {copiedKey === lic.purchaseCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Activated Domains */}
                      <div className="space-y-2 pt-2">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-semibold text-slate-300">
                            Activated Domains ({lic.activatedDomains.length} / {lic.maxActivations === -1 ? 'Unlimited' : lic.maxActivations})
                          </span>
                          <button
                            onClick={() => setActiveLicenseForDomain(lic)}
                            className="text-blue-400 hover:underline text-[11px] font-semibold flex items-center gap-1"
                          >
                            <Plus className="w-3.5 h-3.5" /> Add Domain
                          </button>
                        </div>

                        {lic.activatedDomains.length > 0 ? (
                          <div className="space-y-2">
                            {lic.activatedDomains.map((d, i) => (
                              <div key={i} className="flex items-center justify-between bg-slate-800 px-3 py-2 rounded-xl text-xs">
                                <div className="flex items-center gap-2">
                                  <Globe className="w-3.5 h-3.5 text-blue-400" />
                                  <span className="font-mono text-slate-200">{d.domain}</span>
                                </div>
                                <button
                                  onClick={() => handleDeactivateDomain(lic, d.domain)}
                                  className="text-rose-400 hover:text-rose-300 p-1"
                                  title="Deactivate Domain"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <p className="text-slate-500 text-xs italic">No domains activated yet.</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Add Domain Modal Form */}
                {activeLicenseForDomain && (
                  <div className="fixed inset-0 bg-slate-950/80 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
                    <div className="bg-white rounded-2xl p-6 max-w-md w-full space-y-4 shadow-2xl">
                      <h3 className="text-base font-bold text-slate-900">Activate Domain for {activeLicenseForDomain.productName}</h3>
                      <form onSubmit={handleAddDomain} className="space-y-4 text-xs">
                        <div>
                          <label className="font-semibold text-slate-700 block mb-1">Enter Domain Name (e.g. pos.myclient.com)</label>
                          <input
                            type="text"
                            required
                            placeholder="mywebsite.com"
                            value={newDomainInput}
                            onChange={(e) => setNewDomainInput(e.target.value)}
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-blue-500 font-mono"
                          />
                        </div>
                        <div className="flex justify-end gap-2 pt-2">
                          <button
                            type="button"
                            onClick={() => setActiveLicenseForDomain(null)}
                            className="px-4 py-2 bg-slate-100 text-slate-700 font-semibold rounded-xl"
                          >
                            Cancel
                          </button>
                          <button
                            type="submit"
                            className="px-4 py-2 bg-blue-600 text-white font-bold rounded-xl shadow-md"
                          >
                            Activate Domain
                          </button>
                        </div>
                      </form>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* ORDERS TAB */}
            {currentTab === 'dashboard/orders' && (
              <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm space-y-6">
                <h2 className="text-lg font-bold text-slate-900">Order History & Invoices</h2>
                <div className="space-y-4">
                  {orders.map((ord) => (
                    <div key={ord.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs space-y-3">
                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b pb-2">
                        <div>
                          <span className="font-bold text-slate-900">Order #{ord.orderNumber}</span>
                          <span className="text-slate-500 ml-2">Invoice: {ord.invoiceNumber}</span>
                        </div>
                        <span className="bg-emerald-100 text-emerald-800 font-bold px-2.5 py-0.5 rounded-full text-[10px] uppercase">
                          {ord.paymentStatus}
                        </span>
                      </div>

                      <div className="space-y-1">
                        {ord.items.map((it, idx) => (
                          <div key={idx} className="flex justify-between font-medium">
                            <span>{it.productName} ({it.licenseName})</span>
                            <span>${it.totalPrice.toFixed(2)}</span>
                          </div>
                        ))}
                      </div>

                      <div className="flex justify-between items-center pt-2 border-t font-bold text-slate-900">
                        <span>Total Paid: ${ord.totalAmount.toFixed(2)}</span>
                        <button
                          onClick={() => alert(`Invoice PDF ${ord.invoiceNumber} view opened.`)}
                          className="text-blue-600 hover:underline flex items-center gap-1 text-[11px]"
                        >
                          <FileText className="w-3.5 h-3.5" /> Download Invoice PDF
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* SUPPORT TICKETS TAB */}
            {currentTab === 'dashboard/support' && (
              <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-bold text-slate-900">Item Support Desk</h2>
                    <p className="text-xs text-slate-500">Get direct technical assistance from core software developers.</p>
                  </div>
                  <button
                    onClick={() => setIsCreatingTicket(!isCreatingTicket)}
                    className="bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs px-4 py-2 rounded-xl flex items-center gap-1.5 shadow-md btn-scale"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Open New Ticket</span>
                  </button>
                </div>

                {/* Ticket Form */}
                {isCreatingTicket && (
                  <form onSubmit={handleCreateTicketSubmit} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3 text-xs">
                    <h3 className="font-bold text-slate-900">Submit Technical Support Ticket</h3>
                    <div>
                      <label className="font-semibold text-slate-700 block mb-1">Ticket Subject *</label>
                      <input
                        type="text"
                        required
                        value={ticketSubject}
                        onChange={(e) => setTicketSubject(e.target.value)}
                        placeholder="e.g. Assistance configuring thermal printer"
                        className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="font-semibold text-slate-700 block mb-1">Issue Category</label>
                        <select
                          value={ticketCategory}
                          onChange={(e) => setTicketCategory(e.target.value as any)}
                          className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2"
                        >
                          <option value="installation">Installation</option>
                          <option value="bug">Bug Report</option>
                          <option value="customization">Customization</option>
                          <option value="license">License Question</option>
                        </select>
                      </div>
                      <div>
                        <label className="font-semibold text-slate-700 block mb-1">Purchase Code</label>
                        <input
                          type="text"
                          value={ticketPurchaseCode}
                          onChange={(e) => setTicketPurchaseCode(e.target.value)}
                          placeholder="CM-2026-8942-X9A"
                          className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 font-mono"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="font-semibold text-slate-700 block mb-1">Describe Issue Details *</label>
                      <textarea
                        required
                        rows={4}
                        value={ticketMessageContent}
                        onChange={(e) => setTicketMessageContent(e.target.value)}
                        placeholder="Please include error messages or steps to reproduce..."
                        className="w-full bg-white border border-slate-200 rounded-xl p-3"
                      />
                    </div>
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setIsCreatingTicket(false)}
                        className="px-4 py-2 bg-slate-200 text-slate-700 font-semibold rounded-xl"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-4 py-2 bg-blue-600 text-white font-bold rounded-xl shadow"
                      >
                        Submit Ticket
                      </button>
                    </div>
                  </form>
                )}

                {/* Ticket Thread View or List */}
                {selectedTicket ? (
                  <div className="space-y-4 border-t pt-4">
                    <button
                      onClick={() => setSelectedTicket(null)}
                      className="text-xs text-blue-600 font-semibold hover:underline"
                    >
                      ← Back to All Tickets
                    </button>

                    <div className="bg-slate-900 text-white p-4 rounded-2xl space-y-3">
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-bold text-amber-400">{selectedTicket.ticketNumber}</span>
                        <span className="bg-blue-600 text-white px-2 py-0.5 rounded text-[10px] font-bold uppercase">{selectedTicket.status}</span>
                      </div>
                      <h3 className="text-base font-bold text-white">{selectedTicket.subject}</h3>
                      <p className="text-xs text-slate-400">{selectedTicket.productName}</p>
                    </div>

                    {/* Messages */}
                    <div className="space-y-3 max-h-96 overflow-y-auto p-2">
                      {selectedTicket.messages.map((m) => (
                        <div
                          key={m.id}
                          className={`p-3.5 rounded-2xl text-xs space-y-1 ${
                            m.isStaff
                              ? 'bg-blue-50 border border-blue-200 text-blue-950 ml-6'
                              : 'bg-slate-100 border border-slate-200 text-slate-800 mr-6'
                          }`}
                        >
                          <div className="flex justify-between text-[11px] font-bold mb-1">
                            <span className={m.isStaff ? 'text-blue-700' : 'text-slate-900'}>{m.senderName} {m.isStaff && '(Author Support Staff)'}</span>
                            <span className="text-slate-400 font-normal">{m.createdAt.substring(0, 10)}</span>
                          </div>
                          <p className="leading-relaxed">{m.content}</p>
                        </div>
                      ))}
                    </div>

                    {/* Reply Composer */}
                    <form onSubmit={handleSendReply} className="flex gap-2">
                      <input
                        type="text"
                        required
                        placeholder="Write a reply..."
                        value={replyContent}
                        onChange={(e) => setReplyContent(e.target.value)}
                        className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs"
                      />
                      <button type="submit" className="bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs px-4 py-2 rounded-xl flex items-center gap-1">
                        <Send className="w-3.5 h-3.5" /> Reply
                      </button>
                    </form>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {tickets.map((t) => (
                      <div
                        key={t.id}
                        onClick={() => setSelectedTicket(t)}
                        className="p-4 bg-slate-50 hover:bg-slate-100 rounded-2xl border border-slate-200/90 flex items-center justify-between cursor-pointer transition-colors text-xs"
                      >
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-mono text-slate-500 text-[11px]">{t.ticketNumber}</span>
                            <span className="bg-blue-100 text-blue-800 text-[10px] font-bold px-2 py-0.5 rounded uppercase">{t.status}</span>
                          </div>
                          <h4 className="font-bold text-slate-900 text-sm">{t.subject}</h4>
                          <p className="text-slate-500">{t.productName}</p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-slate-400" />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* WISHLIST TAB */}
            {currentTab === 'dashboard/wishlist' && (
              <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm space-y-6">
                <h2 className="text-lg font-bold text-slate-900">Saved Wishlist Products ({wishlistProducts.length})</h2>
                {wishlistProducts.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {wishlistProducts.map((p) => (
                      <div key={p.id} className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex gap-3">
                        <img src={p.thumbnail} alt={p.name} referrerPolicy="no-referrer" className="w-16 h-12 object-cover rounded-lg bg-slate-900" />
                        <div className="space-y-1 text-xs flex-1">
                          <h3 className="font-bold text-slate-900 line-clamp-1">{p.name}</h3>
                          <p className="text-blue-600 font-bold">${p.price}</p>
                          <button onClick={() => onSelectProduct(p)} className="text-[11px] text-blue-600 font-semibold hover:underline">View Product Page →</button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-slate-500 text-xs">Your wishlist is currently empty.</p>
                )}
              </div>
            )}

            {/* SECURITY TAB */}
            {currentTab === 'dashboard/security' && (
              <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm space-y-6">
                <h2 className="text-lg font-bold text-slate-900">Account Security & Sessions</h2>
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3 text-xs max-w-md">
                  <h3 className="font-bold text-slate-900">Two-Factor Authentication (2FA)</h3>
                  <p className="text-slate-600">Protect your downloads and license keys with TOTP Authenticator apps.</p>
                  <button className="bg-slate-900 text-white font-bold px-4 py-2 rounded-xl">Enable 2FA Protection</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
