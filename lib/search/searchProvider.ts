import type { SearchResult, SearchSection, SearchEntityType } from "@/types/search";

// Comprehensive mock search database — future: replace with API integration
const mockData: Record<string, { results: SearchResult[]; label: string; icon: string }> = {
  doctors: {
    label: "Doctors",
    icon: "👨‍⚕️",
    results: [
      { id: "doc-001", type: "doctor", title: "Dr. Sarah Chen", subtitle: "Internal Medicine · Primary Care", description: "Board-certified, 12 years experience", url: "/patient/doctors/doc-001", icon: "👨‍⚕️", timestamp: "Available", metadata: { rating: 4.9, specialty: "Internal Medicine" } },
      { id: "doc-002", type: "doctor", title: "Dr. Michael Park", subtitle: "Cardiology · Heart & Vascular", description: "Interventional cardiologist, 15 years", url: "/patient/doctors/doc-002", icon: "👨‍⚕️", timestamp: "Available", metadata: { rating: 4.8, specialty: "Cardiology" } },
      { id: "doc-003", type: "doctor", title: "Dr. Anna Rivera", subtitle: "Physical Therapy · Rehab Center", description: "Sports medicine specialist, 8 years", url: "/patient/doctors/doc-003", icon: "👩‍⚕️", timestamp: "Available", metadata: { rating: 4.7, specialty: "Physical Therapy" } },
      { id: "doc-004", type: "doctor", title: "Dr. Emily Torres", subtitle: "Nutrition · Wellness Center", description: "Clinical nutrition, 6 years", url: "/patient/doctors/doc-004", icon: "👩‍⚕️", timestamp: "Fri only", metadata: { rating: 4.6, specialty: "Nutrition" } },
      { id: "doc-005", type: "doctor", title: "Dr. Lisa Wong", subtitle: "Radiology · Imaging Center", description: "Diagnostic radiology, 10 years", url: "/patient/doctors/doc-005", icon: "👩‍⚕️", timestamp: "Available", metadata: { rating: 4.5, specialty: "Radiology" } },
      { id: "doc-006", type: "doctor", title: "Dr. James Carter", subtitle: "Endocrinology · Diabetes Center", description: "Endocrine disorders, 14 years", url: "/patient/doctors/doc-006", icon: "👨‍⚕️", timestamp: "Available", metadata: { rating: 4.9, specialty: "Endocrinology" } },
    ],
  },
  appointments: {
    label: "Appointments",
    icon: "📅",
    results: [
      { id: "apt-001", type: "appointment", title: "Annual Physical Exam", subtitle: "Dr. Sarah Chen · Tomorrow", description: "Internal Medicine · City Medical Center", url: "/patient/appointments/apt-001", icon: "📅", timestamp: "Tomorrow", metadata: { status: "confirmed", type: "Physical" } },
      { id: "apt-002", type: "appointment", title: "Cardiology Follow-up", subtitle: "Dr. Michael Park · Jun 24", description: "Hypertension management review", url: "/patient/appointments/apt-002", icon: "📅", timestamp: "Jun 24", metadata: { status: "confirmed", type: "Follow-up" } },
      { id: "apt-003", type: "appointment", title: "Physical Therapy Session 6", subtitle: "Dr. Anna Rivera · Jul 8", description: "Knee rehabilitation milestone", url: "/patient/appointments/apt-003", icon: "📅", timestamp: "Jul 8", metadata: { status: "confirmed", type: "PT Session" } },
      { id: "apt-004", type: "appointment", title: "Nutrition Consultation", subtitle: "Dr. Emily Torres · Jul 15", description: "Initial dietary assessment", url: "/patient/appointments/apt-004", icon: "📅", timestamp: "Jul 15", metadata: { status: "confirmed", type: "Consultation" } },
    ],
  },
  reports: {
    label: "Reports",
    icon: "🔬",
    results: [
      { id: "rpt-001", type: "report", title: "Complete Blood Count", subtitle: "Lab Results · Jun 2, 2025", description: "All values within normal range", url: "/patient/reports/rpt-001", icon: "🩸", timestamp: "Reviewed", metadata: { status: "reviewed", category: "Blood Test" } },
      { id: "rpt-002", type: "report", title: "Lipid Panel", subtitle: "Lab Results · May 28, 2025", description: "Cholesterol: 185 mg/dL", url: "/patient/reports/rpt-002", icon: "🩸", timestamp: "Ready", metadata: { status: "ready", category: "Blood Test" } },
      { id: "rpt-003", type: "report", title: "Chest X-Ray", subtitle: "Radiology · May 15, 2025", description: "No acute cardiopulmonary abnormality", url: "/patient/reports/rpt-003", icon: "🩻", timestamp: "Ready", metadata: { status: "ready", category: "Radiology" } },
      { id: "rpt-004", type: "report", title: "Comprehensive Metabolic Panel", subtitle: "Lab Results · May 10, 2025", description: "Results pending review", url: "/patient/reports/rpt-004", icon: "🩸", timestamp: "Pending", metadata: { status: "pending", category: "Blood Test" } },
      { id: "rpt-005", type: "report", title: "HbA1c", subtitle: "Lab Results · Apr 22, 2025", description: "7.2% — Above target range", url: "/patient/reports/rpt-005", icon: "🩸", timestamp: "Reviewed", metadata: { status: "reviewed", category: "Blood Test" } },
      { id: "rpt-006", type: "report", title: "24-Hour Holter Monitor", subtitle: "ECG · Apr 16, 2025", description: "Cardiac monitoring results", url: "/patient/reports/rpt-006", icon: "📈", timestamp: "Reviewed", metadata: { status: "reviewed", category: "ECG" } },
    ],
  },
  records: {
    label: "Medical Records",
    icon: "📁",
    results: [
      { id: "rec-001", type: "record", title: "Annual Physical Exam Notes", subtitle: "Consultation · Jun 13, 2025", description: "Dr. Sarah Chen", url: "/patient/records/rec-001", icon: "📋", timestamp: "Jun 13", metadata: { category: "Consultation" } },
      { id: "rec-002", type: "record", title: "Cardiology Consultation Summary", subtitle: "Consultation · May 20, 2025", description: "Dr. Michael Park", url: "/patient/records/rec-005", icon: "📋", timestamp: "May 20", metadata: { category: "Consultation" } },
      { id: "rec-003", type: "record", title: "Hypertension Diagnosis Summary", subtitle: "Consultation · Apr 3, 2025", description: "Dr. Michael Park", url: "/patient/records/rec-014", icon: "📋", timestamp: "Apr 3", metadata: { category: "Consultation" } },
      { id: "rec-004", type: "record", title: "Outpatient Admission Summary", subtitle: "Discharge · Apr 15, 2025", description: "City General Hospital", url: "/patient/records/rec-012", icon: "🏥", timestamp: "Apr 15", metadata: { category: "Discharge" } },
      { id: "rec-005", type: "record", title: "Diabetes Care Plan", subtitle: "Care Plan · Mar 28, 2025", description: "Dr. Sarah Chen", url: "/patient/records/rec-015", icon: "📋", timestamp: "Mar 28", metadata: { category: "Care Plan" } },
    ],
  },
  prescriptions: {
    label: "Prescriptions",
    icon: "💊",
    results: [
      { id: "rx-001", type: "prescription", title: "Metformin 500mg", subtitle: "Type 2 Diabetes · Twice daily", description: "Dr. Sarah Chen · Issued May 8, 2025", url: "/patient/prescriptions/rx-001", icon: "💊", timestamp: "Active", metadata: { status: "active", doctor: "Dr. Sarah Chen" } },
      { id: "rx-002", type: "prescription", title: "Atorvastatin 20mg", subtitle: "Cholesterol · Once daily", description: "Dr. Michael Park · Issued Apr 10, 2025", url: "/patient/prescriptions/rx-002", icon: "💊", timestamp: "Active", metadata: { status: "active", doctor: "Dr. Michael Park" } },
      { id: "rx-003", type: "prescription", title: "Lisinopril 10mg", subtitle: "Hypertension · Once daily", description: "Dr. Michael Park · Issued Apr 3, 2025", url: "/patient/prescriptions/rx-003", icon: "💊", timestamp: "Active", metadata: { status: "active", doctor: "Dr. Michael Park" } },
      { id: "rx-004", type: "prescription", title: "Vitamin D 2000 IU", subtitle: "Supplement · Once daily", description: "Dr. Sarah Chen · Issued Jan 10, 2025", url: "/patient/prescriptions/rx-006", icon: "💊", timestamp: "Expired", metadata: { status: "expired", doctor: "Dr. Sarah Chen" } },
    ],
  },
  treatments: {
    label: "Treatments",
    icon: "⊚",
    results: [
      { id: "trt-001", type: "treatment", title: "Diabetes Management", subtitle: "Dr. Sarah Chen · 75% progress", description: "Medication optimization stage", url: "/patient/treatments/trt-001", icon: "🩸", timestamp: "Active", metadata: { progress: 75, stage: "Medication Optimization" } },
      { id: "trt-002", type: "treatment", title: "Cardiac Rehabilitation", subtitle: "Dr. Michael Park · 45% progress", description: "Monitoring phase", url: "/patient/treatments/trt-002", icon: "❤️", timestamp: "Active", metadata: { progress: 45, stage: "Monitoring Phase" } },
      { id: "trt-003", type: "treatment", title: "Knee Physiotherapy", subtitle: "Dr. Anna Rivera · 30% progress", description: "Strength building phase", url: "/patient/treatments/trt-003", icon: "🦵", timestamp: "Active", metadata: { progress: 30, stage: "Strength Building" } },
      { id: "trt-004", type: "treatment", title: "Nutrition Counseling", subtitle: "Dr. Emily Torres · Scheduled", description: "Initial assessment", url: "/patient/treatments/trt-004", icon: "🥗", timestamp: "Scheduled", metadata: { progress: 0, stage: "Initial Assessment" } },
    ],
  },
  messages: {
    label: "Messages",
    icon: "💬",
    results: [
      { id: "msg-001", type: "message", title: "Dr. Sarah Chen", subtitle: "Your lab results look great...", description: "Let's discuss at your next appointment", url: "/patient/messages/doc-001", icon: "💬", timestamp: "2h ago", metadata: { unread: true, doctor: "Dr. Sarah Chen" } },
      { id: "msg-002", type: "message", title: "Dr. Michael Park", subtitle: "Reminder: Complete Holter monitor...", description: "24-hour recording needed", url: "/patient/messages/doc-002", icon: "💬", timestamp: "1d ago", metadata: { unread: false, doctor: "Dr. Michael Park" } },
      { id: "msg-003", type: "message", title: "Dr. Anna Rivera", subtitle: "Great progress on knee mobility!", description: "Let's increase to 3 sets", url: "/patient/messages/doc-003", icon: "💬", timestamp: "2d ago", metadata: { unread: false, doctor: "Dr. Anna Rivera" } },
    ],
  },
  family: {
    label: "Family Members",
    icon: "👨‍👩‍👧‍👧",
    results: [
      { id: "fam-001", type: "family", title: "John Doe", subtitle: "Father · 62 yrs · Blood Group O+", description: "Hypertension, Diabetes Type 2", url: "/patient/family/fam-001", icon: "👨‍👩‍👧", timestamp: "", metadata: { relationship: "Father", age: 62 } },
      { id: "fam-002", type: "family", title: "Mary Doe", subtitle: "Mother · 58 yrs · Blood Group A+", description: "No chronic conditions", url: "/patient/family/fam-002", icon: "👨‍👩‍👧", timestamp: "", metadata: { relationship: "Mother", age: 58 } },
      { id: "fam-003", type: "family", title: "Emma Doe", subtitle: "Daughter · 8 yrs · Blood Group B+", description: "Mild asthma, well controlled", url: "/patient/family/fam-003", icon: "👨‍👩‍👧", timestamp: "", metadata: { relationship: "Daughter", age: 8 } },
      { id: "fam-004", type: "family", title: "Noah Doe", subtitle: "Son · 5 yrs · Blood Group AB+", description: "Healthy, no medical conditions", url: "/patient/family/fam-004", icon: "👨‍👩‍👧", timestamp: "", metadata: { relationship: "Son", age: 5 } },
    ],
  },
  billing: {
    label: "Billing",
    icon: "💳",
    results: [
      { id: "bill-001", type: "billing", title: "Annual Physical Exam", subtitle: "Consultation · $150.00", description: "Paid on Jun 13, 2025", url: "/patient/billing", icon: "💳", timestamp: "Paid", metadata: { status: "paid", amount: "$150.00" } },
      { id: "bill-002", type: "billing", title: "CBC Lab Test", subtitle: "Diagnostics · $85.00", description: "Paid on Jun 2, 2025", url: "/patient/billing", icon: "💳", timestamp: "Paid", metadata: { status: "paid", amount: "$85.00" } },
      { id: "bill-003", type: "billing", title: "PT Session Balance", subtitle: "Treatment · $225.00", description: "Overdue — payment required", url: "/patient/billing", icon: "💳", timestamp: "Overdue", metadata: { status: "overdue", amount: "$225.00" } },
    ],
  },
};

export function searchAll(query: string): Promise<SearchSection[]> {
  const lower = query.toLowerCase().trim();

  return new Promise((resolve) => {
    setTimeout(() => {
      if (lower.length < 2) {
        resolve([]);
        return;
      }

      const sections: SearchSection[] = [];

      for (const [key, group] of Object.entries(mockData)) {
        const matched = group.results.filter((result) => {
          const searchableFields = [
            result.title,
            result.subtitle,
            result.description || "",
            (result.metadata as Record<string, unknown>)?.doctor as string || "",
            (result.metadata as Record<string, unknown>)?.specialty as string || "",
            (result.metadata as Record<string, unknown>)?.category as string || "",
          ];
          return searchableFields.some((field) => field.toLowerCase().includes(lower));
        });

        if (matched.length > 0) {
          sections.push({
            id: key,
            label: group.label,
            results: matched,
          });
        }
      }

      resolve(sections);
    }, 150); // Simulated network latency
  });
}

export function getEntityIcon(type: SearchEntityType): string {
  const icons: Record<string, string> = {
    doctor: "👨‍⚕️",
    appointment: "📅",
    report: "🔬",
    record: "📁",
    prescription: "💊",
    treatment: "⊚",
    message: "💬",
    family: "👨‍👩‍👧",
    medication: "💊",
    billing: "💳",
    insurance: "🛡️",
    goal: "🎯",
    wellness: "🌿",
  };
  return icons[type] || "📄";
}

export function getCategoryCounts(): { label: string; count: number; icon: string }[] {
  return Object.entries(mockData).map(([key, group]) => ({
    label: group.label,
    count: group.results.length,
    icon: group.icon,
  }));
}

const quickAccessItems = [
  { label: "Dashboard", icon: "◉", url: "/patient/dashboard", description: "Your health overview" },
  { label: "Care Journey", icon: "⊛", url: "/patient/journey", description: "Your care story" },
  { label: "Appointments", icon: "📅", url: "/patient/appointments", description: "Upcoming visits" },
  { label: "My Doctors", icon: "👨‍⚕️", url: "/patient/doctors", description: "Your care team" },
  { label: "Messages", icon: "💬", url: "/patient/messages", description: "Doctor communications" },
  { label: "Reports", icon: "📊", url: "/patient/reports", description: "Lab & diagnostics" },
  { label: "Medical Records", icon: "📁", url: "/patient/records", description: "Health documents" },
  { label: "Prescriptions", icon: "💊", url: "/patient/prescriptions", description: "Your medications" },
  { label: "Treatments", icon: "⊚", url: "/patient/treatments", description: "Care programs" },
  { label: "Billing", icon: "💳", url: "/patient/billing", description: "Payments & invoices" },
  { label: "Insurance", icon: "🛡️", url: "/patient/insurance", description: "Coverage & claims" },
  { label: "Family", icon: "👨‍👩‍👧", url: "/patient/family", description: "Family healthcare" },
  { label: "Wellness", icon: "🌿", url: "/patient/wellness", description: "Health & wellness" },
  { label: "Emergency Hub", icon: "🆘", url: "/patient/emergency", description: "Critical information" },
  { label: "Health Goals", icon: "🎯", url: "/patient/goals", description: "Track objectives" },
  { label: "Settings", icon: "⚙", url: "/patient/settings", description: "Account preferences" },
];

export function getQuickAccess() {
  return quickAccessItems;
}
