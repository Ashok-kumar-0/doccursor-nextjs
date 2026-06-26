export type ConversationPriority = "Normal" | "Important" | "Urgent";

export type MessageType = "Text" | "Image" | "Report" | "Prescription" | "Appointment" | "System" | "Voice Call" | "Video Call";

export type MessageSender = "doctor" | "patient" | "system";

export type Message = {
  id: string;
  conversationId: string;
  sender: MessageSender;
  type: MessageType;
  content: string;
  timestamp: string;
  attachmentName?: string;
  status?: "Sent" | "Delivered" | "Read";
};

export type Conversation = {
  id: string;
  patientId: string;
  patientName: string;
  patientPhoto: string;
  age: number;
  gender: string;
  riskLevel: "Low Risk" | "Medium Risk" | "High Risk" | "Critical";
  lastVisit: string;
  conditions: string[];
  upcomingFollowUp: string;
  recentReports: string[];
  lastMessage: string;
  lastActivity: string;
  unreadCount: number;
  priority: ConversationPriority;
  tags: Array<"Unread" | "Urgent" | "Reports Shared" | "Follow-Ups" | "Video Consultations" | "Voice Consultations" | "Recent">;
};

export type CommunicationEvent = {
  id: string;
  conversationId: string;
  date: string;
  type: "Message" | "Call" | "Report Shared" | "Prescription Shared" | "Appointment Booked";
  title: string;
  summary: string;
};

export type InboxFilter = "All" | "Unread" | "Urgent" | "Reports Shared" | "Follow-Ups" | "Video Consultations" | "Voice Consultations" | "Recent";