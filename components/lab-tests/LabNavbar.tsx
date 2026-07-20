"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Beaker, CheckCircle2, Menu, Search, ShieldCheck, Sparkles, X } from "lucide-react";

interface LabNavbarProps {
  onOpenBooking: () => void;
}

export function LabNavbar({ onOpenBooking }: LabNavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#tests", label: "Lab Tests" },
    { href: "#packages", label: "Health Packages" },
    { href: "#how-it-works", label: "How It Works" },
    { href: "#quality", label: "Quality" },
    { href: "#faqs", label: "FAQs" },
  ];

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${isScrolled ? "border-b border-slate-200/70 bg-white/90 py-3 shadow-sm backdrop-blur-md" : "bg-transparent py-5"}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-2.5">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-brand-accent-600 via-brand-500 to-brand-highlight-400 p-0.5 shadow-md transition-shadow group-hover:shadow-brand-500/25">
            <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-white">
              <ShieldCheck className="h-5 w-5 text-brand-600 transition-transform group-hover:scale-110" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1.5 leading-none">
              <span className="text-xl font-extrabold tracking-tight text-slate-900">Doc<span className="text-brand-600">Cursor</span></span>
              <span className="hidden rounded-full border border-brand-200/60 bg-brand-100/80 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-brand-700 sm:inline-block">Labs</span>
            </div>
            <span className="mt-0.5 hidden text-[10px] font-medium tracking-wide text-slate-500 sm:block">Diagnostics • At Home</span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 rounded-full border border-slate-200/80 bg-slate-100/80 p-1.5 backdrop-blur-sm lg:flex">
          {links.map((link) => <Link key={link.label} href={link.href} className="rounded-full px-4 py-1.5 text-xs font-semibold text-slate-600 transition-colors hover:bg-white hover:text-slate-900">{link.label}</Link>)}
          <span className="flex items-center gap-1 rounded-full border border-brand-100 bg-white px-3 py-1.5 text-xs font-bold text-brand-600 shadow-sm"><Sparkles className="h-3 w-3" /> Quality Assured</span>
        </nav>

        <div className="hidden items-center gap-3 sm:flex">
          <a href="#tests" className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-sm transition-all hover:bg-slate-50"><Search className="h-3.5 w-3.5 text-brand-600" /> Find a Test</a>
          <button onClick={onOpenBooking} className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-brand-600 to-brand-accent-600 px-4 py-2 text-xs font-semibold text-white shadow-md shadow-brand-600/20 transition-all hover:from-brand-700 hover:to-brand-accent-700 hover:shadow-brand-600/30"><CheckCircle2 className="h-3.5 w-3.5" /> Book Collection</button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <button onClick={onOpenBooking} className="rounded-full bg-brand-600 px-3 py-1.5 text-xs font-semibold text-white sm:hidden">Book</button>
          <button onClick={() => setMobileMenuOpen((value) => !value)} className="rounded-lg p-2 text-slate-600" aria-label="Toggle navigation">{mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}</button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="mt-3 border-b border-slate-200 bg-white/95 px-4 pb-6 pt-4 shadow-xl backdrop-blur-xl lg:hidden">
          <div className="space-y-1">
            {links.map((link) => <Link key={link.label} href={link.href} onClick={() => setMobileMenuOpen(false)} className="block rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100">{link.label}</Link>)}
          </div>
          <button onClick={() => { setMobileMenuOpen(false); onOpenBooking(); }} className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-600 to-brand-accent-600 px-4 py-3 text-xs font-bold text-white"><Beaker className="h-4 w-4" /> Book Home Collection</button>
        </div>
      )}
    </header>
  );
}
