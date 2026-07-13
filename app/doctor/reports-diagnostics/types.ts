export type ReportStatus = "Pending" | "Reviewed" | "Flagged" | "Critical" | "Archived";

export type ReportPriority = "Low" | "Medium" | "High" | "Critical";

export type ReportCategory = "Laboratory" | "Radiology" | "Pathology" | "Cardiology" | "Prescription Attachments" | "Clinical Notes" | "Scans" | "Documents";

export type ReportViewMode = "document" | "split" | "comparison" | "timeline";

export type DiagnosticMarker = {
  label: string;
  value: string;
  unit: string;
  range: string;
  status: "Normal" | "High" | "Low" | "Critical";
  previous: string;
  trend: "up" | "down" | "stable";
};

export type TrendPoint = {
  label: string;
  value: number;
};

export type DiagnosticReport = {
  id: string;
  patientId: string;
  patientName: string;
  age: number;
  gender: string;
  riskLevel: "Low Risk" | "Medium Risk" | "High Risk" | "Critical";
  lastConsultation: string;
  conditions: string[];
  reportType: string;
  category: ReportCategory;
  date: string;
  status: ReportStatus;
  priority: ReportPriority;
  doctorAssigned: string;
  summary: string;
  impression: string;
  keywords: string[];
  markers: DiagnosticMarker[];
  abnormalFindings: string[];
  riskIndicators: string[];
  trendSummary: string;
  recentDiagnoses: string[];
  recommendedFollowUp: string;
  relatedReports: string[];
  currentReportText: string;
  previousReportText: string;
  trendData: {
    glucose: TrendPoint[];
    bloodPressure: TrendPoint[];
    weight: TrendPoint[];
    heartRate: TrendPoint[];
  };
  timeline: DiagnosticTimelineEvent[];
};

export type DiagnosticTimelineEvent = {
  id: string;
  patientId: string;
  date: string;
  type: "Lab Report" | "Scan" | "Test" | "Clinical Finding" | "Treatment";
  title: string;
  summary: string;
  details: string[];
};

export type ReportFilters = {
  status: string;
  priority: string;
  category: string;
  patient: string;
  date: string;
};