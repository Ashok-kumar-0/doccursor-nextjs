"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Landmark, Loader2, Lock, ShieldCheck, Smartphone, X } from "lucide-react";

export type WalletAction = "Add money" | "Pay provider" | "Claim reimbursement" | "Send to family";

interface WalletActionModalProps {
  action: WalletAction | null;
  onClose: () => void;
}

const actionCopy: Record<WalletAction, { title: string; description: string; button: string }> = {
  "Add money": { title: "Add money to your wallet", description: "Top up securely from a verified payment source.", button: "Add to wallet" },
  "Pay provider": { title: "Pay a healthcare provider", description: "Enter a DocCursor provider ID or registered mobile number.", button: "Review payment" },
  "Claim reimbursement": { title: "Start a reimbursement claim", description: "Submit an eligible out-of-pocket healthcare expense.", button: "Create claim" },
  "Send to family": { title: "Send to your care circle", description: "Share wallet funds with a verified family member.", button: "Review transfer" },
};

export function WalletActionModal({ action, onClose }: WalletActionModalProps) {
  const [amount, setAmount] = useState("2500");
  const [reference, setReference] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [complete, setComplete] = useState(false);

  const close = useCallback(() => {
    setSubmitting(false);
    setComplete(false);
    setReference("");
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!action) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => event.key === "Escape" && close();
    window.addEventListener("keydown", onKeyDown);
    return () => { document.body.style.overflow = previous; window.removeEventListener("keydown", onKeyDown); };
  }, [action, close]);

  const submit = () => {
    setSubmitting(true);
    window.setTimeout(() => { setSubmitting(false); setComplete(true); }, 800);
  };

  const copy = action ? actionCopy[action] : null;

  return <AnimatePresence>{action && copy && <div className="fixed inset-0 z-[70] flex items-end justify-center p-0 sm:items-center sm:p-6">
    <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close} className="absolute inset-0 h-full w-full bg-slate-950/65 backdrop-blur-md" aria-label="Close wallet action" />
    <motion.div initial={{ opacity: 0, y: 40, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.98 }} transition={{ duration: 0.25 }} role="dialog" aria-modal="true" aria-label={copy.title} className="relative w-full max-w-lg overflow-hidden rounded-t-3xl border border-white/40 bg-white shadow-2xl sm:rounded-3xl">
      <div className="relative overflow-hidden bg-slate-950 px-6 py-6 text-white"><div className="absolute -right-12 -top-16 h-48 w-48 rounded-full bg-brand-600/30 blur-3xl" /><div className="relative flex items-start justify-between"><div className="flex items-start gap-3"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-accent-600 shadow-lg shadow-brand-600/20"><ShieldCheck className="h-5 w-5" /></span><div><p className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand-300">Secure wallet action</p><h2 className="mt-1 text-lg font-extrabold">{copy.title}</h2><p className="mt-1 text-xs leading-relaxed text-slate-400">{copy.description}</p></div></div><button onClick={close} className="rounded-full bg-white/10 p-2 text-slate-300 transition hover:bg-white/20 hover:text-white" aria-label="Close"><X className="h-4 w-4" /></button></div></div>

      <div className="p-6">
        {!submitting && !complete && <div className="space-y-5">
          <label className="block"><span className="mb-2 block text-xs font-bold text-slate-700">Amount</span><div className="flex items-center rounded-2xl border border-slate-200 bg-slate-50 px-4 focus-within:border-brand-400 focus-within:ring-2 focus-within:ring-brand-500/20"><span className="text-lg font-extrabold text-slate-400">₹</span><input value={amount} onChange={(event) => setAmount(event.target.value.replace(/\D/g, ""))} inputMode="numeric" className="min-w-0 flex-1 bg-transparent px-2 py-4 text-2xl font-extrabold text-slate-900 outline-none" aria-label="Amount" /><span className="text-[10px] font-bold text-brand-highlight-700">₹18,450 available</span></div></label>

          {action !== "Add money" && <label className="block"><span className="mb-2 block text-xs font-bold text-slate-700">{action === "Claim reimbursement" ? "Bill or reference number" : action === "Send to family" ? "Family member or mobile" : "Provider ID or mobile"}</span><input value={reference} onChange={(event) => setReference(event.target.value)} placeholder={action === "Claim reimbursement" ? "e.g. INV-2026-1842" : "+91 98765 43210"} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-brand-400 focus:ring-2 focus:ring-brand-500/20" /></label>}

          {action === "Add money" && <div><p className="mb-2 text-xs font-bold text-slate-700">Payment source</p><button className="flex w-full items-center gap-3 rounded-2xl border border-brand-400 bg-brand-50 p-4 text-left ring-1 ring-brand-500/15"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-brand-600 shadow-sm"><Landmark className="h-4 w-4" /></span><span><span className="block text-xs font-extrabold text-slate-900">HDFC Bank •••• 2842</span><span className="mt-0.5 block text-[10px] text-slate-500">UPI-linked savings account</span></span><Check className="ml-auto h-4 w-4 text-brand-600" /></button></div>}

          <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4"><Lock className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" /><p className="text-[10px] leading-relaxed text-slate-500">Protected with bank-grade encryption and device verification. No sensitive payment details are stored on this device.</p></div>
          <button onClick={submit} disabled={!amount || (action !== "Add money" && !reference)} className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-600 to-brand-accent-600 px-5 py-3.5 text-xs font-extrabold text-white shadow-lg shadow-brand-600/20 transition hover:from-brand-700 hover:to-brand-accent-700 disabled:opacity-50">{copy.button}<ArrowRight className="h-4 w-4" /></button>
        </div>}

        {submitting && <div className="flex min-h-72 flex-col items-center justify-center text-center"><span className="flex h-16 w-16 items-center justify-center rounded-3xl bg-brand-50"><Loader2 className="h-7 w-7 animate-spin text-brand-600" /></span><h3 className="mt-5 text-base font-extrabold text-slate-900">Verifying securely</h3><p className="mt-2 text-xs text-slate-500">This usually takes just a moment.</p></div>}

        {complete && <div className="flex min-h-72 flex-col items-center justify-center text-center"><motion.span initial={{ scale: 0.65, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex h-20 w-20 items-center justify-center rounded-3xl bg-brand-highlight-50 ring-8 ring-brand-highlight-50/60"><Check className="h-9 w-9 text-brand-highlight-600" /></motion.span><h3 className="mt-6 text-xl font-extrabold tracking-tight text-slate-900">Request ready</h3><p className="mt-2 max-w-xs text-xs leading-relaxed text-slate-500">Your {action.toLowerCase()} request for ₹{Number(amount || 0).toLocaleString("en-IN")} has been securely prepared.</p><div className="mt-5 flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1.5 text-[10px] font-bold text-brand-700"><Smartphone className="h-3.5 w-3.5" /> Confirmation sent to your device</div><button onClick={close} className="mt-6 w-full rounded-xl bg-slate-950 px-5 py-3 text-xs font-bold text-white transition hover:bg-brand-700">Done</button></div>}
      </div>
    </motion.div>
  </div>}</AnimatePresence>;
}
