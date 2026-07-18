import {
  faBell,
  faCalendarCheck,
  faCalendarDays,
  faChartColumn,
  faChartLine,
  faCircleQuestion,
  faComments,
  faFilePrescription,
  faFileWaveform,
  faGear,
  faMagnifyingGlass,
  faMessage,
  faNotesMedical,
  faRightFromBracket,
  faStethoscope,
  faUserDoctor,
  faUsers,
  faVideo,
} from "@fortawesome/free-solid-svg-icons";
import type { QuickCreateAction, ShellNavSection, ShellNotification, ShellSearchResult } from "./types";

export  const navSections: ShellNavSection[] = [
  {
    label: "Clinical",
    items: [
      { label: "Workspace", route: "/doctor/workspace", icon: faStethoscope, primary: true },
      { label: "Dashboard", route: "/doctor/dashboard", icon: faChartLine },
      { label: "Patients", route: "/doctor/patients", icon: faUsers },
      { label: "Appointments", route: "/doctor/appointments", icon: faCalendarDays },
      { label: "Reports", route: "/doctor/reports", icon: faFileWaveform },
      { label: "Follow Ups", route: "/doctor/followups", icon: faBell },
    ],
  },
  {
    label: "Communication",
    items: [
      { label: "Messages", route: "/doctor/messages", icon: faComments },
      // { label: "Video Consultation", route: "/doctor/video-consultations", icon: faVideo },
    ],
  },
  {
    label: "Insights",
    items: [{ label: "Analytics", route: "/doctor/analytics", icon: faChartColumn }],
  },
  // {
  //   label: "Account",
  //   items: [
  //     // { label: "Profile", route: "/doctor/profile", icon: faUserDoctor },
  //     { label: "Profile & Settings", route: "/doctor/settings", icon: faGear },
  //   ],
  // },
];

export const utilityItems = [
  // { label: "Help Center", route: "/doctor/help", icon: faCircleQuestion },
  { label: "Notifications", route: "notifications", icon: faBell },
  // { label: "Logout", route: "/logout", icon: faRightFromBracket },
];

export const shellSearchResults: ShellSearchResult[] = [
  { id: "s-1", label: "Maya Srinivasan", category: "Patients", detail: "PT-20481 - Checked in for diabetes follow-up", route: "/doctor/workspace", icon: faUserDoctor },
  { id: "s-2", label: "Today's appointments", category: "Appointments", detail: "14 appointments, 2 patients waiting now", route: "/doctor/appointments", icon: faCalendarDays },
  { id: "s-3", label: "Critical cardiac panel", category: "Reports", detail: "Elena Petrova - abnormal marker review", route: "/doctor/reports", icon: faFileWaveform },
  { id: "s-4", label: "Losartan prescription", category: "Prescriptions", detail: "Generated today and ready for review", route: "/doctor/workspace", icon: faFilePrescription },
  { id: "s-5", label: "Grace Nguyen message", category: "Messages", detail: "Urgent medication side effect question", route: "/doctor/messages", icon: faMessage },
  { id: "s-6", label: "Blood pressure follow-up", category: "Follow Ups", detail: "Due before noon for Daniel Brooks", route: "/doctor/followups", icon: faBell },
  { id: "s-7", label: "Recent consultation activity", category: "Recent Activity", detail: "5 completed consultations this shift", route: "/doctor/dashboard", icon: faNotesMedical },
];

export const quickCreateActions: QuickCreateAction[] = [
  { id: "start", label: "Start Consultation", description: "Open the next ready patient", icon: faStethoscope, route: "/doctor/workspace" },
  { id: "search", label: "Search Patient", description: "Find a patient chart", icon: faMagnifyingGlass, route: "/doctor/patients" },
  { id: "followup", label: "Create Follow Up", description: "Schedule a clinical action", icon: faBell, route: "/doctor/followups" },
  { id: "reports", label: "Review Reports", description: "Clear pending labs and scans", icon: faFileWaveform, route: "/doctor/reports" },
  { id: "appointment", label: "Schedule Appointment", description: "Book a patient visit", icon: faCalendarCheck, route: "/doctor/appointments" },
];

export const shellNotifications: ShellNotification[] = [
  { id: "n-1", title: "Patient checked in", description: "Maya Srinivasan is ready for consultation.", timestamp: "Now", status: "Unread", type: "Appointments", icon: faCalendarCheck },
  { id: "n-2", title: "Critical lab result", description: "Elena Petrova cardiac panel requires review.", timestamp: "4 min ago", status: "Action needed", type: "Reports", icon: faFileWaveform },
  { id: "n-3", title: "Urgent patient message", description: "Grace Nguyen reports dizziness after medication.", timestamp: "12 min ago", status: "Unread", type: "Messages", icon: faComments },
  { id: "n-4", title: "Follow-up reminder", description: "Daniel Brooks BP follow-up is due before noon.", timestamp: "28 min ago", status: "Action needed", type: "Follow Ups", icon: faBell },
  { id: "n-5", title: "System update", description: "Prescription templates were synced successfully.", timestamp: "1 hr ago", status: "Reviewed", type: "System Alerts", icon: faGear },
];