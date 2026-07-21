export interface Provider {
  id: number;
  name: string;
  code: string;
  displayName: string;
  type: "Health Specialist" | "General Insurer" | "Govt Scheme";
  logoUrl: string;
  logoAlt: string;
  coverageTier: string;
  onlineConsultCover: string;
  hospitalizationCover: string;
  preAuthRequired: boolean;
  claimsProcessingSpeed: string;
  claimSettlementRatio: number;
  phoneNumber: string;
  networkHospitals: string;
  sumInsuredRange: string;
  popular: boolean;
  description: string;
  coveredServicesCount: number;
  digitalCardSupported: boolean;
  accentColor: string;
}

export interface CoverageService {
  id: number;
  category: string;
  serviceName: string;
  description: string;
  typicalCopay: string;
  coveragePercent: number;
  preAuth: boolean;
  iconName: string;
  benefits: string[];
}

export interface FAQItem {
  id: number;
  category: "Cashless" | "Claims" | "Coverage" | "Plans";
  question: string;
  answer: string;
  featured: boolean;
}

export interface VerificationResult {
  verificationCode: string;
  patientName: string;
  providerName: string;
  providerCode: string;
  memberId: string;
  serviceType: string;
  status: string;
  estimatedCoveragePercent: number;
  estimatedCopay: string;
  deductibleRemaining: string;
  claimsProcessingSpeed: string;
  preAuthRequired: boolean;
  timestamp: string;
}

/**
 * Indian health insurance partners.
 * Claim settlement ratios and network sizes are approximations of
 * latest publicly available insurer disclosures (IRDAI reports).
 */
export const MOCK_PROVIDERS: Provider[] = [
  {
    id: 1,
    name: "Star Health & Allied Insurance",
    code: "starhealth",
    displayName: "Star Health",
    type: "Health Specialist",
    logoUrl: "/assets/img/logos/starhealth.svg",
    logoAlt: "Star Health and Allied Insurance Logo",
    coverageTier: "Premier Cashless Partner",
    onlineConsultCover: "₹0 e-Consult (10 free/yr)",
    hospitalizationCover: "100% Cashless",
    preAuthRequired: true,
    claimsProcessingSpeed: "Pre-auth: 1–4 hrs planned / 60 min emergency",
    claimSettlementRatio: 97.9,
    phoneNumber: "1800 425 2255",
    networkHospitals: "14,000+",
    sumInsuredRange: "₹3L – ₹1Cr",
    popular: true,
    description: "India's largest standalone health insurer with the widest cashless hospital network — ideal for family floater and senior citizen plans.",
    coveredServicesCount: 42,
    digitalCardSupported: true,
    accentColor: "#ED3237",
  },
  {
    id: 2,
    name: "Niva Bupa Health Insurance",
    code: "nivabupa",
    displayName: "Niva Bupa",
    type: "Health Specialist",
    logoUrl: "/assets/img/logos/nivabupa.svg",
    logoAlt: "Niva Bupa Health Insurance Logo",
    coverageTier: "Platinum Network Partner",
    onlineConsultCover: "₹0 e-OPD via app",
    hospitalizationCover: "100% Cashless",
    preAuthRequired: true,
    claimsProcessingSpeed: "Pre-auth within 30 mins (network hospitals)",
    claimSettlementRatio: 96.1,
    phoneNumber: "1860 500 8888",
    networkHospitals: "10,500+",
    sumInsuredRange: "₹5L – ₹3Cr",
    popular: true,
    description: "Premium retail health covers with unlimited tele-consultation, OPD riders and super top-up options up to ₹3 crore.",
    coveredServicesCount: 38,
    digitalCardSupported: true,
    accentColor: "#5A2D82",
  },
  {
    id: 3,
    name: "Care Health Insurance",
    code: "care",
    displayName: "Care Health",
    type: "Health Specialist",
    logoUrl: "/assets/img/logos/carehealth.svg",
    logoAlt: "Care Health Insurance Logo",
    coverageTier: "Cashless Express Network",
    onlineConsultCover: "₹0 e-Consult",
    hospitalizationCover: "100% Cashless",
    preAuthRequired: true,
    claimsProcessingSpeed: "Claim desk turnaround: 2 hrs",
    claimSettlementRatio: 95.2,
    phoneNumber: "1800 102 4488",
    networkHospitals: "21,600+",
    sumInsuredRange: "₹5L – ₹6Cr",
    popular: true,
    description: "Formerly Religare — known for Care Freedom (no pre-policy check-up options), OPD Care riders and city-tier based pricing.",
    coveredServicesCount: 40,
    digitalCardSupported: true,
    accentColor: "#0072BC",
  },
  {
    id: 4,
    name: "Aditya Birla Health Insurance",
    code: "adityabirla",
    displayName: "Aditya Birla",
    type: "Health Specialist",
    logoUrl: "/assets/img/logos/adityabirla.svg",
    logoAlt: "Aditya Birla Health Insurance Logo",
    coverageTier: "HealthReturns™ Smart Network",
    onlineConsultCover: "₹0 teleOPD",
    hospitalizationCover: "100% Cashless",
    preAuthRequired: true,
    claimsProcessingSpeed: "e-Authorization for network cases",
    claimSettlementRatio: 99.0,
    phoneNumber: "1800 270 7000",
    networkHospitals: "11,500+",
    sumInsuredRange: "₹5L – ₹2Cr",
    popular: false,
    description: "Wellness-linked plans with HealthReturns™ rewards, chronic care management and 100% hospital bill coverage options.",
    coveredServicesCount: 36,
    digitalCardSupported: true,
    accentColor: "#B01E33",
  },
  {
    id: 5,
    name: "ICICI Lombard General Insurance",
    code: "icicilombard",
    displayName: "ICICI Lombard",
    type: "General Insurer",
    logoUrl: "/assets/img/logos/icicilombard.svg",
    logoAlt: "ICICI Lombard General Insurance Logo",
    coverageTier: "Complete Health Partner",
    onlineConsultCover: "Unlimited teleOPD*",
    hospitalizationCover: "100% Cashless",
    preAuthRequired: true,
    claimsProcessingSpeed: "Ancillary-free digital claim filing",
    claimSettlementRatio: 97.5,
    phoneNumber: "1800 2666",
    networkHospitals: "10,200+",
    sumInsuredRange: "₹3L – ₹50L",
    popular: true,
    description: "Complete Health Insurance with unlimited tele-consultations, no claim bonus protection and strong employer-group policy servicing.",
    coveredServicesCount: 40,
    digitalCardSupported: true,
    accentColor: "#F15A22",
  },
  {
    id: 6,
    name: "HDFC ERGO General Insurance",
    code: "hdfcergo",
    displayName: "HDFC ERGO",
    type: "General Insurer",
    logoUrl: "/assets/img/logos/hdfcergo.svg",
    logoAlt: "HDFC ERGO General Insurance Logo",
    coverageTier: "Optima Secure Cashless Network",
    onlineConsultCover: "₹0 e-Consult (OPD plans)",
    hospitalizationCover: "100% Cashless",
    preAuthRequired: true,
    claimsProcessingSpeed: "2× automatic sum insured on Optima Secure",
    claimSettlementRatio: 98.6,
    phoneNumber: "022 6234 6234",
    networkHospitals: "13,000+",
    sumInsuredRange: "₹5L – ₹2Cr",
    popular: true,
    description: "Optima Secure, Optima Restore and my:health Medisure ranges with annual health check-ups and no sub-limits on room rent variants.",
    coveredServicesCount: 41,
    digitalCardSupported: true,
    accentColor: "#004C8F",
  },
  {
    id: 7,
    name: "Tata AIG General Insurance",
    code: "tataaig",
    displayName: "Tata AIG",
    type: "General Insurer",
    logoUrl: "/assets/img/logos/tataaig.svg",
    logoAlt: "Tata AIG General Insurance Logo",
    coverageTier: "MediCare Trusted Network",
    onlineConsultCover: "teleOPD on select plans",
    hospitalizationCover: "100% Cashless",
    preAuthRequired: true,
    claimsProcessingSpeed: "Standard TPA coordination",
    claimSettlementRatio: 96.4,
    phoneNumber: "1800 266 7780",
    networkHospitals: "10,000+",
    sumInsuredRange: "₹3L – ₹2Cr",
    popular: false,
    description: "Tata brand trust with MediCare family floaters, global cover extensions and consumables cover add-ons.",
    coveredServicesCount: 39,
    digitalCardSupported: true,
    accentColor: "#375E97",
  },
  {
    id: 8,
    name: "Bajaj Allianz General Insurance",
    code: "bajajallianz",
    displayName: "Bajaj Allianz",
    type: "General Insurer",
    logoUrl: "/assets/img/logos/bajajallianz.svg",
    logoAlt: "Bajaj Allianz General Insurance Logo",
    coverageTier: "Health Guard Network",
    onlineConsultCover: "₹0 e-consult quota",
    hospitalizationCover: "100% Cashless",
    preAuthRequired: true,
    claimsProcessingSpeed: "App-based claim intimation & tracking",
    claimSettlementRatio: 96.6,
    phoneNumber: "1800 209 5858",
    networkHospitals: "10,500+",
    sumInsuredRange: "₹3L – ₹1Cr",
    popular: false,
    description: "Health Guard and Health Care Supreme plans with maternity add-ons, bariatric cover and cumulative super bonus.",
    coveredServicesCount: 38,
    digitalCardSupported: true,
    accentColor: "#122A52",
  },
  {
    id: 9,
    name: "SBI General Insurance",
    code: "sbigeneral",
    displayName: "SBI General",
    type: "General Insurer",
    logoUrl: "/assets/img/logos/sbigeneral.svg",
    logoAlt: "SBI General Insurance Logo",
    coverageTier: "Arogya Premier Network",
    onlineConsultCover: "teleOPD support",
    hospitalizationCover: "100% Cashless",
    preAuthRequired: true,
    claimsProcessingSpeed: "Branch + digital claim assistance",
    claimSettlementRatio: 95.0,
    phoneNumber: "1800 102 1111",
    networkHospitals: "6,000+",
    sumInsuredRange: "₹1L – ₹50L",
    popular: false,
    description: "Backed by India's largest public-sector bank — Arogya Premier and Arogya Plus plans with affordable entry-level covers from ₹1 lakh.",
    coveredServicesCount: 33,
    digitalCardSupported: true,
    accentColor: "#1C3D8E",
  },
  {
    id: 10,
    name: "Reliance General Insurance",
    code: "reliance",
    displayName: "Reliance General",
    type: "General Insurer",
    logoUrl: "/assets/img/logos/reliance.svg",
    logoAlt: "Reliance General Insurance Logo",
    coverageTier: "HealthGain Network",
    onlineConsultCover: "₹0 doctor-on-call",
    hospitalizationCover: "100% Cashless",
    preAuthRequired: true,
    claimsProcessingSpeed: "Digital claim intimation via app",
    claimSettlementRatio: 98.6,
    phoneNumber: "1800 3009",
    networkHospitals: "9,000+",
    sumInsuredRange: "₹5L – ₹1.3Cr",
    popular: false,
    description: "HealthGain and Health Infinity plans with no room-rent capping variants, AYUSH day-care cover and reload benefits.",
    coveredServicesCount: 37,
    digitalCardSupported: true,
    accentColor: "#D51F26",
  },
  {
    id: 11,
    name: "Ayushman Bharat — PM-JAY",
    code: "pmjay",
    displayName: "Ayushman Bharat",
    type: "Govt Scheme",
    logoUrl: "/assets/img/logos/pmjay.svg",
    logoAlt: "Ayushman Bharat PM-JAY Government Scheme Logo",
    coverageTier: "National Health Protection Scheme",
    onlineConsultCover: "Free e-Sanjeevani OPD",
    hospitalizationCover: "₹5L/family/yr Cashless",
    preAuthRequired: true,
    claimsProcessingSpeed: "e-Card verified at empanelled hospitals",
    claimSettlementRatio: 100,
    phoneNumber: "14555",
    networkHospitals: "29,000+ empanelled",
    sumInsuredRange: "₹5L per family / year",
    popular: true,
    description: "Government of India flagship scheme providing ₹5 lakh per family per year for secondary and tertiary care hospitalization — fully cashless at public and empanelled private hospitals.",
    coveredServicesCount: 50,
    digitalCardSupported: true,
    accentColor: "#FF9933",
  },
];

export const MOCK_COVERAGE_SERVICES: CoverageService[] = [
  {
    id: 1,
    category: "Cashless Hospitalization",
    serviceName: "Planned & Emergency Admissions",
    description: "Get admitted at any of our 10,000+ network hospitals without paying upfront — the insurer settles the approved bill directly.",
    typicalCopay: "₹0 + non-medical items",
    coveragePercent: 97,
    preAuth: true,
    iconName: "Hospital",
    benefits: [
      "Room rent covered as per plan (single AC room on most plans)",
      "No advance payment at discharge on approved claims",
      "ICU, surgery & consumables billed directly to insurer",
      "Room-rent cap and proportionate deduction flagged upfront",
    ],
  },
  {
    id: 2,
    category: "Day Care Procedures",
    serviceName: "Same-Day Discharge Treatments",
    description: "540+ listed day care procedures like cataract, dialysis, chemotherapy and appendix — covered without a 24-hour stay.",
    typicalCopay: "₹0 – ₹1,000",
    coveragePercent: 98,
    preAuth: true,
    iconName: "Clock",
    benefits: [
      "Cataract packages including premium IOL lenses",
      "Chemotherapy, radiation & dialysis session billing",
      "Same-day admission to discharge in under 8 hours",
      "Cashless pre-auth usually approved within 60 minutes",
    ],
  },
  {
    id: 3,
    category: "OPD & e-Consult",
    serviceName: "OPD Visits, Lab Tests & Teleconsultation",
    description: "Online doctor consultations, OPD visits, diagnostics and pharmacy benefits under OPD riders and modern retail covers.",
    typicalCopay: "₹0 – ₹299",
    coveragePercent: 75,
    preAuth: false,
    iconName: "Video",
    benefits: [
      "Free e-consult quotas bundled with most new-age plans",
      "Up to 40% off on lab tests at partner diagnostics chains",
      "Pharmacy discounts with doorstep medicine delivery",
      "OPD claim wallets on select insurer plans",
    ],
  },
  {
    id: 4,
    category: "Maternity & Newborn",
    serviceName: "Delivery Expenses & Newborn Cover",
    description: "Normal and C-section delivery packages with newborn covered from day one — after the plan's waiting period.",
    typicalCopay: "₹5,000 – ₹25,000",
    coveragePercent: 85,
    preAuth: true,
    iconName: "Heart",
    benefits: [
      "Maternity packages typically ₹50,000 – ₹1,00,000 sub-limit",
      "Newborn baby covered from day 1 including NICU",
      "First-year vaccinations included on most plans",
      "Waiting-period status checked for you before planning",
    ],
  },
  {
    id: 5,
    category: "AYUSH Treatment",
    serviceName: "Ayurveda, Yoga, Unani, Siddha & Homoeopathy",
    description: "Inpatient AYUSH treatment at government or accredited AYUSH hospitals, covered as per IRDAI mandate on modern plans.",
    typicalCopay: "₹0 – ₹5,000",
    coveragePercent: 90,
    preAuth: true,
    iconName: "Leaf",
    benefits: [
      "Covered AYUSH hospital network across India",
      "Panchakarma and rehabilitative therapy programs",
      "IRDAI-mandated inpatient AYUSH benefit up to sum insured",
      "Preventive wellness packages on select insurer plans",
    ],
  },
  {
    id: 6,
    category: "Pre & Post Hospitalization",
    serviceName: "Expenses Before & After Admission",
    description: "Consultations, scans and medicines 30–60 days before admission and 60–180 days after discharge are claimable with the same claim.",
    typicalCopay: "₹0 (filed with main claim)",
    coveragePercent: 95,
    preAuth: false,
    iconName: "ClipboardList",
    benefits: [
      "Pre-hospitalization tests and consultations bundled",
      "Post-discharge medicines and follow-up visits claimable",
      "Our desk prepares the complete reimbursement docket",
      "24×7 helpline for document checklist and status",
    ],
  },
];

export const MOCK_FAQS: FAQItem[] = [
  {
    id: 1,
    category: "Cashless",
    question: "What is cashless hospitalization and how does it work with DocCursor?",
    answer: "At our 10,000+ network hospitals, you simply show your health card or policy number. The hospital raises a cashless pre-authorization request with your insurer or TPA, and once approved, you get treated without paying for covered expenses. DocCursor's insurance desk coordinates the entire approval and keeps you updated on call, SMS and WhatsApp.",
    featured: true,
  },
  {
    id: 2,
    category: "Claims",
    question: "Will I have to pay anything out of my own pocket at a network hospital?",
    answer: "Covered medical expenses are settled directly by the insurer. Small non-medical charges — such as registration fees, consumables on the IRDAI exclusion list, or attendant charges — may be billed to you. If your room-rent exceeds your plan's cap, proportionate deductions can apply. The good news: our desk flags all of this to you upfront, before admission.",
    featured: true,
  },
  {
    id: 3,
    category: "Coverage",
    question: "What is the waiting period for pre-existing diseases (PED)?",
    answer: "Most Indian health policies have an initial 30-day waiting period, and 24–48 months for pre-existing diseases as per IRDAI guidelines. Accidental hospitalization is covered from day one. Share your policy number on the DocCursor help desk and we'll tell you exactly which waiting periods you've already completed.",
    featured: true,
  },
  {
    id: 4,
    category: "Claims",
    question: "What happens if I get treated at a non-network hospital?",
    answer: "You pay the hospital first and then file a reimbursement claim. Keep the discharge summary, itemized bills, prescriptions, reports and consulting doctor notes. Submit everything within 30 days of discharge — DocCursor prepares the complete claim file, follows up with the TPA, and typical settlement takes 15–30 working days.",
    featured: false,
  },
  {
    id: 5,
    category: "Coverage",
    question: "Are OPD visits, diagnostic tests or e-consultations covered?",
    answer: "Many modern retail plans include OPD riders, free tele-consultation quotas and diagnostic discounts. Star Health, ICICI Lombard, Niva Bupa and Care Health all offer plans with OPD or teleOPD benefits. On DocCursor, we surface your plan-level OPD benefits — including pharmacy and lab discounts — before every consult.",
    featured: false,
  },
  {
    id: 6,
    category: "Plans",
    question: "What is a family floater plan, and who should choose it?",
    answer: "A family floater shares one sum insured (₹5 lakh – ₹1 crore) across your whole family — usually more affordable than individual plans for young families. Senior citizens benefit from separate plans so their premiums don't inflate the floater. Our insurance desk compares floater vs individual covers for free before you book.",
    featured: false,
  },
];

export const CLAIM_STEPS = [
  {
    stepNumber: "01",
    title: "Share Policy & Health Card",
    duration: "Under 60 seconds",
    description: "Enter your policy number or show your health card at the DocCursor desk or app. We instantly fetch your eligibility, room-rent cap and remaining sum insured.",
    icon: "ShieldCheck",
    badge: "Instant Eligibility",
    detail: "eKYC + Policy Lookup",
  },
  {
    stepNumber: "02",
    title: "Cashless Pre-Auth with TPA",
    duration: "15–30 minutes (priority for emergencies)",
    description: "The hospital raises the cashless request with standard claim forms and clinical notes. Our team liaises directly with your insurer or TPA to speed up approval.",
    icon: "FileText",
    badge: "Direct TPA Liaison",
    detail: "Claim Forms Filed For You",
  },
  {
    stepNumber: "03",
    title: "Approval & Cashless Treatment",
    duration: "1–4 hrs planned / ~60 min emergency",
    description: "The insurer approves the cashless amount and shares an authorization letter. You get admitted and treated without any advance payment for covered services.",
    icon: "Send",
    badge: "60-min Emergency SLA",
    detail: "Upfront Authorization Letter",
  },
  {
    stepNumber: "04",
    title: "Direct Settlement at Discharge",
    duration: "At discharge",
    description: "The insurer settles the approved hospital bill directly. Only non-medical exclusions, if any, are billed to you — itemized clearly, with no surprises.",
    icon: "CheckCircle2",
    badge: "Zero Advance",
    detail: "Final Bill Reconciliation",
  },
];

/**
 * Mock verification endpoint. Returns a simulated cashless
 * eligibility result. In production, replace with a real
 * insurer / TPA gateway integration.
 */
export function runMockVerification(params: {
  patientName: string;
  providerCode: string;
  memberId: string;
  serviceType: string;
}): Promise<VerificationResult> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const provider = MOCK_PROVIDERS.find((p) => p.code === params.providerCode);
      const service = params.serviceType || "Online Doctor Consultation";

      let estimatedCoveragePercent = 90;
      let estimatedCopay = "As per plan sub-limits";
      let preAuthRequired = provider?.preAuthRequired ?? true;
      let status = "Cashless Pre-Auth Eligible";

      if (service.includes("Online")) {
        estimatedCoveragePercent = 100;
        estimatedCopay = "₹0 (Free e-Consult)";
        preAuthRequired = false;
      } else if (service.includes("Day Care")) {
        estimatedCoveragePercent = 98;
        estimatedCopay = "₹0 – ₹1,000";
        preAuthRequired = true;
      } else if (service.includes("Maternity")) {
        estimatedCoveragePercent = 85;
        estimatedCopay = "₹5,000 – ₹25,000 (after sub-limit)";
        preAuthRequired = true;
      } else if (service.includes("OPD")) {
        estimatedCoveragePercent = 60;
        estimatedCopay = "As per OPD rider / discounts";
        preAuthRequired = false;
      } else if (service.includes("Hospitalization")) {
        estimatedCoveragePercent = 97;
        estimatedCopay = "₹0 + non-medical items";
        preAuthRequired = true;
      }

      resolve({
        verificationCode: `DC-CRD-${Math.floor(100000 + Math.random() * 900000)}`,
        patientName: params.patientName,
        providerName: provider?.name || "Partner Insurer",
        providerCode: params.providerCode,
        memberId: params.memberId,
        serviceType: service,
        status,
        estimatedCoveragePercent,
        estimatedCopay,
        deductibleRemaining: "Room Rent: Single AC Room Covered • SI Balance: ₹7.8L",
        claimsProcessingSpeed: provider?.claimsProcessingSpeed || "Standard TPA coordination",
        preAuthRequired,
        timestamp: new Date().toISOString(),
      });
    }, 900); // Simulate gateway latency
  });
}
