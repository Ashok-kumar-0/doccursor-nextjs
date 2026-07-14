import type { Notification, NotificationSection } from "@/types/notifications";

const mockNotifications: Notification[] = [
  // TODAY
  {
    id: "n-001", title: "Appointment Tomorrow", description: "Annual Physical with Dr. Sarah Chen at 10:00 AM. Please arrive 15 minutes early.",
    category: "appointment", priority: "high", status: "unread", icon: "📅", timestamp: "2h ago",
    actionable: true, action: { label: "View Details", url: "/patient/appointments/apt-001" }, relatedUrl: "/patient/appointments/apt-001",
  },
  {
    id: "n-002", title: "Lab Results Ready", description: "Your Complete Blood Count results are ready for review by your physician.",
    category: "report", priority: "normal", status: "unread", icon: "🔬", timestamp: "5h ago",
    actionable: true, action: { label: "View Results", url: "/patient/reports/rpt-001" }, relatedUrl: "/patient/reports/rpt-001",
  },
  {
    id: "n-003", title: "New Message from Dr. Chen", description: "Your lab results look great. Let's discuss them at your next appointment.",
    category: "message", priority: "normal", status: "unread", icon: "💬", timestamp: "6h ago",
    actionable: true, action: { label: "Read Message", url: "/patient/messages/doc-001" }, relatedUrl: "/patient/messages/doc-001",
  },
  {
    id: "n-015", title: "Medication Reminder", description: "Time for your evening Metformin 500mg dose with dinner.",
    category: "medication", priority: "high", status: "unread", icon: "💊", timestamp: "1h ago",
    actionable: true, action: { label: "Mark Taken", url: "/patient/medications/med-001" }, relatedUrl: "/patient/medications/med-001",
  },

  // YESTERDAY
  {
    id: "n-004", title: "Payment Overdue", description: "Physical Therapy session balance of $225.00 is now overdue. Please pay to avoid late fees.",
    category: "billing", priority: "urgent", status: "unread", icon: "💳", timestamp: "1d ago",
    actionable: true, action: { label: "Pay Now", url: "/patient/billing" }, relatedUrl: "/patient/billing",
  },
  {
    id: "n-005", title: "Medication Refill Needed", description: "Atorvastatin 20mg — only 12 days remaining. Request a refill from your pharmacy.",
    category: "prescription", priority: "high", status: "unread", icon: "💊", timestamp: "1d ago",
    actionable: true, action: { label: "Request Refill", url: "/patient/prescriptions/rx-002" }, relatedUrl: "/patient/prescriptions/rx-002",
  },
  {
    id: "n-006", title: "Treatment Milestone Reached", description: "Diabetes Management — 75% complete! Your next HbA1c review is coming up.",
    category: "treatment", priority: "normal", status: "read", icon: "🩸", timestamp: "1d ago",
    actionable: true, action: { label: "View Progress", url: "/patient/treatments/trt-001" }, relatedUrl: "/patient/treatments/trt-001",
  },

  // THIS WEEK
  {
    id: "n-007", title: "Wellness Tip: Stay Hydrated", description: "You've reached 6,200 steps today and 4 cups of water. Keep going toward your 10,000 step goal!",
    category: "wellness", priority: "low", status: "read", icon: "🏃", timestamp: "2d ago",
    actionable: false,
  },
  {
    id: "n-008", title: "Cardiology Follow-up Scheduled", description: "Dr. Michael Park — June 24 at 2:30 PM. Hypertension management review.",
    category: "appointment", priority: "normal", status: "read", icon: "📅", timestamp: "3d ago",
    actionable: true, action: { label: "View Appointment", url: "/patient/appointments/apt-002" }, relatedUrl: "/patient/appointments/apt-002",
  },
  {
    id: "n-009", title: "New Report Available", description: "Lipid Panel Report is ready. Cholesterol: 185 mg/dL. All values within normal range.",
    category: "report", priority: "normal", status: "read", icon: "🩸", timestamp: "3d ago",
    actionable: true, action: { label: "View Report", url: "/patient/reports/rpt-002" }, relatedUrl: "/patient/reports/rpt-002",
  },
  {
    id: "n-010", title: "Physical Therapy Update", description: "Dr. Rivera updated your exercise plan. New exercises added for knee mobility.",
    category: "treatment", priority: "normal", status: "read", icon: "🦵", timestamp: "4d ago",
    actionable: true, action: { label: "View Update", url: "/patient/treatments/trt-003" }, relatedUrl: "/patient/treatments/trt-003",
  },

  // OLDER
  {
    id: "n-011", title: "Family Records Shared", description: "John Doe shared new lab results with you. Review his recent blood work.",
    category: "family", priority: "normal", status: "read", icon: "👨‍👩‍👧", timestamp: "6d ago",
    actionable: true, action: { label: "View Records", url: "/patient/family/fam-001" }, relatedUrl: "/patient/family/fam-001",
  },
  {
    id: "n-012", title: "Insurance Claim Approved", description: "Your claim CLM-2025-001 for $150.00 has been approved. Funds will be disbursed within 5-7 business days.",
    category: "billing", priority: "normal", status: "read", icon: "🛡️", timestamp: "1w ago",
    actionable: true, action: { label: "View Claim", url: "/patient/insurance/CLM-2025-001" }, relatedUrl: "/patient/insurance/CLM-2025-001",
  },
  {
    id: "n-013", title: "Prescription Completed", description: "Your antibiotic course has been completed. No further refills available.",
    category: "prescription", priority: "low", status: "read", icon: "✅", timestamp: "2w ago",
    actionable: false,
  },
  {
    id: "n-014", title: "Welcome to HealthHub", description: "Thank you for choosing HealthHub. Set up your preferences to get the most out of your healthcare experience.",
    category: "system", priority: "low", status: "read", icon: "👋", timestamp: "3w ago",
    actionable: true, action: { label: "Get Started", url: "/patient/settings" }, relatedUrl: "/patient/settings",
  },
];

export function getAllNotifications(): Notification[] {
  return mockNotifications;
}

export function getUnreadCount(): number {
  return mockNotifications.filter((n) => n.status === "unread").length;
}

export function getNotificationsByCategory(category: string | "all"): Notification[] {
  if (category === "all") return mockNotifications;
  return mockNotifications.filter((n) => n.category === category);
}

export function getGroupedNotifications(notifications: Notification[]): NotificationSection[] {
  const groups: Record<string, Notification[]> = {};
  const now = Date.now();
  const dayMs = 86400000;

  notifications.forEach((n) => {
    let group: string;
    if (n.timestamp.includes("h ago") || n.timestamp.includes("m ago") || n.timestamp === "Just now") {
      group = "Today";
    } else if (n.timestamp.includes("1d ago") || n.timestamp.includes("2d ago")) {
      group = "Yesterday";
    } else if (n.timestamp.includes("d ago") || n.timestamp.includes("3d ago") || n.timestamp.includes("4d ago") || n.timestamp.includes("5d ago") || n.timestamp.includes("6d ago")) {
      group = "This Week";
    } else {
      group = "Older";
    }
    if (!groups[group]) groups[group] = [];
    groups[group].push(n);
  });

  return Object.entries(groups).map(([label, notifs]) => ({
    id: label.toLowerCase().replace(/\s+/g, "-"),
    label,
    notifications: notifs,
  }));
}

export function markAllAsRead(): void {
  mockNotifications.forEach((n) => {
    if (n.status === "unread") n.status = "read";
  });
}

export function markAsRead(id: string): void {
  const n = mockNotifications.find((n) => n.id === id);
  if (n) n.status = "read";
}

export function getCategoryCounts(): { label: string; value: string; count: number }[] {
  const counts: Record<string, number> = {};
  mockNotifications.forEach((n) => {
    counts[n.category] = (counts[n.category] || 0) + 1;
  });
  return Object.entries(counts).map(([value, count]) => ({
    label: value.charAt(0).toUpperCase() + value.slice(1) + "s",
    value,
    count,
  }));
}
