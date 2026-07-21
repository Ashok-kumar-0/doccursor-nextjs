"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowDownLeft,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  CheckCircle2,
  ChevronRight,
  CreditCard,
  Download,
  Eye,
  EyeOff,
  FileText,
  Gift,
  HeartPulse,
  Landmark,
  LockKeyhole,
  Pill,
  Plus,
  ReceiptText,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  TrendingDown,
  Users,
  WalletCards,
} from "lucide-react";
import {
  formatWalletAmount,
  SPENDING_CATEGORIES,
  SPENDING_SERIES,
  WALLET_METRICS,
  WALLET_REWARDS,
  WALLET_TRANSACTIONS,
  TransactionKind,
} from "@/data/healthcareWallet";
import { WalletNavbar } from "./WalletNavbar";
import { WalletAction, WalletActionModal } from "./WalletActionModal";

const quickActions: {
  label: WalletAction;
  detail: string;
  icon: typeof Plus;
}[] = [
  { label: "Add money", detail: "Bank or UPI", icon: Plus },
  { label: "Pay provider", detail: "Scan or search", icon: Send },
  { label: "Claim reimbursement", detail: "Upload a bill", icon: FileText },
  { label: "Send to family", detail: "Care circle", icon: Users },
];

const transactionIcons: Record<TransactionKind, typeof Stethoscope> = {
  payment: Stethoscope,
  reward: Gift,
  refund: ArrowDownLeft,
  topup: Landmark,
  claim: ReceiptText,
};

const rewardIcons = { HeartPulse, Activity, Users };

const metricStyles = {
  brand: "bg-brand-50 text-brand-700 ring-brand-100",
  accent: "bg-brand-accent-50 text-brand-accent-700 ring-brand-accent-100",
  highlight:
    "bg-brand-highlight-50 text-brand-highlight-700 ring-brand-highlight-100",
};

function BalanceCard({
  hidden,
  onToggle,
}: {
  hidden: boolean;
  onToggle: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="relative min-h-[320px] overflow-hidden rounded-[30px] bg-slate-950 p-6 text-white shadow-2xl shadow-slate-950/20 sm:p-7"
    >
      <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-brand-600/45 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 left-12 h-64 w-64 rounded-full bg-brand-accent-600/30 blur-3xl" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "22px 22px",
        }}
      />
      <div className="relative flex h-full flex-col justify-between">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/10 backdrop-blur">
                <WalletCards className="h-4 w-4 text-brand-200" />
              </span>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
                  DocCursor Health Wallet
                </p>
                <p className="mt-0.5 text-xs font-semibold text-slate-200">
                  Primary •••• 4802
                </p>
              </div>
            </div>
          </div>
          <span className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/10 px-2.5 py-1 text-[9px] font-bold text-brand-100 backdrop-blur">
            <LockKeyhole className="h-3 w-3" /> Protected
          </span>
        </div>
        <div className="my-9">
          <div className="flex items-center gap-2">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
              Available balance
            </p>
            <button
              onClick={onToggle}
              className="cursor-pointer rounded-full p-1 text-slate-400 transition hover:bg-white/10 hover:text-white"
              aria-label={hidden ? "Show balance" : "Hide balance"}
            >
              {hidden ? (
                <Eye className="h-3.5 w-3.5" />
              ) : (
                <EyeOff className="h-3.5 w-3.5" />
              )}
            </button>
          </div>
          <p className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl">
            {hidden ? "₹ ••••••" : "₹18,450"}
            <span className="ml-1 text-sm font-medium text-slate-400">.00</span>
          </p>
          <p className="mt-3 flex items-center gap-1.5 text-[10px] font-semibold text-brand-200">
            <CheckCircle2 className="h-3.5 w-3.5" /> No pending dues • Updated
            just now
          </p>
        </div>
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[9px] uppercase tracking-[0.16em] text-slate-500">
              Wallet holder
            </p>
            <p className="mt-1 text-xs font-bold tracking-wide">
              ANANYA SHARMA
            </p>
          </div>
          <div className="text-right">
            <p className="text-[9px] uppercase tracking-[0.16em] text-slate-500">
              CarePoints
            </p>
            <p className="mt-1 text-xs font-bold text-brand-200">2,840 PTS</p>
          </div>
          <div className="flex h-10 w-14 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-white/20 to-white/5">
            <CreditCard className="h-5 w-5 text-brand-200" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function QuickActions({
  onAction,
}: {
  onAction: (action: WalletAction) => void;
}) {
  return (
    <section
      aria-label="Quick wallet actions"
      className="grid grid-cols-2 gap-3 sm:grid-cols-4"
    >
      {quickActions.map((action, index) => {
        const Icon = action.icon;
        return (
          <motion.button
            key={action.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 * index }}
            onClick={() => onAction(action.label)}
            className="group cursor-pointer rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-lg hover:shadow-brand-600/5"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-100 transition group-hover:bg-brand-600 group-hover:text-white">
              <Icon className="h-4 w-4" />
            </span>
            <p className="mt-3 text-xs font-extrabold text-slate-900">
              {action.label}
            </p>
            <p className="mt-1 text-[10px] text-slate-500">{action.detail}</p>
          </motion.button>
        );
      })}
    </section>
  );
}

function SpendingChart() {
  const [range, setRange] = useState<keyof typeof SPENDING_SERIES>("6M");
  const values = SPENDING_SERIES[range];
  const max = Math.max(...values);
  const points = values
    .map((value, index) => `${index * 60},${120 - (value / max) * 96}`)
    .join(" ");
  const area = `M0,120 L${points.replaceAll(" ", " L")} L300,120 Z`;
  const line = `M${points.replaceAll(" ", " L")}`;

  return (
    <section
      id="insights"
      className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-brand-600">
            Spending insight
          </p>
          <h2 className="mt-1 text-lg font-extrabold tracking-tight text-slate-900">
            Care spend over time
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            ₹19,070 across your connected care
          </p>
        </div>
        <div className="flex rounded-full bg-slate-100 p-1">
          {(["1M", "3M", "6M"] as const).map((item) => (
            <button
              key={item}
              onClick={() => setRange(item)}
              className={`cursor-pointer rounded-full px-2.5 py-1 text-[9px] font-extrabold transition ${range === item ? "bg-white text-brand-700 shadow-sm" : "text-slate-500 hover:text-slate-900"}`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-6 overflow-hidden rounded-2xl bg-gradient-to-b from-brand-50/70 to-white px-3 pt-4">
        <div className="mb-2 flex items-center justify-between">
          <span className="rounded-full border border-brand-200 bg-white px-2.5 py-1 text-[9px] font-bold text-brand-700 shadow-sm">
            ↓ 12% vs previous period
          </span>
          <span className="text-[9px] font-semibold text-slate-400">
            Monthly spend
          </span>
        </div>
        <svg
          viewBox="0 0 300 132"
          className="h-44 w-full"
          preserveAspectRatio="none"
          role="img"
          aria-label={`Healthcare spending chart for ${range}`}
        >
          <defs>
            <linearGradient id="walletArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[24, 56, 88, 120].map((y) => (
            <line
              key={y}
              x1="0"
              x2="300"
              y1={y}
              y2={y}
              stroke="#dbeafe"
              strokeWidth="0.7"
              strokeDasharray="3 4"
            />
          ))}
          <motion.path
            key={`${range}-area`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            d={area}
            fill="url(#walletArea)"
          />
          <motion.path
            key={`${range}-line`}
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.7 }}
            d={line}
            fill="none"
            stroke="#2563eb"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {values.map((value, index) => (
            <circle
              key={`${range}-${value}-${index}`}
              cx={index * 60}
              cy={120 - (value / max) * 96}
              r="3.5"
              fill="white"
              stroke="#2563eb"
              strokeWidth="2"
            />
          ))}
        </svg>
        <div className="flex justify-between pb-3 text-[9px] font-semibold text-slate-400">
          <span>Feb</span>
          <span>Mar</span>
          <span>Apr</span>
          <span>May</span>
          <span>Jun</span>
          <span>Jul</span>
        </div>
      </div>
    </section>
  );
}

function CategoryBreakdown() {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-brand-accent-600">
            Categories
          </p>
          <h2 className="mt-1 text-lg font-extrabold tracking-tight text-slate-900">
            Where it went
          </h2>
        </div>
        <button className="rounded-full border border-slate-200 px-3 py-1.5 text-[9px] font-bold text-slate-600 transition hover:border-brand-200 hover:text-brand-700">
          This year
        </button>
      </div>
      <div className="mt-6 flex flex-col items-center gap-6 sm:flex-row">
        <div
          className="relative h-40 w-40 shrink-0 rounded-full"
          style={{
            background:
              "conic-gradient(#2563eb 0 38%, #4f46e5 38% 64%, #0ea5e9 64% 84%, #93c5fd 84% 100%)",
          }}
        >
          <div className="absolute inset-4 flex flex-col items-center justify-center rounded-full bg-white shadow-inner">
            <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
              Total
            </span>
            <span className="mt-1 text-xl font-extrabold text-slate-900">
              ₹19.1K
            </span>
            <span className="mt-0.5 flex items-center gap-1 text-[9px] font-bold text-brand-highlight-700">
              <TrendingDown className="h-3 w-3" /> 12%
            </span>
          </div>
        </div>
        <div className="w-full space-y-3">
          {SPENDING_CATEGORIES.map((category) => (
            <div key={category.label} className="group flex items-center gap-3">
              <span
                className="h-2.5 w-2.5 rounded-full ring-4 ring-slate-50"
                style={{ backgroundColor: category.color }}
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-semibold text-slate-600">
                    {category.label}
                  </span>
                  <span className="text-[10px] font-extrabold text-slate-900">
                    {formatWalletAmount(category.amount)}
                  </span>
                </div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-slate-100">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${category.percent}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: category.color }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Transactions() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"All" | "Money out" | "Money in">("All");
  const transactions = useMemo(
    () =>
      WALLET_TRANSACTIONS.filter((transaction) => {
        const matchesSearch = `${transaction.title} ${transaction.detail}`
          .toLowerCase()
          .includes(query.toLowerCase());
        const matchesFilter =
          filter === "All" ||
          (filter === "Money out"
            ? transaction.amount < 0
            : transaction.amount > 0);
        return matchesSearch && matchesFilter;
      }),
    [query, filter],
  );

  return (
    <section
      id="transactions"
      className="rounded-3xl border border-slate-200 bg-white shadow-sm"
    >
      <div className="border-b border-slate-100 p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-brand-600">
              Activity
            </p>
            <h2 className="mt-1 text-lg font-extrabold tracking-tight text-slate-900">
              Recent transactions
            </h2>
          </div>
          <button className="flex items-center gap-1 text-[10px] font-extrabold text-brand-600 transition hover:text-brand-800">
            Download statement <Download className="h-3.5 w-3.5" />
          </button>
        </div>
        <div className="mt-4 flex flex-col gap-2 sm:flex-row">
          <label className="flex flex-1 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 focus-within:border-brand-400 focus-within:ring-2 focus-within:ring-brand-500/15">
            <Search className="h-3.5 w-3.5 text-slate-400" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search transactions"
              className="w-full bg-transparent py-2.5 text-xs text-slate-800 outline-none placeholder:text-slate-400"
            />
          </label>
          <div className="flex gap-1 rounded-xl bg-slate-100 p-1">
            {(["All", "Money out", "Money in"] as const).map((item) => (
              <button
                key={item}
                onClick={() => setFilter(item)}
                className={`cursor-pointer rounded-lg px-3 py-2 text-[9px] font-bold transition ${filter === item ? "bg-white text-slate-900 shadow-sm" : "text-slate-500"}`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="divide-y divide-slate-100 px-3 sm:px-6">
        {transactions.map((transaction) => {
          const Icon = transactionIcons[transaction.kind];
          const positive = transaction.amount > 0;
          return (
            <motion.div
              layout
              key={transaction.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="group flex items-center gap-3 py-4 sm:gap-4"
            >
              <span
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${positive ? "bg-brand-highlight-50 text-brand-highlight-700" : "bg-brand-50 text-brand-700"}`}
              >
                <Icon className="h-4 w-4" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-extrabold text-slate-900">
                  {transaction.title}
                </p>
                <p className="mt-1 truncate text-[10px] text-slate-500">
                  {transaction.detail} • {transaction.date}
                </p>
              </div>
              <div className="text-right">
                <p
                  className={`text-xs font-extrabold ${positive ? "text-brand-highlight-700" : "text-slate-900"}`}
                >
                  {positive ? "+" : "−"}
                  {formatWalletAmount(transaction.amount)}
                </p>
                <span
                  className={`mt-1 inline-flex rounded-full px-2 py-0.5 text-[8px] font-bold ${transaction.status === "Completed" ? "bg-brand-50 text-brand-700" : "bg-amber-50 text-amber-700"}`}
                >
                  {transaction.status}
                </span>
              </div>
              <ChevronRight className="hidden h-4 w-4 text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-brand-500 sm:block" />
            </motion.div>
          );
        })}
        {transactions.length === 0 && (
          <div className="py-12 text-center">
            <Search className="mx-auto h-6 w-6 text-slate-300" />
            <p className="mt-3 text-xs font-bold text-slate-600">
              No matching transactions
            </p>
          </div>
        )}
      </div>
      <div className="border-t border-slate-100 p-4 text-center">
        <button className="text-[10px] font-extrabold text-brand-600 transition hover:text-brand-800">
          View complete wallet history
        </button>
      </div>
    </section>
  );
}

function Rewards() {
  return (
    <section
      id="rewards"
      className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-700 via-brand-600 to-brand-accent-700 p-6 text-white shadow-xl shadow-brand-600/15"
    >
      <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-brand-highlight-400/25 blur-3xl" />
      <div className="relative">
        <div className="flex items-start justify-between">
          <div>
            <span className="flex w-fit items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[9px] font-bold backdrop-blur">
              <Sparkles className="h-3 w-3 text-brand-200" /> CareRewards
            </span>
            <h2 className="mt-4 text-2xl font-extrabold tracking-tight">
              2,840 points
            </h2>
            <p className="mt-1 text-xs text-brand-100">
              Blue tier • ₹284 redemption value
            </p>
          </div>
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-white/10">
            <Gift className="h-5 w-5" />
          </span>
        </div>
        <div className="mt-6">
          <div className="flex items-center justify-between text-[9px] font-bold">
            <span>Blue</span>
            <span>660 pts to Platinum</span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/15">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "81%" }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="h-full rounded-full bg-gradient-to-r from-white to-brand-highlight-200"
            />
          </div>
        </div>
        <div className="mt-6 space-y-2">
          {WALLET_REWARDS.map((reward) => {
            const Icon = rewardIcons[reward.icon];
            return (
              <button
                key={reward.id}
                className="group flex w-full items-center gap-3 rounded-2xl border border-white/10 bg-white/10 p-3 text-left backdrop-blur transition hover:bg-white/15"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15">
                  <Icon className="h-4 w-4 text-brand-100" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[10px] font-extrabold">
                    {reward.title}
                  </span>
                  <span className="mt-0.5 block truncate text-[9px] text-brand-100">
                    {reward.detail}
                  </span>
                </span>
                <span className="text-[10px] font-extrabold text-white">
                  {reward.points}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-brand-200 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function TrustPanel() {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-brand-600">
            Wallet health
          </p>
          <h2 className="mt-1 text-lg font-extrabold tracking-tight text-slate-900">
            Protected & connected
          </h2>
        </div>
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
          <ShieldCheck className="h-5 w-5" />
        </span>
      </div>
      <div className="mt-5 space-y-3">
        {[
          {
            icon: BadgeCheck,
            title: "Identity verified",
            detail: "KYC and device check complete",
          },
          {
            icon: Landmark,
            title: "Bank connected",
            detail: "HDFC Bank •••• 2842",
          },
          {
            icon: CreditCard,
            title: "Auto-pay protected",
            detail: "No upcoming mandates",
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="flex items-center gap-3 rounded-2xl bg-slate-50 p-3"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-brand-600 shadow-sm">
                <Icon className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[10px] font-extrabold text-slate-900">
                  {item.title}
                </p>
                <p className="mt-0.5 text-[9px] text-slate-500">
                  {item.detail}
                </p>
              </div>
              <CheckCircle2 className="ml-auto h-4 w-4 text-brand-highlight-600" />
            </div>
          );
        })}
      </div>
      <button className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-[10px] font-extrabold text-slate-700 transition hover:border-brand-200 hover:bg-brand-50 hover:text-brand-700">
        Manage wallet security <ArrowRight className="h-3.5 w-3.5" />
      </button>
    </section>
  );
}

export function HealthcareWalletPage() {
  const [balanceHidden, setBalanceHidden] = useState(false);
  const [action, setAction] = useState<WalletAction | null>(null);

  return (
    <div className="min-h-screen pt-0 bg-slate-50 font-sans text-slate-900 antialiased selection:bg-brand-500 selection:text-white">
      {/* <WalletNavbar /> */}
      <main
        id="overview"
        className="relative overflow-hidden pb-20 pt-28 sm:pt-32"
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-gradient-to-b from-brand-50 via-white/70 to-transparent" />
        <div className="pointer-events-none absolute left-1/2 top-10 h-72 w-72 -translate-x-1/2 rounded-full bg-brand-accent-200/30 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.16em] text-brand-600">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-highlight-500 ring-4 ring-brand-highlight-100" />{" "}
                Wallet online • Secure session
              </div>
              <h1 className="mt-3 text-3xl font-extrabold tracking-[-0.035em] text-slate-950 sm:text-4xl">
                Good afternoon, Ananya.
              </h1>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-600">
                Your care payments, insurance benefits and rewards—clear,
                connected and ready when you need them.
              </p>
            </div>
            <div className="flex items-center gap-2 rounded-2xl border border-brand-100 bg-white/80 px-4 py-3 shadow-sm backdrop-blur">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                <ShieldCheck className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[9px] font-extrabold text-slate-900">
                  Bank-grade protection
                </p>
                <p className="mt-0.5 text-[8px] text-slate-500">
                  256-bit encrypted wallet
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1.12fr_.88fr]">
            <BalanceCard
              hidden={balanceHidden}
              onToggle={() => setBalanceHidden((value) => !value)}
            />
            <div className="grid grid-cols-2 gap-3">
              {WALLET_METRICS.map((metric, index) => (
                <motion.div
                  key={metric.label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 * index }}
                  className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5"
                >
                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-xl ring-1 ${metricStyles[metric.tone]}`}
                  >
                    {index === 0 ? (
                      <WalletCards className="h-3.5 w-3.5" />
                    ) : index === 1 ? (
                      <ShieldCheck className="h-3.5 w-3.5" />
                    ) : index === 2 ? (
                      <Gift className="h-3.5 w-3.5" />
                    ) : (
                      <TrendingDown className="h-3.5 w-3.5" />
                    )}
                  </span>
                  <p className="mt-4 text-[9px] font-bold uppercase tracking-wider text-slate-400">
                    {metric.label}
                  </p>
                  <p className="mt-1 text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
                    {balanceHidden && index === 0 ? "₹•••••" : metric.value}
                  </p>
                  <p className="mt-1.5 text-[9px] font-semibold text-slate-500">
                    {metric.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <QuickActions onAction={setAction} />
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_.8fr]">
            <SpendingChart />
            <CategoryBreakdown />
          </div>

          <div className="mt-8 grid items-start gap-6 lg:grid-cols-[1.25fr_.75fr]">
            <Transactions />
            <div className="space-y-6">
              <Rewards />
              <TrustPanel />
            </div>
          </div>

          <section className="mt-8 overflow-hidden rounded-3xl border border-brand-100 bg-white shadow-sm">
            <div className="grid items-center lg:grid-cols-[1fr_.45fr]">
              <div className="p-6 sm:p-8">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-[9px] font-extrabold uppercase tracking-wider text-brand-700">
                  <Sparkles className="h-3 w-3" /> Smarter care spending
                </span>
                <h2 className="mt-4 max-w-xl text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
                  Your healthcare budget should work as hard as you do.
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600">
                  Get coverage-aware payment suggestions, earn rewards for
                  preventive care and keep every family health expense organized
                  in one place.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <button
                    onClick={() => setAction("Add money")}
                    className="flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-brand-600 to-brand-accent-600 px-5 py-3 text-xs font-extrabold text-white shadow-lg shadow-brand-600/20 transition hover:-translate-y-0.5"
                  >
                    Fund your wallet <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                  <button className="rounded-full border border-slate-200 bg-white px-5 py-3 text-xs font-bold text-slate-700 transition hover:border-brand-200 hover:text-brand-700">
                    Explore wallet benefits
                  </button>
                </div>
              </div>
              <div className="relative hidden h-full min-h-64 overflow-hidden bg-slate-950 lg:block">
                <div className="absolute inset-0 bg-gradient-to-br from-brand-600/80 via-brand-accent-600/50 to-slate-950" />
                <div className="absolute -right-12 top-4 h-52 w-52 rounded-full border border-white/10" />
                <div className="absolute -right-2 top-14 h-44 w-44 rounded-full border border-white/10" />
                <div className="relative flex h-full items-center justify-center">
                  <div className="relative flex h-36 w-36 items-center justify-center rounded-full border border-white/15 bg-white/10 shadow-2xl backdrop-blur">
                    <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-white text-brand-600 shadow-xl">
                      <HeartPulse className="h-9 w-9" />
                    </div>
                    <span className="absolute -right-3 top-1 flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-highlight-400 text-white shadow-lg">
                      <Pill className="h-4 w-4" />
                    </span>
                    <span className="absolute -bottom-2 -left-3 flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-accent-500 text-white shadow-lg">
                      <ReceiptText className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600 to-brand-accent-600 text-white">
              <ShieldCheck className="h-4 w-4" />
            </span>
            <div>
              <p className="text-sm font-extrabold tracking-tight text-slate-900">
                Doc<span className="text-brand-600">Cursor</span> Wallet
              </p>
              <p className="text-[9px] text-slate-500">
                Payments built around better care
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-4 text-[10px] font-semibold text-slate-500">
            <Link href="/insurance" className="hover:text-brand-600">
              Insurance
            </Link>
            <Link href="/lab-tests" className="hover:text-brand-600">
              Lab Tests
            </Link>
            <Link href="/staff-booking" className="hover:text-brand-600">
              Book Care
            </Link>
            <button className="hover:text-brand-600">Privacy & security</button>
          </div>
          <p className="text-[9px] text-slate-400">
            © 2026 DocCursor. Wallet services are subject to eligibility.
          </p>
        </div>
      </footer> */}
      <WalletActionModal action={action} onClose={() => setAction(null)} />
    </div>
  );
}
