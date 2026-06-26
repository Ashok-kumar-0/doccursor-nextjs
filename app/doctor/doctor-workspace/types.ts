export type StatusTone = "green" | "amber" | "red" | "blue" | "slate" | "violet";

export type Patient = {
  id: string;
  name: string;
  age: number;
  gender: string;
  bloodGroup: string;
  photoUrl: string;
  lastVisit: string;
  currentStatus: string;
  allergies: string[];
  risks: Array<{ label: string; tone: StatusTone }>;
  contact: string;
};

export type TimelineEvent = {
  id: string;
  date: string;
  type: "Visit" | "Diagnosis" | "Treatment" | "Prescription" | "Report";
  title: string;
  clinician: string;
  summary: string;
  details: string[];
  tone: StatusTone;
};

export type MedicalHistory = {
  chronicConditions: string[];
  surgeries: string[];
  allergies: string[];
  familyHistory: string[];
};

export type Report = {
  id: string;
  name: string;
  type: string;
  date: string;
  status: string;
  summary: string;
  highlights: string[];
};

export type Vital = {
  label: string;
  value: string;
  unit?: string;
  trend: string;
  tone: StatusTone;
};

export type PrescriptionRow = {
  id: string;
  medicine: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions: string;
};

export type FollowUpPlan = {
  date: string;
  tests: string[];
  notes: string;
};