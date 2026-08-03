'use client';

import React, { useState } from 'react';
import { 
  KeyRound, 
  Search, 
  CheckCircle2, 
  XCircle, 
  ShieldCheck, 
  Globe, 
  Calendar, 
  Copy, 
  Check, 
  Lock 
} from 'lucide-react';
import { LicenseRecord } from '../lib/types';

interface LicenseValidatorProps {
  licenses: LicenseRecord[];
}

export const LicenseValidator: React.FC<LicenseValidatorProps> = ({ licenses }) => {
  const [inputCode, setInputCode] = useState('');
  const [resultLicense, setResultLicense] = useState<LicenseRecord | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    setHasSearched(true);
    const clean = inputCode.trim().toUpperCase();
    
    const found = licenses.find(l => 
      l.licenseKey.toUpperCase() === clean || 
      l.purchaseCode.toUpperCase() === clean
    );

    setResultLicense(found || null);
  };

  return (
    <div className="bg-slate-50 min-h-screen py-12 text-slate-800">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="text-center space-y-3">
          <div className="w-14 h-14 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center mx-auto shadow-md">
            <KeyRound className="w-7 h-7" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Purchase Code & License Validator
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
            Verify item authenticity, check domain activations, and confirm active support expiration status.
          </p>
        </div>

        {/* Verification Input Form */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-4">
          <form onSubmit={handleVerify} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-900 block mb-1.5">
                Enter Purchase Code or License Key:
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  required
                  value={inputCode}
                  onChange={(e) => setInputCode(e.target.value)}
                  placeholder="e.g. CM-2026-8942-X9A or LIC-STACKPOS-8849-3321"
                  className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs font-mono uppercase focus:outline-none focus:border-blue-500 focus:bg-white"
                />
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs px-6 py-3 rounded-xl shadow-md btn-scale flex items-center gap-1.5 shrink-0"
                >
                  <Search className="w-4 h-4" />
                  <span>Validate Key</span>
                </button>
              </div>
            </div>
          </form>

          {/* Verification Results */}
          {hasSearched && (
            <div className="pt-4 border-t border-slate-100">
              {resultLicense ? (
                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 space-y-4 text-xs">
                  <div className="flex items-center gap-2 text-emerald-800 font-extrabold text-sm">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    <span>Valid Item License Key Verified</span>
                  </div>

                  <div className="space-y-2 text-slate-700 bg-white p-4 rounded-xl border border-emerald-100 font-mono text-[11px]">
                    <p><b className="font-sans text-slate-500">Product:</b> {resultLicense.productName}</p>
                    <p><b className="font-sans text-slate-500">License Type:</b> <span className="capitalize">{resultLicense.licenseType} License</span></p>
                    <p><b className="font-sans text-slate-500">Purchase Code:</b> <span className="text-amber-600 font-bold">{resultLicense.purchaseCode}</span></p>
                    <p><b className="font-sans text-slate-500">Support Expires:</b> {resultLicense.supportExpiresAt.substring(0, 10)}</p>
                    <p><b className="font-sans text-slate-500">Activated Domains:</b> {resultLicense.activatedDomains.map(d => d.domain).join(', ') || 'None registered yet'}</p>
                  </div>
                </div>
              ) : (
                <div className="bg-rose-50 border border-rose-200 rounded-2xl p-5 text-center space-y-2 text-xs text-rose-800">
                  <XCircle className="w-8 h-8 text-rose-600 mx-auto" />
                  <p className="font-bold text-sm">Invalid or Unrecognized License Key</p>
                  <p className="text-slate-600">Double check key string or log in to your account dashboard to view active purchase codes.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
