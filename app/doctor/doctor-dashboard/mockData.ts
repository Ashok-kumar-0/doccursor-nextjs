import type {
  ActivityItem,
  MessagePreview,
  Metric,
  NotificationItem,
  PriorityAlert,
  QueuePatient,
  QuickAction,
  ScheduleSlot,
  SearchResult,
} from "./types";

export const daySummary = {
  doctorName: "Dr. Morrison",
  date: "Monday, 19 Jan 2026",
  shift: "Morning shift - 08:00 to 14:00",
  summary: "You have 14 appointments today. 3 follow-ups require attention. 2 lab reports are pending review.",
};

export const metrics: Metric[] = [
  { id: "appointments", label: "Appointments Today", value: "14", trend: "4 checked in", action: "Open schedule", tone: "blue" },
  { id: "pending", label: "Pending Consultations", value: "6", trend: "2 waiting now", action: "Start next", tone: "amber" },
  { id: "reports", label: "Pending Reports", value: "2", trend: "1 high priority", action: "Review", tone: "red" },
  { id: "followups", label: "Follow-Ups Due", value: "3", trend: "Due before noon", action: "Plan care", tone: "violet" },
  { id: "messages", label: "Unread Messages", value: "8", trend: "2 urgent", action: "Open inbox", tone: "amber" },
  { id: "completed", label: "Completed Consultations", value: "5", trend: "Avg 18 min", action: "View notes", tone: "green" },
];

export const patientQueue: QueuePatient[] = [
  { id: "PT-20481", time: "09:20", name: "Maya Srinivasan", age: 54, type: "Diabetes follow-up", status: "Checked in", priority: "High", reason: "A1C elevated, BP uncontrolled" },
  { id: "PT-19302", time: "09:40", name: "Daniel Brooks", age: 38, type: "Acute visit", status: "Waiting", priority: "Medium", reason: "Fever and persistent cough" },
  { id: "PT-11884", time: "10:00", name: "Elena Petrova", age: 67, type: "Lab review", status: "Ready", priority: "Critical", reason: "Abnormal troponin follow-up" },
  { id: "PT-22018", time: "10:30", name: "Omar Hassan", age: 44, type: "Medication review", status: "Scheduled", priority: "Low", reason: "Refill and adherence check" },
  { id: "PT-17721", time: "11:00", name: "Grace Nguyen", age: 29, type: "Follow-up", status: "Scheduled", priority: "Medium", reason: "Migraine response review" },
];

export const priorityAlerts: PriorityAlert[] = [
  { id: "alert-1", title: "High risk patient waiting", category: "Patient Queue", priority: "Critical", summary: "Elena Petrova has abnormal cardiac markers and is ready for review.", action: "Open workspace" },
  { id: "alert-2", title: "Pending lab review", category: "Reports", priority: "High", summary: "Maya Srinivasan lipid panel requires medication decision today.", action: "Review report" },
  { id: "alert-3", title: "Missed follow-up", category: "Follow-up", priority: "Medium", summary: "Daniel Brooks missed blood pressure follow-up and needs outreach.", action: "Create reminder" },
  { id: "alert-4", title: "Urgent patient message", category: "Messages", priority: "High", summary: "New chest discomfort message received from cardiology patient.", action: "Reply" },
];

export const quickActions: QuickAction[] = [
  { id: "start", label: "Start Consultation", description: "Open the next ready patient" },
  { id: "search", label: "Open Patient Search", description: "Find patient, report or appointment" },
  { id: "reports", label: "Review Reports", description: "Clear pending labs and scans" },
  { id: "followup", label: "Create Follow-Up", description: "Schedule next clinical action" },
  { id: "schedule", label: "Open Schedule", description: "Manage today's appointments" },
  { id: "messages", label: "Open Messages", description: "Respond to patient inbox" },
];

export const scheduleSlots: ScheduleSlot[] = [
  { id: "slot-1", time: "08:40", label: "Consultation completed", state: "Completed" },
  { id: "slot-2", time: "09:20", label: "Maya Srinivasan", state: "Current" },
  { id: "slot-3", time: "09:40", label: "Daniel Brooks", state: "Upcoming" },
  { id: "slot-4", time: "10:00", label: "Elena Petrova", state: "Upcoming" },
  { id: "slot-5", time: "10:20", label: "Available slot", state: "Available" },
  { id: "slot-6", time: "10:30", label: "Omar Hassan", state: "Upcoming" },
];

export const recentActivity: ActivityItem[] = [
  { id: "act-1", time: "09:08", title: "Consultation completed", description: "Ava Turner encounter signed and follow-up scheduled.", type: "Consultation" },
  { id: "act-2", time: "08:54", title: "Prescription generated", description: "Losartan refill sent to pharmacy for Omar Hassan.", type: "Prescription" },
  { id: "act-3", time: "08:41", title: "Report reviewed", description: "CBC and metabolic panel reviewed for Maya Srinivasan.", type: "Report" },
  { id: "act-4", time: "08:22", title: "Follow-up scheduled", description: "Two-week BP review created for Daniel Brooks.", type: "Follow-up" },
  { id: "act-5", time: "08:12", title: "Patient message received", description: "Grace Nguyen asked about medication side effects.", type: "Message" },
];

export const messages: MessagePreview[] = [
  { id: "msg-1", patient: "Grace Nguyen", time: "12 min ago", message: "I had dizziness after the new migraine medication. Should I continue?", unread: true, priority: "Urgent" },
  { id: "msg-2", patient: "Omar Hassan", time: "26 min ago", message: "Can you resend the pharmacy instructions for my refill?", unread: true, priority: "Normal" },
  { id: "msg-3", patient: "Ava Turner", time: "1 hr ago", message: "Thank you. I uploaded my home BP readings.", unread: false, priority: "Normal" },
];

export const performanceSnapshot = [
  { label: "Patients seen today", value: "5", detail: "2 ahead of usual pace" },
  { label: "Avg consultation duration", value: "18m", detail: "Within clinic target" },
  { label: "Follow-up completion", value: "82%", detail: "3 due today" },
  { label: "Reports reviewed", value: "7", detail: "2 remaining" },
];

export const notifications: NotificationItem[] = [
  { id: "note-1", title: "Patient ready", description: "Maya Srinivasan is checked in for follow-up.", time: "Now", category: "Appointment", priority: "High" },
  { id: "note-2", title: "Critical report", description: "Elena Petrova cardiac marker follow-up flagged.", time: "4 min", category: "Report", priority: "Critical" },
  { id: "note-3", title: "Unread urgent message", description: "Grace Nguyen reports dizziness after medication.", time: "12 min", category: "Message", priority: "High" },
  { id: "note-4", title: "Follow-up due", description: "Blood pressure follow-up due before noon.", time: "28 min", category: "Follow-up", priority: "Medium" },
];

export const searchResults: SearchResult[] = [
  { id: "search-1", label: "Maya Srinivasan", category: "Patient", detail: "PT-20481 - Diabetes follow-up at 09:20" },
  { id: "search-2", label: "Elena Petrova cardiac panel", category: "Report", detail: "Critical lab review pending" },
  { id: "search-3", label: "Daniel Brooks", category: "Appointment", detail: "Acute visit at 09:40" },
  { id: "search-4", label: "Losartan refill", category: "Prescription", detail: "Generated today at 08:54" },
  { id: "search-5", label: "Grace Nguyen message", category: "Message", detail: "Urgent medication side effect question" },
];