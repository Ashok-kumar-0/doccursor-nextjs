import type { Command, CommandGroup } from "@/types/command";

const allCommands: Command[] = [
  // Navigation — Dashboard & Core
  { id: "cmd-dashboard", label: "Go to Dashboard", description: "Your health overview at a glance", icon: "◉", scope: "global", action: "navigate", url: "/patient/dashboard", keywords: ["home", "dashboard", "main", "overview", "health"], group: "Navigation" },
  { id: "cmd-journey", label: "Go to Care Journey", description: "Your complete healthcare journey", icon: "⊛", scope: "global", action: "navigate", url: "/patient/journey", keywords: ["journey", "care", "story", "timeline"], group: "Navigation" },
  { id: "cmd-timeline", label: "Go to Health Timeline", description: "Your healthcare history in order", icon: "↻", scope: "global", action: "navigate", url: "/patient/timeline", keywords: ["timeline", "history", "events", "chronological"], group: "Navigation" },

  // Navigation — Medical
  { id: "cmd-appointments", label: "Go to Appointments", description: "View and manage appointments", icon: "📅", scope: "global", action: "navigate", url: "/patient/appointments", keywords: ["appointment", "visit", "schedule", "book"], group: "Navigation" },
  { id: "cmd-doctors", label: "Go to My Doctors", description: "Your care team and physicians", icon: "👨‍⚕️", scope: "global", action: "navigate", url: "/patient/doctors", keywords: ["doctor", "physician", "specialist", "care team", "provider"], group: "Navigation" },
  { id: "cmd-messages", label: "Go to Messages", description: "Communications with your doctors", icon: "💬", scope: "global", action: "navigate", url: "/patient/messages", keywords: ["message", "chat", "inbox", "communication", "conversation"], group: "Navigation" },
  { id: "cmd-records", label: "Go to Medical Records", description: "Access your health documents", icon: "📁", scope: "global", action: "navigate", url: "/patient/records", keywords: ["records", "documents", "files", "paperwork"], group: "Navigation" },
  { id: "cmd-reports", label: "Go to Reports & Diagnostics", description: "Lab results and diagnostic reports", icon: "📊", scope: "global", action: "navigate", url: "/patient/reports", keywords: ["reports", "lab", "diagnostics", "results", "tests"], group: "Navigation" },
  { id: "cmd-prescriptions", label: "Go to Prescriptions", description: "Your medication prescriptions", icon: "💊", scope: "global", action: "navigate", url: "/patient/prescriptions", keywords: ["prescription", "medication", "rx", "pharmacy", "drugs"], group: "Navigation" },
  { id: "cmd-treatments", label: "Go to Treatments", description: "Active care programs", icon: "⊚", scope: "global", action: "navigate", url: "/patient/treatments", keywords: ["treatment", "therapy", "care program", "recovery"], group: "Navigation" },
  { id: "cmd-medications", label: "Go to Medication Center", description: "Manage your medications", icon: "💊", scope: "global", action: "navigate", url: "/patient/medications", keywords: ["medication", "medicine", "drugs", "schedule"], group: "Navigation" },

  // Navigation — Finance & Insurance
  { id: "cmd-billing", label: "Go to Billing", description: "Payments, invoices and billing", icon: "💳", scope: "global", action: "navigate", url: "/patient/billing", keywords: ["billing", "payment", "invoice", "bill", "pay"], group: "Navigation" },
  { id: "cmd-insurance", label: "Go to Insurance Center", description: "Policies, claims and coverage", icon: "🛡️", scope: "global", action: "navigate", url: "/patient/insurance", keywords: ["insurance", "claim", "policy", "coverage"], group: "Navigation" },

  // Navigation — Family
  { id: "cmd-family", label: "Go to Family", description: "Manage family healthcare", icon: "👨‍👩‍👧", scope: "global", action: "navigate", url: "/patient/family", keywords: ["family", "dependent", "member", "relative"], group: "Navigation" },

  // Navigation — Wellness
  { id: "cmd-wellness", label: "Go to Wellness Dashboard", description: "Your wellness overview", icon: "🌿", scope: "global", action: "navigate", url: "/patient/wellness", keywords: ["wellness", "wellbeing", "health", "overview"], group: "Navigation" },
  { id: "cmd-nutrition", label: "Go to Nutrition", description: "Track meals and nutrition", icon: "🥗", scope: "global", action: "navigate", url: "/patient/nutrition", keywords: ["nutrition", "food", "diet", "meal", "calories"], group: "Navigation" },
  { id: "cmd-fitness", label: "Go to Fitness", description: "Exercise and activity tracking", icon: "🏃", scope: "global", action: "navigate", url: "/patient/fitness", keywords: ["fitness", "exercise", "workout", "activity", "gym"], group: "Navigation" },
  { id: "cmd-sleep", label: "Go to Sleep Health", description: "Sleep patterns and quality", icon: "😴", scope: "global", action: "navigate", url: "/patient/sleep", keywords: ["sleep", "rest", "bedtime", "insomnia"], group: "Navigation" },
  { id: "cmd-goals", label: "Go to Health Goals", description: "Your health objectives", icon: "🎯", scope: "global", action: "navigate", url: "/patient/goals", keywords: ["goals", "objectives", "targets", "milestones"], group: "Navigation" },

  // Navigation — Settings & Profile
  { id: "cmd-profile", label: "Go to Health Profile", description: "Your personal health information", icon: "◎", scope: "settings", action: "navigate", url: "/patient/profile", keywords: ["profile", "info", "personal", "demographics"], group: "Navigation" },
  { id: "cmd-settings", label: "Go to Settings", description: "Account and app preferences", icon: "⚙", scope: "settings", action: "navigate", url: "/patient/settings", keywords: ["settings", "preferences", "account", "configure"], group: "Navigation" },

  // Navigation — Emergency
  { id: "cmd-emergency", label: "Go to Emergency Hub", description: "Critical health information", icon: "🆘", scope: "global", action: "navigate", url: "/patient/emergency", keywords: ["emergency", "urgent", "critical", "help", "911"], group: "Navigation" },

  // Quick Actions
  { id: "cmd-book-appt", label: "Book Appointment", description: "Schedule a new appointment", icon: "📅", scope: "global", action: "create", url: "/patient/appointments", keywords: ["book", "schedule", "appointment", "visit", "new"], group: "Quick Actions" },
  { id: "cmd-upload-report", label: "Upload Report", description: "Upload a lab or imaging report", icon: "📤", scope: "global", action: "action", url: "/patient/records", keywords: ["upload", "report", "document", "file", "lab"], group: "Quick Actions" },
  { id: "cmd-send-message", label: "Send Message", description: "Message your doctor", icon: "💬", scope: "global", action: "action", url: "/patient/messages", keywords: ["message", "send", "doctor", "contact", "text"], group: "Quick Actions" },
  { id: "cmd-pay-bill", label: "Pay Bill", description: "Make a payment on your account", icon: "💳", scope: "billing", action: "action", url: "/patient/billing", keywords: ["pay", "bill", "payment", "invoice", "due"], group: "Quick Actions" },
  { id: "cmd-refill", label: "Request Prescription Refill", description: "Request a medication refill", icon: "💊", scope: "global", action: "action", url: "/patient/prescriptions", keywords: ["refill", "prescription", "medication", "renew"], group: "Quick Actions" },
  { id: "cmd-view-latest", label: "View Latest Report", description: "Open your most recent lab results", icon: "🔬", scope: "global", action: "navigate", url: "/patient/reports/rpt-001", keywords: ["latest", "recent", "report", "results", "lab"], group: "Quick Actions" },
  { id: "cmd-call-doctor", label: "Contact Doctor", description: "Call or message your doctor", icon: "📞", scope: "global", action: "action", url: "/patient/doctors", keywords: ["call", "contact", "doctor", "phone"], group: "Quick Actions" },
  { id: "cmd-log-glucose", label: "Log Blood Sugar", description: "Record your blood glucose reading", icon: "🩸", scope: "global", action: "action", keywords: ["glucose", "blood sugar", "log", "record", "diabetes"], group: "Quick Actions" },
  { id: "cmd-log-weight", label: "Log Weight", description: "Record your weight measurement", icon: "⚖️", scope: "global", action: "action", keywords: ["weight", "log", "record", "measure"], group: "Quick Actions" },
];

// Simulated recent commands — future: persisted in localStorage or backend
let recentCommandIds: string[] = ["cmd-dashboard", "cmd-appointments", "cmd-messages", "cmd-reports"];

export function getAllCommands(): Command[] {
  return allCommands;
}

export function getCommandsByScope(scope: string): Command[] {
  if (scope === "all") return allCommands;
  return allCommands.filter((c) => c.scope === scope);
}

export function searchCommands(query: string): CommandGroup[] {
  const lower = query.toLowerCase().trim();

  const filtered = lower.length === 0
    ? allCommands
    : allCommands.filter(
        (cmd) =>
          cmd.label.toLowerCase().includes(lower) ||
          cmd.description.toLowerCase().includes(lower) ||
          cmd.keywords.some((k) => k.toLowerCase().includes(lower))
      );

  const groupedMap = new Map<string, Command[]>();
  filtered.forEach((cmd) => {
    if (!groupedMap.has(cmd.group)) groupedMap.set(cmd.group, []);
    groupedMap.get(cmd.group)!.push(cmd);
  });

  const groups: CommandGroup[] = [];
  groupedMap.forEach((commands, label) => {
    groups.push({ id: label.toLowerCase().replace(/\s+/g, "-"), label, commands });
  });

  // Sort: Navigation first, then Quick Actions, then alphabetical
  const order = ["Navigation", "Quick Actions"];
  groups.sort((a, b) => {
    const ai = order.indexOf(a.label);
    const bi = order.indexOf(b.label);
    if (ai !== -1 && bi !== -1) return ai - bi;
    if (ai !== -1) return -1;
    if (bi !== -1) return 1;
    return a.label.localeCompare(b.label);
  });

  return groups;
}

export function getRecentCommands(): Command[] {
  return recentCommandIds
    .map((id) => allCommands.find((c) => c.id === id))
    .filter((c): c is Command => c !== undefined);
}

export function getQuickActionCommands(): Command[] {
  return allCommands.filter((c) => c.group === "Quick Actions");
}

export function getNavigationCommands(): Command[] {
  return allCommands.filter((c) => c.group === "Navigation");
}

export function trackCommand(id: string): void {
  recentCommandIds = [id, ...recentCommandIds.filter((rid) => rid !== id)].slice(0, 5);
}

export function getContextualCommands(pathname: string): Command[] {
  const contextual: Record<string, { label: string; description: string; icon: string; url: string; keywords: string[] }[]> = {
    "/patient/dashboard": [
      { label: "View Upcoming Appointment", description: "Check your next scheduled visit", icon: "📅", url: "/patient/appointments", keywords: ["upcoming", "next", "appointment"] },
      { label: "Open Recent Report", description: "View your latest lab results", icon: "🔬", url: "/patient/reports", keywords: ["recent", "report", "lab"] },
    ],
    "/patient/appointments": [
      { label: "Schedule New Appointment", description: "Book a visit with your doctor", icon: "📅", url: "/patient/appointments", keywords: ["schedule", "book", "new"] },
      { label: "View Doctor Profile", description: "See your doctor's information", icon: "👨‍⚕️", url: "/patient/doctors", keywords: ["doctor", "profile"] },
    ],
    "/patient/reports": [
      { label: "Download Latest Report", description: "Save your recent results", icon: "📥", url: "/patient/reports/rpt-001", keywords: ["download", "save"] },
      { label: "Upload New Report", description: "Add a report to your records", icon: "📤", url: "/patient/records", keywords: ["upload", "new"] },
    ],
    "/patient/messages": [
      { label: "Compose New Message", description: "Send a message to your doctor", icon: "💬", url: "/patient/messages", keywords: ["compose", "new", "send"] },
      { label: "View Unread Messages", description: "Check your latest communications", icon: "🔔", url: "/patient/messages", keywords: ["unread", "new"] },
    ],
    "/patient/medications": [
      { label: "Log Medication", description: "Record a dose you just took", icon: "✓", url: "/patient/medications", keywords: ["log", "record", "take"] },
      { label: "Request Refill", description: "Order a prescription refill", icon: "💊", url: "/patient/prescriptions", keywords: ["refill", "order"] },
    ],
  };

  const ctxCommands = contextual[pathname];
  if (!ctxCommands) return [];

  return ctxCommands.map((c) => ({
    id: `ctx-${pathname}-${c.label.toLowerCase().replace(/\s+/g, "-")}`,
    label: c.label,
    description: c.description,
    icon: c.icon,
    scope: "global" as const,
    action: "action" as const,
    url: c.url,
    keywords: c.keywords,
    group: "Suggested",
  }));
}
