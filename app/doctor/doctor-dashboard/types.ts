import type { StatusTone } from "../doctor-workspace/types";

export type Metric = {
  id: string;
  label: string;
  value: string;
  trend: string;
  action: string;
  tone: StatusTone;
};

export type QueuePatient = {
  id: string;
  time: string;
  name: string;
  age: number;
  type: string;
  status: string;
  payment_status?: string;
  priority: "Low" | "Medium" | "High" | "Critical";
  reason: string;
};

export type PriorityAlert = {
  id: string;
  title: string;
  category: string;
  priority: "Low" | "Medium" | "High" | "Critical";
  summary: string;
  action: string;
};

export type QuickAction = {
  id: string;
  label: string;
  description: string;
};

export type ScheduleSlot = {
  id: string;
  time: string;
  label: string;
  state: "Current" | "Upcoming" | "Available" | "Completed";
};

export type ActivityItem = {
  id: string;
  time: string;
  title: string;
  description: string;
  type: "Consultation" | "Prescription" | "Report" | "Follow-up" | "Message";
};

export type MessagePreview = {
  id: string;
  patient: string;
  time: string;
  message: string;
  unread: boolean;
  priority: "Normal" | "Urgent";
};

export type NotificationItem = {
  id: string;
  title: string;
  description: string;
  time: string;
  category: "Appointment" | "Report" | "Message" | "Follow-up" | "Alert";
  priority: "Low" | "Medium" | "High" | "Critical";
};

export type SearchResult = {
  id: string;
  label: string;
  category: "Patient" | "Appointment" | "Report" | "Prescription" | "Message";
  detail: string;
};