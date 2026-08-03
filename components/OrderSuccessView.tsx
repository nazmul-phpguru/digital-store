'use client';

import React, { useState } from 'react';
import { 
  CheckCircle2, 
  Download, 
  KeyRound, 
  FileText, 
  Copy, 
  Check, 
  ArrowRight, 
  ShieldCheck, 
  ExternalLink,
  Sparkles
} from 'lucide-react';
import { Order } from '../lib/types';

interface OrderSuccessViewProps {
  order: Order;
  onGoToDashboard: () => void;
  onGoToDownloads: () => void;
}

export const OrderSuccessView: React.FC<OrderSuccessViewProps> = ({
  order,
  onGoToDashboard,
  onGoToDownloads
}) => {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(text);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const handleDownloadFile = (productName: string) => {
    alert(`Downloading full source code ZIP for "${productName}"...\nSigned link verified successfully.`);
  };

  return (
    <div className="bg-slate-50 min-h-screen py-10 text-slate-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Success Hero Header */}
        <div className="bg-white rounded-3xl p-8 border border-slate-200/90 shadow-lg text-center space-y-4 mb-8">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
            <CheckCircle2 className="w-10 h-10 stroke-[2.2]" />
          </div>

          <span className="bg-emerald-100 text-emerald-800 font-bold text-xs px-3 py-1 rounded-full inline-block">
            Payment Verified & Order Confirmed
          </span>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Thank You For Your Purchase!
          </h1>

          <p className="text-slate-500 text-xs sm:text-sm max-w-lg mx-auto leading-relaxed">
            Order <b>#{order.orderNumber}</b> has been completed. Your digital files, purchase codes, and license keys are active in your account dashboard.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={onGoToDownloads}
              className="bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow-md flex items-center gap-2 btn-scale"
            >
              <Download className="w-4 h-4" />
              <span>Go to My Downloads</span>
            </button>

            <button
              onClick={onGoToDashboard}
              className="bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs px-5 py-2.5 rounded-xl flex items-center gap-2"
            >
              <span>Customer Dashboard</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Order Details & Purchase Codes Cards */}
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b pb-4">
            <div>
              <h2 className="text-base font-extrabold text-slate-900">Digital Item Entitlements</h2>
              <p className="text-xs text-slate-500">Invoice {order.invoiceNumber} • Paid via {order.paymentMethod}</p>
            </div>
            <span className="text-lg font-black text-blue-600">${order.totalAmount.toFixed(2)}</span>
          </div>

          {/* Items List */}
          <div className="space-y-6 divide-y divide-slate-100">
            {order.items.map((item, idx) => (
              <div key={idx} className="pt-4 first:pt-0 space-y-4">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">{item.productName}</h3>
                    <p className="text-xs text-slate-500">{item.licenseName}</p>
                  </div>

                  <button
                    onClick={() => handleDownloadFile(item.productName)}
                    className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs px-4 py-2 rounded-xl shadow-sm flex items-center gap-2 btn-scale"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download ZIP Package</span>
                  </button>
                </div>

                {/* Purchase Code & License Key Display Box */}
                <div className="bg-slate-900 text-slate-200 p-4 rounded-xl space-y-3 font-mono text-xs">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                    <span className="text-slate-400 text-[11px] font-sans font-semibold">Purchase Code (For Author Support):</span>
                    <div className="flex items-center gap-2 bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700">
                      <span className="text-amber-400 font-bold">{item.purchaseCode}</span>
                      <button
                        onClick={() => handleCopy(item.purchaseCode)}
                        className="p-1 hover:text-white text-slate-400"
                        title="Copy Purchase Code"
                      >
                        {copiedCode === item.purchaseCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-t border-slate-800 pt-2">
                    <span className="text-slate-400 text-[11px] font-sans font-semibold">Domain License Activation Key:</span>
                    <div className="flex items-center gap-2 bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700">
                      <span className="text-blue-400 font-bold">{item.licenseKey}</span>
                      <button
                        onClick={() => handleCopy(item.licenseKey)}
                        className="p-1 hover:text-white text-slate-400"
                        title="Copy License Key"
                      >
                        {copiedCode === item.licenseKey ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Billing Info Summary */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs text-slate-600 space-y-1">
            <p className="font-bold text-slate-900">Billed To:</p>
            <p>{order.customerName} ({order.billingAddress.company})</p>
            <p>{order.billingAddress.street}, {order.billingAddress.city}, {order.billingAddress.country}</p>
            {order.billingAddress.vatNumber && <p>VAT: {order.billingAddress.vatNumber}</p>}
          </div>
        </div>
      </div>
    </div>
  );
};
