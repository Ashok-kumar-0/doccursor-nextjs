import {
  faCalendarDays,
  faEnvelope,
  faHospital,
  faMessage,
  faMobileScreen,
  faPlug,
  faShieldHeart,
  faUsers,
  faVideo,
} from "@fortawesome/free-solid-svg-icons";
import type { AvailabilityState, DoctorProfile, Integration, NotificationSettings, PreferencesState, SecurityState, SettingsCategory } from "./types";

export const categories: SettingsCategory[] = [
  "Profile",
  "Professional Information",
  "Availability",
  "Notifications",
  "Preferences",
  "Security",
  "Integrations",
  "Appearance",
  "Account",
];

export const initialProfile: DoctorProfile = {
  avatarUrl: "https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=220&w=220",
  fullName: "Dr. Ava Morrison",
  specialization: "Internal Medicine",
  licenseNumber: "CA-MD-884120",
  experience: "14 years",
  education: "MD, Stanford Medicine",
  clinic: "Northstar Primary Care",
  department: "Chronic Care and Preventive Medicine",
  biography: "Board-certified internist focused on longitudinal chronic care, preventive medicine, and high-trust patient communication.",
  status: "Available",
};

export const professionalInfo = {
  departments: ["Internal Medicine", "Chronic Care", "Preventive Care"],
  services: ["Diabetes Management", "Hypertension Review", "Annual Physicals", "Medication Optimization"],
  languages: ["English", "Spanish"],
  certifications: ["ABIM Board Certified", "Diabetes Care Excellence", "Telehealth Certified"],
  tags: ["Chronic care", "Primary care", "Clinical quality", "Patient education"],
};

export const initialAvailability: AvailabilityState = {
  workingDays: ["Mon", "Tue", "Wed", "Thu", "Fri"],
  startTime: "08:00",
  endTime: "14:00",
  breakTime: "12:00 - 12:30",
  vacationDates: ["2026-02-16", "2026-02-17"],
  blockedSlots: ["Wed 10:30", "Fri 13:00"],
  appointmentBuffer: "10 min",
  maxDailyAppointments: 18,
};

export const initialNotifications: NotificationSettings = {
  Appointments: true,
  Messages: true,
  Reports: true,
  "Follow-Ups": true,
  "System Alerts": false,
  Email: true,
  Push: true,
  SMS: false,
};

export const initialPreferences: PreferencesState = {
  defaultDashboard: "Doctor Dashboard",
  defaultView: "Patient Queue First",
  clinicalNotesMode: "Focus Mode",
  calendarDensity: "Comfortable",
  reportView: "Split View",
  patientListView: "List View",
};

export const initialSecurity: SecurityState = {
  twoFactorEnabled: true,
  passwordUpdated: "18 days ago",
  activeSessions: ["MacBook Pro - San Francisco", "iPhone 15 - Mobile app", "Clinic workstation - Exam Room 4"],
  securityStatus: "Strong",
};

export const integrations: Integration[] = [
  { id: "google", name: "Google Calendar", description: "Sync appointments and availability.", connected: true, icon: faCalendarDays },
  { id: "zoom", name: "Zoom", description: "Start patient video consultations.", connected: true, icon: faVideo },
  { id: "teams", name: "Microsoft Teams", description: "Coordinate care team calls.", connected: false, icon: faUsers },
  { id: "email", name: "Email", description: "Send care instructions and summaries.", connected: true, icon: faEnvelope },
  { id: "sms", name: "SMS Gateway", description: "Patient reminders and urgent outreach.", connected: false, icon: faMessage },
  { id: "ehr", name: "EHR Connector", description: "Future-ready chart synchronization.", connected: false, icon: faPlug },
  { id: "hospital", name: "Hospital Network", description: "Diagnostic and referral exchange.", connected: false, icon: faHospital },
  { id: "identity", name: "Identity Provider", description: "Enterprise SSO and access controls.", connected: true, icon: faShieldHeart },
  { id: "mobile", name: "Mobile Push", description: "Secure mobile notifications.", connected: true, icon: faMobileScreen },
];