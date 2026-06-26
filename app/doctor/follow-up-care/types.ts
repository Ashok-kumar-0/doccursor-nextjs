export type FollowUpStatus = "Scheduled" | "Pending" | "In Progress" | "Completed" | "Missed" | "Overdue" | "Escalated";

export type FollowUpPriority = "Low" | "Medium" | "High" | "Critical";

export type FollowUpType = "Consultation Review" | "Medication Review" | "Lab Review" | "Recovery Check" | "Chronic Condition Monitoring" | "Treatment Assessment" | "Custom Follow-Up";

export type CareMilestone = {
  id: string;
  label: string;
  status: "Complete" | "In Progress" | "Pending";
  progress: number;
};

export type FollowUp = {
  id: string;
  patientId: string;
  patientName: string;
  patientPhoto: string;
  age: number;
  gender: string;
  riskLevel: "Low Risk" | "Medium Risk" | "High Risk" | "Critical";
  type: FollowUpType;
  dueDate: string;
  status: FollowUpStatus;
  priority: FollowUpPriority;
  progress: number;
  assignedDoctor: string;
  conditions: string[];
  progressStatus: string;
  recentReports: string[];
  recentPrescriptions: string[];
  upcomingAppointments: string[];
  careCompletionScore: number;
  patientSummary: string;
  followUpDetails: string;
  treatmentGoals: string[];
  milestones: CareMilestone[];
  medicationAdherence: number;
  scheduledActions: string[];
  nextActions: string[];
  progressNotes: string[];
  healthTrends: Array<{ label: string; value: number }>;
};

export type ProgressEvent = {
  id: string;
  followUpId: string;
  date: string;
  type: "Consultation" | "Report" | "Medication Update" | "Appointment" | "Message" | "Follow-Up";
  title: string;
  summary: string;
  details: string[];
};

export type FollowUpFilters = {
  status: string;
  priority: string;
  risk: string;
  condition: string;
  doctor: string;
  date: string;
};