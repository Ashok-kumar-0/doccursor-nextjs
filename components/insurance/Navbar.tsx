"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ShieldCheck, Search, Menu, X, Sparkles, CheckCircle2 } from "lucide-react";

interface NavbarProps {
  onOpenVerifyModal?: () => void;
}

export function Navbar({ onOpenVerifyModal }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/", label: "Find Doctors" },
    { href: "#partners", label: "Insurer Partners" },
    { href: "#coverage", label: "Coverage" },
    { href: "#estimator", label: "Savings Estimator" },
    { href: "#timeline", label: "Claim Process" },
    { href: "#faqs", label: "FAQs" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/90 backdrop-blur-md shadow-sm border-b border-slate-200/60 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-accent-600 via-brand-500 to-brand-highlight-400 p-0.5 shadow-md group-hover:shadow-brand-accent-500/25 transition-all duration-300">
              <div className="w-full h-full bg-white rounded-[10px] flex items-center justify-center">
                <ShieldCheck className="w-5 h-5 text-brand-600 group-hover:scale-110 transition-transform duration-300" />
              </div>
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-xl tracking-tight text-slate-900">
                  Doc<span className="text-brand-600">Cursor</span>
                </span>
                <span className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-brand-100/80 text-brand-700 rounded-full border border-brand-200/60">
                  Insurance
                </span>
              </div>
              <span className="text-[10px] text-slate-500 font-medium tracking-wide -mt-1 hidden sm:block">
                Cashless Network • India
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 bg-slate-100/80 p-1.5 rounded-full border border-slate-200/80 backdrop-blur-sm">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="px-4 py-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900:text-white transition-colors rounded-full"
              >
                {link.label}
              </Link>
            ))}
            <span className="px-3 py-1.5 text-xs font-bold bg-white text-brand-600 rounded-full shadow-xs border border-brand-100 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-brand-500" />
              Cashless Partner
            </span>
          </nav>

          {/* Right CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={onOpenVerifyModal}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 rounded-full shadow-xs transition-all cursor-pointer"
            >
              <Search className="w-3.5 h-3.5 text-brand-600" />
              <span>Check Policy</span>
            </button>

            <button
              onClick={onOpenVerifyModal}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-gradient-to-r from-brand-600 to-brand-accent-600 hover:from-brand-700 hover:to-brand-accent-700 rounded-full shadow-md shadow-brand-600/20 hover:shadow-brand-600/30 transition-all cursor-pointer"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Cashless Eligibility</span>
            </button>
          </div>

          {/* Mobile triggers */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={onOpenVerifyModal}
              className="px-3 py-1.5 text-xs font-semibold text-white bg-brand-600 rounded-full"
            >
              Check
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-600 hover:text-slate-900 focus:outline-hidden"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white/95 backdrop-blur-xl border-b border-slate-200 px-4 pt-4 pb-6 mt-3 space-y-3 shadow-xl">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:bg-slate-100"
            >
              {link.label}
            </Link>
          ))}

          <div className="pt-2 border-t border-slate-200 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                if (onOpenVerifyModal) onOpenVerifyModal();
              }}
              className="w-full py-2.5 px-4 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-brand-600 to-brand-accent-600 flex items-center justify-center gap-2"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Check Cashless Eligibility</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
