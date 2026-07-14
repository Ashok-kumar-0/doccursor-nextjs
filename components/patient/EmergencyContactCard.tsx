"use client";

interface EmergencyContactCardProps {
  name: string;
  relation: string;
  phone: string;
  priority?: "primary" | "secondary";
}

export default function EmergencyContactCard({ name, relation, phone, priority = "secondary" }: EmergencyContactCardProps) {
  const initials = name.split(" ").map((s) => s[0]).join("");
  return (
    <div className={`rounded-xl border p-4 flex items-center gap-4 ${
      priority === "primary"
        ? "bg-rose-50 border-rose-200"
        : "bg-card border-border"
    }`}>
      <div className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full text-sm font-semibold ${
        priority === "primary" ? "bg-rose-200 text-rose-700" : "bg-surface-subtle text-text-secondary"
      }`}>{initials}</div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <p className={`text-sm font-semibold ${priority === "primary" ? "text-rose-800" : "text-text-primary"}`}>{name}</p>
          {priority === "primary" && <span className="rounded-full bg-rose-200 px-2 py-0.5 text-[10px] font-medium text-rose-700">Primary</span>}
        </div>
        <p className={`text-xs ${priority === "primary" ? "text-rose-600" : "text-text-muted"}`}>{relation}</p>
        <a href={`tel:${phone}`} className={`text-sm font-semibold mt-1 inline-block ${
          priority === "primary" ? "text-rose-700" : "text-primary"
        }`}>{phone}</a>
      </div>
      <a href={`tel:${phone}`} className={`flex-shrink-0 rounded-xl px-4 py-2.5 text-xs font-semibold transition-colors ${
        priority === "primary"
          ? "bg-rose-600 text-on-primary hover:bg-rose-700"
          : "bg-primary text-on-primary hover:bg-primary-hover"
      }`}>
        Call Now
      </a>
    </div>
  );
}
