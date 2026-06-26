import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";

export type SettingsCategory =
  | "Profile"
  | "Professional Information"
  | "Availability"
  | "Notifications"
  | "Preferences"
  | "Security"
  | "Integrations"
  | "Appearance"
  | "Account";

export type DoctorProfile = {
  avatarUrl: string;
  fullName: string;
  specialization: string;
  licenseNumber: string;
  experience: string;
  education: string;
  clinic: string;
  department: string;
  biography: string;
  status: "Available" | "In Consultation" | "Away";
};

export type AvailabilityState = {
  workingDays: string[];
  startTime: string;
  endTime: string;
  breakTime: string;
  vacationDates: string[];
  blockedSlots: string[];
  appointmentBuffer: string;
  maxDailyAppointments: number;
};

export type NotificationSettings = Record<string, boolean>;

export type PreferencesState = {
  defaultDashboard: string;
  defaultView: string;
  clinicalNotesMode: string;
  calendarDensity: string;
  reportView: string;
  patientListView: string;
};

export type SecurityState = {
  twoFactorEnabled: boolean;
  passwordUpdated: string;
  activeSessions: string[];
  securityStatus: string;
};

export type Integration = {
  id: string;
  name: string;
  description: string;
  connected: boolean;
  icon: IconDefinition;
};