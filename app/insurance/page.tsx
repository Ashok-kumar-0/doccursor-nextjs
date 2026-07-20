import { Metadata } from "next";
import { InsurancePage } from "@/components/insurance/InsurancePage";
import '../../public/assets/css/page-style.css';

export const metadata: Metadata = {
    title: "DocCursor Insurance | Cashless Health Insurance Assistance — 10,000+ Hospitals",
    description:
        "Check cashless eligibility with 40+ IRDAI-regulated health insurers including Star Health, Niva Bupa, ICICI Lombard and HDFC ERGO. ₹5L–₹1Cr covers, 98% claim assistance, 24×7 help desk.",
};

export default function Page() {
    return <InsurancePage />;
}
