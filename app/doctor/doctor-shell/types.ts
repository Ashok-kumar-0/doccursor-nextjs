import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";

export type ShellNavItem = {
  label: string;
  route: string;
  icon: IconDefinition;
  primary?: boolean;
};

export type ShellNavSection = {
  label: string;
  items: ShellNavItem[];
};

export type ShellSearchResult = {
  id: string;
  label: string;
  category: "Patients" | "Appointments" | "Reports" | "Prescriptions" | "Messages" | "Follow Ups" | "Recent Activity";
  detail: string;
  route: string;
  icon: IconDefinition;
};

export type ShellNotification = {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  status: "Unread" | "Reviewed" | "Action needed";
  type: "Appointments" | "Messages" | "Reports" | "Follow Ups" | "System Alerts";
  icon: IconDefinition;
};

export type QuickCreateAction = {
  id: string;
  label: string;
  description: string;
  icon: IconDefinition;
  route: string;
};