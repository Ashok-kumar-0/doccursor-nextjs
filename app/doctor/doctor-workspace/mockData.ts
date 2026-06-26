import type {
  FollowUpPlan,
  MedicalHistory,
  Patient,
  PrescriptionRow,
  Report,
  TimelineEvent,
  Vital,
} from "./types";

export const patient: Patient = {
  id: "PT-20481",
  name: "Maya Srinivasan",
  age: 54,
  gender: "Female",
  bloodGroup: "B+",
  photoUrl:
    "https://images.pexels.com/photos/17888424/pexels-photo-17888424.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  lastVisit: "12 Jan 2026",
  currentStatus: "In consultation",
  allergies: ["Penicillin", "Sulfa"],
  risks: [
    { label: "A1C elevated", tone: "amber" },
    { label: "Hypertension", tone: "red" },
  ],
  contact: "+1 (415) 012-8841",
};

export const timelineEvents: TimelineEvent[] = [
  {
    id: "visit-01",
    date: "Today, 10:24 AM",
    type: "Visit",
    title: "Follow-up for glycemic control",
    clinician: "Dr. A. Morrison",
    summary: "Reports fatigue, intermittent headaches, and elevated home BP readings.",
    details: ["Home BP range 146/92 to 154/96", "Fasting glucose 158 mg/dL", "Medication adherence: partial"],
    tone: "blue",
  },
  {
    id: "report-01",
    date: "08 Jan 2026",
    type: "Report",
    title: "Lab panel reviewed",
    clinician: "City Lab Network",
    summary: "A1C increased from 7.4 to 8.1 with LDL above target.",
    details: ["HbA1c 8.1%", "LDL 142 mg/dL", "eGFR 83 mL/min"],
    tone: "amber",
  },
  {
    id: "rx-01",
    date: "12 Nov 2025",
    type: "Prescription",
    title: "Metformin adjusted",
    clinician: "Dr. A. Morrison",
    summary: "Metformin XR moved to evening dose due to GI tolerance issues.",
    details: ["Metformin XR 500 mg nightly", "Losartan 50 mg morning", "Lifestyle counseling provided"],
    tone: "green",
  },
  {
    id: "dx-01",
    date: "04 Aug 2025",
    type: "Diagnosis",
    title: "Type 2 diabetes mellitus",
    clinician: "Dr. K. Liao",
    summary: "Diagnosis confirmed after repeat fasting glucose and A1C results.",
    details: ["Initial A1C 7.8%", "No neuropathy symptoms", "Dietitian referral completed"],
    tone: "violet",
  },
];

export const medicalHistory: MedicalHistory = {
  chronicConditions: ["Type 2 Diabetes", "Stage 1 Hypertension", "Hyperlipidemia"],
  surgeries: [],
  allergies: ["Penicillin - rash", "Sulfa drugs - nausea"],
  familyHistory: ["Father: coronary artery disease", "Mother: type 2 diabetes"],
};

export const reports: Report[] = [
  {
    id: "rep-1",
    name: "Comprehensive metabolic panel",
    type: "Lab",
    date: "08 Jan 2026",
    status: "Reviewed",
    summary: "Renal and liver function stable. Glucose remains above target.",
    highlights: ["Glucose 168 mg/dL", "Creatinine 0.82 mg/dL", "ALT 32 U/L"],
  },
  {
    id: "rep-2",
    name: "Lipid profile",
    type: "Lab",
    date: "08 Jan 2026",
    status: "Needs action",
    summary: "LDL has increased despite lifestyle changes.",
    highlights: ["LDL 142 mg/dL", "HDL 46 mg/dL", "Triglycerides 184 mg/dL"],
  },
];

export const vitals: Vital[] = [
  { label: "BP", value: "148/94", unit: "mmHg", trend: "+8", tone: "red" },
  { label: "Heart Rate", value: "82", unit: "bpm", trend: "stable", tone: "green" },
  { label: "Oxygen", value: "98", unit: "%", trend: "stable", tone: "green" },
  { label: "Weight", value: "78.4", unit: "kg", trend: "+1.2", tone: "amber" },
  { label: "Temperature", value: "98.7", unit: "F", trend: "normal", tone: "green" },
];

export const initialPrescriptions: PrescriptionRow[] = [
  {
    id: "rx-row-1",
    medicine: "Metformin XR",
    dosage: "750 mg",
    frequency: "Once nightly",
    duration: "90 days",
    instructions: "Take with dinner. Review GI tolerance in 2 weeks.",
  },
  {
    id: "rx-row-2",
    medicine: "Losartan",
    dosage: "50 mg",
    frequency: "Once daily",
    duration: "90 days",
    instructions: "Take every morning. Monitor home BP twice weekly.",
  },
];

export const medicationOptions = [
  "Metformin XR",
  "Losartan",
  "Atorvastatin",
  "Amlodipine",
  "Cetirizine",
  "Paracetamol",
  "Vitamin D3",
  "Empagliflozin",
];

export const prescriptionTemplates = [
  {
    label: "Diabetes follow-up",
    rows: [
      {
        medicine: "Metformin XR",
        dosage: "750 mg",
        frequency: "Once nightly",
        duration: "90 days",
        instructions: "Take with dinner. Stop and call clinic for severe GI symptoms.",
      },
      {
        medicine: "Empagliflozin",
        dosage: "10 mg",
        frequency: "Once daily",
        duration: "30 days",
        instructions: "Start after renal function confirmation. Hydration counseling given.",
      },
    ],
  },
  {
    label: "BP adjustment",
    rows: [
      {
        medicine: "Losartan",
        dosage: "50 mg",
        frequency: "Once daily",
        duration: "90 days",
        instructions: "Continue morning dose. Escalation only after 2-week home BP log.",
      },
    ],
  },
];

export const initialFollowUpPlan: FollowUpPlan = {
  date: "2026-02-12",
  tests: ["HbA1c", "Lipid panel", "Urine microalbumin"],
  notes: "Send home BP log through patient portal in 2 weeks. Follow up in 4 weeks with labs completed before visit.",
};

export const diagnosisSuggestions = ["Type 2 Diabetes", "Hypertension", "Hyperlipidemia", "Viral Fever", "Migraine", "Gastritis"];