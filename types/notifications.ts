export type NotificationCategory =
  | "appointment"
  | "report"
  | "billing"
  | "message"
  | "treatment"
  | "prescription"
  | "medication"
  | "wellness"
  | "family"
  | "system";

export type NotificationPriority = "urgent" | "high" | "normal" | "low";

export type NotificationStatus = "unread" | "read" | "archived";

export interface NotificationAction {
  label: string;
  url?: string;
  callback?: () => void;
}

export interface Notification {
  id: string;
  title: string;
  description: string;
  category: NotificationCategory;
  priority: NotificationPriority;
  status: NotificationStatus;
  icon: string;
  timestamp: string;
  actionable: boolean;
  action?: NotificationAction;
  relatedId?: string;
  relatedUrl?: string;
}

export interface NotificationSection {
  id: string;
  label: string;
  notifications: Notification[];
}

export interface NotificationState {
  notifications: Notification[];
  unreadCount: number;
  isOpen: boolean;
  activeFilter: NotificationCategory | "all";
}

export interface NotificationPreferences {
  appointment: boolean;
  report: boolean;
  billing: boolean;
  message: boolean;
  treatment: boolean;
  prescription: boolean;
  medication: boolean;
  wellness: boolean;
}
