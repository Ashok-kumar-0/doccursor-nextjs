export type LabTestCategory = "Popular" | "Full Body" | "Diabetes" | "Thyroid" | "Heart" | "Vitamins";

export interface LabPackage {
  id: number;
  slug: string;
  name: string;
  shortName: string;
  category: LabTestCategory;
  description: string;
  testsCount: number;
  includes: string[];
  price: number;
  mrp: number;
  reportTime: string;
  fasting: string;
  sample: string;
  popular?: boolean;
  badge?: string;
}

export const LAB_CATEGORIES: LabTestCategory[] = [
  "Popular",
  "Full Body",
  "Diabetes",
  "Thyroid",
  "Heart",
  "Vitamins",
];

export const LAB_PACKAGES: LabPackage[] = [
  {
    id: 1,
    slug: "complete-health-check",
    name: "Complete Health Check — Advanced",
    shortName: "Complete Health",
    category: "Full Body",
    description: "A comprehensive preventive screen covering blood, liver, kidney, heart, thyroid and diabetes markers.",
    testsCount: 82,
    includes: ["Complete Blood Count", "Liver & Kidney Profile", "Lipid & Thyroid Profile", "HbA1c & Urine Routine"],
    price: 1999,
    mrp: 4499,
    reportTime: "Reports in 24 hrs",
    fasting: "10–12 hrs fasting",
    sample: "Blood & urine",
    popular: true,
    badge: "Best value",
  },
  {
    id: 2,
    slug: "diabetes-care-profile",
    name: "Diabetes Care Profile",
    shortName: "Diabetes Care",
    category: "Diabetes",
    description: "Track long-term glucose control and kidney-health indicators with a focused diabetes monitoring panel.",
    testsCount: 12,
    includes: ["HbA1c", "Fasting Blood Sugar", "Kidney Function", "Urine Microalbumin"],
    price: 899,
    mrp: 1799,
    reportTime: "Reports in 12 hrs",
    fasting: "8–10 hrs fasting",
    sample: "Blood & urine",
    popular: true,
    badge: "Doctor recommended",
  },
  {
    id: 3,
    slug: "thyroid-profile-total",
    name: "Thyroid Profile — Total",
    shortName: "Thyroid Profile",
    category: "Thyroid",
    description: "Measure T3, T4 and TSH levels to support routine thyroid screening and medication monitoring.",
    testsCount: 3,
    includes: ["Triiodothyronine (T3)", "Thyroxine (T4)", "Thyroid Stimulating Hormone"],
    price: 499,
    mrp: 900,
    reportTime: "Reports in 8 hrs",
    fasting: "No fasting needed",
    sample: "Blood",
    popular: true,
  },
  {
    id: 4,
    slug: "heart-health-profile",
    name: "Heart Health Profile",
    shortName: "Heart Health",
    category: "Heart",
    description: "Understand key cardiovascular risk markers with advanced cholesterol, inflammation and diabetes screening.",
    testsCount: 18,
    includes: ["Lipid Profile", "hs-CRP", "Apolipoprotein A1 & B", "HbA1c"],
    price: 1299,
    mrp: 2699,
    reportTime: "Reports in 24 hrs",
    fasting: "10–12 hrs fasting",
    sample: "Blood",
    badge: "Advanced markers",
  },
  {
    id: 5,
    slug: "vitamin-wellness-screen",
    name: "Vitamin Wellness Screen",
    shortName: "Vitamin Wellness",
    category: "Vitamins",
    description: "Check the most common nutritional deficiencies linked to fatigue, immunity, bone and nerve health.",
    testsCount: 4,
    includes: ["Vitamin D", "Vitamin B12", "Calcium", "Iron Studies"],
    price: 1099,
    mrp: 2399,
    reportTime: "Reports in 24 hrs",
    fasting: "No fasting needed",
    sample: "Blood",
    popular: true,
  },
  {
    id: 6,
    slug: "essential-health-check",
    name: "Essential Health Check",
    shortName: "Essential Health",
    category: "Full Body",
    description: "A practical annual health baseline with essential blood, sugar, liver, kidney and cholesterol tests.",
    testsCount: 56,
    includes: ["Complete Blood Count", "Blood Sugar", "Liver & Kidney Profile", "Lipid Profile"],
    price: 1299,
    mrp: 2999,
    reportTime: "Reports in 18 hrs",
    fasting: "10–12 hrs fasting",
    sample: "Blood & urine",
  },
];

export const LAB_FAQS = [
  {
    id: 1,
    question: "How does home sample collection work?",
    answer: "Choose a test and time slot, then confirm your address. A trained phlebotomist arrives with a sealed, single-use collection kit, verifies the booking and collects the sample. You receive live status updates and a digitally signed report in your DocCursor account.",
  },
  {
    id: 2,
    question: "Do I need to fast before my blood test?",
    answer: "It depends on the test. Each package clearly shows its fasting requirement. When fasting is required, water is generally allowed, but medicines should only be changed on your doctor’s advice. We send preparation instructions before your appointment.",
  },
  {
    id: 3,
    question: "Are the partner laboratories accredited?",
    answer: "Samples are processed only at quality-audited partner laboratories. Accreditation availability can vary by city and test; the assigned laboratory and its applicable accreditation details are shown before confirmation.",
  },
  {
    id: 4,
    question: "When and where will I receive my reports?",
    answer: "Most routine reports are available within 8–24 hours. You receive an SMS and app notification when they are ready, and can securely view or download the digitally signed report from your DocCursor account.",
  },
];

export const formatINR = (value: number) =>
  value.toLocaleString("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
