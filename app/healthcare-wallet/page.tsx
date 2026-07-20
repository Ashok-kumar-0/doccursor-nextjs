import type { Metadata } from "next";
import { HealthcareWalletPage } from "@/components/healthcare-wallet/HealthcareWalletPage";
import '../../public/assets/css/page-style.css';

export const metadata: Metadata = {
  title: "Healthcare Wallet | DocCursor",
  description: "Manage healthcare payments, insurance benefits, rewards and claims from one secure DocCursor wallet.",
};

export default function Page() {
  return <HealthcareWalletPage />;
}
