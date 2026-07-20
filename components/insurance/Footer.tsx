"use client";

import React from "react";
import Link from "next/link";
import { ShieldCheck, Phone, Mail, MapPin, Lock, Building } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-50 text-slate-500 text-xs border-t border-slate-200">
      {/* Emergency Callout Bar */}
      <div className="bg-rose-50 border-b border-rose-200/60 py-3 px-4 text-center text-[11px] text-rose-700 font-medium">
        <span className="font-bold uppercase tracking-wider text-rose-800 mr-2">
          Medical Emergency:
        </span>
        DocCursor Insurance Desk is for planned and non-emergency care coordination. In a medical emergency, dial
        <span className="font-bold text-rose-900 mx-1">108</span>
        or
        <span className="font-bold text-rose-900 mx-1">112</span>
        or reach the nearest emergency department immediately.
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-accent-600 via-brand-500 to-brand-highlight-400 p-0.5 shadow-md">
                <div className="w-full h-full bg-white rounded-[10px] flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5 text-brand-600" />
                </div>
              </div>
              <span className="font-extrabold text-xl tracking-tight text-slate-900">
                Doc<span className="text-brand-600">Cursor</span>
              </span>
            </Link>

            <p className="text-slate-500 leading-relaxed max-w-sm">
              India&rsquo;s healthcare discovery and insurance assistance platform — cashless pre-authorization, TPA
              coordination and claim settlement support across 10,000+ network hospitals.
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-2 text-[11px] font-semibold text-slate-700">
              <span className="px-2.5 py-1 rounded-md bg-white border border-slate-200 flex items-center gap-1">
                <Building className="w-3 h-3 text-brand-600" /> IRDAI-Regulated Partners
              </span>
              <span className="px-2.5 py-1 rounded-md bg-white border border-slate-200 flex items-center gap-1">
                <Lock className="w-3 h-3 text-brand-600" /> DPDP Act 2023 Compliant
              </span>
            </div>
          </div>

          {/* Quick Nav */}
          <div className="space-y-3">
            <h4 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider">DocCursor Platform</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="hover:text-brand-700 transition-colors">
                  Find Doctors & Hospitals
                </Link>
              </li>
              <li>
                <Link href="#partners" className="hover:text-brand-700 transition-colors">
                  Insurance Partners
                </Link>
              </li>
              <li>
                <Link href="#coverage" className="hover:text-brand-700 transition-colors">
                  Coverage & Cashless Services
                </Link>
              </li>
              <li>
                <Link href="#estimator" className="hover:text-brand-700 transition-colors">
                  Savings Estimator
                </Link>
              </li>
              <li>
                <Link href="#timeline" className="hover:text-brand-700 transition-colors">
                  Cashless Claim Process
                </Link>
              </li>
            </ul>
          </div>

          {/* Top Insurer Partners */}
          <div className="space-y-3">
            <h4 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider">Insurance Partners</h4>
            <ul className="space-y-2">
              <li className="text-slate-500">Star Health Insurance</li>
              <li className="text-slate-500">Niva Bupa Health</li>
              <li className="text-slate-500">ICICI Lombard</li>
              <li className="text-slate-500">HDFC ERGO</li>
              <li className="text-slate-500">Care Health & Ayushman Bharat</li>
            </ul>
          </div>

          {/* Help Desk */}
          <div className="space-y-3">
            <h4 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider">Insurance Help Desk</h4>
            <div className="space-y-2 text-slate-500">
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-brand-600" /> 1800 266 4737 (24×7)
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-brand-600" /> insurance@doccursor.in
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-brand-600" /> Mumbai • Bengaluru • Gurugram
              </p>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="mt-12 pt-8 border-t border-slate-200 flex flex-col gap-3 text-[11px] text-slate-500">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p>© {new Date().getFullYear()} DocCursor Health Technologies Pvt. Ltd. All rights reserved.</p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-brand-700">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-brand-700">
                Terms of Use
              </a>
              <a href="#" className="hover:text-brand-700">
                Grievance Redressal
              </a>
              <a href="#" className="hover:text-brand-700">
                Accessibility
              </a>
            </div>
          </div>
          <p className="text-center sm:text-left leading-relaxed">
            DocCursor is a healthcare assistance and insurance facilitation platform. It does not sell, solicit or
            underwrite insurance policies. All insurer names and logos belong to their respective owners.
          </p>
        </div>
      </div>
    </footer>
  );
}
