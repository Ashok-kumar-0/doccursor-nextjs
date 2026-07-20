import type { Metadata } from "next";
import { LabTestsPage } from "@/components/lab-tests/LabTestsPage";
import '../../public/assets/css/page-style.css';

export const metadata: Metadata = {
  title: "Lab Tests at Home | DocCursor Diagnostics",
  description: "Book trusted diagnostic tests with hygienic home sample collection, quality-audited partner labs and secure digital reports.",
};

export default function Page() {
  return <LabTestsPage />;
}
