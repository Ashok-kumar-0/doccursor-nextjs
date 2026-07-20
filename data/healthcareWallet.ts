export type TransactionKind = "payment" | "reward" | "refund" | "topup" | "claim";
export type TransactionStatus = "Completed" | "Pending";

export interface WalletTransaction {
  id: number;
  title: string;
  detail: string;
  date: string;
  amount: number;
  kind: TransactionKind;
  status: TransactionStatus;
}

export const WALLET_METRICS = [
  { label: "Available balance", value: "₹18,450", detail: "Ready to use", tone: "brand" },
  { label: "Insurance wallet", value: "₹42,000", detail: "₹50,000 annual limit", tone: "accent" },
  { label: "CarePoints", value: "2,840", detail: "₹284 redemption value", tone: "highlight" },
  { label: "Saved this year", value: "₹6,780", detail: "Across 19 payments", tone: "brand" },
] as const;

export const SPENDING_SERIES = {
  "1M": [3100, 4200, 2800, 5100, 3900, 4850],
  "3M": [7200, 6100, 8400, 6900, 9600, 8750],
  "6M": [4200, 6100, 3800, 7600, 5900, 8700],
} as const;

export const SPENDING_CATEGORIES = [
  { label: "Consultations", amount: 7250, percent: 38, color: "#2563eb" },
  { label: "Lab tests", amount: 4960, percent: 26, color: "#4f46e5" },
  { label: "Pharmacy", amount: 3810, percent: 20, color: "#0ea5e9" },
  { label: "Insurance", amount: 3050, percent: 16, color: "#93c5fd" },
] as const;

export const WALLET_TRANSACTIONS: WalletTransaction[] = [
  { id: 1, title: "Dr. Meera Kapoor", detail: "Video consultation", date: "Today, 4:32 PM", amount: -900, kind: "payment", status: "Completed" },
  { id: 2, title: "CarePoints reward", detail: "Full Body Health Checkup", date: "Today, 11:18 AM", amount: 450, kind: "reward", status: "Completed" },
  { id: 3, title: "HealthPlus Diagnostics", detail: "Advanced wellness panel", date: "19 Jul, 9:05 AM", amount: -1999, kind: "payment", status: "Completed" },
  { id: 4, title: "Claim reimbursement", detail: "Reference DC-48291", date: "18 Jul, 6:40 PM", amount: 3500, kind: "claim", status: "Pending" },
  { id: 5, title: "Wellness Pharmacy", detail: "Prescription order #8214", date: "17 Jul, 2:16 PM", amount: -1240, kind: "payment", status: "Completed" },
  { id: 6, title: "Wallet top up", detail: "HDFC Bank •••• 2842", date: "15 Jul, 8:00 AM", amount: 5000, kind: "topup", status: "Completed" },
  { id: 7, title: "Appointment refund", detail: "Dr. Arjun Mehta", date: "12 Jul, 10:48 AM", amount: 1200, kind: "refund", status: "Completed" },
];

export const WALLET_REWARDS = [
  { id: 1, title: "Preventive care bonus", detail: "Book an annual health check", points: "+600 pts", icon: "HeartPulse" },
  { id: 2, title: "Stay active", detail: "Complete this week's movement goal", points: "+150 pts", icon: "Activity" },
  { id: 3, title: "Family wellness", detail: "Add a family member to your care circle", points: "+300 pts", icon: "Users" },
] as const;

export const formatWalletAmount = (value: number) =>
  Math.abs(value).toLocaleString("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
