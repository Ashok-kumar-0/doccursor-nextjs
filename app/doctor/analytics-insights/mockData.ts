import {
  faBell,
  faCalendarCheck,
  faChartColumn,
  faChartLine,
  faClock,
  faComments,
  faFileWaveform,
  faHeartPulse,
  faShieldHeart,
  faStethoscope,
  faUsers,
} from "@fortawesome/free-solid-svg-icons";
import type { InsightCategory, InsightData, Metric, Recommendation, TimeRange } from "./types";

export const timeRanges: TimeRange[] = ["Today", "Week", "Month", "Quarter", "Year", "Custom"];

export const metrics: Metric[] = [
  { id: "seen", label: "Patients Seen", value: "128", change: "+12%", insight: "Higher than last period", icon: faUsers },
  { id: "consults", label: "Consultations Completed", value: "94", change: "+8%", insight: "Completion pace is strong", icon: faStethoscope },
  { id: "followup", label: "Follow-Up Completion Rate", value: "82%", change: "-4%", insight: "3 overdue cases need action", icon: faBell },
  { id: "reports", label: "Reports Reviewed", value: "76", change: "+18%", insight: "2 critical reports pending", icon: faFileWaveform },
  { id: "satisfaction", label: "Patient Satisfaction", value: "4.8", change: "+0.2", insight: "Response time improved", icon: faHeartPulse },
  { id: "duration", label: "Avg Consultation Duration", value: "18m", change: "-2m", insight: "Within clinic target", icon: faClock },
];

export const categories: Array<{ label: InsightCategory; icon: typeof faChartLine; description: string }> = [
  { label: "Practice Performance", icon: faChartLine, description: "Consultations, throughput and completion rates" },
  { label: "Patient Outcomes", icon: faHeartPulse, description: "Recovery, retention and treatment effectiveness" },
  { label: "Follow-Up Performance", icon: faBell, description: "Completed, pending, overdue, missed and escalated" },
  { label: "Condition Trends", icon: faShieldHeart, description: "Common conditions and emerging clinical patterns" },
  { label: "Patient Engagement", icon: faComments, description: "Messages, calls, attendance and participation" },
  { label: "Workload Analytics", icon: faCalendarCheck, description: "Peak hours, load, capacity and utilization" },
  { label: "Time Analytics", icon: faClock, description: "Time spent by workflow and clinical activity" },
  { label: "Risk Monitoring", icon: faChartColumn, description: "High-risk patients, abnormal reports and priority changes" },
];

const heatmap = [
  [2, 4, 5, 3, 1],
  [3, 5, 8, 6, 2],
  [4, 7, 10, 8, 4],
  [2, 5, 7, 5, 2],
  [1, 3, 4, 3, 1],
];

export const insightData: Record<InsightCategory, InsightData> = {
  "Practice Performance": {
    category: "Practice Performance",
    summary: "Consultation throughput is improving, but report review is clustered late morning.",
    primaryAction: "Protect 20 minutes before noon for pending reports.",
    trendTitle: "Consultations per day",
    trend: [{ label: "Mon", value: 18, compare: 15 }, { label: "Tue", value: 21, compare: 18 }, { label: "Wed", value: 20, compare: 17 }, { label: "Thu", value: 24, compare: 20 }, { label: "Fri", value: 19, compare: 18 }],
    comparison: [{ label: "Consults", value: 94, target: 88 }, { label: "Reports", value: 76, target: 80 }, { label: "Completion", value: 91, target: 90 }],
    findings: [{ title: "Throughput up", detail: "Consultations completed increased 8%.", tone: "green" }, { title: "Report bottleneck", detail: "Critical reports accumulate between 11:00 and 13:00.", tone: "amber" }, { title: "Duration stable", detail: "Average consultation duration is 18 minutes.", tone: "blue" }],
    heatmap,
  },
  "Patient Outcomes": {
    category: "Patient Outcomes",
    summary: "Outcomes are stable overall; diabetes and hypertension cohorts need closer follow-up.",
    primaryAction: "Prioritize high-risk chronic patients with worsening markers.",
    trendTitle: "Care completion",
    trend: [{ label: "Aug", value: 72, compare: 70 }, { label: "Sep", value: 75, compare: 72 }, { label: "Oct", value: 79, compare: 74 }, { label: "Nov", value: 77, compare: 76 }, { label: "Jan", value: 82, compare: 78 }],
    comparison: [{ label: "Recovery", value: 78, target: 80 }, { label: "Retention", value: 91, target: 88 }, { label: "Treatment", value: 74, target: 78 }],
    findings: [{ title: "Retention strong", detail: "Chronic care retention remains above target.", tone: "green" }, { title: "Diabetes gap", detail: "A1C control is worsening in 6 patients.", tone: "red" }, { title: "Care plans improving", detail: "Completion is up 4 points this month.", tone: "blue" }],
    heatmap,
  },
  "Follow-Up Performance": {
    category: "Follow-Up Performance",
    summary: "Completion is high, but overdue critical follow-ups are concentrated in cardiology risk cases.",
    primaryAction: "Escalate 2 overdue critical follow-ups today.",
    trendTitle: "Follow-up completion rate",
    trend: [{ label: "Week 1", value: 79, compare: 82 }, { label: "Week 2", value: 84, compare: 81 }, { label: "Week 3", value: 86, compare: 83 }, { label: "Week 4", value: 82, compare: 84 }],
    comparison: [{ label: "Completed", value: 82, target: 88 }, { label: "Overdue", value: 7, target: 3 }, { label: "Escalated", value: 3, target: 1 }],
    findings: [{ title: "Overdue risk", detail: "7 follow-ups are overdue; 2 are critical.", tone: "red" }, { title: "Participation stable", detail: "Patient follow-up participation is 84%.", tone: "green" }, { title: "Missed calls", detail: "Voice follow-ups have lower completion.", tone: "amber" }],
    heatmap,
  },
  "Condition Trends": {
    category: "Condition Trends",
    summary: "Hypertension and diabetes remain the highest-volume conditions with rising follow-up needs.",
    primaryAction: "Create a chronic care review queue for diabetes and hypertension.",
    trendTitle: "Condition growth",
    trend: [{ label: "Diabetes", value: 34, compare: 28 }, { label: "HTN", value: 42, compare: 36 }, { label: "Migraine", value: 18, compare: 15 }, { label: "Asthma", value: 14, compare: 13 }],
    comparison: [{ label: "Diabetes", value: 34, target: 30 }, { label: "HTN", value: 42, target: 38 }, { label: "CAD", value: 9, target: 8 }],
    findings: [{ title: "HTN volume rising", detail: "Hypertension visits increased by 16%.", tone: "amber" }, { title: "Diabetes markers", detail: "6 patients show worsening A1C.", tone: "red" }, { title: "Migraine stable", detail: "Medication response is improving.", tone: "green" }],
    heatmap,
  },
  "Patient Engagement": {
    category: "Patient Engagement",
    summary: "Message response is strong, but video follow-up adoption is underused for acute reviews.",
    primaryAction: "Offer video follow-ups to 3 acute-care patients this week.",
    trendTitle: "Engagement score",
    trend: [{ label: "Mon", value: 76, compare: 70 }, { label: "Tue", value: 81, compare: 74 }, { label: "Wed", value: 84, compare: 76 }, { label: "Thu", value: 80, compare: 78 }, { label: "Fri", value: 86, compare: 79 }],
    comparison: [{ label: "Messages", value: 68, target: 60 }, { label: "Video", value: 12, target: 18 }, { label: "Attendance", value: 91, target: 90 }],
    findings: [{ title: "Messaging up", detail: "Patient messages increased 14%. Replies are faster.", tone: "green" }, { title: "Video underused", detail: "Video consult utilization is below target.", tone: "amber" }, { title: "Attendance strong", detail: "Appointment attendance is 91%.", tone: "blue" }],
    heatmap,
  },
  "Workload Analytics": {
    category: "Workload Analytics",
    summary: "Peak workload occurs 09:30 to 11:30 with report review competing with active consultations.",
    primaryAction: "Move routine report review to protected afternoon blocks.",
    trendTitle: "Consultation load",
    trend: [{ label: "08", value: 4, compare: 3 }, { label: "09", value: 9, compare: 7 }, { label: "10", value: 12, compare: 9 }, { label: "11", value: 10, compare: 8 }, { label: "13", value: 6, compare: 5 }],
    comparison: [{ label: "Capacity", value: 86, target: 80 }, { label: "Utilization", value: 78, target: 75 }, { label: "Bottleneck", value: 11, target: 8 }],
    findings: [{ title: "Peak congestion", detail: "10:00 is the highest load window.", tone: "amber" }, { title: "Capacity healthy", detail: "Daily capacity is within safe range.", tone: "green" }, { title: "Report conflicts", detail: "Review tasks overlap with consult blocks.", tone: "red" }],
    heatmap,
  },
  "Time Analytics": {
    category: "Time Analytics",
    summary: "Clinical time is balanced, but documentation time increases after longer visits.",
    primaryAction: "Use structured notes for chronic follow-ups over 25 minutes.",
    trendTitle: "Minutes by workflow",
    trend: [{ label: "Consult", value: 54, compare: 50 }, { label: "Notes", value: 22, compare: 18 }, { label: "Reports", value: 14, compare: 16 }, { label: "Messages", value: 10, compare: 12 }],
    comparison: [{ label: "Consult", value: 54, target: 55 }, { label: "Notes", value: 22, target: 18 }, { label: "Messages", value: 10, target: 12 }],
    findings: [{ title: "Notes trending up", detail: "Documentation time increased 4 minutes.", tone: "amber" }, { title: "Consult balance", detail: "Consultation time remains consistent.", tone: "green" }, { title: "Reports efficient", detail: "Report review time is below target.", tone: "blue" }],
    heatmap,
  },
  "Risk Monitoring": {
    category: "Risk Monitoring",
    summary: "Critical risk is concentrated in abnormal reports and overdue cardiology follow-ups.",
    primaryAction: "Review Elena Petrova and Maya Srinivasan before routine care.",
    trendTitle: "High-risk patient count",
    trend: [{ label: "Aug", value: 8, compare: 7 }, { label: "Sep", value: 9, compare: 8 }, { label: "Oct", value: 11, compare: 9 }, { label: "Nov", value: 10, compare: 9 }, { label: "Jan", value: 13, compare: 10 }],
    comparison: [{ label: "High Risk", value: 13, target: 10 }, { label: "Critical", value: 3, target: 1 }, { label: "Abnormal", value: 8, target: 4 }],
    findings: [{ title: "Critical reports", detail: "2 critical reports need review today.", tone: "red" }, { title: "Risk trend rising", detail: "High-risk patient count increased this month.", tone: "amber" }, { title: "Follow-up dependency", detail: "Most risk cases have pending follow-up actions.", tone: "blue" }],
    heatmap,
  },
};

export const recommendations: Recommendation[] = [
  { id: "rec-1", category: "Risk Monitoring", title: "Review critical cardiology report", detail: "Elena Petrova has abnormal cardiac markers and overdue follow-up.", priority: "Critical", action: "Open reports" },
  { id: "rec-2", category: "Follow-Up Performance", title: "Clear overdue follow-ups", detail: "7 follow-ups are overdue, including 2 high-risk patients.", priority: "High", action: "Open follow-ups" },
  { id: "rec-3", category: "Workload Analytics", title: "Protect report review block", detail: "Reports cluster during peak consultation load from 10:00 to 11:30.", priority: "Medium", action: "Adjust schedule" },
  { id: "rec-4", category: "Patient Outcomes", title: "Prioritize diabetes cohort", detail: "6 diabetes patients have worsening A1C trends this month.", priority: "High", action: "Create review queue" },
  { id: "rec-5", category: "Patient Engagement", title: "Offer video follow-ups", detail: "Video follow-ups could reduce acute review delays for 3 patients.", priority: "Medium", action: "Open messages" },
  { id: "rec-6", category: "All", title: "Start with waiting high-risk patient", detail: "Maya Srinivasan is waiting and has elevated A1C and BP.", priority: "High", action: "Open workspace" },
];