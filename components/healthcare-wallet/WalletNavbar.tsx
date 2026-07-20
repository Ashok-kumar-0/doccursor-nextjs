"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Bell, Menu, ShieldCheck, WalletCards, X } from "lucide-react";

export function WalletNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#overview", label: "Overview" },
    { href: "#insights", label: "Insights" },
    { href: "#transactions", label: "Transactions" },
    { href: "#rewards", label: "Rewards" },
  ];

  return <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? "border-b border-slate-200/70 bg-white/90 py-3 shadow-sm backdrop-blur-xl" : "bg-white/70 py-4 backdrop-blur-md"}`}>
    <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
      <Link href="/" className="group flex items-center gap-2.5">
        <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-brand-accent-600 via-brand-500 to-brand-highlight-400 p-0.5 shadow-md transition-shadow group-hover:shadow-brand-500/25"><div className="flex h-full w-full items-center justify-center rounded-[10px] bg-white"><ShieldCheck className="h-5 w-5 text-brand-600 transition-transform group-hover:scale-110" /></div></div>
        <div><div className="flex items-center gap-1.5 leading-none"><span className="text-xl font-extrabold tracking-tight text-slate-900">Doc<span className="text-brand-600">Cursor</span></span><span className="rounded-full border border-brand-200/60 bg-brand-100/80 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-brand-700">Wallet</span></div><span className="mt-0.5 hidden text-[10px] font-medium tracking-wide text-slate-500 sm:block">Your healthcare, financially connected</span></div>
      </Link>

      <nav className="hidden items-center gap-1 rounded-full border border-slate-200/80 bg-slate-100/80 p-1.5 lg:flex">
        {links.map((link, index) => <Link key={link.label} href={link.href} className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${index === 0 ? "bg-white text-slate-900 shadow-sm" : "text-slate-600 hover:bg-white hover:text-slate-900"}`}>{link.label}</Link>)}
      </nav>

      <div className="hidden items-center gap-2 sm:flex">
        <button className="relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:border-brand-200 hover:text-brand-600" aria-label="Notifications"><Bell className="h-4 w-4" /><span className="absolute right-2.5 top-2.5 h-1.5 w-1.5 rounded-full bg-brand-500 ring-2 ring-white" /></button>
        <button className="flex cursor-pointer items-center gap-2 rounded-full bg-slate-950 px-3 py-2 text-white shadow-md transition hover:bg-brand-700"><span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-brand-400 to-brand-accent-500 text-[9px] font-extrabold">AS</span><span className="text-xs font-bold">Ananya</span></button>
      </div>

      <button onClick={() => setMobileOpen((value) => !value)} className="rounded-lg p-2 text-slate-600 sm:hidden" aria-label="Toggle navigation">{mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}</button>
    </div>
    {mobileOpen && <div className="mx-4 mt-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-xl sm:hidden">{links.map((link) => <Link key={link.label} href={link.href} onClick={() => setMobileOpen(false)} className="block rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100">{link.label}</Link>)}<div className="mt-2 flex items-center gap-2 rounded-xl bg-brand-50 p-3 text-xs font-bold text-brand-700"><WalletCards className="h-4 w-4" /> Wallet secured and ready</div></div>}
  </header>;
}
